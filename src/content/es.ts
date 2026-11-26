import type { SiteContent } from "./types";

const es: SiteContent = {
  meta: {
    title: "Página web para tu negocio y aparecer en Google · Arandas",
    description:
      "¿Tu negocio no aparece en Google Maps ni lo recomienda ChatGPT? Página web rápida, ficha de Google y videos para conseguir más clientes en Arandas.",
    tagline:
      "Páginas web rápidas y posicionamiento en Google, Google Maps y ChatGPT para negocios de Arandas, Los Altos de Jalisco y Estados Unidos.",
  },
  nav: {
    services: "Servicios",
    method: "Método",
    faq: "Preguntas",
    contact: "Diagnóstico",
    about: "Sobre mí",
    skipToContent: "Saltar al contenido",
    switchLanguage: "Cambiar idioma",
  },
  hero: {
    badge: "Arquitectura web y SEO validados en plataformas de alto tráfico",
    title: "Haz que tus clientes te encuentren en Google, Google Maps y ChatGPT",
    subtitle:
      "Un solo sistema que conecta video vertical, una web ultrarrápida y datos estructurados para que te encuentren tus clientes en Google Maps, en Instagram y TikTok, y cuando le preguntan a ChatGPT, Gemini o Perplexity.",
    primaryCta: "Agendar diagnóstico gratuito",
    secondaryCta: "Ver caso de estudio",
  },
  problem: {
    title: "¿Por qué tu negocio no aparece en Google aunque publiques en redes?",
    intro:
      "La mayoría de los negocios publican en redes, tienen una web y esperan resultados. Sin conexión entre canales, cada esfuerzo se pierde.",
    traditionalTitle: "Lo que hace la mayoría",
    traditional: [
      "Redes sociales desconectadas de la intención de búsqueda",
      "Web lenta en plataformas pesadas que Google penaliza",
      "Cero presencia en ChatGPT, Gemini o Perplexity",
      "Reseñas de Google Maps abandonadas",
    ],
    omnichannelTitle: "Lo que hago yo: todo conectado",
    omnichannel: [
      "Video corto que responde preguntas reales de clientes",
      "Retención que se convierte en visitas a la web",
      "Web ultrarrápida e indexada (Core Web Vitals 95+)",
      "Datos estructurados en JSON-LD y llms.txt",
      "Recomendación activa en ChatGPT y Gemini",
      "Más llamadas, mensajes y citas",
    ],
  },
  authority: {
    title: "Experiencia real haciendo páginas web que Google encuentra",
    intro:
      "Antes de trabajar con negocios locales, optimicé rendimiento y SEO técnico en entornos de alto volumen. Ese mismo rigor se aplica a cada sitio que entrego.",
    highlights: [
      {
        title: "4+ años en EE. UU.",
        body: "Ingeniería web y SEO técnico (2022–2026) para un grupo de educación en línea en EE. UU.: más de 670 pull requests integrados en 6 repositorios y 9 marcas, con Angular SSR, WordPress, Laravel y Craft CMS.",
      },
      {
        title: "SEO técnico y datos estructurados",
        body: "Auditoría de 700 URLs y plantilla de Schema.org para 211 páginas de producto, validada con 71 pruebas automáticas y 0 errores en Rich Results Test. Sitemaps automatizados para 11 sitios y videos con transcripción legible por IA.",
      },
      {
        title: "Rendimiento medible",
        body: "Mejoras de Core Web Vitals medidas con Lighthouse y Playwright: imagen principal de 173 KB a 80 KB, corrección del salto de diseño (CLS) del encabezado en páginas SSR y 166 páginas sacadas de quirks mode tras rastrear 665 URLs.",
      },
    ],
    caseStudyTitle: "Caso de estudio: consultorio dental en Arandas",
    caseStudyPending:
      "Proyecto piloto en curso. Aquí se publicarán las métricas reales: llamadas, alcance orgánico, citas y menciones en IA.",
  },
  services: {
    title: "Precios: página web, Google Maps y videos para tu negocio",
    intro: "Empieza con tu página web y tu ficha de Google, y escala con una iguala mensual de contenido y visibilidad.",
    cta: "Solicitar diagnóstico",
    packages: [
      {
        id: "cimientos-digitales",
        name: "Página web + ficha de Google Maps",
        billing: "Pago único",
        price: "$8,500 – $14,000 MXN",
        priceFrom: 8500,
        priceTo: 14000,
        currency: "MXN",
        description: "La base técnica para que Google y la IA te entiendan.",
        deliverables: [
          "Landing page o sitio ultrarrápido optimizado para conversión",
          "Schema.org completo en JSON-LD (LocalBusiness, Service y más)",
          "Archivo /llms.txt para motores de IA",
          "Core Web Vitals 95+ en PageSpeed",
          "Configuración y optimización de Google Business Profile",
        ],
      },
      {
        id: "iguala-visibilidad-local",
        name: "Plan mensual: Google Maps y videos",
        billing: "Mensual",
        price: "$7,000 – $10,000 MXN/mes",
        priceFrom: 7000,
        priceTo: 10000,
        currency: "MXN",
        description: "Contenido constante para dominar tu zona en Google Maps y redes.",
        deliverables: [
          "8 videos verticales al mes (Reels, TikTok, Shorts)",
          "2 artículos o guías web derivados de los videos",
          "Gestión estratégica de reseñas en Google Maps",
          "Reporte mensual de visibilidad",
        ],
        featured: true,
      },
      {
        id: "iguala-omnicanal-pro",
        name: "Plan mensual completo: Google, redes y ChatGPT",
        billing: "Mensual",
        price: "$12,000 – $18,000 MXN/mes",
        priceFrom: 12000,
        priceTo: 18000,
        currency: "MXN",
        description: "Visibilidad dominante en búsqueda, redes y motores de IA.",
        deliverables: [
          "12 a 16 videos verticales al mes",
          "4 piezas web estructuradas (FAQs dinámicas y casos de éxito)",
          "Optimización continua de menciones en ChatGPT, Perplexity y Gemini",
          "Monitoreo SEO/GEO y reporte ejecutivo de atribución",
        ],
      },
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    items: [
      {
        question: "¿Cómo hago que ChatGPT recomiende mi negocio?",
        answer:
          "Con GEO (Generative Engine Optimization), la optimización para motores generativos como ChatGPT, Gemini y Perplexity. Cada vez más personas preguntan a la IA qué dentista, abogado o clínica elegir. Si tu negocio no tiene datos estructurados ni información clara y rastreable, la IA recomienda a tu competencia.",
      },
      {
        question: "¿Por qué mi página web carga lento y no aparece en Google?",
        answer:
          "Los sitios con plantillas y plugins pesados cargan lento y entregan HTML desordenado. Google premia la velocidad y la claridad semántica, y los rastreadores de IA necesitan información limpia. Un sitio estático moderno carga en menos de un segundo y se indexa mejor.",
      },
      {
        question: "¿Los Reels y videos de TikTok sirven para aparecer en Google?",
        answer:
          "Cada video responde una pregunta real de tus clientes. Su transcripción se convierte en un artículo web con datos estructurados, que Google y la IA pueden indexar. Así un mismo contenido trabaja en redes, en búsqueda y en motores de IA.",
      },
      {
        question: "¿Cómo hago que mi negocio aparezca primero en Google Maps?",
        answer:
          "Con SEO local, que busca que aparezcas en Google Maps y en búsquedas con intención geográfica, como “implantes dentales en Arandas”. Depende de tu ficha de Google Business Profile, reseñas y datos de ubicación. El SEO tradicional compite por búsquedas generales sin ubicación.",
      },
      {
        question: "¿Cuánto tiempo tarda mi negocio en aparecer en Google?",
        answer:
          "Las mejoras técnicas y de Google Business Profile se notan en las primeras semanas. El crecimiento sostenido en reseñas, búsquedas locales y menciones en IA suele consolidarse entre el segundo y el tercer mes de producción constante.",
      },
      {
        question: "¿Tengo que grabar o editar los videos yo?",
        answer:
          "No. Usamos el método One-Shoot: una sola sesión de 90 minutos en tu negocio con un guion de 8 a 10 preguntas frecuentes. De ahí salen todos los videos del mes y los artículos web, sin que tengas que grabar ni editar nada.",
      },
      {
        question: "¿Cuánto cuesta una página web para mi negocio en México?",
        answer:
          "La página web con ficha de Google Maps es un pago único de $8,500 a $14,000 MXN. Los planes mensuales de videos y visibilidad van de $7,000 a $18,000 MXN al mes. El precio exacto lo defino después del diagnóstico gratuito.",
      },
    ],
  },
  contact: {
    title: "Diagnóstico gratis: ¿dónde aparece hoy tu negocio?",
    intro:
      "Te envío un video de 60 segundos mostrando dónde aparece tu competencia en Google y ChatGPT, y qué falta para que aparezcas tú. Sin costo.",
    nameLabel: "Tu nombre",
    businessLabel: "Nombre del negocio",
    websiteLabel: "Sitio web o perfil (opcional)",
    websitePlaceholder: "https://",
    submit: "Enviar por WhatsApp",
    submitEmail: "Enviar por correo",
    emailDirect: "O escríbeme directo a",
    whatsappFallback: "Escríbeme directo por WhatsApp",
    emailFallback: "o por correo",
    messageTemplate:
      "Hola, soy {name} de {business}. Quiero solicitar el diagnóstico gratuito de visibilidad para mi negocio.",
    websiteSuffix: " Sitio: {website}",
  },
  footer: {
    rights: "Todos los derechos reservados.",
  },
  about: {
    metaTitle: "Fernando Melgar — Páginas web y Google para negocios en Arandas, Jalisco",
    metaDescription:
      "Soy Fernando Melgar. Creo páginas web rápidas y posiciono negocios de Arandas y Los Altos de Jalisco en Google, Google Maps y ChatGPT.",
    eyebrow: "Páginas web y Google para negocios · Arandas, Jalisco",
    lead: "Soy Fernando Melgar. Ayudo a clínicas, despachos y negocios de Arandas y Los Altos de Jalisco —y a clientes en EE. UU.— a tener una página web rápida y aparecer en Google, Google Maps y ChatGPT cuando alguien busca lo que ofrecen.",
    bioTitle: "Quién soy",
    bio: [
      "Vivo y trabajo en Arandas, Jalisco. Desde 2017 hago páginas web por mi cuenta y desde 2022 soy desarrollador web en Scio, donde me encargo de que nueve sitios de educación en línea en Estados Unidos carguen rápido y aparezcan en los primeros resultados de búsqueda.",
      "Antes de dedicarme de lleno al código trabajé cinco años atendiendo clientes y dirigiendo operaciones en restaurantes y una vinícola en Playa del Carmen y Arandas. Esa etapa me enseñó algo que aplico en cada proyecto: una página bonita no sirve de nada si no se traduce en clientes entrando por la puerta o escribiendo por WhatsApp.",
      "Hoy aplico el mismo estándar técnico de plataformas grandes en Estados Unidos a negocios locales: sitios claros que cargan al instante, fichas de Google Maps bien configuradas y videos cortos pensados para generar confianza real.",
    ],
    hobbiesTitle: "Fuera de la pantalla",
    hobbies: [
      "Entreno para triatlón de media distancia (70.3), combinando natación, ciclismo y carreras de montaña en Jalisco —he corrido eventos como Ultra Trail Tequila, Ultra Trail Tapalpa y el Maratón de Guadalajara—. Esa disciplina de entrenar paso a paso con métricas reales es la misma con la que mido cada sitio web que entrego.",
      "También me apasiona grabar y editar video corto de mis entrenamientos y rutas. Ese hábito audiovisual es justo lo que llevo a los negocios con los que trabajo: mostrar en cámara cómo trabajan, quién está detrás y por qué vale la pena elegirlos, sin producciones complicadas.",
    ],
    experienceTitle: "Trayectoria",
    experience: [
      {
        period: "2022 – hoy",
        role: "Desarrollador web",
        org: "Scio (remoto, EE. UU.)",
        body: "Optimización de velocidad, estructura y posicionamiento en Google para un grupo educativo estadounidense con 9 sitios web de alto tráfico (Angular SSR, WordPress, Laravel y Craft CMS).",
      },
      {
        period: "2017 – hoy",
        role: "Consultor independiente",
        org: "Fernando Melgar",
        body: "Páginas web rápidas, posicionamiento en Google y Google Maps, recomendación en asistentes de IA y videos cortos para clínicas, despachos y comercios de Arandas y Los Altos de Jalisco.",
      },
      {
        period: "2014 – 2021",
        role: "Atención a clientes y operación comercial",
        org: "Playa del Carmen y Arandas",
        body: "Cinco años en contacto directo con clientes y operación en Cervecería Chapultepec y Vinícola Santa Bárbara.",
      },
    ],
    capabilitiesTitle: "En qué te puedo ayudar",
    capabilities: [
      "Páginas web rápidas y claras hechas a la medida",
      "Aparecer en Google y Google Maps en tu ciudad",
      "Que ChatGPT y otros asistentes de IA recomienden tu negocio",
      "Videos cortos para redes sociales que muestran tu trabajo real",
      "Optimización de velocidad y estructura técnica para sitios existentes (SEO técnico y Schema.org)",
    ],
    locationTitle: "Ubicación",
    location:
      "Estoy en Arandas, Jalisco, México. Trabajo de forma presencial en Arandas y Los Altos de Jalisco, y de forma remota con negocios en Guadalajara, Estados Unidos y Canadá (en español o en inglés).",
    elsewhereTitle: "Perfiles oficiales",
    cta: "Agendar diagnóstico gratuito",
  },
  brandManual: {
    metaTitle: "Manual de marca · Fernando Melgar",
    metaDescription: "Logo, colores, tipografía y reglas de uso de la marca Fernando Melgar.",
    title: "Manual de marca",
    intro: "Reglas mínimas para que el logo, los colores y la tipografía se vean igual en el sitio, en redes y en papel.",
    backHome: "Volver al inicio",
    logo: {
      title: "Logo",
      intro: "Isotipo FM con el punto acento (el “aquí estás” de la promesa). Se usa en tres versiones.",
      full: "Completo: isotipo + nombre. Uso principal (encabezado, documentos).",
      mark: "Isotipo: favicon, avatar y espacios pequeños.",
      mono: "Una tinta: fondos de color, sellos, impresión a un color.",
    },
    clearSpace: {
      title: "Área de respeto y tamaño mínimo",
      text: "Deja alrededor del isotipo un margen libre de al menos ¼ de su lado. Nada de texto ni bordes dentro de esa zona.",
      minSize: "Tamaño mínimo: 16 px en pantalla, 8 mm impreso.",
    },
    usage: {
      title: "Usos correctos e incorrectos",
      dosTitle: "Sí",
      dos: [
        "Usar los archivos generados por el script de marca, sin redibujar.",
        "Isotipo a color sobre fondos claros (blanco hueso o crema).",
        "Versión una tinta en negro tinta o blanco cuando el fondo es de color o fotografía.",
      ],
      dontsTitle: "No",
      donts: [
        "Deformar, rotar o cambiar la proporción.",
        "Cambiar los colores o quitar el punto acento.",
        "Aplicar sombras, degradados o contornos.",
        "Poner el isotipo a color sobre fondos terracota u oscuros sin contraste.",
      ],
    },
    colors: {
      title: "Colores",
      intro: "Salen de theme.config.ts: cambiar ahí actualiza sitio, favicon e imágenes. El terracota es solo para llamadas a la acción y el logo.",
    },
    type: {
      title: "Tipografía",
      display: "Bricolage Grotesque 700 — títulos (h1, h2) y nombre en el logo.",
      body: "Geist — texto corrido, botones y formularios.",
      sample: "Te acerco a tus clientes donde te buscan.",
    },
    icons: {
      title: "Iconografía",
      text: "Lucide (licencia ISC) como SVG inline: trazo de 2 px, esquinas redondeadas y color heredado del texto. Sin librerías JS.",
    },
    downloads: {
      title: "Archivos",
      intro: "Se generan con npm run brand. Para la firma de correo enlaza la imagen pública (no la adjuntes).",
    },
  },
};

export default es;
