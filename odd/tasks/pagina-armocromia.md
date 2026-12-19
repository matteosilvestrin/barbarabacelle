# Pagina "Armocromía - análisis de color" (ES + IT)

Piano di implementazione della pagina dedicata all'armocromia, dal frame `Armocromía - análisis de color` di `barbarabacelle.pen` (pagina Home), con la sezione metodo presa da `Mi método · Variante timeline`.
Spec di design e decisioni precedenti: `docs/superpowers/specs/2026-12-10-pagina-armocromia-design.md`. Implementata il 19 dicembre 2026 sul branch `feat/pagina-armocromia` (3 commit, ~1475 righe: oltre la fetta di ~400, da decidere la forma di consegna al momento del push/PR).

## Specs

- S1: "costruisci la pagina, mantenendo il design del frame "Armocromía - análisis de color" del  file .pen"
- S2: "dove stanno le foto placeholder crea una immagine generica di placeholder grigia con il logo al centro uguale per tutti" → logo: "Logo Barbara Bacelle del sito" (risposta del 19 dicembre 2026).
- S3: "la sezione "TU PALETA PERSONAL" deve mostrare il carosello con le rispettive 4 verianti "promavera", "verano", "otono", "invierno" con le relative foto orrimizzate per il web e nominate SEO friendly" → foto: "le trovi nel pencil" (`generated-9.png` Primavera, `generated-6.png` Verano, `generated-8.png` Otoño, `generated-4.png` Invierno, PNG 768×1376; frame `Estaciones` e `Estaciones · Verano/Otoño/Invierno (tab attiva)`).
- S4: "verifica che tutta la pagina sia SEO friendly"
- S5: "la sezione "Cómo trabajamos, paso a paso" creala con il frame "Mi método · Variante timeline". cambiando tra PRESENCIAL o ONLINE cambia il presso i testi ma mantieni lo stesso metodo." → "Stessi 7 passi, descrizioni per modalità": titoli dei passi identici, descrizioni, cabecera, prezzo e CTA come nel frame per ciascuna modalità.
- S6: "il carosello subito sotto quitalo." (la galleria `Método Galería` sotto la timeline non va implementata)
- S7: ""ELIGE TU SESIÓN"  perfetto, laciamolo"
- S8: ""QUIEN YA LO HIZO" va bene"
- S9: ""COMPLETA TU ANÁLISIS" usa le immagini che già hai per gli altri servizi"
- S10: "ricordati di cerare la pagina ESP ed anche ITA"
- S11: URL "ok": `/armocromia-analisis-de-color-alicante` (ES) e `/it/armocromia-analisi-del-colore-alicante` (IT).
- S12: "Testi: implementali come sono nel design" → FAQ 2-7 senza risposta nel design: "Le scrivo io in bozza" (ES e IT, da confermare con Barbara).
- S13: Prenotazione: "Form #contacto con modalità precompilata" per "Reserva presencial", "Reserva online" e "Reserva tu armocromía".

## Decisioni tecniche

- **Chiave pagina** `armocromia` in `PAGES` (`shared/routes.ts`), componente `pages/Armocromia.tsx`, testi in `t.armocromia` di `es.ts`/`it.ts`. Prerender, sitemap, hreflang e switcher lingua seguono da soli.
- **Sezioni in ordine** (dal frame, con S6): Hero, ¿Qué es?, Estaciones (carosello), Mi método (switch + timeline), Sesiones, Testimonios, FAQ, Servicios adicionales, Joyas de tu estación, CTA, Contacto. Header, footer e WhatsApp dal `Layout`.
- **Placeholder (S2):** un solo JPEG grigio (`stone-light`) con il logo Barbara Bacelle al centro, `client/public/foto-proximamente-barbara-bacelle.jpg`, usato dove il frame ha `Foto Placeholder` (oggi solo l'hero; la galleria è tolta, le card aggiuntive usano foto vere). `og:image` della pagina: `/armocromia-analisis-de-color-alicante.jpg` (foto vera già esistente), non il placeholder.
- **Foto stagioni (S3):** JPEG progressivi q80, 768×1376 (sotto i 1536 px), nomi `armocromia-estacion-primavera-paleta-de-color.jpg`, `armocromia-estacion-verano-paleta-de-color.jpg`, `armocromia-estacion-otono-paleta-de-color.jpg`, `armocromia-estacion-invierno-paleta-de-color.jpg`; `alt` per lingua; `loading="lazy"` tranne la prima.
- **Carosello stagioni:** tab pill + scheda grande + pallini come nel frame; WAI-ARIA tabs (frecce da tastiera); swipe su mobile. Tutte e 4 le schede nell'HTML prerenderizzato (le non attive nascoste), così i testi delle 4 stagioni e dei 12 sottogruppi sono indicizzabili. Campioni di colore dai 4 frame del `.pen`.
- **Switch metodo (S5):** controllo segmentato accessibile (`role="radiogroup"` o tabs); default Presencial nel prerender; entrambe le modalità nell'HTML.
- **Prenotazione (S13):** i CTA fanno scorrere a `#contacto` e precompilano il messaggio con la modalità ("Hola Barbara, quiero reservar la armocromía presencial / online"). Il form è quello della home: si estrae in un componente condiviso con un messaggio iniziale opzionale (stesso `POST /api/contact`, server invariato).
- **SEO (S4):** `<Seo>` con title ~60 e description <160 caratteri per lingua, H1 unico, gerarchia H2/H3, `alt` su tutte le immagini, JSON-LD `Service` (provider = `ProfessionalService` esistente, `offers` 99 € e 79 €) e `BreadcrumbList`. Niente `FAQPage` (Google non mostra più quei rich result per siti come questo). Link interni dalla card armocromia in home e dal blocco `#armocromia` di Servicios.

## Tasks

- T1 [S2, S3] Asset: placeholder grigio con logo e 4 foto stagioni ottimizzate in `client/public/`. Route: inline. Commit: 147ef3d ✅
- T2 [S1, S10, S11] Route `armocromia` ES/IT, `pages/Armocromia.tsx` con `<Seo>`, Hero e ¿Qué es?; testi `es.ts`/`it.ts`. Route: inline. Commit: 147ef3d ✅
- T3 [S1, S3] Sezione Estaciones: carosello a tab con 4 stagioni, 12 sottogruppi e campioni. Route: inline. Commit: 147ef3d ✅
- T4 [S5, S6] Sezione Mi método: switch Presencial/Online, cabecera, timeline a 7 passi con descrizioni per modalità, senza galleria. Route: inline. Commit: 147ef3d ✅
- T5 [S7, S8, S12] Sesiones, Testimonios e FAQ (accordion; risposte 2-7 in bozza ES/IT). Route: inline. Commit: 147ef3d ✅
- T6 [S9, S13] Servicios adicionales (foto esistenti), Joyas de tu estación, CTA, Contacto con form condiviso e modalità precompilata. Risk: item 3 (il form di contatto è condiviso con la home). Route: inline. Commit: ab6e8bb + 147ef3d ✅
- T7 [S4] Link interni (home, Servicios), JSON-LD, controllo SEO del build (prerender, title/description, canonical, hreflang, sitemap, alt, H1). Route: inline. Commit: 147ef3d + commit "link e docs" ✅
- T8 [S1, S10] Verifica visiva ES e IT contro il frame (desktop e mobile), `pnpm check`, `pnpm build`; aggiornare `AGENTS.md` (route, struttura) e la spec di design. Route: inline. Commit: commit "link e docs" ✅

## Log

- L1 (19 dicembre 2026, richiesta originale): "ok costruisci la pagina, mantenendo il design del frame "Armocromía - análisis de color" del  file .pen
- dove stanno le foto placeholder crea una immagine generica di placeholder grigia con il logo al centro uguale per tutti
- la sezione "TU PALETA PERSONAL" deve mostrare il carosello con le rispettive 4 verianti "promavera", "verano", "otono", "invierno" con le relative foto orrimizzate per il web e nominate SEO friendly
- verifica che tutta la pagina sia SEO friendly
- la sezione "Cómo trabajamos, paso a paso" creala con il frame "Mi método · Variante timeline". cambiando tra PRESENCIAL o ONLINE cambia il presso i testi ma mantieni lo stesso metodo.
- il carosello subito sotto quitalo.
- "ELIGE TU SESIÓN"  perfetto, laciamolo
- "QUIEN YA LO HIZO" va bene
- "COMPLETA TU ANÁLISIS" usa le immagini che già hai per gli altri servizi
- ricordati di cerare la pagina ESP ed anche ITA
crea un piamo per ora. fai domande se ti manca qualcosa"
- L2: risposte: "Foto delle 4 stagioni del carosello le trovi nel pencil", "URL della pagina: ok", "Testi: implementali come sono nel design".
- L3: risposte al questionario: switch "Stessi 7 passi, descrizioni per modalità (Consigliato)"; FAQ "Le scrivo io in bozza (Consigliato)"; placeholder "Logo Barbara Bacelle del sito"; prenotazione "Form #contacto con modalità precompilata".
- L4: estratto dei testi dei frame salvato durante l'analisi; il frame principale ha un "Mi método" più vecchio, sostituito da quello di `Mi método · Variante timeline` (S5).
- L5: verifiche (19 dicembre 2026): `pnpm check` ok; `pnpm build` ok, 22 pagine prerenderizzate senza warning `[prerender]`; HTML della home confrontato con il build precedente: identico salvo il link della card armocromia; pagina ES/IT: title 59/60 caratteri, description 141/150, canonical, hreflang es-ES/it-IT/x-default, un H1, tutte le immagini con alt, JSON-LD ProfessionalService + Service + BreadcrumbList, entrambe le URL nella sitemap; in browser (Playwright, 1440 e 390 px): switch, tab con frecce, FAQ, precompilazione del form da "Reserva online/presencial", nessuna immagine rotta, nessun overflow orizzontale. Correzioni di refusi del design: "el subgrupo la afinan" → "la afina", "Esplora" → "Explora", "Presencial online" → "Presencial u online".
- L6: review nativa `review-ba7d41aa0b702430` approvata (lenti risk, readability, reliability), 13 osservazioni non bloccanti. L'utente ha detto "procedi" alla proposta di correggerle: la precompilazione non sovrascrive più il testo scritto e riapre il form dopo l'invio, Ctrl/Cmd-clic sui "Reserva…" resta del browser, tastiera del radiogroup, schede delle stagioni nascoste anche via classe, `bgClassName` in `JoyasSection`, commenti su `n`, `STEP_ICONS`, campioni e testi dei servizi aggiuntivi. Verifica: `pnpm check` e `pnpm build` ok; Playwright con `/api/contact` mockato (nessuna email inviata): tutti i casi ok, una sola scheda stagione visibile a 1440 px; HTML della home invariato salvo il link della card. Non coperto: test automatici nel repository (il progetto non ha un test runner).
