# Pagina dedicata "Armocromía - análisis de color"

Data: 10 dicembre 2026. Stato: contenuti decisi; **scelta fatta il 10 dicembre 2026: variante B** ("Stagioni come momento visivo"). Frame **"Armocromía - análisis de color"** (`barbarabacelle.pen`, pagina Home, sotto "Home Desktop") — la variante A è stata eliminata su decisione del titolare.

## Obiettivo

Prima pagina di approfondimento per servizio (todo n. 3 di `AGENTS.md`), che farà da modello per le altre.

**Target:** una persona curiosa, già propensa a fare l'armocromia, che ha un'idea di base di cosa sia. Vuole capire **come funziona**, **il metodo di Barbara** e **il prezzo** prima di prenotare.

La pagina deve rispondere, in ordine: come funziona la sessione con Barbara, cosa ricevo, quanto costa e come prenoto.

**Non obiettivi:** convincere che l'armocromia serve; pagamento online (per ora no).

## Decisioni prese

- **Prezzi:** Presencial **99 €**, Online **79 €**. Nell'hero "desde 79 €".
- **Prenotazione:** richiesta via form (`#contacto`) o WhatsApp, come oggi. Niente Stripe per ora (todo n. 5). Proposta: messaggio WhatsApp precompilato con la modalità ("Hola Barbara, quiero reservar la armocromía presencial / online"). Le card prezzo vanno disegnate in modo che il pulsante possa diventare "Paga y reserva" in futuro senza rifare il layout.
- **Differenze presencial / online:**

| | Presencial · 99 € | Online · 79 € |
|---|---|---|
| Durata | 1 h 30 | 1 h 30 |
| Analisi | Drapes professionali di Barbara, luce naturale | Videochiamata, con capi colorati che la cliente ha in casa |
| Palette | Fisica | Digitale |
| Informe | Sì | Sì |

- **Stagioni e sottogruppi** (12, nomi in inglese come in armocromia, sotto una parola in spagnolo che li spiega):

| Primavera | Verano | Otoño | Invierno |
|---|---|---|---|
| Light (clara) | Light (clara) | Soft (suave) | Deep (intensa/oscura) |
| Warm (cálida) | Cool (fría) | Warm (cálida) | Cool (fría) |
| Bright (brillante) | Soft (suave) | Deep (intensa/oscura) | Bright (brillante) |

- **Servizi aggiuntivi:** Análisis del Rostro, Análisis de la Silueta (Body Shape), Estilo Personal, Terapia de Armario, con link alle ancore di Servicios (`#analisis-del-rostro`, `#analisis-de-la-silueta`, `#estilo-personal`, `#terapia-de-armario`).
- **Foto:** placeholder (rettangoli grigi con etichetta che descrive lo scatto), da creare più avanti.

## Struttura della pagina (ordine)

1. **Hero**: eyebrow "ARMOCROMÍA · ALICANTE", H1 "Armocromía: tu análisis de color personalizado", frase di entrata, CTA "Reserva tu armocromía" + "desde 79 €", foto placeholder (Barbara con i drapes sulla cliente).
2. **¿Qué es la armocromía?**: pelle, occhi e capelli letti insieme; le 4 caratteristiche (**subtono** cálido/frío/neutro, **valor** claro/oscuro, **intensidad** brillante/suave, **contraste** alto/medio/bajo); poi le **4 stagioni con 3 sottogruppi** e campioni di colore (indicativi, da sostituire con le palette di Barbara).
3. **Mi método** (cuore della pagina), passi *da confermare con Barbara*, basati sugli step della consulenza di Italian Image Institute:
   1. Antes de la sesión: indicazioni pratiche (senza trucco, capelli liberi, luce naturale; online: quali capi preparare).
   2. Escucha: cosa ti aspetti e cosa senti tuo.
   3. Análisis: con drapes professionali in presenza, o con capi del tuo armadio online.
   4. Tu estación y subgrupo: lettura combinata delle 4 caratteristiche.
   5. Beauty: trucco occhi e labbra, sottotono del fondotinta (rosado, amarillo o neutro), sopracciglia, colore dei capelli.
   6. Armario: neutri e base, *colores comodín*, gioielli e occhiali, tessuti e fantasie, abbinamenti.
   7. Tu informe y tu paleta.
   Riga di credenziale: "Formada en armocromía en Italian Image Institute de Milán".
4. **Presencial / Online**: due card affiancate con prezzo, durata, analisi, palette, informe e pulsante ("Reserva presencial", "Reserva online"). La differenza fisica/digitale della palette va scritta esplicitamente.
5. **Testimonios** (vicino al prezzo, per rassicurare).
6. **Preguntas frecuentes** (*da confermare con Barbara*): ¿Vengo sin maquillaje? ¿Cómo funciona la sesión online? ¿Qué me llevo? ¿Cuánto dura? ¿Y si me tiño el pelo? ¿Mi paleta cambia si me bronceo? ¿Cambia con los años? (risposta: si adatta).
7. **Servicios adicionales**: eyebrow "COMPLETA TU ANÁLISIS", titolo "Lleva tu armocromía más allá", intro "Tu paleta es el punto de partida. Combínala con estos servicios para construir una imagen completa y coherente." 4 card (foto placeholder 4:3, titolo, durata, testo breve, "Descubre más"). Proposta da confermare: riga verso il pack "Tu Mejor Versión".

   | Card | Durata | Testo breve |
   |---|---|---|
   | Análisis del Rostro | 1 hora | Maquillaje, cortes, peinados y accesorios que potencian tus rasgos naturales. |
   | Análisis de la Silueta (Body Shape) | 1 hora | Prendas y cortes que equilibran tus proporciones y realzan tu figura. |
   | Estilo Personal | 1 h 30 | Con el coaching definimos un estilo auténtico que refleja quién eres. |
   | Terapia de Armario | 1 h 30 | Qué conservar, qué renovar y qué incorporar según tus colores y tu silueta. |

8. **Joyas de tu estación**: i 4 collari dello shop (come la sezione Joyas in home), link a `#primavera`, `#verano`, `#otono`, `#invierno`.
9. **CTA finale** (`CTASection`) e contatto.

## Approcci visivi

- **A. Editoriale lineare:** sezioni una sotto l'altra come Servicios; stagioni in griglia 4×3 di card piccole su fondo neutro. Coerente e riusabile, ma senza un momento forte.
- **B. Stagioni come momento visivo (consigliata):** pagina sobria in teal, tranne la sezione stagioni: fascia a tutta larghezza, 4 colonne con un fondo tenue nel colore della stagione e i 3 sottogruppi con i campioni. Attenzione a scegliere 4 toni che non litighino con il teal (DESIGN.md: niente gradienti).
- **C. Guidata dal prezzo:** scartata, mette il prezzo prima del metodo, contro il percorso del target.

**Decisione:** creare due frame, A e B, poi scegliere.

## Prossimi passi

1. ~~Nel .pen (`barbarabacelle.pen`, pagina **Home**), creare accanto ai frame esistenti:~~ **Fatto (10 dicembre 2026)**: creati i frame "Armocromía - análisis de color (A)" e "(B)", stessa larghezza e stile di "Home Desktop" (Header, Footer, WhatsApp riusati con `ref`; componenti `Button Primary`, `Eyebrow`, `Service Card`, `Testimonial Card`, `Value Item` istanziati; nuovo componente `Foto Placeholder (etichetta)` in "Componentes" per le foto segnaposto). Contenuto identico, differenza solo nella sezione stagioni: griglia 4×3 (A) / fascia a tutta larghezza con fondo nel colore della stagione (B). I testi da confermare sono segnati con commenti sui frame.
2. ~~Scegliere A o B~~ **Fatto (10 dicembre 2026): scelta la variante B**, con le aggiunte richieste dal titolare: una foto segnaposto per ogni colonna-stagione nella fascia (in seguito il volto di una persona per ogni stazione cromatica) e la sezione "Mi método" rielaborata con elementi grafici (icona per ogni passo) più una **galleria/carousel** di foto della sessione (segnaposto con frecce e pallini).
3. ~~Sezione stagioni~~ **Scelta definitiva (10 dicembre 2026): impianto "Tab e scheda grande"** — tab pill Primavera / Verano / Otoño / Invierno sopra una scheda grande con foto a sinistra (volto della stagione) e i 3 sottogruppi con i campioni a destra, più pallini di navigazione. Il titolare ha scartato la fascia a colonne e le altre due alternative (card per stagione, ventaglio di campioni) presentate nel canvas. Da implementare come tab/carousel: una scheda per stagione, ognuna con la sua foto. Poi piano di implementazione (nuova voce in `PAGES` di `shared/routes.ts` ES e IT, componente pagina, testi in `es.ts`/`it.ts`, `<Seo>` e JSON-LD `Service`, link dalla card in home e dal blocco `#armocromia` in Servicios).

4. **Implementata (19 dicembre 2026)**: piano e decisioni in `odd/tasks/pagina-armocromia.md` (URL `/armocromia-analisis-de-color-alicante` e `/it/armocromia-analisi-del-colore-alicante`, metodo dal frame "Mi método · Variante timeline", galleria tolta, risposte FAQ 2-7 in bozza).

## Da confermare con Barbara

- Passi di "Mi método" e risposte delle FAQ.
- Se il report include trucco, capelli e accessori.
- Riga verso il pack "Tu Mejor Versión".
- Palette reali per i campioni di colore.
- Testimonianze specifiche sull'armocromia.
