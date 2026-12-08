// Catalogo dello shop: i prodotti stanno in Stripe (Barbara li gestisce dalla dashboard)
// e vengono letti al build (vite.config.ts -> __SHOP_CATALOG__). Qui il modello comune
// a build, client e server, e la lettura dall'API di Stripe.
//
// Convenzioni dei prodotti in Stripe:
//   name / description           in spagnolo (Checkout, ricevute e fatture li mostrano al cliente)
//   metadata.categoria            sezione dello shop (oggi solo "joyas"). Un prodotto senza nessuna metadata
//                                 (niente categoria) va nella lista "Otros productos" in fondo allo shop, con
//                                 nome, descrizione, prezzo e la prima immagine caricata in Stripe.
//                                 Con categoria ma dati incompleti invece non va sul sito.
//   metadata.estacion             primavera | verano | otono | invierno
//   metadata.sezione              conjunto | collar | pulsera
//   metadata.slug                 identificativo stabile (ancore, chiavi React)
//   metadata.foto                 file in client/public (es. collar-paleta-verano-armocromia.jpg)
//   metadata.name_it / description_it   testi per le pagine /it
//   default_price                 prezzo in EUR, IVA inclusa (tax_behavior inclusive)

export const SEASONS = ["primavera", "verano", "otono", "invierno"] as const;
export type Season = (typeof SEASONS)[number];

export const SECTIONS = ["conjunto", "collar", "pulsera"] as const;
export type Section = (typeof SECTIONS)[number];

export type ShopProduct = {
  id: string;
  /** Prezzo Stripe usato nel Checkout. */
  priceId: string;
  /** Importo in centesimi, IVA inclusa. */
  amount: number;
  currency: string;
  /** "" = prodotto senza metadata (lista "Otros productos"). */
  categoria: string;
  /** null solo per i prodotti senza categoria. */
  estacion: Season | null;
  sezione: Section | null;
  slug: string;
  /** Path in client/public con slash iniziale, oppure URL dell'immagine in Stripe; null = nessuna foto. */
  foto: string | null;
  name: { es: string; it: string };
  description: { es: string; it: string };
};

/* ---------- Consegna ---------- */
// Le opzioni di consegna sono le tariffe di spedizione attive in Stripe (Catalogo prodotti >
// Costi di spedizione), gestite da Barbara dalla dashboard e lette al build insieme ai prodotti.
// La cliente sceglie nella cesta; il server rilegge la tariffa da Stripe e la usa nel Checkout.
//
// Convenzioni delle tariffe in Stripe:
//   display_name           nome in spagnolo (cesta, Checkout e ricevuta)
//   importo fisso in EUR   prezzo IVA inclusa (comportamento fiscale "inclusive"); 0 = "Gratis"
//   tempi di consegna      facoltativi, mostrati nel Checkout
//   metadata.pais          codice ISO del paese di spedizione (ES, IT, FR...): il Checkout accetta
//                          solo indirizzi di quel paese. "recogida" = ritiro, nessun indirizzo.
//                          Facoltativo: senza, il paese si ricava dal nome (vedi NAME_RULES:
//                          "Recogida..." = ritiro, "...España..." = ES, "...Italia..." = IT).
//                          Se non si ricava nemmeno dal nome, la tariffa non va sul sito.
//   metadata.direccion     solo per "recogida": indirizzo del ritiro (cesta e notifica dell'ordine)
//   metadata.name_it       nome per le pagine /it e per il Checkout in italiano
//   metadata.order         facoltativo, ordine nella cesta (numero crescente, es. 0, 10, 20); a parità
//                          di order vale il prezzo. Senza order: dopo le altre, prima le spedizioni
//                          per prezzo, poi il ritiro

export type ShopDelivery = {
  /** ID della tariffa in Stripe (shr_...). */
  id: string;
  /** Centesimi, IVA inclusa. */
  amount: number;
  currency: string;
  /** Paese dell'indirizzo di spedizione; null = ritiro, nessun indirizzo. */
  country: string | null;
  /** Indirizzo del ritiro (solo con country null). */
  address: string | null;
  name: { es: string; it: string };
  order: number;
};

export type ShopCatalog = { products: ShopProduct[]; deliveries: ShopDelivery[] };

export type StripeShippingRate = {
  id: string;
  active: boolean;
  display_name: string | null;
  type: string;
  fixed_amount?: { amount: number; currency: string } | null;
  metadata: Record<string, string>;
};

// Paese ricavato dal nome della tariffa quando manca metadata.pais (la dashboard di Stripe
// crea le tariffe senza metadata). La prima regola che corrisponde vince.
const NAME_RULES: [RegExp, string][] = [
  [/recogida|ritiro/i, "recogida"],
  [/españa|spagna/i, "ES"],
  [/italia/i, "IT"],
  [/francia/i, "FR"],
  [/portugal|portogallo/i, "PT"],
  [/alemania|germania/i, "DE"],
];

/** Converte una tariffa Stripe; null se non è per lo shop (inattiva, paese non riconosciuto, non a importo fisso). */
export function toShopDelivery(r: StripeShippingRate): ShopDelivery | null {
  const m = r.metadata || {};
  const pais = (m.pais || NAME_RULES.find(([re]) => re.test(r.display_name || ""))?.[1] || "").trim();
  const pickup = pais.toLowerCase() === "recogida";
  if (!r.active || r.type !== "fixed_amount" || !r.fixed_amount || !r.display_name) return null;
  if (!pickup && !/^[A-Za-z]{2}$/.test(pais)) return null;
  const order = Number.parseInt(m.order || "", 10);
  return {
    id: r.id,
    amount: r.fixed_amount.amount,
    currency: r.fixed_amount.currency,
    country: pickup ? null : pais.toUpperCase(),
    address: pickup ? (m.direccion || "").trim() || null : null,
    name: { es: r.display_name, it: m.name_it || r.display_name },
    // Senza order: prima le spedizioni (per prezzo), poi il ritiro.
    order: Number.isFinite(order) ? order : pickup ? 2_000_000 : 1_000_000,
  };
}

/** Ordine della cesta: metadata.order, poi prezzo, poi nome. */
export function sortDeliveries(list: ShopDelivery[]): ShopDelivery[] {
  return [...list].sort((a, b) => a.order - b.order || a.amount - b.amount || a.name.es.localeCompare(b.name.es, "es"));
}

/** Le sette tinte di ogni stagione (dal design, uguali sulla ficha e nel catalogo). */
export const PALETTES: Record<Season, string[]> = {
  primavera: ["#4CAF2D", "#00B0D5", "#E61C31", "#FF7F00", "#F1ADCD", "#F0E6E6", "#3FA7A3"],
  verano: ["#E8EE7B", "#78C688", "#00BBD1", "#568CFA", "#F0A2E7", "#B184D0", "#C7A0C7"],
  otono: ["#ECC600", "#F7CDCD", "#965478", "#910818", "#FF8C00", "#1D7135", "#14869E"],
  invierno: ["#E4DED8", "#60307E", "#BE002E", "#E017A0", "#B184D0", "#0033CC", "#09716D"],
};

type StripeProduct = {
  id: string;
  name: string;
  description: string | null;
  active: boolean;
  metadata: Record<string, string>;
  images?: string[];
  default_price: { id: string; unit_amount: number | null; currency: string; active: boolean } | string | null;
};

const isSeason = (v: string): v is Season => (SEASONS as readonly string[]).includes(v);
const isSection = (v: string): v is Section => (SECTIONS as readonly string[]).includes(v);

/** Converte un prodotto Stripe; null se non è pubblicabile (dati mancanti o non attivo). */
export function toShopProduct(p: StripeProduct): ShopProduct | null {
  const m = p.metadata || {};
  const price = typeof p.default_price === "object" ? p.default_price : null;
  if (!p.active || !price || !price.active || price.unit_amount == null) return null;
  const base = {
    id: p.id,
    priceId: price.id,
    amount: price.unit_amount,
    currency: price.currency,
    name: { es: p.name, it: m.name_it || p.name },
    description: { es: p.description || "", it: m.description_it || p.description || "" },
  };
  if (!m.categoria) {
    const foto = m.foto ? `/${m.foto.replace(/^\/+/, "")}` : p.images?.[0] || null;
    return { ...base, categoria: "", estacion: null, sezione: null, slug: m.slug || p.id, foto };
  }
  if (!isSeason(m.estacion) || !isSection(m.sezione) || !m.foto) return null;
  return {
    ...base,
    categoria: m.categoria,
    estacion: m.estacion,
    sezione: m.sezione,
    slug: m.slug || p.id,
    foto: `/${m.foto.replace(/^\/+/, "")}`,
  };
}

/** Ordine del sito: stagione, poi conjunto / collar / pulsera; i prodotti senza metadata in fondo, per nome. */
export function sortCatalog(products: ShopProduct[]): ShopProduct[] {
  const rank = <T,>(list: readonly T[], v: T | null) => (v === null ? list.length : list.indexOf(v));
  return [...products].sort(
    (a, b) =>
      rank(SEASONS, a.estacion) - rank(SEASONS, b.estacion) ||
      rank(SECTIONS, a.sezione) - rank(SECTIONS, b.sezione) ||
      a.name.es.localeCompare(b.name.es, "es") ||
      a.slug.localeCompare(b.slug)
  );
}

/** Tutti gli elementi attivi di una lista dell'API di Stripe (paginata). */
async function listAll<T extends { id: string }>(secretKey: string, resource: string, extra: Record<string, string> = {}): Promise<T[]> {
  const items: T[] = [];
  let startingAfter = "";
  for (let page = 0; page < 20; page++) {
    const params = new URLSearchParams({ active: "true", limit: "100", ...extra });
    if (startingAfter) params.set("starting_after", startingAfter);
    const res = await fetch(`https://api.stripe.com/v1/${resource}?${params}`, {
      headers: { Authorization: `Bearer ${secretKey}` },
    });
    if (!res.ok) throw new Error(`Stripe ${res.status}: ${(await res.text()).slice(0, 200)}`);
    const body = (await res.json()) as { data: T[]; has_more: boolean };
    items.push(...body.data);
    if (!body.has_more || !body.data.length) break;
    startingAfter = body.data[body.data.length - 1].id;
  }
  return items;
}

/**
 * Legge dall'API di Stripe i prodotti attivi con un prezzo predefinito attivo e le tariffe
 * di spedizione dello shop. Basta una chiave con restrizioni in sola lettura su Products,
 * Prices e Shipping Rates.
 */
export async function fetchCatalog(secretKey: string): Promise<ShopCatalog> {
  const [products, rates] = await Promise.all([
    listAll<StripeProduct>(secretKey, "products", { "expand[]": "data.default_price" }),
    listAll<StripeShippingRate>(secretKey, "shipping_rates"),
  ]);
  return {
    products: sortCatalog(products.flatMap((p) => toShopProduct(p) ?? [])),
    deliveries: sortDeliveries(rates.flatMap((r) => toShopDelivery(r) ?? [])),
  };
}
