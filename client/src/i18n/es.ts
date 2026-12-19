// Testi del sito in spagnolo (lingua principale). La forma di questo oggetto è il tipo
// che deve rispettare anche it.ts: una chiave mancante è un errore di TypeScript.
// Solo stringhe (o funzioni che restituiscono stringhe): il markup resta nei componenti.

export type HomeCardId =
  | "armocromia"
  | "estilo-personal"
  | "analisis-del-rostro"
  | "analisis-de-la-silueta"
  | "terapia-de-armario"
  | "personal-shopper";

export type ServiceId =
  | HomeCardId
  | "tu-mejor-version"
  | "tu-imagen-tu-marca"
  | "tu-armario-ideal"
  | "eventos"
  | "bridal-experience";

type CardText = { title: string; alt: string; text: string };
export type ServiceText = CardText & { subtitle?: string; modalidad: string; duracion?: string; incluye?: string };

export const es = {
  logoAlt: "Barbara Bacelle — Asesoría de Imagen Personal",

  nav: {
    label: "Navegación principal",
    goHome: "Ir a Inicio",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    home: "Inicio",
    servicios: "Servicios",
    sobreMi: "Sobre mí",
    shop: "Shop",
    contacto: "Contacto",
    masterclass: "Masterclass",
    reserva: "Reserva tu asesoría",
    language: "Idioma",
  },

  footer: {
    tagline: "Asesoría de imagen personal en Alicante. Online y presencial.",
    contacto: "Contacto",
    place: "Alicante · Online",
    follow: "Sígueme",
    legalNav: "Información legal",
  },

  legalLinks: {
    avisoLegal: "Aviso legal",
    privacidad: "Privacidad",
    cookies: "Cookies",
  },

  whatsapp: "Escribir por WhatsApp",

  cta: {
    title: "¿Empezamos a construir una imagen que te represente?",
    text: "Reserva una primera consulta y definimos juntas el mejor punto de partida para ti.",
    button: "Quiero reservar mi consulta",
  },

  form: {
    honeypot: "No rellenar",
    nombre: "Nombre",
    nombrePh: "Tu nombre",
    email: "Email",
    emailPh: "tu@email.com",
    ciudad: "Ciudad",
    ciudadPh: "Tu ciudad",
    telefono: "Teléfono",
    telefonoPh: "+34 600 000 000",
    opcional: "(opcional)",
    sending: "Enviando…",
    /** Testo prima del link, spazio finale incluso (in italiano termina con l'apostrofo). */
    privacyAccept: "He leído y acepto la ",
    privacyLink: "política de privacidad",
    privacyInfo: (titular: string, finalidad: string) =>
      `Responsable: ${titular}. Finalidad: ${finalidad}. Legitimación: tu consentimiento. Derechos: acceso, rectificación, supresión y otros, como se explica en la política de privacidad.`,
  },

  // Pagina della masterclass. Testi da confermare con la titolare: descrivono quello che
  // il sito fa oggi (iscrizione + risposta personale via email), senza promettere formato
  // o durata che non sono ancora stati decisi.
  masterclass: {
    seo: {
      title: "Masterclass gratuita de estilo personal | Barbara Bacelle",
      description:
        "Masterclass gratuita de estilo personal: armocromía, silueta y armario para construir una imagen que te represente. Apúntate sin compromiso.",
    },
    hero: {
      eyebrow: "Masterclass gratuita",
      titleBefore: "Masterclass de",
      titleScript: "estilo personal",
      text: "Una sesión gratuita para entender qué colores, formas y prendas te favorecen, y empezar a vestirte desde lo que eres y no desde lo que está de moda.",
      cta: "Quiero apuntarme",
    },
    aprenderas: {
      eyebrow: "Qué vas a aprender",
      title: "Las claves para construir una imagen que te represente",
      items: [
        { title: "Armocromía", text: "Qué es tu estación de color y por qué algunos colores te iluminan la cara mientras otros te apagan." },
        { title: "Tu silueta", text: "Cómo reconocer tus proporciones y elegir prendas que las acompañen, sin esconderte." },
        { title: "Tu armario", text: "Por qué tienes el armario lleno y nada que ponerte, y cómo empezar a ordenarlo con criterio." },
        { title: "Tu estilo", text: "Cómo traducir tu personalidad en una forma de vestir reconocible y cómoda." },
      ],
    },
    paraQuien: {
      eyebrow: "Para quién es",
      title: "Esta masterclass es para ti si…",
      items: [
        "Compras ropa que luego no te pones.",
        "No sabes qué colores te favorecen de verdad.",
        "Te vistes siempre igual porque lo demás no te convence.",
        "Quieres cuidar tu imagen sin gastar más, comprando mejor.",
      ],
    },
    comoFunciona: {
      eyebrow: "Cómo funciona",
      title: "Tres pasos, sin compromiso",
      items: [
        { title: "Te apuntas", text: "Me dejas tu nombre y tu email en el formulario de aquí abajo." },
        { title: "Te escribo", text: "Recibes un email mío con el acceso a la masterclass." },
        { title: "Seguimos en contacto", text: "De vez en cuando te mando consejos de armocromía, estilo y silueta. Puedes darte de baja cuando quieras." },
      ],
    },
    form: {
      eyebrow: "Inscripción",
      title: "Apúntate gratis",
      text: "Déjame tus datos y te escribo personalmente. Sin coste y sin compromiso.",
      finalidad: "enviarte la masterclass y comunicaciones sobre imagen y estilo",
      submit: "Quiero apuntarme",
      error: "No se ha podido enviar. Inténtalo de nuevo en unos minutos.",
      thanksTitle: "¡Gracias!",
      thanksText: "Te he recibido. Te escribo personalmente muy pronto con el acceso a la masterclass.",
    },
  },

  cookieBanner: {
    ariaLabel: "Aviso de cookies",
    textBefore:
      "Barbara Bacelle, titular de este sitio, quiere usar cookies de análisis de terceros (Google Analytics, de Google) para saber cuántas personas lo visitan y qué páginas ven, y así mejorarlo. Solo se instalan si las aceptas. Puedes cambiar tu elección en cualquier momento en la ",
    link: "Política de cookies",
    textAfter: ".",
    accept: "ACEPTAR",
    reject: "RECHAZAR",
  },

  legalPage: {
    eyebrow: "Información legal",
    updated: "Última actualización:",
    /** Avviso in testa alle pagine legali tradotte; vuoto nella lingua originale. */
    courtesyNote: "",
  },

  notFound: {
    title: "Página no encontrada | Barbara Bacelle",
    description:
      "La página que buscas no existe o ha cambiado de dirección. Vuelve al inicio para descubrir la asesoría de imagen de Barbara Bacelle en Alicante.",
    heading: "Página no encontrada",
    line1: "Lo sentimos, la página que buscas no existe.",
    line2: "Puede que se haya movido o eliminado.",
    back: "Volver al inicio",
  },

  schema: {
    jobTitle: "Asesora de imagen personal",
    businessDescription:
      "Asesoría de imagen personal en Alicante: armocromía, estilo personal, análisis de rostro y silueta, terapia de armario y personal shopper.",
    serviceType: "Asesoría de imagen personal",
  },

  home: {
    seo: {
      title: "Barbara Bacelle | Asesoría de Imagen Personal en Alicante",
      description:
        "Asesoría de imagen personal en Alicante. Te ayudo a descubrir tu estilo auténtico con armocromía, análisis de silueta y acompañamiento personalizado.",
    },
    hero: {
      eyebrow: "Consultora de Imagen Personal",
      titleBefore: "Tu imagen exterior es el espejo de tu interior;",
      titleScript: "haz que hable con autenticidad.",
      text: "Acompaño a mujeres que quieren verse bien, sentirse seguras y proyectarse con autenticidad, integrando imagen, actitud y estilo personal.",
      ctaPrimary: "Reservar primera consulta",
      ctaSecondary: "Ver servicios",
      imgAlt: "Barbara Bacelle en la asesoría de imagen personal",
    },
    unica: {
      imgAlt: "Sesión de asesoría de imagen personal",
      eyebrow: "Mi enfoque",
      title: "Lo que hace única mi asesoría",
      p1: "Mi enfoque no es convencional: combino asesoría de imagen consciente con un toque profesional de peluquería, creando una experiencia integral que potencia tu autenticidad y seguridad.",
      p2: "Cada sesión trabaja sobre tu estilo, color y silueta para que tu imagen externa refleje tu confianza y proyecte coherencia y profesionalidad, tanto en tu vida personal como profesional.",
    },
    valores: {
      eyebrow: "Valores",
      title: "Más que una asesora, una aliada",
      text: "Cada proceso se adapta a tu historia, tus objetivos y tu ritmo.",
      items: [
        { title: "Cercanía", text: "Te acompaño desde la escucha, con empatía y sin juicios." },
        { title: "Confianza", text: "Creamos un espacio seguro para que puedas explorar tu imagen con tranquilidad." },
        { title: "Personalización", text: "No trabajo con fórmulas genéricas; diseño cada plan para ti." },
        { title: "Exclusividad", text: "Atención dedicada y cupos limitados para cuidar la calidad del proceso." },
      ],
    },
    servicios: {
      eyebrow: "Servicios",
      title: "Encuentra el servicio que mejor se adapta a ti",
      text: "Cada servicio está diseñado para acompañarte en tu proceso de transformación, desde la primera consulta hasta el resultado final.",
      more: "Descubre más",
      moreAria: (title: string) => `Descubre más sobre ${title}`,
      all: "Descubre todos los packs y experiencias",
      cards: {
        armocromia: {
          title: "Armocromía",
          alt: "Sesión de armocromía con análisis de color personalizado",
          text: "Descubriremos tu paleta de colores única a través de un análisis de subtono, intensidad y contraste, identificando los colores que mejor armonizan con tu piel, ojos y cabello. Al final de la sesión recibirás tu paleta personalizada.",
        },
        "estilo-personal": {
          title: "Estilo Personal",
          alt: "Sesión de estilo personal con coaching de imagen",
          text: "Identificamos tus valores y la imagen que quieres proyectar, con la ayuda del coaching, para definir un estilo auténtico que refleje quién eres y cómo quieres mostrarte al mundo.",
        },
        "analisis-del-rostro": {
          title: "Análisis del Rostro",
          alt: "Análisis del rostro para maquillaje y peinados",
          text: "Analizamos características, forma y proporciones de tu rostro para identificar maquillaje, cortes, peinados y accesorios que más te favorecen.",
        },
        "analisis-de-la-silueta": {
          title: "Análisis de la Silueta",
          alt: "Análisis de la silueta frente al espejo",
          text: "Analizamos la forma de tu cuerpo e identificamos cómo equilibrar tus proporciones visualmente. Aprenderás a elegir prendas y cortes que realcen tu figura.",
        },
        "terapia-de-armario": {
          title: "Terapia de Armario",
          alt: "Terapia de armario personalizada",
          text: "Redescubre tu armario y aprende a sacarle el máximo partido: qué conservar, qué renovar y qué incorporar según tu estilo, tus colores y tu silueta. Porque no necesitas más ropa, sino un armario que hable de ti.",
        },
        "personal-shopper": {
          title: "Personal Shopper Presencial",
          alt: "Personal shopper presencial en boutique",
          text: "Te acompaño a elegir las prendas que mejor se adaptan a tu estilo, morfología y presupuesto. Una experiencia de compra guiada y eficiente. Asesoramiento previo necesario.",
        },
      } as Record<HomeCardId, CardText>,
    },
    joyas: {
      eyebrow: "Joyas de armocromía",
      title: "Tu paleta, en una joya",
      text: "Collares hechos a mano con los siete colores de cada estación. La forma más sencilla de llevar tu armocromía contigo cada día.",
      season: (name: string) => `Estación ${name}`,
      more: "Ver collar",
      all: "Ver todas las joyas",
    },
    testimonios: {
      eyebrow: "Testimonios",
      title: "Lo que dicen mis clientas",
      items: [
        { quote: "Fue un antes y un después. No solo cambié mi forma de vestir: ahora me siento más segura en mi día a día.", name: "Laura García" },
        { quote: "Desde la primera sesión me sentí escuchada. El Pack Estilo Consciente me ayudó a ordenar mi armario y mi imagen.", name: "María Rodríguez" },
        { quote: "Profesional y cercana. Hoy elijo mis looks con más criterio y confianza, sin complicarme.", name: "Ana Martínez" },
      ],
    },
    contacto: {
      eyebrow: "Contacto",
      title: "Cuéntame qué necesitas y te ayudo a elegir el mejor punto de partida",
      text: "Te responderé personalmente para orientarte según tus objetivos y momento.",
      place: "Online y presencial en Alicante",
      thanksTitle: "¡Gracias por escribirme!",
      thanksText: "He recibido tu petición y te responderé personalmente muy pronto.",
      mensaje: "Mensaje",
      mensajePh: "Cuéntame qué te gustaría mejorar o conseguir con tu imagen…",
      finalidad: "responder a tu solicitud de información",
      error:
        "No se ha podido enviar tu petición. Inténtalo de nuevo en unos minutos o escríbeme a hola@barbarabacelle.es.",
      submit: "Envía mi petición",
    },
  },

  servicios: {
    seo: {
      title: "Servicios de Asesoría de Imagen en Alicante | Barbara Bacelle",
      description:
        "Servicios de asesoría de imagen personal en Alicante: armocromía, estilo personal, análisis de rostro y silueta, terapia de armario y personal shopper.",
    },
    hero: {
      eyebrow: "Servicios",
      titleBefore: "Encuentra el servicio que",
      titleScript: "mejor se adapta a ti",
      text: "Cada servicio está diseñado para acompañarte en tu proceso de transformación, desde la primera consulta hasta el resultado final.",
      cta: "Reservar consulta",
      imgAlt: "Sesión de asesoría de imagen personal",
    },
    labels: { modalidad: "Modalidad", duracion: "Duración", incluye: "Incluye" },
    aLaCarta: {
      eyebrow: "A la carta",
      title: "Mis Servicios a la Carta",
      text: "Servicios individuales diseñados para trabajar un aspecto concreto de tu imagen personal. Tú eliges por dónde empezar.",
    },
    packs: {
      eyebrow: "Packs y experiencias",
      title: "Programas completos para tu transformación",
      cta: "Reservar consulta",
    },
    items: {
      armocromia: {
        title: "Armocromía",
        alt: "Sesión de armocromía con análisis de color personalizado",
        modalidad: "Presencial y online",
        duracion: "1 sesión de una hora y media + informe y paleta de colores",
        text: "Juntos descubriremos tu paleta de colores única a través de un análisis de subtono, intensidad y contraste, identificando los colores que mejor armonizan con tu piel, ojos y cabello. Conocer tus colores amigos te permite potenciar tu estilo, proyectar confianza y tomar decisiones de vestuario más acertadas. Al final de la sesión recibirás tu paleta personalizada, una guía práctica para resaltar tu belleza natural, ahorrar tiempo y dinero, y sentirte auténtico/a en cada ocasión.",
      },
      "estilo-personal": {
        title: "Estilo Personal",
        alt: "Sesión de estilo personal con coaching de imagen",
        modalidad: "Presencial y online",
        duracion: "Una sesión de una hora y media",
        text: "Identificamos tus valores y la imagen que quieres proyectar, con la ayuda del coaching. Trabajamos juntos para definir un estilo auténtico que refleje quién eres y cómo quieres mostrarte al mundo.",
      },
      "analisis-del-rostro": {
        title: "Análisis del Rostro",
        alt: "Análisis del rostro para maquillaje y peinados",
        modalidad: "Presencial y online",
        duracion: "Una sesión de una hora",
        text: "Analizamos características, forma y proporciones de tu rostro para identificar maquillaje, cortes, peinados y accesorios que más te favorecen. Descubre cómo potenciar tus rasgos naturales.",
      },
      "analisis-de-la-silueta": {
        title: "Análisis de la Silueta",
        subtitle: "Body Shape",
        alt: "Análisis de la silueta frente al espejo",
        modalidad: "Presencial y online",
        duracion: "Una sesión de una hora",
        text: "Analizamos la forma de tu cuerpo e identificamos cómo equilibrar tus proporciones visualmente. Aprenderás a elegir prendas y cortes que realcen tu figura y te hagan sentir segura.",
      },
      "terapia-de-armario": {
        title: "Terapia de Armario",
        alt: "Terapia de armario personalizada",
        modalidad: "Presencial y online",
        duracion: "Una sesión de una hora y media",
        text: "Redescubre tu armario y aprende a sacarle el máximo partido. Analizaremos juntas tus prendas para descubrir qué conservar, qué renovar y qué necesitas incorporar según tu estilo, tus colores y tu silueta. Aprenderás a organizar tu armario, crear nuevas combinaciones y comprar de forma más consciente, con guías prácticas y recomendaciones personalizadas. Porque no necesitas más ropa, sino un armario que hable de ti.",
      },
      "personal-shopper": {
        title: "Personal Shopper Presencial",
        alt: "Personal shopper presencial en boutique",
        modalidad: "Online o presencial",
        text: "Te acompaño a elegir las prendas que mejor se adaptan a tu estilo, morfología y presupuesto. Una experiencia de compra guiada y eficiente para que construyas un armario con propósito. Asesoramiento previo necesario.",
      },
      "tu-mejor-version": {
        title: "Tu Mejor Versión",
        alt: "Experiencia Tu Mejor Versión",
        modalidad: "Online o presencial",
        duracion: "3 sesiones",
        incluye: "Dossier personalizado",
        text: "Un viaje para reconectar contigo, descubrir tu esencia y potenciar tu belleza natural. A través del coaching de estilo, el Face Shape, el Body Shape y la armocromía, descubriremos los cortes, peinados, accesorios, prendas y colores que mejor armonizan contigo. Una experiencia para ganar confianza, realzar lo que te hace única y expresar tu personalidad a través de tu imagen. Al finalizar, recibirás una guía personalizada con consejos prácticos para tu día a día.",
      },
      "tu-imagen-tu-marca": {
        title: "Tu imagen, tu marca",
        alt: "Coaching de imagen profesional: Tu imagen, tu marca",
        modalidad: "Online o presencial",
        duracion: "3 sesiones",
        incluye: "Dossier personalizado",
        text: "Tu imagen habla de ti antes de que digas una palabra. Descubre cómo potenciarla para transmitir seguridad, autenticidad y profesionalidad. A través del coaching de estilo, el Face Shape, el Body Shape y la armocromía, encontraremos los cortes, peinados, accesorios, prendas y colores que mejor reflejan tu personalidad y tus objetivos profesionales. Una experiencia para proyectar confianza, destacar tu esencia y convertir tu imagen en tu mejor carta de presentación. Al finalizar, recibirás una guía personalizada con consejos prácticos para tu día a día profesional.",
      },
      "tu-armario-ideal": {
        title: "Tu Armario Ideal",
        alt: "Experiencia Tu Armario Ideal",
        modalidad: "Presencial",
        duracion: "1 sesión de 4 horas presencial",
        incluye: "Lookbook personalizado",
        text: "Descubrimos tu estilo y morfología, identificamos tu subtono cálido o frío y realizamos una terapia de armario de 4 horas presencial. También trabajamos la organización personalizada de tu armario, la creación de looks combinados con tus prendas, un lookbook exclusivo y un informe con tips para tu día a día.",
      },
      eventos: {
        title: "Asesoramiento de Imagen para Eventos",
        alt: "Asesoramiento de imagen para eventos",
        modalidad: "Presencial",
        duracion: "1 sesión de 2 horas",
        text: "Trabajamos el estilo personal para el evento, body shape para definir el tipo de vestuario, face shape para peinados y accesorios, armocromía para encontrar los tonos de tu look ideal y protocolo según el nivel de formalidad. Como servicios opcionales, puedes añadir peluquería y maquillaje el día del evento, así como personal shopper para encontrar tu look ideal.",
      },
      "bridal-experience": {
        title: "Bridal Experience",
        alt: "Bridal Experience para novias",
        modalidad: "Presencial",
        duracion: "4 sesiones",
        text: "Trabajamos autoestima y bienestar emocional, estilo personal para tu boda, morfología para vestidos y cortes, visagismo para colores y formas y armocromía para el gran día. Como servicios opcionales, puedes añadir peluquería y maquillaje el día de la boda, así como personal shopper para encontrar tu vestido ideal.",
      },
    } as Record<ServiceId, ServiceText>,
    regala: {
      imgAlt: "Tarjeta Regalo de Asesoría de Imagen",
      eyebrow: "Experiencia",
      title: "Regala una Experiencia",
      subtitle: "Tarjeta Regalo de Asesoría de Imagen",
      text: "Regala algo realmente especial: una Tarjeta Regalo de Asesoría de Imagen para que esa persona querida pueda sentirse segura, auténtica y llena de bienestar. Es una experiencia personalizada donde, con cariño y profesionalidad, la acompañamos a descubrir su estilo único, potenciar su confianza y conectar con su belleza interior y exterior. Un regalo lleno de significado que inspira y empodera.",
      cta: "Regala ahora",
    },
    party: {
      eyebrow: "Experience",
      title: "Armonía Party",
      subtitle: "Experiencia grupal para celebrar",
      text: "Celebra tu evento de una manera única y divertida con una experiencia de belleza personalizada para ti y tus amigas. Durante la sesión, realizamos un análisis de color y maquillaje adaptado a cada participante, para que todas descubran su mejor paleta de colores y luzcan radiantes. Disfrutaréis de un ambiente cercano y divertido, con un pequeño picoteo y momentos de aprendizaje sobre estilo, imagen y cuidado personal. Porque regalar confianza y bienestar es el mejor regalo que puedes hacer.",
      cta: "Reserva tu experiencia",
      imgAlt: "Armonía Party: experiencia grupal de análisis de color",
    },
  },

  sobreMi: {
    seo: {
      title: "Barbara Bacelle | Consultora de Imagen Personal en Alicante",
      description:
        "Conoce a Barbara Bacelle, consultora de imagen consciente en Alicante con 20 años de experiencia. Te acompaño a descubrir tu estilo único y auténtico.",
    },
    hero: {
      eyebrow: "Quién soy",
      titleBefore: "Soy Barbara Bacelle,",
      titleScript: "consultora de imagen consciente",
      text: "Italiana de origen, establecida en Alicante. Acompaño a mujeres a descubrir su mejor versión a través de la imagen personal.",
      imgAlt: "Barbara Bacelle, consultora de imagen consciente",
    },
    bio: {
      imgAlt: "Sesión de armocromía con análisis de color personalizado",
      eyebrow: "Mi historia",
      title: "Más de 20 años de pasión por la belleza",
      paragraphs: [
        "Soy Barbara, consultora de imagen consciente, italiana de nacimiento, con 20 años de experiencia en el sector de la belleza y la peluquería y 6 años dedicada específicamente a la consultoría de imagen consciente. Mi formación en Italian Image Institute de Milán y mi especialización me permiten combinar análisis de color, estilo y silueta para ofrecer un asesoramiento personalizado que ayuda a cada persona a descubrir y potenciar su imagen única.",
        "Mi enfoque va más allá de la apariencia: trabajo desde el bienestar interior hacia la proyección externa, integrando técnicas de autoconocimiento, coaching de imagen y acompañamiento cercano. Creo firmemente que la verdadera imagen surge del equilibrio entre cuerpo y mente, y que proyectar confianza y autenticidad es la base de una presencia sólida y coherente.",
        "Si buscas consultoría de imagen para potenciar tu imagen personal, aumentar tu confianza o proyectar tu mejor versión, encontrarás en mí un espacio profesional y cercano. Te acompaño en todo el proceso, desde el análisis de color y armocromía hasta el desarrollo de estilo, silueta y autoconocimiento.",
      ],
      stats: [
        { value: "+20", label: "años de experiencia" },
        { value: "+500", label: "clientas felices" },
      ],
    },
    cta: "Reserva una primera consulta y descubramos juntas cómo empezar este camino.",
  },

  youtube: {
    note: "Al pulsar play, el vídeo se carga desde YouTube.",
    noteLink: "Más información",
  },

  shop: {
    seo: {
      title: "Joyas de armocromía | Shop Barbara Bacelle",
      description:
        "Collares y pulseras con los colores de tu estación de armocromía: primavera, verano, otoño e invierno. Cada joya llega con su ficha de colores.",
    },
    hero: {
      eyebrow: "Joyas de armocromía",
      title: "Joyas que hablan",
      script: "el idioma de tu color.",
      text: "Collares y pulseras creados para cada estación de la armocromía. Elige la paleta que ilumina tu rostro y llévala contigo cada día.",
      cta: "Descubre las joyas",
      quiz: "¿Cuál es tu estación?",
      imgAlt: "Collares de armocromía de cristales de colores en un expositor de madera",
    },
    historia: {
      eyebrow: "La historia",
      title: "Un color cerca del rostro lo cambia todo",
      paragraphs: [
        "En cada sesión de armocromía veo lo mismo: cuando un color está en armonía con tu piel, tus ojos y tu cabello, el rostro se ilumina y la mirada se enciende. Con el color equivocado ocurre justo lo contrario.",
        "Así nacieron estas joyas. Un collar o una pulsera son lo que llevas más cerca del rostro y de las manos: la forma más sencilla de tener tu paleta contigo cada día, también con la ropa que ya tienes.",
        "Cada pieza está pensada para una de las cuatro estaciones y reúne los tonos que mejor la representan. No es una joya más: es tu paleta, en pequeño.",
      ],
      firma: "Barbara",
      video: {
        title: "Joyas de armocromía hechas a mano: tu luz, en pequeño",
        play: "Reproducir el vídeo: Joyas de armocromía hechas a mano (1 minuto)",
      },
    },
    ficha: {
      eyebrow: "La ficha de tu joya",
      title: "Cada joya llega con su ficha Espacio de Estilo",
      text: "Tu collar o tu pulsera viaja con una tarjeta firmada por Espacio de Estilo by Barbara Bacelle. En ella encuentras tu estación, los siete colores de su paleta y lo que transmiten: una pequeña guía para combinar la joya con lo que ya tienes en el armario.",
      items: ["Tu estación de armocromía", "Los siete colores de tu paleta", "Lo que transmiten tus colores"],
      kicker: "Joyas de armocromía",
      imgAlt: "Fichas de color de las cuatro estaciones de armocromía",
    },
    catalogo: {
      eyebrow: "Las joyas",
      title: "Elige tu estación",
      text: "Cada estación reúne los colores que armonizan con un tipo de belleza. Busca la tuya y descubre su conjunto, su collar y su pulsera.",
      empty: "Las joyas estarán disponibles muy pronto.",
    },
    seasons: {
      primavera: {
        name: "Primavera",
        title: "Estación primavera",
        text: "Colores cálidos, luminosos y vibrantes que transmiten frescura y vitalidad.",
      },
      verano: {
        name: "Verano",
        title: "Estación verano",
        text: "Colores fríos, suaves y delicados que transmiten armonía, serenidad y elegancia.",
      },
      otono: {
        name: "Otoño",
        title: "Estación otoño",
        text: "Colores cálidos, profundos y terrosos que transmiten naturalidad, calidez y sofisticación.",
      },
      invierno: {
        name: "Invierno",
        title: "Estación invierno",
        text: "Colores fríos, intensos y definidos que potencian tu personalidad y sofisticación.",
      },
    },
    sections: {
      conjunto: "Collar + pulsera",
      collar: "Collar",
      pulsera: "Pulsera",
    },
    add: "Añadir a la cesta",
    addAria: (name: string) => `Añadir ${name} a la cesta`,
    added: (name: string) => `${name} está en tu cesta.`,
    viewCart: "Ver cesta",
    cart: {
      button: (count: number) => `Tu cesta (${count})`,
      goShop: "Tu cesta está vacía: ir a la tienda",
      title: "Tu cesta",
      close: "Cerrar la cesta",
      empty: "Tu cesta está vacía.",
      season: (season: string) => `Estación ${season}`,
      qtyLabel: "Cantidad",
      less: (name: string) => `Quitar uno: ${name}`,
      more: (name: string) => `Añadir uno: ${name}`,
      remove: (name: string) => `Eliminar ${name} de la cesta`,
      subtotal: "Subtotal",
      delivery: "Entrega",
      free: "Gratis",
      pickupNote: "Te escribo cuando tu pedido esté listo para recoger.",
      shipping: "Envío",
      total: "Total",
      checkout: "Finalizar compra",
      promoNote: "¿Tienes un código de descuento? Podrás añadirlo en la página de pago.",
      redirecting: "Redirigiendo al pago…",
      continue: "Seguir comprando",
      error: "No ha sido posible iniciar el pago. Inténtalo de nuevo o escríbeme por WhatsApp.",
      notConfigured: "La tienda online estará disponible muy pronto. Mientras tanto, escríbeme por WhatsApp para tu pedido.",
    },
    order: {
      success: "¡Gracias por tu compra! Recibirás la confirmación del pedido por email.",
      cancelled: "El pago no se ha completado. Tu cesta sigue aquí.",
    },
    otros: {
      eyebrow: "Shop",
      title: "Otros productos",
    },
    tuEstacion: {
      title: "¿Aún no conoces tu estación?",
      text: "Haz el test de color en dos minutos o, si prefieres una respuesta precisa, reserva tu sesión de armocromía conmigo.",
      quiz: "Descubre tu estación",
      armocromia: "Reserva tu armocromía",
    },
  },
  shopGracias: {
    seo: {
      title: "Gracias por tu compra | Shop Barbara Bacelle",
      description:
        "Tu pedido de joyas de armocromía está confirmado. Recibirás el resumen por email y te avisaré cuando tu joya salga hacia ti.",
    },
    hero: {
      title: "Gracias por tu compra",
      script: "tu color ya está en camino.",
      text: "He recibido tu pedido. En unos minutos te llegará un email con el resumen y el recibo de pago. Te escribiré cuando tu joya salga hacia ti.",
      spam: "Revisa también la carpeta de spam o promociones.",
      imgAlt: "Cuatro pulseras de armocromía sobre mármol blanco",
    },
    video: {
      eyebrow: "Un mensaje para ti",
      title: "Gracias de corazón",
      text: "Te cuento cómo nace cada pieza y cómo combinarla con lo que ya tienes en tu armario para sacarle el máximo partido a tu paleta.",
      videoTitle: "Gracias de corazón | Joyas de armocromía hechas a mano",
      play: "Reproducir el vídeo: Gracias de corazón",
    },
    pasos: {
      eyebrow: "Próximos pasos",
      title: "¿Qué pasa ahora?",
      items: [
        { title: "Confirmación", text: "Recibes por email el resumen de tu pedido y el recibo de pago." },
        { title: "Preparo tu joya", text: "Reviso y empaqueto cada pieza a mano, con los tonos de tu estación." },
        { title: "Envío", text: "Cuando sale, te escribo con los datos del envío para que puedas seguirlo." },
      ],
    },
    paleta: {
      eyebrow: "Completa tu paleta",
      title: "Collar y pulsera, mejor juntos",
      text: "Cada estación tiene su conjunto. Descubre la pieza que te falta para llevar tu paleta completa.",
      tileAria: (season: string) => `Joyas de la estación ${season}`,
      tileAlt: (season: string) => `Collar y pulsera de la paleta ${season}`,
      shop: "Volver al shop",
      armocromia: "Reserva tu armocromía",
    },
  },

  // Pagina dedicata (design: barbarabacelle.pen, frame "Armocromía - análisis de color";
  // metodo dal frame "Mi método · Variante timeline"). Risposte FAQ 2-7 in bozza, da confermare con Barbara.
  armocromia: {
    seo: {
      title: "Armocromía en Alicante: análisis de color | Barbara Bacelle",
      description:
        "Análisis de color personalizado en Alicante u online: descubre tu estación y tu paleta con un informe completo. Presencial 99 €, online 79 €.",
    },
    breadcrumb: "Armocromía",
    hero: {
      eyebrow: "Armocromía · Alicante",
      title: "Armocromía: tu análisis de color personalizado",
      script: "tus colores, tu luz",
      text: "Leemos juntos tu piel, tus ojos y tu cabello para descubrir la paleta que te pertenece. Presencial en Alicante u online, con un informe completo para vestirte y maquillarte con seguridad.",
      cta: "Reserva tu armocromía",
      price: "desde 79 €",
      imgAlt: "Barbara Bacelle, asesoría de imagen consciente",
    },
    queEs: {
      eyebrow: "La base del color personal",
      title: "¿Qué es la armocromía?",
      text: "Es el análisis de tu color natural: piel, ojos y cabello se leen juntos para saber qué colores te hacen luminosa y cuáles te apagan. No es una moda, es un método: el mismo que seguimos las consultoras de imagen formadas en Italian Image Institute.",
      items: [
        { title: "Subtono", text: "Cálido, frío o neutro: la temperatura de tu piel. Es lo primero que se lee." },
        { title: "Valor", text: "Claro u oscuro: cuánta luz refleja tu color natural." },
        { title: "Intensidad", text: "Brillante o suave: cuán vivo o apagado es tu color." },
        { title: "Contraste", text: "Alto, medio o bajo: la distancia entre tu piel, tus ojos y tu cabello." },
      ],
    },
    estaciones: {
      eyebrow: "Tu paleta personal",
      title: "Las 4 estaciones y sus 3 subgrupos",
      text: "Tu estación es el punto de partida; el subgrupo la afina. Explora las estaciones: en la sesión construimos tu paleta exacta.",
      tabsLabel: "Estaciones de la armocromía",
      dotLabel: (name: string) => `Ver la estación ${name}`,
      photoAlt: (name: string) => `Retrato de una mujer de estación ${name} en armocromía`,
      swatchesLabel: (name: string) => `Colores indicativos de la estación ${name}`,
      seasons: {
        primavera: {
          name: "Primavera",
          claim: "Luz cálida y fresca: colores claros y luminosos.",
          subgroups: [
            { name: "Light", gloss: "(clara)" },
            { name: "Warm", gloss: "(cálida)" },
            { name: "Bright", gloss: "(brillante)" },
          ],
        },
        verano: {
          name: "Verano",
          claim: "Luz fría y delicada: colores suaves, frescos y polvosos.",
          subgroups: [
            { name: "Light", gloss: "(clara)" },
            { name: "Cool", gloss: "(fría)" },
            { name: "Soft", gloss: "(suave)" },
          ],
        },
        otono: {
          name: "Otoño",
          claim: "Calidez profunda: colores ricos, terrosos y dorados.",
          subgroups: [
            { name: "Soft", gloss: "(suave)" },
            { name: "Warm", gloss: "(cálida)" },
            { name: "Deep", gloss: "(intensa/oscura)" },
          ],
        },
        invierno: {
          name: "Invierno",
          claim: "Contraste y nitidez: colores fríos, intensos y brillantes.",
          subgroups: [
            { name: "Deep", gloss: "(intensa/oscura)" },
            { name: "Cool", gloss: "(fría)" },
            { name: "Bright", gloss: "(brillante)" },
          ],
        },
      },
    },
    metodo: {
      eyebrow: "Mi método",
      title: "Cómo trabajamos, paso a paso",
      text: "Dos modalidades con el mismo cuidado: nos vemos en Alicante o por videollamada. Cambian algunos pasos, lo que te llevas y el precio.",
      credential: "Formada en armocromía en Italian Image Institute de Milán",
      switchLabel: "Modalidad de la sesión",
      step: "Paso",
      modalidades: {
        presencial: {
          switch: "Presencial",
          eyebrow: "Presencial · Alicante",
          title: "En persona, en Alicante",
          text: "Nos vemos en Alicante, a la luz natural, con mis drapes profesionales, el marco de colorimetría y las plantillas de gafas y escotes.",
          priceLabel: "Sesión · 1 h 30",
          price: "99 €",
          priceNote: "Paleta física e informe completo",
          cta: "Reserva presencial",
        },
        online: {
          switch: "Online",
          eyebrow: "Online · Videollamada",
          title: "Desde tu casa, por videollamada",
          text: "Trabajamos con las prendas de color que ya tienes en tu armario, delante de una ventana con buena luz. Estés donde estés.",
          priceLabel: "Sesión · 1 h 30",
          price: "79 €",
          priceNote: "Paleta digital e informe completo",
          cta: "Reserva online",
        },
      },
      steps: [
        {
          title: "Antes de la sesión",
          presencial: "Te envío indicaciones sencillas: venir sin maquillaje, con el cabello suelto y con tiempo para disfrutar de la sesión.",
          online: "Te envío qué preparar: prendas de colores distintos, una ventana con luz natural y el móvil o el ordenador a la altura de tu rostro.",
        },
        {
          title: "Escucha",
          presencial: "Empezamos por ti: qué esperas de la sesión y qué colores sientes tuyos hoy.",
          online: "Empezamos por ti, cara a cara en la videollamada: qué esperas de la sesión y qué colores sientes tuyos hoy.",
        },
        {
          title: "Análisis",
          presencial: "Pruebo drapes profesionales junto a tu rostro, con el marco de colorimetría y a la luz natural: tu color responde al instante.",
          online: "Acercamos a tu rostro, delante de la cámara, las prendas de color que tienes en casa y vemos juntas cómo responde tu piel.",
        },
        {
          title: "Tu estación y subgrupo",
          presencial: "Leemos juntas las cuatro características — subtono, valor, intensidad y contraste — y tu estación queda clara.",
          online: "Leemos juntas las cuatro características — subtono, valor, intensidad y contraste — y tu estación queda clara.",
        },
        {
          title: "Beauty",
          presencial: "Maquillaje de ojos y labios, subtono de tu maquillaje, cejas y qué color de cabello te favorece.",
          online: "Maquillaje de ojos y labios, subtono de tu maquillaje, cejas y qué color de cabello te favorece.",
        },
        {
          title: "Armario",
          presencial: "Neutros y base, colores comodín, joyas y gafas, tejidos y estampados, combinaciones.",
          online: "Repasamos tu armario en directo: qué prendas ya te favorecen, tus neutros, tus colores comodín y cómo combinarlos.",
        },
        {
          title: "Tu informe y tu paleta",
          presencial: "Te llevas tu paleta física y un informe completo con todo lo que vimos.",
          online: "Recibes por email tu paleta digital y un informe completo con todo lo que vimos.",
        },
      ],
    },
    sesiones: {
      eyebrow: "Elige tu sesión",
      title: "Presencial u online, mismo método",
      text: "Mismo análisis, mismo informe y misma paleta. Tú eliges si venimos a vernos en Alicante o trabajamos en videollamada.",
      labels: { duracion: "Duración", analisis: "Análisis", paleta: "Paleta", informe: "Informe" },
      cards: {
        presencial: {
          modalidad: "Presencial · Alicante",
          price: "99 €",
          duration: "· 1 h 30",
          duracion: "1 h 30",
          analisis: "Drapes profesionales de Barbara, marco de colorimetría y plantillas de gafas y escotes, a la luz natural",
          paleta: "Física",
          informe: "Sí",
          cta: "Reserva presencial",
        },
        online: {
          modalidad: "Online",
          price: "79 €",
          duration: "· 1 h 30",
          duracion: "1 h 30",
          analisis: "Videollamada, con prendas de color que ya tienes en casa",
          paleta: "Digital",
          informe: "Sí",
          cta: "Reserva online",
        },
      },
    },
    testimonios: {
      eyebrow: "Quien ya lo hizo",
      title: "Lo que dicen mis clientas",
      items: [
        { quote: "Salí de la sesión sabiendo qué colores me vestían y por qué. Me cambié el armario con una tranquilidad que no esperaba.", name: "Marta, armocromía presencial" },
        { quote: "La sesión online me sorprendió: con prendas de mi armario vimos exactamente lo mismo. El informe es un tesoro.", name: "Cristina, armocromía online" },
        { quote: "Ahora elijo la joyería, el maquillaje y los tejidos en un minuto. Comprar me resulta más fácil y más barato.", name: "Aitana, armocromía presencial" },
      ],
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Antes de reservar",
      items: [
        { q: "¿Vengo sin maquillaje?", a: "Sí, mejor sin maquillaje y con el cabello suelto y natural. Así leemos tu color real, no el del maquillaje. Si sueles llevar gafas graduadas, tráelas puestas." },
        { q: "¿Cómo funciona la sesión online?", a: "Nos vemos por videollamada. Antes te envío qué preparar: prendas de colores distintos, una ventana con luz natural y el móvil o el ordenador a la altura de tu rostro. Al final recibes por email tu paleta digital y el informe." },
        { q: "¿Qué me llevo?", a: "Tu paleta de colores (física en la sesión presencial, digital en la online) y un informe completo con tu estación, tu subgrupo y las indicaciones de beauty y armario que vimos juntas." },
        { q: "¿Cuánto dura?", a: "Alrededor de 1 h 30, tanto presencial como online: el tiempo necesario para analizar tu color sin prisa y resolver tus dudas." },
        { q: "¿Y si me tiño el pelo?", a: "Leemos sobre todo tu piel y tus ojos, que no cambian con el tinte. Lo tenemos en cuenta, y en el informe te digo qué tonos de cabello armonizan con tu estación." },
        { q: "¿Mi paleta cambia si me bronceo?", a: "No. El bronceado cambia la superficie de la piel, pero no su subtono: tu estación sigue siendo la misma. En verano, como mucho, te favorecen más los tonos intensos de tu paleta." },
        { q: "¿Cambia con los años?", a: "Tu estación de base se mantiene, pero tu color natural evoluciona y la paleta se adapta, por ejemplo hacia tonos más suaves. Lo que aprendes en la sesión te sirve para acompañar ese cambio." },
      ],
    },
    adicionales: {
      eyebrow: "Completa tu análisis",
      title: "Lleva tu armocromía más allá",
      text: "Tu paleta es el punto de partida. Combínala con estos servicios para construir una imagen completa y coherente.",
      more: "Descubre más",
      moreAria: (title: string) => `Descubre más sobre ${title}`,
      items: {
        "analisis-del-rostro": { title: "Análisis del Rostro", duracion: "1 hora", text: "Maquillaje, cortes, peinados y accesorios que potencian tus rasgos naturales." },
        "analisis-de-la-silueta": { title: "Análisis de la Silueta (Body Shape)", duracion: "1 hora", text: "Prendas y cortes que equilibran tus proporciones y realzan tu figura." },
        "estilo-personal": { title: "Estilo Personal", duracion: "1 h 30", text: "Con el coaching definimos un estilo auténtico que refleja quién eres." },
        "terapia-de-armario": { title: "Terapia de Armario", duracion: "1 h 30", text: "Qué conservar, qué renovar y qué incorporar según tus colores y tu silueta." },
      },
      pack: "¿Quieres ir más allá? Descubre el pack Tu Mejor Versión",
    },
    joyas: {
      eyebrow: "Tu paleta contigo",
      title: "Joyas de tu estación",
      text: "Collares hechos a mano con la paleta de tu estación: la joya con tus colores, a juego con lo que ya tienes en tu armario.",
    },
    cta: {
      title: "¿Descubrimos tus colores?",
      text: "Reserva tu análisis de color y empieza a vestirte con tu paleta.",
      button: "Reserva tu armocromía",
    },
    // Messaggio precompilato nel form #contacto quando si preme un pulsante "Reserva…".
    reserva: {
      general: "Hola Barbara, quiero reservar la armocromía.",
      presencial: "Hola Barbara, quiero reservar la armocromía presencial en Alicante.",
      online: "Hola Barbara, quiero reservar la armocromía online.",
    },
  },
};
