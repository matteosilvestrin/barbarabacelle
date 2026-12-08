import express from "express";
import Stripe from "stripe";
import { z } from "zod";
import { SITE_URL } from "../shared/const";
import { LANGS, pathFor, type Lang } from "../shared/routes";
import { toShopDelivery, type ShopDelivery } from "../shared/shop";
import { getTransporter, required } from "./contact";
import { renderPedido } from "./email/templates";
import { createRateLimiter } from "./rate-limit";

/*
 * Shop: pagamento con Stripe Checkout.
 *
 *   POST /api/checkout         riceve la cesta ({ idioma, entrega, items: [{ price, quantity }] }),
 *                              crea una sessione di Checkout e risponde con il suo URL.
 *   POST /api/stripe/webhook   eventi di Stripe: a pagamento riuscito manda la notifica
 *                              dell'ordine a MAIL_TO.
 *
 * Configurazione (vedi .env.example):
 *   STRIPE_SECRET_KEY          chiave segreta o con restrizioni (Checkout Sessions in scrittura,
 *                              Products, Prices e Shipping Rates in lettura). La stessa chiave serve
 *                              al build per leggere il catalogo e le tariffe (vite.config.ts).
 *   STRIPE_WEBHOOK_SECRET      firma dell'endpoint webhook (whsec_...)
 *   SHOP_REQUIRE_TERMS         "1" = casella obbligatoria per le condizioni di vendita nel Checkout
 *                              (l'URL delle condizioni va impostato nella dashboard di Stripe)
 *
 * Sicurezza: il browser manda solo ID di prezzo e quantità. Il server accetta solo il prezzo
 * predefinito (attivo) di un prodotto attivo, cioè quello mostrato dal sito, e l'importo lo decide Stripe.
 * Consegna: il browser manda solo l'ID della tariffa di spedizione scelta (shr_...). Il server
 * accetta solo tariffe attive dello shop (con metadata.pais, vedi shared/shop.ts) e ne prende
 * importo, tempi e paese da Stripe.
 */

let stripe: Stripe | null = null;
function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  if (!stripe) stripe = new Stripe(key);
  return stripe;
}

// Prezzi vendibili (priceId -> nome del prodotto), riletti da Stripe ogni 5 minuti.
const PRICES_TTL_MS = 5 * 60 * 1000;
let pricesCache: { at: number; prices: Map<string, string> } | null = null;

async function sellablePrices(client: Stripe): Promise<Map<string, string>> {
  if (pricesCache && Date.now() - pricesCache.at < PRICES_TTL_MS) return pricesCache.prices;
  const prices = new Map<string, string>();
  for await (const price of client.prices.list({ active: true, type: "one_time", limit: 100, expand: ["data.product"] })) {
    const product = price.product;
    if (typeof product === "object" && !product.deleted && product.active && product.default_price === price.id) {
      prices.set(price.id, product.name);
    }
  }
  pricesCache = { at: Date.now(), prices };
  return prices;
}

// Tariffe di spedizione dello shop (ID -> tariffa), rilette da Stripe ogni 5 minuti.
let ratesCache: { at: number; rates: Map<string, { delivery: ShopDelivery; rate: Stripe.ShippingRate }> } | null = null;

async function shopRates(client: Stripe) {
  if (ratesCache && Date.now() - ratesCache.at < PRICES_TTL_MS) return ratesCache.rates;
  const rates = new Map<string, { delivery: ShopDelivery; rate: Stripe.ShippingRate }>();
  for await (const rate of client.shippingRates.list({ active: true, limit: 100 })) {
    const delivery = toShopDelivery(rate);
    if (delivery) rates.set(rate.id, { delivery, rate });
  }
  ratesCache = { at: Date.now(), rates };
  return rates;
}

const checkoutSchema = z.object({
  idioma: z.enum(LANGS).optional().default("es"),
  entrega: z.string().regex(/^shr_\w+$/),
  items: z
    .array(z.object({ price: z.string().regex(/^price_\w+$/), quantity: z.number().int().min(1).max(10) }))
    .min(1)
    .max(30),
});

// Base degli URL di ritorno: il sito pubblico, oppure localhost in sviluppo.
function baseUrl(req: express.Request): string {
  const host = req.get("host") || "";
  if (/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) return `${req.protocol}://${host}`;
  return SITE_URL;
}

const allow = createRateLimiter(20, 10 * 60 * 1000);

export const shopRouter = express.Router();

shopRouter.post("/api/checkout", express.json({ limit: "20kb" }), async (req, res) => {
  if (!allow(req.ip ?? "unknown")) return res.status(429).json({ error: "rate_limited" });
  const client = getStripe();
  if (!client) {
    console.error("[shop] STRIPE_SECRET_KEY non impostata: checkout non disponibile");
    return res.status(503).json({ error: "not_configured" });
  }
  const parsed = checkoutSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "invalid" });
  const { idioma, entrega, items } = parsed.data;

  // Stesso prezzo più volte: quantità sommate (massimo 10 per prodotto).
  const quantities = new Map<string, number>();
  for (const item of items) quantities.set(item.price, Math.min(10, (quantities.get(item.price) || 0) + item.quantity));

  try {
    const [sellable, rates] = await Promise.all([sellablePrices(client), shopRates(client)]);
    const chosen = rates.get(entrega);
    if (!chosen || Array.from(quantities.keys()).some((price) => !sellable.has(price))) {
      return res.status(400).json({ error: "invalid" });
    }
    const { delivery, rate } = chosen;
    const shopUrl = `${baseUrl(req)}${pathFor("shop", idioma)}`;
    const graciasUrl = `${baseUrl(req)}${pathFor("shopGracias", idioma)}`;
    // Una sola tariffa, quella scelta nella cesta, e un solo paese per l'indirizzo: così
    // l'indirizzo corrisponde sempre alla tariffa pagata. Il ritiro non chiede indirizzo.
    // La tariffa è ricreata dai dati di Stripe (shipping_rate_data) per avere il nome nella
    // lingua della pagina nel Checkout e nella ricevuta.
    const metadata = { idioma, entrega: rate.id, ...(delivery.country ? {} : { recogida: delivery.address || delivery.name.es }) };
    const session = await client.checkout.sessions.create({
      mode: "payment",
      locale: idioma,
      line_items: Array.from(quantities).map(([price, quantity]) => ({ price, quantity })),
      success_url: `${graciasUrl}?pedido=ok`,
      cancel_url: `${shopUrl}?pedido=cancelado#joyas`,
      ...(delivery.country
        ? {
            shipping_address_collection: {
              allowed_countries: [delivery.country as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry],
            },
          }
        : {}),
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: delivery.name[idioma],
            fixed_amount: { amount: delivery.amount, currency: delivery.currency },
            ...(rate.tax_behavior ? { tax_behavior: rate.tax_behavior } : {}),
            ...(rate.delivery_estimate
              ? {
                  delivery_estimate: {
                    ...(rate.delivery_estimate.minimum ? { minimum: rate.delivery_estimate.minimum } : {}),
                    ...(rate.delivery_estimate.maximum ? { maximum: rate.delivery_estimate.maximum } : {}),
                  },
                }
              : {}),
          },
        },
      ],
      phone_number_collection: { enabled: true },
      // Campo "Codice promozionale" nel Checkout: accetta i codici promozionali attivi creati
      // in Stripe (Catalogo prodotti > Coupon > codice promozionale), non i coupon da soli.
      allow_promotion_codes: true,
      ...(process.env.SHOP_REQUIRE_TERMS === "1" ? { consent_collection: { terms_of_service: "required" as const } } : {}),
      metadata,
      payment_intent_data: { metadata },
    });
    if (!session.url) throw new Error("sessione senza url");
    res.json({ url: session.url });
  } catch (err) {
    console.error("[shop] checkout non creato", err);
    res.status(500).json({ error: "checkout_failed" });
  }
});

// Webhook: corpo grezzo (serve per verificare la firma), quindi niente express.json qui.
shopRouter.post("/api/stripe/webhook", express.raw({ type: "application/json", limit: "1mb" }), async (req, res) => {
  const client = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!client || !secret) {
    console.error("[shop] webhook ricevuto ma STRIPE_SECRET_KEY o STRIPE_WEBHOOK_SECRET mancano");
    return res.status(503).end();
  }
  let event: Stripe.Event;
  try {
    event = client.webhooks.constructEvent(req.body, req.get("stripe-signature") || "", secret);
  } catch {
    return res.status(400).send("invalid signature");
  }

  // Pagamento con carta: completed + paid. Metodi asincroni (es. bonifico): async_payment_succeeded.
  const paid =
    (event.type === "checkout.session.completed" && event.data.object.payment_status === "paid") ||
    event.type === "checkout.session.async_payment_succeeded";
  if (!paid) return res.json({ received: true });

  try {
    await notifyOrder(client, (event.data.object as Stripe.Checkout.Session).id);
    res.json({ received: true });
  } catch (err) {
    // 500: Stripe riprova più tardi.
    console.error("[shop] notifica dell'ordine non inviata", err);
    res.status(500).end();
  }
});

function money(amount: number | null | undefined, currency: string | null | undefined): string {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: (currency || "eur").toUpperCase() }).format((amount || 0) / 100);
}

async function notifyOrder(client: Stripe, sessionId: string) {
  const session = await client.checkout.sessions.retrieve(sessionId, { expand: ["line_items", "shipping_cost.shipping_rate"] });
  const mailer = getTransporter();
  const from = required("MAIL_FROM");
  const to = required("MAIL_TO");
  if (!mailer || !from || !to) throw new Error("SMTP o MAIL_FROM/MAIL_TO non configurati");

  const shipping = session.collected_information?.shipping_details;
  const address = shipping?.address;
  const direccion = session.metadata?.recogida ? [`Recogida en tienda: ${session.metadata.recogida}`] : [
    shipping?.name,
    address?.line1,
    address?.line2,
    [address?.postal_code, address?.city, address?.state].filter(Boolean).join(" "),
    address?.country,
  ].filter((line): line is string => Boolean(line));
  const rate = session.shipping_cost?.shipping_rate;
  const envio = `${typeof rate === "object" && rate?.display_name ? `${rate.display_name}: ` : ""}${money(session.shipping_cost?.amount_total, session.currency)}`;
  const idioma = (LANGS as readonly string[]).includes(session.metadata?.idioma || "") ? (session.metadata!.idioma as Lang) : "es";

  const html = renderPedido({
    pedido: session.id,
    fecha: new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", dateStyle: "short", timeStyle: "short" }).format(new Date(session.created * 1000)),
    nombre: session.customer_details?.name || shipping?.name || "-",
    email: session.customer_details?.email || "-",
    telefono: session.customer_details?.phone || "",
    direccion,
    lineas: (session.line_items?.data || []).map((l) => ({
      nombre: l.description || "-",
      cantidad: l.quantity || 1,
      importe: money(l.amount_subtotal, l.currency),
    })),
    envio,
    descuento: session.total_details?.amount_discount ? `-${money(session.total_details.amount_discount, session.currency)}` : "",
    total: money(session.amount_total, session.currency),
    idioma,
  });
  const fromName = process.env.MAIL_FROM_NAME || "Espacio de estilo by Barbara";
  await mailer.sendMail({
    from: `"${fromName.replace(/"/g, "")}" <${from}>`,
    to,
    ...(session.customer_details?.email ? { replyTo: session.customer_details.email } : {}),
    subject: process.env.MAIL_SUBJECT_PEDIDO || "Nuevo pedido en la tienda online",
    html,
  });
}
