import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "wouter";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { PALETTES, type Season, type ShopProduct } from "@shared/shop";
import { useI18n } from "@/i18n";
import { DELIVERY_OPTIONS, MAX_QTY, cartActions, defaultDelivery, formatPrice, openCart, setCartOpen, startCheckout, useCart, useCartOpen } from "@/lib/shop";

/* ---------- Pallini della palette ---------- */
export function Swatches({ season, size = 16, gap = 6, label }: { season: Season; size?: number; gap?: number; label?: string }) {
  return (
    <ul className="flex items-center" style={{ gap }} aria-label={label} aria-hidden={label ? undefined : true}>
      {PALETTES[season].map((color) => (
        <li
          key={color}
          className="shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgb(2_99_109_/_0.15)]"
          style={{ width: size, height: size, background: color }}
        />
      ))}
    </ul>
  );
}

/* ---------- La ficha de tu joya ---------- */
// Posizioni dal design (Pencil, pagina Shop): x, y e rotazione a riposo e in hover.
const FICHAS: { season: Season; x: number; y: number; r: number; hx: number; hy: number; hr: number; shadow: string; front?: boolean }[] = [
  { season: "otono", x: 120, y: 40, r: 9, hx: 160, hy: 10, hr: 14, shadow: "0 8px 24px rgb(2 99 109 / .12)" },
  { season: "verano", x: 40, y: 120, r: -7, hx: 10, hy: 140, hr: -12, shadow: "0 8px 24px rgb(2 99 109 / .12)" },
  { season: "primavera", x: 110, y: 70, r: 3, hx: 100, hy: 50, hr: 6, shadow: "0 10px 28px rgb(2 99 109 / .14)" },
  { season: "invierno", x: 74, y: 120, r: -2, hx: 70, hy: 100, hr: 4, shadow: "0 24px 48px rgb(2 99 109 / .2)", front: true },
];

// Misure in unità del design (--u, vedi .ficha-card in index.css).
const u = (n: number) => `calc(${n} * var(--u))`;

function FichaCard({ season }: { season: Season }) {
  const { t } = useI18n();
  const s = t.shop.seasons[season];
  return (
    <>
      <img src="/logo-espacio-de-estilo-ficha.png" alt="" style={{ left: u(104), top: u(30), width: u(232), height: u(54) }} className="object-contain" />
      <p style={{ left: u(40), top: u(106), width: u(360), fontSize: u(22) }} className="text-center font-serif font-medium uppercase leading-normal tracking-[0.02em] text-teal">
        {t.shop.ficha.kicker}
      </p>
      <p style={{ left: u(40), top: u(140), width: u(360), fontSize: u(21) }} className="text-center leading-normal text-black">
        {s.title}
      </p>
      <div style={{ left: u(66), top: u(183), width: u(308), height: u(44) }} className="flex">
        {PALETTES[season].map((c) => (
          <span key={c} style={{ width: u(44), height: u(44), background: c }} className="shrink-0 rounded-full" />
        ))}
      </div>
      <p style={{ left: u(60), top: u(250), width: u(320), fontSize: u(15), lineHeight: u(20) }} className="text-center text-black">
        {s.text}
      </p>
      <span style={{ left: u(208), top: u(316), width: u(24), height: u(2) }} className="bg-black" />
      <p style={{ left: u(40), top: u(336), width: u(360), fontSize: u(14), lineHeight: u(18) }} className="text-center text-teal">
        www.barbarabacelle.es
        <br />@espaciodeestilo
        <br />640907062
      </p>
      <img src="/ficha-joyas-hojas-izquierda.png" alt="" style={{ left: 0, top: u(329), width: u(88), height: u(111) }} />
      <img src="/ficha-joyas-hojas-derecha.png" alt="" style={{ left: u(340), top: u(332), width: u(100), height: u(108) }} />
    </>
  );
}

export function FichaStage() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);

  // Inclinazione della scheda frontale verso il cursore (max ±10°); il CSS la applica solo in hover con mouse.
  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const px = Math.max(-1, Math.min(1, ((e.clientX - box.left) / box.width) * 2 - 1));
    const py = Math.max(-1, Math.min(1, ((e.clientY - box.top) / box.height) * 2 - 1));
    el.style.setProperty("--tilt-x", `${(-py * 10).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${(px * 10).toFixed(2)}deg`);
    el.style.setProperty("--tilt-x-n", py.toFixed(3));
    el.style.setProperty("--tilt-y-n", px.toFixed(3));
  }
  function onLeave() {
    for (const name of ["--tilt-x", "--tilt-y", "--tilt-x-n", "--tilt-y-n"]) ref.current?.style.removeProperty(name);
  }

  return (
    <div ref={ref} className="ficha-stage mx-auto" role="img" aria-label={t.shop.ficha.imgAlt} onMouseMove={onMove} onMouseLeave={onLeave}>
      {FICHAS.map((f) => (
        <div
          key={f.season}
          className="ficha-card"
          data-front={f.front ? "" : undefined}
          aria-hidden="true"
          style={
            {
              "--x": f.x,
              "--y": f.y,
              "--r": `${f.r}deg`,
              "--hx": f.hx,
              "--hy": f.hy,
              "--hr": `${f.hr}deg`,
              "--shadow": f.shadow,
            } as React.CSSProperties
          }
        >
          <FichaCard season={f.season} />
        </div>
      ))}
    </div>
  );
}

/* ---------- Card prodotto ---------- */
// I prodotti senza metadata (lista "Otros productos") non hanno stagione, sezione e palette:
// la card mostra la descrizione e, senza foto, un riquadro con l'icona della borsa.
export function ProductCard({ product, heading: Heading = "h4" }: { product: ShopProduct; heading?: "h3" | "h4" }) {
  const { lang, t } = useI18n();
  const name = product.name[lang];
  const description = product.description[lang];
  function add() {
    cartActions.add(product.priceId);
    toast(t.shop.added(name), { action: { label: t.shop.viewCart, onClick: openCart } });
  }
  return (
    // Stesse animazioni delle card servizi in home: zoom lento della foto all'hover sulla card.
    <article id={product.slug} className="group/card flex h-full flex-col overflow-hidden rounded-2xl bg-white">
      <div className="relative overflow-hidden">
        {product.foto ? (
          <img
            src={product.foto} alt={name} loading="lazy" decoding="async"
            className="aspect-square w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.165,0.84,0.44,1)] group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
          />
        ) : (
          <div className="flex aspect-square w-full items-center justify-center bg-teal-lightest text-teal/40" aria-hidden="true">
            <ShoppingBag size={64} strokeWidth={1.25} />
          </div>
        )}
        {product.estacion && (
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold tracking-[0.08em] text-teal-dark">
            {t.shop.seasons[product.estacion].name}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6 lg:p-7">
        {product.sezione && <p className="text-xs font-medium uppercase tracking-[0.17em] text-teal-dark/70">{t.shop.sections[product.sezione]}</p>}
        <Heading className="text-[1.625rem] font-semibold leading-[1.15]">{name}</Heading>
        {product.estacion ? <Swatches season={product.estacion} /> : description && <p className="text-teal-dark/80 leading-7">{description}</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          <p className="text-xl font-semibold text-teal-dark">{formatPrice(product.amount, lang, product.currency)}</p>
          <button type="button" onClick={add} className="btn-primary gap-2 !px-5" aria-label={t.shop.addAria(name)}>
            <ShoppingBag size={18} strokeWidth={1.75} aria-hidden="true" />
            {t.shop.add}
          </button>
        </div>
      </div>
    </article>
  );
}

/* ---------- Cesta ---------- */
export function CartButton() {
  const { t } = useI18n();
  const { count } = useCart();
  return (
    <button type="button" onClick={openCart} className="btn-secondary gap-2">
      <ShoppingBag size={18} strokeWidth={1.75} aria-hidden="true" />
      {t.shop.cart.button(count)}
    </button>
  );
}

// Icona della cesta nell'header, accanto all'hamburger, con il numero di articoli in alto a destra.
// Cesta vuota: link alla pagina Shop; con articoli: apre il pannello della cesta.
// Il numero compare solo dopo l'idratazione (la cesta del prerender è vuota, quindi è un link).
export function HeaderCartButton({ className = "" }: { className?: string }) {
  const { t, href } = useI18n();
  const { count } = useCart();
  const cls = `relative flex h-full w-12 touch-manipulation items-center justify-center rounded-md ${className}`;
  const icon = <ShoppingBag size={22} strokeWidth={1.75} aria-hidden="true" />;
  if (count === 0) {
    return (
      <Link href={href("shop")} className={cls} aria-label={t.shop.cart.goShop}>
        {icon}
      </Link>
    );
  }
  return (
    <button type="button" onClick={openCart} className={cls} aria-label={t.shop.cart.button(count)}>
      {icon}
      <span className="absolute left-1/2 top-1/2 ml-1 -mt-[22px] inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-teal px-1 text-[10px] font-semibold leading-none text-white" aria-hidden="true">
        {count > 9 ? "9+" : count}
      </span>
    </button>
  );
}

// Pannello della cesta: uno solo per tutto il sito (Layout in App.tsx), aperto con openCart().
export function CartSheet() {
  const open = useCartOpen();
  const onOpenChange = setCartOpen;
  const { lang, page, t, href } = useI18n();
  const c = t.shop.cart;
  const { items, subtotal } = useCart();
  const [sending, setSending] = useState(false);
  // Opzioni = tariffe di spedizione in Stripe (lette al build). Default: spedizione nel paese della
  // lingua della pagina; la cliente può cambiarla (es. italiana che spedisce in Spagna).
  const [entrega, setEntrega] = useState(() => defaultDelivery(lang)?.id ?? "");
  const delivery = DELIVERY_OPTIONS.find((d) => d.id === entrega);
  const shipping = delivery?.amount ?? 0;

  async function checkout() {
    if (!delivery) return;
    setSending(true);
    const result = await startCheckout(lang, delivery.id);
    // Con "ok" il browser sta già andando su Stripe: il pulsante resta disattivato.
    if (result === "ok") return;
    setSending(false);
    toast(result === "not_configured" ? c.notConfigured : c.error);
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-teal-dark/40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-[440px] flex-col gap-6 bg-white p-6 shadow-xl transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right data-[state=closed]:duration-300 data-[state=open]:duration-500 sm:p-8"
        >
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-serif text-[2rem] font-semibold leading-none text-teal-dark">{c.title}</Dialog.Title>
            <Dialog.Close className="inline-flex size-12 items-center justify-center rounded-full text-teal-dark transition-colors hover:text-teal" aria-label={c.close}>
              <X size={24} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="h-px bg-stone-light" />

          {items.length === 0 ? (
            <p className="flex-1 text-teal-dark/80">{c.empty}</p>
          ) : (
            <ul className="-mr-2 flex flex-1 flex-col gap-5 overflow-y-auto pr-2">
              {items.map(({ product, qty }) => {
                const name = product.name[lang];
                return (
                  <li key={product.priceId} className="flex items-center gap-4">
                    {product.foto ? (
                      <img src={product.foto} alt="" className="size-20 shrink-0 rounded-lg object-cover" />
                    ) : (
                      <span className="flex size-20 shrink-0 items-center justify-center rounded-lg bg-teal-lightest text-teal/40" aria-hidden="true">
                        <ShoppingBag size={28} strokeWidth={1.25} />
                      </span>
                    )}
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <p className="font-serif text-xl font-semibold leading-tight text-teal-dark">{name}</p>
                      {product.estacion && <p className="text-[0.8125rem] text-teal-dark/80">{c.season(t.shop.seasons[product.estacion].name)}</p>}
                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center rounded-full shadow-[inset_0_0_0_1px_rgb(2_99_109_/_0.2)]" role="group" aria-label={c.qtyLabel}>
                          <button type="button" className="inline-flex size-8 items-center justify-center rounded-full text-teal-dark hover:text-teal disabled:opacity-40" onClick={() => cartActions.setQty(product.priceId, qty - 1)} aria-label={c.less(name)}>
                            <Minus size={14} aria-hidden="true" />
                          </button>
                          <span className="min-w-5 text-center text-sm font-medium text-teal-dark" aria-live="polite">{qty}</span>
                          <button type="button" className="inline-flex size-8 items-center justify-center rounded-full text-teal-dark hover:text-teal disabled:opacity-40" disabled={qty >= MAX_QTY} onClick={() => cartActions.setQty(product.priceId, qty + 1)} aria-label={c.more(name)}>
                            <Plus size={14} aria-hidden="true" />
                          </button>
                        </div>
                        <button type="button" className="inline-flex size-8 items-center justify-center rounded-full text-teal-dark/60 hover:text-teal-dark" onClick={() => cartActions.remove(product.priceId)} aria-label={c.remove(name)}>
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <p className="shrink-0 font-semibold text-teal-dark">{formatPrice(product.amount * qty, lang, product.currency)}</p>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="h-px bg-stone-light" />
          {items.length > 0 && DELIVERY_OPTIONS.length > 0 && (
            <fieldset className="flex flex-col gap-2 text-teal-dark">
              <legend className="mb-2 text-[0.8125rem] font-semibold uppercase tracking-[0.12em]">{c.delivery}</legend>
              {DELIVERY_OPTIONS.map((option) => (
                <label key={option.id} className="flex cursor-pointer items-start gap-3 text-[0.95rem]">
                  <input
                    type="radio"
                    name="entrega"
                    value={option.id}
                    checked={entrega === option.id}
                    onChange={() => setEntrega(option.id)}
                    className="mt-1 size-4 shrink-0 accent-teal"
                  />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span>{option.name[lang]}</span>
                    {option.address && <span className="text-[0.8125rem] text-teal-dark/80">{option.address}</span>}
                  </span>
                  <span className="shrink-0 font-medium">{option.amount ? formatPrice(option.amount, lang, option.currency) : c.free}</span>
                </label>
              ))}
              {delivery && !delivery.country && <p className="text-[0.8125rem] text-teal-dark/80">{c.pickupNote}</p>}
            </fieldset>
          )}
          {/* Nessuna tariffa di spedizione in Stripe: niente pagamento online. */}
          {items.length > 0 && DELIVERY_OPTIONS.length === 0 && <p className="text-[0.95rem] text-teal-dark/80">{c.notConfigured}</p>}
          <dl className="flex flex-col gap-1 text-teal-dark">
            <div className="flex items-baseline justify-between">
              <dt>{c.subtotal}</dt>
              <dd>{formatPrice(subtotal, lang)}</dd>
            </div>
            {items.length > 0 && (
              <div className="flex items-baseline justify-between">
                <dt>{c.shipping}</dt>
                <dd>{shipping ? formatPrice(shipping, lang) : c.free}</dd>
              </div>
            )}
            <div className="flex items-baseline justify-between">
              <dt className="font-semibold">{c.total}</dt>
              <dd className="text-xl font-semibold">{formatPrice(items.length ? subtotal + shipping : 0, lang)}</dd>
            </div>
          </dl>
          <button type="button" onClick={checkout} disabled={!items.length || !delivery || sending} className="btn-primary w-full">
            {sending ? c.redirecting : c.checkout}
          </button>
          {/* I codici sconto (promotion codes di Stripe) si inseriscono nel Checkout, non qui. */}
          {items.length > 0 && delivery && <p className="-mt-3 text-center text-[0.8125rem] text-teal-dark/80">{c.promoNote}</p>}
          {/* Fuori dallo shop "Seguir comprando" porta ai gioielli; nello shop chiude il pannello. */}
          {page === "shop" ? (
            <Dialog.Close className="mx-auto text-[0.95rem] font-medium text-teal hover:text-teal-dark">{c.continue}</Dialog.Close>
          ) : (
            <a href={href("shop", "joyas")} className="mx-auto text-[0.95rem] font-medium text-teal hover:text-teal-dark">{c.continue}</a>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
