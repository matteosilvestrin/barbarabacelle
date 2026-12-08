// Carica il file .env della root del progetto all'avvio del server.
// Su Plesk Passenger avvia direttamente dist/index.js (senza `pnpm start` e il suo
// --env-file-if-exists), quindi senza questo modulo .env sarebbe ignorato a runtime.
// Va importato per primo in server/index.ts: gli import ESM sono valutati in ordine,
// così le variabili sono pronte prima degli altri moduli.
// Le variabili già presenti nell'ambiente hanno la precedenza sul file.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// dist/index.js (bundle) e server/index.ts (tsx) stanno entrambi un livello sotto la root.
const envPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", ".env");

if (fs.existsSync(envPath)) {
  try {
    process.loadEnvFile(envPath);
  } catch (err) {
    console.error(`[env] impossibile leggere ${envPath}:`, err);
  }
}
