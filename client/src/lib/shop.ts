import { useSyncExternalStore } from "react";
import type { Lang } from "@shared/routes";
import type { ShopCatalog, ShopDelivery, ShopProduct } from "@shared/shop";

// Catalogo letto da Stripe al build (vite.config.ts): niente chiamate a Stripe dal browser.
declare const __SHOP_CATALOG__: ShopCatalog;
const SHOP: ShopCatalog = typeof __SHOP_CATALOG__ !== "undefined" ? __SHOP_CATALOG__ : { products: [], deliveries: [] };
export const CATALOG: ShopProduct[] = SHOP.products;
/** Opzioni di consegna (tariffe di spedizione in Stripe), nell'ordine della cesta. */
export const DELIVERY_OPTIONS: ShopDelivery[] = SHOP.deliveries;

/** Opzione proposta all'apertura della cesta: spedizione nel paese della lingua della pagina, altrimenti la prima. */
export function defaultDelivery(lang: Lang): ShopDelivery | undefined {
  return DELIVERY_OPTIONS.find((d) => d.country === lang.toUpperCase()) ?? DELIVERY_OPTIONS[0];
}

const BY_PRICE = new Map(CATALOG.map((p) => [p.priceId, p]));
export const productByPrice = (priceId: string) => BY_PRICE.get(priceId);

/** "42,90 €" in spagnolo e in italiano (stesso formato). */
export function formatPrice(amount: number, lang: Lang, currency = "eur"): string {
  return new Intl.NumberFormat(lang === "it" ? "it-IT" : "es-ES", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount / 100);
}

/* ---------- Cesta ---------- */
// Salvata in localStorage (chiave shop_cart, storage tecnico dichiarato nella politica
// dei cookie) come [{ priceId, qty }]. Solo prezzi ancora nel catalogo: un prodotto
// tolto da Stripe sparisce dalla cesta al build successivo.
// Prerender: lo snapshot del server è sempre la cesta vuota, il contenuto arriva dopo
// l'idratazione (useSyncExternalStore).

export type CartLine = { priceId: string; qty: number };
const CART_KEY = "shop_cart";
export const MAX_QTY = 10;
const EMPTY: CartLine[] = [];

let cart: CartLine[] | null = null;
const listeners = new Set<() => void>();

function read(): CartLine[] {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(raw)) return EMPTY;
    return raw
      .filter((l) => l && typeof l.priceId === "string" && BY_PRICE.has(l.priceId))
      .map((l) => ({ priceId: l.priceId as string, qty: Math.min(MAX_QTY, Math.max(1, Math.floor(Number(l.qty) || 1))) }));
  } catch {
    return EMPTY;
  }
}

function getCart(): CartLine[] {
  if (cart === null) cart = read();
  return cart;
}

function setCart(next: CartLine[]) {
  cart = next.filter((l) => l.qty > 0);
  try {
    if (cart.length) localStorage.setItem(CART_KEY, JSON.stringify(cart));
    else localStorage.removeItem(CART_KEY);
  } catch {}
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  // Altre schede: stessa cesta.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== CART_KEY) return;
    cart = read();
    fn();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}

export const cartActions = {
  add(priceId: string) {
    const lines = getCart();
    const line = lines.find((l) => l.priceId === priceId);
    setCart(
      line
        ? lines.map((l) => (l.priceId === priceId ? { ...l, qty: Math.min(MAX_QTY, l.qty + 1) } : l))
        : [...lines, { priceId, qty: 1 }]
    );
  },
  setQty(priceId: string, qty: number) {
    setCart(getCart().map((l) => (l.priceId === priceId ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)));
  },
  remove(priceId: string) {
    setCart(getCart().filter((l) => l.priceId !== priceId));
  },
  clear() {
    setCart([]);
  },
};

export function useCart() {
  const lines = useSyncExternalStore(subscribe, getCart, () => EMPTY);
  const items = lines.flatMap((l) => {
    const product = BY_PRICE.get(l.priceId);
    return product ? [{ ...l, product }] : [];
  });
  return {
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    subtotal: items.reduce((n, i) => n + i.qty * i.product.amount, 0),
  };
}

/* ---------- Pannello della cesta ---------- */
// Uno solo per tutto il sito (montato in Layout, App.tsx): lo aprono l'icona nell'header,
// i pulsanti dello shop e il ritorno da Checkout annullato.
let cartOpen = false;
const openListeners = new Set<() => void>();

export function setCartOpen(open: boolean) {
  if (cartOpen === open) return;
  cartOpen = open;
  openListeners.forEach((fn) => fn());
}
export const openCart = () => setCartOpen(true);

export function useCartOpen(): boolean {
  return useSyncExternalStore(
    (fn) => {
      openListeners.add(fn);
      return () => openListeners.delete(fn);
    },
    () => cartOpen,
    () => false
  );
}

/** Crea la sessione di Stripe Checkout e porta il browser al pagamento. */
export async function startCheckout(lang: Lang, entrega: string): Promise<"ok" | "error" | "not_configured"> {
  try {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idioma: lang, entrega, items: getCart().map((l) => ({ price: l.priceId, quantity: l.qty })) }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && typeof data.url === "string") {
      window.location.assign(data.url);
      return "ok";
    }
    return data.error === "not_configured" ? "not_configured" : "error";
  } catch {
    return "error";
  }
}
