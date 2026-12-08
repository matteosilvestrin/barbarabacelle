import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "path";
import { defineConfig, loadEnv } from "vite";
import { fetchCatalog, type ShopCatalog } from "./shared/shop";

const plugins = [react(), tailwindcss()];

// Catalogo dello shop (prodotti e tariffe di spedizione) letto da Stripe (STRIPE_SECRET_KEY)
// e iniettato come __SHOP_CATALOG__. Il build del client lo salva in dist/shop-catalog.json e
// il build SSR del prerender (scripts/prerender.mjs, processo separato) riusa quel file:
// stesso catalogo nell'HTML statico e nel JavaScript, quindi l'idratazione combacia.
const CATALOG_CACHE = path.resolve(import.meta.dirname, "dist", "shop-catalog.json");
const EMPTY_CATALOG: ShopCatalog = { products: [], deliveries: [] };

async function loadCatalog(key: string, command: string, isSsrBuild: boolean): Promise<ShopCatalog> {
  if (command === "build" && isSsrBuild && fs.existsSync(CATALOG_CACHE)) {
    return JSON.parse(fs.readFileSync(CATALOG_CACHE, "utf8"));
  }
  const save = (catalog: ShopCatalog) => {
    if (command !== "build") return catalog;
    fs.mkdirSync(path.dirname(CATALOG_CACHE), { recursive: true });
    fs.writeFileSync(CATALOG_CACHE, JSON.stringify(catalog));
    return catalog;
  };
  if (!key) {
    console.warn("[shop] STRIPE_SECRET_KEY non impostata: lo shop viene costruito senza prodotti.");
    return save(EMPTY_CATALOG);
  }
  try {
    const catalog = await fetchCatalog(key);
    console.log(`[shop] ${catalog.products.length} prodotti e ${catalog.deliveries.length} tariffe di spedizione letti da Stripe.`);
    if (catalog.products.length && !catalog.deliveries.length) {
      console.warn("[shop] nessuna tariffa di spedizione attiva con metadata.pais in Stripe: il pagamento resta disattivato.");
    }
    return save(catalog);
  } catch (error) {
    // In build un errore blocca il deploy (meglio del sito con lo shop vuoto); in dev si prosegue.
    if (command === "build") throw error;
    console.warn(`[shop] catalogo non letto da Stripe, shop vuoto in dev: ${String(error)}`);
    return EMPTY_CATALOG;
  }
}

export default defineConfig(async ({ command, mode, isSsrBuild }) => {
  // GA4_ID: ID di misurazione Google Analytics (G-XXXXXXXXXX), da .env o dall'ambiente di build.
  // Vite espone al client solo le variabili VITE_*, quindi lo iniettiamo con define.
  const env = loadEnv(mode, path.resolve(import.meta.dirname), "");
  const catalog = await loadCatalog((env.STRIPE_SECRET_KEY || "").trim(), command, Boolean(isSsrBuild));
  return {
    define: {
      __GA4_ID__: JSON.stringify((env.GA4_ID || "").trim()),
      __SHOP_CATALOG__: JSON.stringify(catalog),
    },
    plugins,
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "client", "src"),
        "@shared": path.resolve(import.meta.dirname, "shared"),
        "@assets": path.resolve(import.meta.dirname, "attached_assets"),
      },
    },
    envDir: path.resolve(import.meta.dirname),
    root: path.resolve(import.meta.dirname, "client"),
    build: {
      outDir: path.resolve(import.meta.dirname, "dist/public"),
      emptyOutDir: true,
    },
    server: {
      port: 3000,
      strictPort: false, // Will find next available port if 3000 is busy
      host: true,
      // In dev i form inviano a /api: lo inoltriamo al server Express (pnpm start o un server su PORT 3001).
      proxy: { "/api": `http://localhost:${process.env.API_PORT || 3001}` },
      allowedHosts: true, // Allow all hosts for sandbox preview
      fs: {
        strict: true,
        deny: ["**/.*"],
      },
    },
  };
});
