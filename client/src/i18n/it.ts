// Testi del sito in italiano, tradotti da es.ts e revisionati (27 novembre 2026).
// Deve avere la stessa forma di es.ts (lo controlla TypeScript).
import type { Dict } from "./index";

export const it: Dict = {
  logoAlt: "Barbara Bacelle — Consulenza d'Immagine Personale",

  nav: {
    label: "Navigazione principale",
    goHome: "Vai alla home",
    openMenu: "Apri il menu",
    closeMenu: "Chiudi il menu",
    home: "Home",
    servicios: "Servizi",
    sobreMi: "Chi sono",
    shop: "Shop",
    contacto: "Contatti",
    masterclass: "Masterclass",
    reserva: "Prenota la tua consulenza",
    language: "Lingua",
  },

  footer: {
    tagline: "Consulenza d'immagine personale ad Alicante. Online e in presenza.",
    contacto: "Contatti",
    place: "Alicante · Online",
    follow: "Seguimi",
    legalNav: "Informazioni legali",
  },

  legalLinks: {
    avisoLegal: "Note legali",
    privacidad: "Privacy",
    cookies: "Cookie",
  },

  whatsapp: "Scrivimi su WhatsApp",

  cta: {
    title: "Iniziamo a costruire un'immagine che ti rappresenti?",
    text: "Prenota una prima consulenza e insieme definiamo il punto di partenza migliore per te.",
    button: "Voglio prenotare la mia consulenza",
  },

  form: {
    honeypot: "Non compilare",
    nombre: "Nome",
    nombrePh: "Il tuo nome",
    email: "Email",
    emailPh: "tu@email.com",
    ciudad: "Città",
    ciudadPh: "La tua città",
    telefono: "Telefono",
    telefonoPh: "+39 300 000 0000",
    opcional: "(facoltativo)",
    sending: "Invio in corso…",
    privacyAccept: "Ho letto e accetto l'",
    privacyLink: "informativa sulla privacy",
    privacyInfo: (titular: string, finalidad: string) =>
      `Titolare: ${titular}. Finalità: ${finalidad}. Base giuridica: il tuo consenso. Diritti: accesso, rettifica, cancellazione e altri, come spiegato nell'informativa sulla privacy.`,
  },

  masterclass: {
    seo: {
      title: "Masterclass gratuita di stile personale | Barbara Bacelle",
      description:
        "Masterclass gratuita di stile personale: armocromia, silhouette e armadio per costruire un'immagine che ti rappresenti. Iscriviti senza impegno.",
    },
    hero: {
      eyebrow: "Masterclass gratuita",
      titleBefore: "Masterclass di",
      titleScript: "stile personale",
      text: "Una sessione gratuita per capire quali colori, forme e capi ti valorizzano, e iniziare a vestirti partendo da chi sei e non da quello che va di moda.",
      cta: "Voglio iscrivermi",
    },
    aprenderas: {
      eyebrow: "Cosa imparerai",
      title: "Le chiavi per costruire un'immagine che ti rappresenti",
      items: [
        { title: "Armocromia", text: "Qual è la tua stagione di colore e perché certi colori ti illuminano il viso mentre altri lo spengono." },
        { title: "La tua silhouette", text: "Come riconoscere le tue proporzioni e scegliere capi che le accompagnino, senza nasconderti." },
        { title: "Il tuo armadio", text: "Perché hai l'armadio pieno e niente da metterti, e come iniziare a riordinarlo con criterio." },
        { title: "Il tuo stile", text: "Come tradurre la tua personalità in un modo di vestire riconoscibile e comodo." },
      ],
    },
    paraQuien: {
      eyebrow: "Per chi è",
      title: "Questa masterclass è per te se…",
      items: [
        "Compri vestiti che poi non metti.",
        "Non sai quali colori ti valorizzano davvero.",
        "Ti vesti sempre allo stesso modo perché il resto non ti convince.",
        "Vuoi curare la tua immagine senza spendere di più, comprando meglio.",
      ],
    },
    comoFunciona: {
      eyebrow: "Come funziona",
      title: "Tre passi, senza impegno",
      items: [
        { title: "Ti iscrivi", text: "Mi lasci il tuo nome e la tua email nel modulo qui sotto." },
        { title: "Ti scrivo", text: "Ricevi una mia email con l'accesso alla masterclass." },
        { title: "Restiamo in contatto", text: "Ogni tanto ti mando consigli di armocromia, stile e silhouette. Puoi annullare l'iscrizione quando vuoi." },
      ],
    },
    form: {
      eyebrow: "Iscrizione",
      title: "Iscriviti gratis",
      text: "Lasciami i tuoi dati e ti scrivo personalmente. Senza costi e senza impegno.",
      finalidad: "inviarti la masterclass e comunicazioni su immagine e stile",
      submit: "Voglio iscrivermi",
      error: "Non è stato possibile inviare. Riprova tra qualche minuto.",
      thanksTitle: "Grazie!",
      thanksText: "Ho ricevuto la tua richiesta. Ti scrivo personalmente molto presto con l'accesso alla masterclass.",
    },
  },

  cookieBanner: {
    ariaLabel: "Avviso sui cookie",
    textBefore:
      "Barbara Bacelle, titolare di questo sito, vorrebbe usare cookie di analisi di terze parti (Google Analytics, di Google) per sapere quante persone lo visitano e quali pagine vedono, così da migliorarlo. Vengono installati solo se li accetti. Puoi cambiare la tua scelta in qualsiasi momento nella ",
    link: "Cookie policy",
    textAfter: ".",
    accept: "ACCETTA",
    reject: "RIFIUTA",
  },

  legalPage: {
    eyebrow: "Informazioni legali",
    updated: "Ultimo aggiornamento:",
    courtesyNote:
      "Traduzione di cortesia. Il testo di riferimento è la versione in spagnolo: in caso di discrepanza prevale la versione spagnola.",
  },

  notFound: {
    title: "Pagina non trovata | Barbara Bacelle",
    description:
      "La pagina che cerchi non esiste o ha cambiato indirizzo. Torna alla home per scoprire la consulenza d'immagine di Barbara Bacelle ad Alicante.",
    heading: "Pagina non trovata",
    line1: "Ci dispiace, la pagina che cerchi non esiste.",
    line2: "Potrebbe essere stata spostata o eliminata.",
    back: "Torna alla home",
  },

  schema: {
    jobTitle: "Consulente d'immagine personale",
    businessDescription:
      "Consulenza d'immagine personale ad Alicante: armocromia, stile personale, analisi del viso e della silhouette, terapia dell'armadio e personal shopper.",
    serviceType: "Consulenza d'immagine personale",
  },

  home: {
    seo: {
      title: "Barbara Bacelle | Consulente d'Immagine ad Alicante",
      description:
        "Consulenza d'immagine ad Alicante e online. Ti aiuto a scoprire il tuo stile autentico con armocromia, analisi della figura e un percorso su misura.",
    },
    hero: {
      eyebrow: "Consulente d'Immagine Personale",
      titleBefore: "La tua immagine esteriore è lo specchio della tua interiorità;",
      titleScript: "lascia che parli con autenticità.",
      text: "Accompagno le donne che vogliono piacersi, sentirsi sicure e mostrarsi con autenticità, unendo immagine, atteggiamento e stile personale.",
      ctaPrimary: "Prenota la prima consulenza",
      ctaSecondary: "Scopri i servizi",
      imgAlt: "Barbara Bacelle durante una consulenza d'immagine personale",
    },
    unica: {
      imgAlt: "Sessione di consulenza d'immagine personale",
      eyebrow: "Il mio approccio",
      title: "Cosa rende unica la mia consulenza",
      p1: "Il mio approccio non è convenzionale: unisco la consulenza d'immagine consapevole a un tocco professionale da parrucchiera, per un'esperienza completa che valorizza la tua autenticità e la tua sicurezza.",
      p2: "Ogni sessione lavora sul tuo stile, sui tuoi colori e sulla tua silhouette, perché la tua immagine esteriore rifletta la tua fiducia e trasmetta coerenza e professionalità, nella vita personale come in quella professionale.",
    },
    valores: {
      eyebrow: "Valori",
      title: "Più che una consulente, un'alleata",
      text: "Ogni percorso si adatta alla tua storia, ai tuoi obiettivi e ai tuoi tempi.",
      items: [
        { title: "Vicinanza", text: "Ti accompagno con ascolto ed empatia, senza giudizi." },
        { title: "Fiducia", text: "Creiamo uno spazio sicuro in cui esplorare la tua immagine con serenità." },
        { title: "Personalizzazione", text: "Non uso formule standard: ogni percorso è pensato per te." },
        { title: "Esclusività", text: "Attenzione dedicata e posti limitati per curare la qualità del percorso." },
      ],
    },
    servicios: {
      eyebrow: "Servizi",
      title: "Trova il servizio più adatto a te",
      text: "Ogni servizio è pensato per accompagnarti nel tuo percorso di trasformazione, dalla prima consulenza al risultato finale.",
      more: "Scopri di più",
      moreAria: (title: string) => `Scopri di più su ${title}`,
      all: "Scopri tutti i pacchetti e le esperienze",
      cards: {
        armocromia: {
          title: "Armocromia",
          alt: "Sessione di armocromia con analisi del colore personalizzata",
          text: "Scopriremo la tua palette di colori unica analizzando sottotono, intensità e contrasto, per individuare i colori che si armonizzano meglio con la tua pelle, i tuoi occhi e i tuoi capelli. Alla fine della sessione riceverai la tua palette personalizzata.",
        },
        "estilo-personal": {
          title: "Stile Personale",
          alt: "Sessione di stile personale con coaching d'immagine",
          text: "Individuiamo i tuoi valori e l'immagine che vuoi trasmettere, con l'aiuto del coaching, per definire uno stile autentico che rifletta chi sei e come vuoi mostrarti al mondo.",
        },
        "analisis-del-rostro": {
          title: "Analisi del Viso",
          alt: "Analisi del viso per trucco e acconciature",
          text: "Analizziamo i tratti, la forma e le proporzioni del tuo viso per individuare il trucco, i tagli, le acconciature e gli accessori che ti valorizzano di più.",
        },
        "analisis-de-la-silueta": {
          title: "Analisi della Silhouette",
          alt: "Analisi della silhouette davanti allo specchio",
          text: "Analizziamo la forma del tuo corpo e capiamo come bilanciare visivamente le tue proporzioni. Imparerai a scegliere capi e modelli che valorizzano la tua figura.",
        },
        "terapia-de-armario": {
          title: "Terapia dell'Armadio",
          alt: "Terapia dell'armadio personalizzata",
          text: "Riscopri il tuo armadio e impara a sfruttarlo al meglio: cosa tenere, cosa rinnovare e cosa aggiungere in base al tuo stile, ai tuoi colori e alla tua silhouette. Perché non ti servono più vestiti, ma un armadio che parli di te.",
        },
        "personal-shopper": {
          title: "Personal Shopper in Presenza",
          alt: "Personal shopper in presenza in boutique",
          text: "Ti accompagno a scegliere i capi più adatti al tuo stile, alla tua morfologia e al tuo budget. Un'esperienza di shopping guidata ed efficiente. È necessaria una consulenza preliminare.",
        },
      },
    },
    joyas: {
      eyebrow: "Gioielli di armocromia",
      title: "La tua palette, in un gioiello",
      text: "Collane fatte a mano con i sette colori di ogni stagione. Il modo più semplice per portare la tua armocromia con te ogni giorno.",
      season: (name: string) => `Stagione ${name}`,
      more: "Vedi la collana",
      all: "Vedi tutti i gioielli",
    },
    testimonios: {
      eyebrow: "Testimonianze",
      title: "Cosa dicono le mie clienti",
      items: [
        { quote: "C'è stato un prima e un dopo. Non ho cambiato solo il mio modo di vestire: ora mi sento più sicura ogni giorno.", name: "Laura García" },
        { quote: "Dalla prima sessione mi sono sentita ascoltata. Il pacchetto Stile Consapevole mi ha aiutata a mettere ordine nel mio armadio e nella mia immagine.", name: "María Rodríguez" },
        { quote: "Professionale e alla mano. Oggi scelgo i miei look con più criterio e sicurezza, senza complicarmi la vita.", name: "Ana Martínez" },
      ],
    },
    contacto: {
      eyebrow: "Contatti",
      title: "Raccontami di cosa hai bisogno e ti aiuto a scegliere il punto di partenza migliore",
      text: "Ti risponderò personalmente per orientarti in base ai tuoi obiettivi e al tuo momento.",
      place: "Online e in presenza ad Alicante",
      thanksTitle: "Grazie per avermi scritto!",
      thanksText: "Ho ricevuto la tua richiesta e ti risponderò personalmente molto presto.",
      mensaje: "Messaggio",
      mensajePh: "Raccontami cosa vorresti migliorare o ottenere con la tua immagine…",
      finalidad: "rispondere alla tua richiesta di informazioni",
      error:
        "Non è stato possibile inviare la tua richiesta. Riprova tra qualche minuto oppure scrivimi a hola@barbarabacelle.es.",
      submit: "Invia la mia richiesta",
    },
  },

  servicios: {
    seo: {
      title: "Servizi di Consulenza d'Immagine ad Alicante | Barbara Bacelle",
      description:
        "Consulenza d'immagine personale ad Alicante e online: armocromia, stile personale, analisi del viso e della silhouette, armadio e personal shopper.",
    },
    hero: {
      eyebrow: "Servizi",
      titleBefore: "Trova il servizio",
      titleScript: "più adatto a te",
      text: "Ogni servizio è pensato per accompagnarti nel tuo percorso di trasformazione, dalla prima consulenza al risultato finale.",
      cta: "Prenota una consulenza",
      imgAlt: "Sessione di consulenza d'immagine personale",
    },
    labels: { modalidad: "Modalità", duracion: "Durata", incluye: "Include" },
    aLaCarta: {
      eyebrow: "À la Carte",
      title: "I miei Servizi à la Carte",
      text: "Servizi singoli pensati per lavorare su un aspetto specifico della tua immagine personale. Sei tu a scegliere da dove iniziare.",
    },
    packs: {
      eyebrow: "Pacchetti ed esperienze",
      title: "Percorsi completi per la tua trasformazione",
      cta: "Prenota una consulenza",
    },
    items: {
      armocromia: {
        title: "Armocromia",
        alt: "Sessione di armocromia con analisi del colore personalizzata",
        modalidad: "In presenza e online",
        duracion: "1 sessione di un'ora e mezza + report e palette di colori",
        text: "Insieme scopriremo la tua palette di colori unica analizzando sottotono, intensità e contrasto, per individuare i colori che si armonizzano meglio con la tua pelle, i tuoi occhi e i tuoi capelli. Conoscere i tuoi colori amici ti permette di valorizzare il tuo stile, trasmettere sicurezza e fare scelte di guardaroba più azzeccate. Alla fine della sessione riceverai la tua palette personalizzata, una guida pratica per esaltare la tua bellezza naturale, risparmiare tempo e denaro e sentirti autentica in ogni occasione.",
      },
      "estilo-personal": {
        title: "Stile Personale",
        alt: "Sessione di stile personale con coaching d'immagine",
        modalidad: "In presenza e online",
        duracion: "Una sessione di un'ora e mezza",
        text: "Individuiamo i tuoi valori e l'immagine che vuoi trasmettere, con l'aiuto del coaching. Lavoriamo insieme per definire uno stile autentico che rifletta chi sei e come vuoi mostrarti al mondo.",
      },
      "analisis-del-rostro": {
        title: "Analisi del Viso",
        alt: "Analisi del viso per trucco e acconciature",
        modalidad: "In presenza e online",
        duracion: "Una sessione di un'ora",
        text: "Analizziamo i tratti, la forma e le proporzioni del tuo viso per individuare il trucco, i tagli, le acconciature e gli accessori che ti valorizzano di più. Scopri come esaltare i tuoi lineamenti naturali.",
      },
      "analisis-de-la-silueta": {
        title: "Analisi della Silhouette",
        subtitle: "Body Shape",
        alt: "Analisi della silhouette davanti allo specchio",
        modalidad: "In presenza e online",
        duracion: "Una sessione di un'ora",
        text: "Analizziamo la forma del tuo corpo e capiamo come bilanciare visivamente le tue proporzioni. Imparerai a scegliere capi e modelli che valorizzano la tua figura e ti fanno sentire sicura.",
      },
      "terapia-de-armario": {
        title: "Terapia dell'Armadio",
        alt: "Terapia dell'armadio personalizzata",
        modalidad: "In presenza e online",
        duracion: "Una sessione di un'ora e mezza",
        text: "Riscopri il tuo armadio e impara a sfruttarlo al meglio. Analizzeremo insieme i tuoi capi per capire cosa tenere, cosa rinnovare e cosa ti serve aggiungere in base al tuo stile, ai tuoi colori e alla tua silhouette. Imparerai a organizzare l'armadio, creare nuovi abbinamenti e fare acquisti in modo più consapevole, con guide pratiche e consigli personalizzati. Perché non ti servono più vestiti, ma un armadio che parli di te.",
      },
      "personal-shopper": {
        title: "Personal Shopper in Presenza",
        alt: "Personal shopper in presenza in boutique",
        modalidad: "Online o in presenza",
        text: "Ti accompagno a scegliere i capi più adatti al tuo stile, alla tua morfologia e al tuo budget. Un'esperienza di shopping guidata ed efficiente per costruire un guardaroba con uno scopo. È necessaria una consulenza preliminare.",
      },
      "tu-mejor-version": {
        title: "La Tua Versione Migliore",
        alt: "Esperienza La Tua Versione Migliore",
        modalidad: "Online o in presenza",
        duracion: "3 sessioni",
        incluye: "Dossier personalizzato",
        text: "Un viaggio per ritrovare te stessa, scoprire la tua essenza e valorizzare la tua bellezza naturale. Attraverso il coaching di stile, il Face Shape, il Body Shape e l'armocromia, scopriremo i tagli, le acconciature, gli accessori, i capi e i colori che si armonizzano meglio con te. Un'esperienza per acquistare sicurezza, esaltare ciò che ti rende unica ed esprimere la tua personalità attraverso la tua immagine. Al termine riceverai una guida personalizzata con consigli pratici per la vita di tutti i giorni.",
      },
      "tu-imagen-tu-marca": {
        title: "La tua immagine, il tuo brand",
        alt: "Coaching d'immagine professionale: La tua immagine, il tuo brand",
        modalidad: "Online o in presenza",
        duracion: "3 sessioni",
        incluye: "Dossier personalizzato",
        text: "La tua immagine parla di te prima ancora che tu dica una parola. Scopri come valorizzarla per trasmettere sicurezza, autenticità e professionalità. Attraverso il coaching di stile, il Face Shape, il Body Shape e l'armocromia, troveremo i tagli, le acconciature, gli accessori, i capi e i colori che riflettono meglio la tua personalità e i tuoi obiettivi professionali. Un'esperienza per trasmettere fiducia, far emergere la tua essenza e trasformare la tua immagine nel tuo miglior biglietto da visita. Al termine riceverai una guida personalizzata con consigli pratici per la tua quotidianità professionale.",
      },
      "tu-armario-ideal": {
        title: "Il Tuo Armadio Ideale",
        alt: "Esperienza Il Tuo Armadio Ideale",
        modalidad: "In presenza",
        duracion: "1 sessione di 4 ore in presenza",
        incluye: "Lookbook personalizzato",
        text: "Scopriamo il tuo stile e la tua morfologia, individuiamo il tuo sottotono caldo o freddo e facciamo una terapia dell'armadio di 4 ore in presenza. Lavoriamo anche sull'organizzazione personalizzata del tuo armadio, sulla creazione di look con i tuoi capi, su un lookbook esclusivo e su un report con consigli per la vita di tutti i giorni.",
      },
      eventos: {
        title: "Consulenza d'Immagine per Eventi",
        alt: "Consulenza d'immagine per eventi",
        modalidad: "In presenza",
        duracion: "1 sessione di 2 ore",
        text: "Lavoriamo sullo stile personale per l'evento, sul body shape per definire il tipo di abito, sul face shape per acconciature e accessori, sull'armocromia per trovare i toni del tuo look ideale e sul dress code in base al livello di formalità. Come servizi facoltativi puoi aggiungere parrucchiera e trucco il giorno dell'evento, oltre al personal shopper per trovare il tuo look ideale.",
      },
      "bridal-experience": {
        title: "Bridal Experience",
        alt: "Bridal Experience per spose",
        modalidad: "In presenza",
        duracion: "4 sessioni",
        text: "Lavoriamo su autostima e benessere emotivo, sullo stile personale per il tuo matrimonio, sulla morfologia per abiti e tagli, sul visagismo per colori e forme e sull'armocromia per il grande giorno. Come servizi facoltativi puoi aggiungere parrucchiera e trucco il giorno del matrimonio, oltre al personal shopper per trovare il tuo abito ideale.",
      },
    },
    regala: {
      imgAlt: "Gift card di consulenza d'immagine",
      eyebrow: "Esperienza",
      title: "Regala un'Esperienza",
      subtitle: "Gift card di consulenza d'immagine",
      text: "Regala qualcosa di davvero speciale: una gift card di consulenza d'immagine perché una persona cara possa sentirsi sicura, autentica e piena di benessere. È un'esperienza personalizzata in cui, con cura e professionalità, la accompagniamo a scoprire il suo stile unico, rafforzare la sua sicurezza e connettersi con la sua bellezza interiore ed esteriore. Un regalo pieno di significato, che ispira e dà forza.",
      cta: "Regala ora",
    },
    party: {
      eyebrow: "Experience",
      title: "Armonía Party",
      subtitle: "Un'esperienza di gruppo per festeggiare",
      text: "Festeggia il tuo evento in modo unico e divertente con un'esperienza di bellezza personalizzata per te e le tue amiche. Durante la sessione facciamo un'analisi del colore e del trucco su misura per ogni partecipante, così che tutte scoprano la loro palette migliore e siano radiose. Vi godrete un'atmosfera informale e divertente, con un piccolo aperitivo e momenti per imparare qualcosa su stile, immagine e cura di sé. Perché regalare fiducia e benessere è il regalo più bello che tu possa fare.",
      cta: "Prenota la tua esperienza",
      imgAlt: "Armonía Party: esperienza di gruppo di analisi del colore",
    },
  },

  sobreMi: {
    seo: {
      title: "Barbara Bacelle | Consulente d'Immagine Personale ad Alicante",
      description:
        "Conosci Barbara Bacelle, consulente d'immagine consapevole ad Alicante con 20 anni di esperienza. Ti accompagno a scoprire il tuo stile unico e autentico.",
    },
    hero: {
      eyebrow: "Chi sono",
      titleBefore: "Sono Barbara Bacelle,",
      titleScript: "consulente d'immagine consapevole",
      text: "Italiana di origine, vivo e lavoro ad Alicante. Accompagno le donne a scoprire la loro versione migliore attraverso l'immagine personale.",
      imgAlt: "Barbara Bacelle, consulente d'immagine consapevole",
    },
    bio: {
      imgAlt: "Sessione di armocromia con analisi del colore personalizzata",
      eyebrow: "La mia storia",
      title: "Oltre 20 anni di passione per la bellezza",
      paragraphs: [
        "Sono Barbara, consulente d'immagine consapevole, italiana di nascita, con 20 anni di esperienza nel settore della bellezza e dell'acconciatura e 6 anni dedicati in modo specifico alla consulenza d'immagine consapevole. La mia formazione all'Italian Image Institute di Milano e la mia specializzazione mi permettono di unire analisi del colore, dello stile e della silhouette per offrire una consulenza personalizzata che aiuta ogni persona a scoprire e valorizzare la propria immagine unica.",
        "Il mio approccio va oltre l'apparenza: lavoro partendo dal benessere interiore per arrivare all'immagine esteriore, integrando tecniche di conoscenza di sé, coaching d'immagine e un accompagnamento vicino e personale. Credo profondamente che la vera immagine nasca dall'equilibrio tra corpo e mente, e che trasmettere fiducia e autenticità sia la base di una presenza solida e coerente.",
        "Se cerchi una consulenza d'immagine per valorizzare la tua immagine personale, aumentare la tua sicurezza o mostrare la tua versione migliore, troverai in me uno spazio professionale e accogliente. Ti accompagno in tutto il percorso, dall'analisi del colore e dall'armocromia fino allo sviluppo dello stile, della silhouette e della conoscenza di te.",
      ],
      stats: [
        { value: "+20", label: "anni di esperienza" },
        { value: "+500", label: "clienti soddisfatte" },
      ],
    },
    cta: "Prenota una prima consulenza e scopriamo insieme come iniziare questo percorso.",
  },

  // Testi dello shop tradotti il 6 dicembre 2026, non ancora revisionati.
  youtube: {
    note: "Premendo play, il video viene caricato da YouTube.",
    noteLink: "Maggiori informazioni",
  },

  shop: {
    seo: {
      title: "Gioielli di armocromia | Shop Barbara Bacelle",
      description:
        "Collane e bracciali con i colori della tua stagione di armocromia: primavera, estate, autunno e inverno. Ogni gioiello arriva con la sua scheda colori.",
    },
    hero: {
      eyebrow: "Gioielli di armocromia",
      title: "Gioielli che parlano",
      script: "la lingua del tuo colore.",
      text: "Collane e bracciali creati per ogni stagione dell'armocromia. Scegli la palette che illumina il tuo viso e portala con te ogni giorno.",
      cta: "Scopri i gioielli",
      quiz: "Qual è la tua stagione?",
      imgAlt: "Collane di armocromia con cristalli colorati su un espositore in legno",
    },
    historia: {
      eyebrow: "La storia",
      title: "Un colore vicino al viso cambia tutto",
      paragraphs: [
        "In ogni sessione di armocromia vedo la stessa cosa: quando un colore è in armonia con la tua pelle, i tuoi occhi e i tuoi capelli, il viso si illumina e lo sguardo si accende. Con il colore sbagliato succede esattamente il contrario.",
        "Così sono nati questi gioielli. Una collana o un bracciale sono ciò che porti più vicino al viso e alle mani: il modo più semplice per avere la tua palette con te ogni giorno, anche con i vestiti che hai già.",
        "Ogni pezzo è pensato per una delle quattro stagioni e riunisce i toni che la rappresentano meglio. Non è un gioiello qualsiasi: è la tua palette, in piccolo.",
      ],
      firma: "Barbara",
      video: {
        title: "Gioielli di armocromia fatti a mano: la tua luce, in piccolo",
        play: "Riproduci il video: Gioielli di armocromia fatti a mano (1 minuto, in spagnolo)",
      },
    },
    ficha: {
      eyebrow: "La scheda del tuo gioiello",
      title: "Ogni gioiello arriva con la sua scheda Espacio de Estilo",
      text: "La tua collana o il tuo bracciale viaggia con un cartoncino firmato da Espacio de Estilo by Barbara Bacelle. Ci trovi la tua stagione, i sette colori della sua palette e ciò che trasmettono: una piccola guida per abbinare il gioiello a ciò che hai già nell'armadio.",
      items: ["La tua stagione di armocromia", "I sette colori della tua palette", "Ciò che trasmettono i tuoi colori"],
      kicker: "Gioielli di armocromia",
      imgAlt: "Schede colore delle quattro stagioni di armocromia",
    },
    catalogo: {
      eyebrow: "I gioielli",
      title: "Scegli la tua stagione",
      text: "Ogni stagione riunisce i colori in armonia con un tipo di bellezza. Cerca la tua e scopri il suo set, la sua collana e il suo bracciale.",
      empty: "I gioielli saranno disponibili molto presto.",
    },
    seasons: {
      primavera: {
        name: "Primavera",
        title: "Stagione primavera",
        text: "Colori caldi, luminosi e vivaci che trasmettono freschezza e vitalità.",
      },
      verano: {
        name: "Estate",
        title: "Stagione estate",
        text: "Colori freddi, morbidi e delicati che trasmettono armonia, serenità ed eleganza.",
      },
      otono: {
        name: "Autunno",
        title: "Stagione autunno",
        text: "Colori caldi, profondi e terrosi che trasmettono naturalezza, calore e raffinatezza.",
      },
      invierno: {
        name: "Inverno",
        title: "Stagione inverno",
        text: "Colori freddi, intensi e definiti che esaltano la tua personalità e la tua raffinatezza.",
      },
    },
    sections: {
      conjunto: "Collana + bracciale",
      collar: "Collana",
      pulsera: "Bracciale",
    },
    add: "Aggiungi al carrello",
    addAria: (name: string) => `Aggiungi ${name} al carrello`,
    added: (name: string) => `${name} è nel tuo carrello.`,
    viewCart: "Vedi carrello",
    cart: {
      button: (count: number) => `Il tuo carrello (${count})`,
      goShop: "Il tuo carrello è vuoto: vai allo shop",
      title: "Il tuo carrello",
      close: "Chiudi il carrello",
      empty: "Il tuo carrello è vuoto.",
      season: (season: string) => `Stagione ${season.toLowerCase()}`,
      qtyLabel: "Quantità",
      less: (name: string) => `Togli uno: ${name}`,
      more: (name: string) => `Aggiungi uno: ${name}`,
      remove: (name: string) => `Rimuovi ${name} dal carrello`,
      subtotal: "Subtotale",
      delivery: "Consegna",
      free: "Gratis",
      pickupNote: "Ti scrivo quando il tuo ordine è pronto per il ritiro.",
      shipping: "Spedizione",
      total: "Totale",
      checkout: "Procedi all'acquisto",
      promoNote: "Hai un codice sconto? Potrai inserirlo nella pagina di pagamento.",
      redirecting: "Reindirizzamento al pagamento…",
      continue: "Continua lo shopping",
      error: "Non è stato possibile avviare il pagamento. Riprova o scrivimi su WhatsApp.",
      notConfigured: "Il negozio online sarà disponibile molto presto. Nel frattempo, scrivimi su WhatsApp per il tuo ordine.",
    },
    order: {
      success: "Grazie per il tuo acquisto! Riceverai la conferma dell'ordine via email.",
      cancelled: "Il pagamento non è stato completato. Il tuo carrello è ancora qui.",
    },
    otros: {
      eyebrow: "Shop",
      title: "Altri prodotti",
    },
    tuEstacion: {
      title: "Non conosci ancora la tua stagione?",
      text: "Fai il test del colore in due minuti oppure, se preferisci una risposta precisa, prenota la tua sessione di armocromia con me.",
      quiz: "Scopri la tua stagione",
      armocromia: "Prenota la tua armocromia",
    },
  },
  shopGracias: {
    seo: {
      title: "Grazie per il tuo acquisto | Shop Barbara Bacelle",
      description:
        "Il tuo ordine di gioielli di armocromia è confermato. Riceverai il riepilogo via email e ti avviserò quando il tuo gioiello partirà.",
    },
    hero: {
      title: "Grazie per il tuo acquisto",
      script: "il tuo colore è già in viaggio.",
      text: "Ho ricevuto il tuo ordine. Tra pochi minuti ti arriverà un'email con il riepilogo e la ricevuta di pagamento. Ti scriverò quando il tuo gioiello partirà.",
      spam: "Controlla anche la cartella spam o promozioni.",
      imgAlt: "Quattro bracciali di armocromia su marmo bianco",
    },
    video: {
      eyebrow: "Un messaggio per te",
      title: "Grazie di cuore",
      text: "Ti racconto come nasce ogni pezzo e come abbinarlo a quello che hai già nell'armadio per valorizzare al massimo la tua palette.",
      videoTitle: "Grazie di cuore | Gioielli di armocromia fatti a mano",
      play: "Riproduci il video: Grazie di cuore",
    },
    pasos: {
      eyebrow: "Prossimi passi",
      title: "E adesso?",
      items: [
        { title: "Conferma", text: "Ricevi via email il riepilogo dell'ordine e la ricevuta di pagamento." },
        { title: "Preparo il tuo gioiello", text: "Controllo e confeziono ogni pezzo a mano, con i colori della tua stagione." },
        { title: "Spedizione", text: "Quando parte, ti scrivo con i dati della spedizione per poterla seguire." },
      ],
    },
    paleta: {
      eyebrow: "Completa la tua palette",
      title: "Collana e bracciale, meglio insieme",
      text: "Ogni stagione ha il suo set. Scopri il pezzo che ti manca per avere la tua palette completa.",
      tileAria: (season: string) => `Gioielli della stagione ${season}`,
      tileAlt: (season: string) => `Collana e bracciale della palette ${season}`,
      shop: "Torna allo shop",
      armocromia: "Prenota la tua armocromia",
    },
  },

  armocromia: {
    seo: {
      title: "Armocromia ad Alicante: analisi del colore | Barbara Bacelle",
      description:
        "Analisi del colore personalizzata ad Alicante o online: scopri la tua stagione e la tua palette con un report completo. In presenza 99 €, online 79 €.",
    },
    breadcrumb: "Armocromia",
    hero: {
      eyebrow: "Armocromia · Alicante",
      title: "Armocromia: la tua analisi del colore personalizzata",
      script: "i tuoi colori, la tua luce",
      text: "Leggiamo insieme la tua pelle, i tuoi occhi e i tuoi capelli per scoprire la palette che ti appartiene. In presenza ad Alicante oppure online, con un report completo per vestirti e truccarti con sicurezza.",
      cta: "Prenota la tua armocromia",
      price: "da 79 €",
      imgAlt: "Barbara Bacelle, consulenza d'immagine consapevole",
    },
    queEs: {
      eyebrow: "La base del colore personale",
      title: "Che cos'è l'armocromia?",
      text: "È l'analisi del tuo colore naturale: pelle, occhi e capelli si leggono insieme per capire quali colori ti illuminano e quali ti spengono. Non è una moda, è un metodo: lo stesso che seguiamo noi consulenti d'immagine formate all'Italian Image Institute.",
      items: [
        { title: "Sottotono", text: "Caldo, freddo o neutro: la temperatura della tua pelle. È la prima cosa che si legge." },
        { title: "Valore", text: "Chiaro o scuro: quanta luce riflette il tuo colore naturale." },
        { title: "Intensità", text: "Brillante o morbido: quanto è vivo o spento il tuo colore." },
        { title: "Contrasto", text: "Alto, medio o basso: la distanza tra la tua pelle, i tuoi occhi e i tuoi capelli." },
      ],
    },
    estaciones: {
      eyebrow: "La tua palette personale",
      title: "Le 4 stagioni e i loro 3 sottogruppi",
      text: "La tua stagione è il punto di partenza; il sottogruppo la affina. Esplora le stagioni: nella sessione costruiamo la tua palette esatta.",
      tabsLabel: "Stagioni dell'armocromia",
      dotLabel: (name: string) => `Vedi la stagione ${name}`,
      photoAlt: (name: string) => `Ritratto di una donna della stagione ${name} in armocromia`,
      swatchesLabel: (name: string) => `Colori indicativi della stagione ${name}`,
      seasons: {
        primavera: {
          name: "Primavera",
          claim: "Luce calda e fresca: colori chiari e luminosi.",
          subgroups: [
            { name: "Light", gloss: "(chiara)" },
            { name: "Warm", gloss: "(calda)" },
            { name: "Bright", gloss: "(brillante)" },
          ],
        },
        verano: {
          name: "Estate",
          claim: "Luce fredda e delicata: colori morbidi, freschi e polverosi.",
          subgroups: [
            { name: "Light", gloss: "(chiara)" },
            { name: "Cool", gloss: "(fredda)" },
            { name: "Soft", gloss: "(morbida)" },
          ],
        },
        otono: {
          name: "Autunno",
          claim: "Calore profondo: colori ricchi, terrosi e dorati.",
          subgroups: [
            { name: "Soft", gloss: "(morbida)" },
            { name: "Warm", gloss: "(calda)" },
            { name: "Deep", gloss: "(intensa/scura)" },
          ],
        },
        invierno: {
          name: "Inverno",
          claim: "Contrasto e nitidezza: colori freddi, intensi e brillanti.",
          subgroups: [
            { name: "Deep", gloss: "(intensa/scura)" },
            { name: "Cool", gloss: "(fredda)" },
            { name: "Bright", gloss: "(brillante)" },
          ],
        },
      },
    },
    metodo: {
      eyebrow: "Il mio metodo",
      title: "Come lavoriamo, passo dopo passo",
      text: "Due modalità con la stessa cura: ci vediamo ad Alicante o in videochiamata. Cambiano alcuni passi, quello che porti a casa e il prezzo.",
      credential: "Formata in armocromia all'Italian Image Institute di Milano",
      switchLabel: "Modalità della sessione",
      step: "Passo",
      modalidades: {
        presencial: {
          switch: "In presenza",
          eyebrow: "In presenza · Alicante",
          title: "Di persona, ad Alicante",
          text: "Ci vediamo ad Alicante, alla luce naturale, con i miei drappi professionali, la cornice di colorimetria e le sagome di occhiali e scollature.",
          priceLabel: "Sessione · 1 h 30",
          price: "99 €",
          priceNote: "Palette fisica e report completo",
          cta: "Prenota in presenza",
        },
        online: {
          switch: "Online",
          eyebrow: "Online · Videochiamata",
          title: "Da casa tua, in videochiamata",
          text: "Lavoriamo con i capi colorati che hai già nel tuo armadio, davanti a una finestra con una buona luce. Ovunque tu sia.",
          priceLabel: "Sessione · 1 h 30",
          price: "79 €",
          priceNote: "Palette digitale e report completo",
          cta: "Prenota online",
        },
      },
      steps: [
        {
          title: "Prima della sessione",
          presencial: "Ti mando indicazioni semplici: venire senza trucco, con i capelli sciolti e con il tempo per goderti la sessione.",
          online: "Ti mando cosa preparare: capi di colori diversi, una finestra con luce naturale e il telefono o il computer all'altezza del viso.",
        },
        {
          title: "Ascolto",
          presencial: "Partiamo da te: cosa ti aspetti dalla sessione e quali colori senti tuoi oggi.",
          online: "Partiamo da te, faccia a faccia in videochiamata: cosa ti aspetti dalla sessione e quali colori senti tuoi oggi.",
        },
        {
          title: "Analisi",
          presencial: "Provo i drappi professionali vicino al tuo viso, con la cornice di colorimetria e alla luce naturale: il tuo colore risponde subito.",
          online: "Davanti alla telecamera avviciniamo al tuo viso i capi colorati che hai in casa e vediamo insieme come risponde la tua pelle.",
        },
        {
          title: "La tua stagione e il sottogruppo",
          presencial: "Leggiamo insieme le quattro caratteristiche — sottotono, valore, intensità e contrasto — e la tua stagione diventa chiara.",
          online: "Leggiamo insieme le quattro caratteristiche — sottotono, valore, intensità e contrasto — e la tua stagione diventa chiara.",
        },
        {
          title: "Beauty",
          presencial: "Trucco di occhi e labbra, sottotono del tuo make-up, sopracciglia e quale colore di capelli ti valorizza.",
          online: "Trucco di occhi e labbra, sottotono del tuo make-up, sopracciglia e quale colore di capelli ti valorizza.",
        },
        {
          title: "Armadio",
          presencial: "Neutri e basi, colori jolly, gioielli e occhiali, tessuti e fantasie, abbinamenti.",
          online: "Ripassiamo il tuo armadio in diretta: quali capi ti valorizzano già, i tuoi neutri, i tuoi colori jolly e come abbinarli.",
        },
        {
          title: "Il tuo report e la tua palette",
          presencial: "Porti a casa la tua palette fisica e un report completo con tutto quello che abbiamo visto.",
          online: "Ricevi via email la tua palette digitale e un report completo con tutto quello che abbiamo visto.",
        },
      ],
    },
    sesiones: {
      eyebrow: "Scegli la tua sessione",
      title: "In presenza o online, stesso metodo",
      text: "Stessa analisi, stesso report e stessa palette. Scegli tu se vederci ad Alicante o lavorare in videochiamata.",
      labels: { duracion: "Durata", analisis: "Analisi", paleta: "Palette", informe: "Report" },
      cards: {
        presencial: {
          modalidad: "In presenza · Alicante",
          price: "99 €",
          duration: "· 1 h 30",
          duracion: "1 h 30",
          analisis: "Drappi professionali di Barbara, cornice di colorimetria e sagome di occhiali e scollature, alla luce naturale",
          paleta: "Fisica",
          informe: "Sì",
          cta: "Prenota in presenza",
        },
        online: {
          modalidad: "Online",
          price: "79 €",
          duration: "· 1 h 30",
          duracion: "1 h 30",
          analisis: "Videochiamata, con i capi colorati che hai già in casa",
          paleta: "Digitale",
          informe: "Sì",
          cta: "Prenota online",
        },
      },
    },
    testimonios: {
      eyebrow: "Chi l'ha già fatto",
      title: "Cosa dicono le mie clienti",
      items: [
        { quote: "Sono uscita dalla sessione sapendo quali colori mi stavano bene e perché. Ho cambiato l'armadio con una tranquillità che non mi aspettavo.", name: "Marta, armocromia in presenza" },
        { quote: "La sessione online mi ha sorpresa: con i capi del mio armadio abbiamo visto esattamente le stesse cose. Il report è un tesoro.", name: "Cristina, armocromia online" },
        { quote: "Adesso scelgo gioielli, trucco e tessuti in un minuto. Fare acquisti è più facile e costa meno.", name: "Aitana, armocromia in presenza" },
      ],
    },
    faq: {
      eyebrow: "Domande frequenti",
      title: "Prima di prenotare",
      items: [
        { q: "Vengo senza trucco?", a: "Sì, meglio senza trucco e con i capelli sciolti e naturali. Così leggiamo il tuo colore reale, non quello del make-up. Se porti occhiali da vista, tienili addosso." },
        { q: "Come funziona la sessione online?", a: "Ci vediamo in videochiamata. Prima ti mando cosa preparare: capi di colori diversi, una finestra con luce naturale e il telefono o il computer all'altezza del viso. Alla fine ricevi via email la tua palette digitale e il report." },
        { q: "Cosa porto a casa?", a: "La tua palette di colori (fisica nella sessione in presenza, digitale in quella online) e un report completo con la tua stagione, il tuo sottogruppo e le indicazioni di beauty e armadio che abbiamo visto insieme." },
        { q: "Quanto dura?", a: "Circa 1 h 30, sia in presenza sia online: il tempo che serve per analizzare il tuo colore senza fretta e chiarire i tuoi dubbi." },
        { q: "E se mi tingo i capelli?", a: "Leggiamo soprattutto la tua pelle e i tuoi occhi, che non cambiano con la tinta. Ne teniamo conto, e nel report ti indico quali tonalità di capelli si armonizzano con la tua stagione." },
        { q: "La mia palette cambia se mi abbronzo?", a: "No. L'abbronzatura cambia la superficie della pelle, ma non il suo sottotono: la tua stagione resta la stessa. In estate, al massimo, ti valorizzano di più i toni intensi della tua palette." },
        { q: "Cambia con gli anni?", a: "La tua stagione di base resta, ma il tuo colore naturale evolve e la palette si adatta, per esempio verso toni più morbidi. Quello che impari nella sessione ti serve per accompagnare questo cambiamento." },
      ],
    },
    adicionales: {
      eyebrow: "Completa la tua analisi",
      title: "Porta la tua armocromia più lontano",
      text: "La tua palette è il punto di partenza. Abbinala a questi servizi per costruire un'immagine completa e coerente.",
      more: "Scopri di più",
      moreAria: (title: string) => `Scopri di più su ${title}`,
      items: {
        "analisis-del-rostro": { title: "Analisi del viso", duracion: "1 ora", text: "Trucco, tagli, acconciature e accessori che valorizzano i tuoi tratti naturali." },
        "analisis-de-la-silueta": { title: "Analisi della silhouette (Body Shape)", duracion: "1 ora", text: "Capi e tagli che equilibrano le tue proporzioni e valorizzano la tua figura." },
        "estilo-personal": { title: "Stile personale", duracion: "1 h 30", text: "Con il coaching definiamo uno stile autentico che rispecchia chi sei." },
        "terapia-de-armario": { title: "Terapia dell'armadio", duracion: "1 h 30", text: "Cosa tenere, cosa rinnovare e cosa aggiungere in base ai tuoi colori e alla tua silhouette." },
      },
      pack: "Vuoi andare oltre? Scopri il pack La Tua Versione Migliore",
    },
    joyas: {
      eyebrow: "La tua palette con te",
      title: "I gioielli della tua stagione",
      text: "Collane fatte a mano con la palette della tua stagione: il gioiello con i tuoi colori, in armonia con quello che hai già nell'armadio.",
    },
    cta: {
      title: "Scopriamo i tuoi colori?",
      text: "Prenota la tua analisi del colore e inizia a vestirti con la tua palette.",
      button: "Prenota la tua armocromia",
    },
    reserva: {
      general: "Ciao Barbara, vorrei prenotare l'armocromia.",
      presencial: "Ciao Barbara, vorrei prenotare l'armocromia in presenza ad Alicante.",
      online: "Ciao Barbara, vorrei prenotare l'armocromia online.",
    },
  },
};
