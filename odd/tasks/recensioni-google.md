# Recensioni di Google in un carosello

Piano salvato per dopo (todo 7 di `AGENTS.md`). Implementazione non iniziata.
Bloccante esterno: accesso alla Google Business Profile API da richiedere a Google (approvazione in giorni o settimane).

## Specs

- S1: "caricare dinamicamente le recensioni di google"
- S2: "voglio un carosello lungo." → servono tutte le recensioni, non le 5 della Places API.

## Decisioni tecniche

- **Fonte:** Google Business Profile API, `accounts/{accountId}/locations/{locationId}/reviews` (paginata, fino a 50 per pagina, `orderBy=updateTime desc`). Gratuita, con quota. Ogni recensione ha autore, foto, voto (enum `ONE`…`FIVE`), testo, data e risposta del titolare.
- **Scartate:** Places API (New) (massimo 5 recensioni scelte da Google); widget di terze parti (JS esterno nel browser, consenso, prestazioni); lettura al build come il catalogo Stripe (recensioni vecchie fino al deploy, build fragile).
- **Autenticazione:** OAuth 2.0 con l'account Google di Barbara, una sola volta; refresh token solo lato server in `.env`. Variabili previste: `GBP_CLIENT_ID`, `GBP_CLIENT_SECRET`, `GBP_REFRESH_TOKEN`, `GBP_ACCOUNT_ID`, `GBP_LOCATION_ID` (da aggiungere a `.env.example`).
- **Server:** `server/reviews.ts`, `GET /api/reviews`. Scarica tutte le pagine, normalizza in un JSON ridotto (autore, iniziali o foto, voto, testo, data, risposta), cache in memoria di qualche ora; se Google non risponde serve l'ultima copia valida; senza configurazione `503 not_configured` (come `server/contact.ts`). Rate limit come gli altri endpoint.
- **Client:** componente `GoogleReviews` con `components/ui/carousel.tsx` (Embla, già nelle dipendenze): frecce, swipe su mobile, testi lunghi troncati con "Leer más". Fetch solo in `useEffect`; nell'HTML prerenderizzato restano i testimonios attuali come fallback (SEO e idratazione invariate). In testata voto medio e numero totale, con link alla scheda Google.
- **Filtri:** escludere dal carosello le recensioni senza testo (contano solo nel voto medio). Nessun filtro per voto.
- **Testi:** in lingua originale; togliere la parte "(Translated by Google)" che Google aggiunge. Sulle pagine `/it` molte recensioni restano in spagnolo (da confermare).
- **Privacy:** il browser non contatta Google, tranne per le foto degli autori (`googleusercontent.com`): iniziali, oppure foto fatte passare dal server. Citare Google come fonte nelle politiche di privacy ES e IT.
- **SEO:** niente JSON-LD `AggregateRating` con queste recensioni (review "self-serving", Google non mostra le stelle).
- **Attribuzione:** nome dell'autore, testo non modificato, "Reseñas de Google" / "Recensioni di Google", link alla scheda su Maps.

## Decisioni aperte (Barbara)

- Dove mostrare il carosello: al posto dei testimonios in home, accanto a loro, anche in Sobre mí.
- Foto degli autori o iniziali.
- Recensioni in spagnolo anche sulle pagine italiane: va bene?
- Mostrare o no le risposte di Barbara.

## Tasks

| ID | Specs | Cosa | Route | Commit |
|---|---|---|---|---|
| T1 | S1 | Creare il progetto Google Cloud, abilitare la Business Profile API e inviare la richiesta di accesso; ottenere account ID, location ID e refresh token OAuth | Barbara / titolare | — |
| T2 | S1, S2 | `server/reviews.ts`: endpoint, paginazione, normalizzazione, cache, fallback, `503 not_configured`; variabili in `.env.example` | inline | — |
| T3 | S2 | Componente `GoogleReviews` con carosello, testi ES/IT in `es.ts`/`it.ts`, fallback ai testimonios; prima con dati finti, poi collegato a T2 | inline | — |
| T4 | S1 | Politiche di privacy (ES e IT): Google come fonte delle recensioni; foto degli autori se usate | inline | — |
| T5 | S1, S2 | Verifica: `pnpm check`, `pnpm build` senza warning `[prerender]`, carosello in dev con `pnpm dev` + `pnpm dev:api`, comportamento senza configurazione e con API non raggiungibile | inline | — |

T2 e T3 possono partire con dati finti mentre si aspetta T1.

## Log

- L1: "aggiungi una cosa alla TODO  caricare dinamicamente le recensioni di google"
- L2: "tu come la eseguiresti questa tarea tecnicamente" → proposta: Places API (New) lato server con cache, fallback ai testimonios nel prerender.
- L3: "voglio un carosello lungo." → fonte cambiata in Google Business Profile API (tutte le recensioni).
- L4: "salva il piano da affrontare piu avanti" → creato questo documento, implementazione rimandata.
