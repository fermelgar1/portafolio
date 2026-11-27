/**
 * Configuración central del sitio.
 *
 * Todo lo que identifica al negocio vive aquí. Para crear el Sitio B (consultorio
 * dental) se clona el repo y se editan SOLO:
 *   - src/config/site.config.ts   (este archivo)
 *   - src/config/theme.config.ts  (colores / tipografía)
 *   - src/config/schema.config.ts (tipos JSON-LD)
 *   - src/content/*               (textos por idioma)
 *
 * Los valores marcados con TODO son placeholders a reemplazar antes de producción.
 */

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

/** Etiquetas BCP 47 para hreflang / og:locale. */
export const localeTags: Record<Locale, { hreflang: string; og: string; label: string }> = {
  es: { hreflang: "es-MX", og: "es_MX", label: "Español" },
  en: { hreflang: "en-US", og: "en_US", label: "English" },
};

export interface Route {
  path: Record<Locale, string>;
  priority: number;
  changeFrequency: "monthly" | "weekly" | "yearly";
}

export const siteConfig = {
  /** URL pública sin barra final. Se puede sobreescribir con NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fernandomelgar.dev").replace(/\/$/, ""),

  name: "Fernando Melgar",
  /** Nombre comercial del servicio (ProfessionalService). */
  businessName: "Fernando Melgar",

  person: {
    name: "Fernando Melgar",
    jobTitle: {
      es: "Desarrollador web y especialista en posicionamiento en Google",
      en: "Web Developer & Search Visibility Specialist",
    },
    /** Nombre completo, para distinguir la entidad de homónimos. */
    alternateName: "Fernando Melgar Enriquez",
    image: "/og-image.png",
    /** Foto real (retrato cuadrado en /public). TODO: añadir el asset; vacío = no se muestra. */
    photo: "" as string,
    /** TODO: institución de estudios (alumniOf). Vacío = se omite del JSON-LD. */
    alumniOf: "" as string,
    /** Inicio de trayectoria, para JSON-LD/llms. */
    freelanceSince: 2017,
    employer: { name: "Scio", since: 2022 },
  },

  /** Imagen para redes (Open Graph/Twitter), 1200x630 por idioma. Se regeneran con `npm run brand`. */
  ogImage: { es: "/og-image.png", en: "/og-image-en.png" } as Record<Locale, string>,

  contact: {
    email: "hola@fernandomelgar.dev",
    /** Número internacional sin "+", espacios ni guiones (formato wa.me). */
    whatsapp: "" as string, // TODO: WhatsApp Business real. Vacío = CTAs por correo (mailto)
    whatsappMessage: {
      es: "Hola, quiero solicitar el diagnóstico gratuito de visibilidad para mi negocio",
      en: "Hi, I'd like to request the free visibility audit for my business",
    },
  },

  location: {
    city: "Arandas",
    region: "Jalisco",
    regionCode: "JAL",
    country: "México",
    countryCode: "MX",
    geo: { latitude: 20.7056, longitude: -102.3464 }, // centro aproximado de Arandas
  },

  /** Zonas de cobertura (areaServed). */
  areaServed: ["Arandas", "Los Altos de Jalisco", "Guadalajara", "United States", "Canada"],

  social: {
    linkedin: "https://www.linkedin.com/in/fernando-melgar-13ab19170/",
    github: "https://github.com/fermelgar1",
    instagram: "https://www.instagram.com/fermelgar1/",
    tiktok: "", // TODO
    youtube: "", // TODO
    upwork: "https://www.upwork.com/freelancers/~01419f442ff8821603",
  },

  /**
   * Rutas indexables con slug por idioma (sin prefijo de idioma).
   * Alimenta sitemap.xml, hreflang y llms.txt. El slug de cada idioma lo resuelve `[lang]/[slug]`.
   */
  routes: {
    home: { path: { es: "", en: "" }, priority: 1, changeFrequency: "monthly" },
    about: { path: { es: "sobre-mi", en: "about" }, priority: 0.8, changeFrequency: "monthly" },
    /** Índice del blog; las entradas (`blog/{slug}`) salen de `content/blog/` (ver `src/content/blog.ts`). */
    blog: { path: { es: "blog", en: "blog" }, priority: 0.7, changeFrequency: "weekly" },
  } satisfies Record<string, Route>,

  /** Ruta del caso de estudio (se activa en la Fase 4). */
  caseStudyPath: "" as string, // TODO: p.ej. "/casos/consultorio-dental"
} as const;

export type SiteConfig = typeof siteConfig;

/** Enlace de contacto directo: WhatsApp si hay número configurado; si no, correo. */
export function contactHref(locale: Locale, message?: string) {
  const { whatsapp, email, whatsappMessage } = siteConfig.contact;
  const text = encodeURIComponent(message ?? whatsappMessage[locale]);
  return whatsapp ? `https://wa.me/${whatsapp}?text=${text}` : `mailto:${email}?body=${text}`;
}

export function absoluteUrl(path = "") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${clean === "/" ? "/" : clean}`;
}

/** URL canónica de una ruta localizada (con barra final por `trailingSlash`). */
export function localizedUrl(locale: Locale, path = "") {
  const p = path.replace(/^\/|\/$/g, "");
  return absoluteUrl(`/${locale}/${p ? `${p}/` : ""}`);
}

export type RouteId = keyof typeof siteConfig.routes;

/** Ruta relativa (`/es/sobre-mi/`) de una ruta registrada, para enlaces internos. */
export function routePath(id: RouteId, locale: Locale) {
  const slug = siteConfig.routes[id].path[locale];
  return `/${locale}/${slug ? `${slug}/` : ""}`;
}

/** URL canónica de una ruta registrada en `siteConfig.routes`. */
export function routeUrl(id: RouteId, locale: Locale) {
  return localizedUrl(locale, siteConfig.routes[id].path[locale]);
}

/** Mapa hreflang → URL (incluye x-default) para metadata y sitemap. */
export function routeAlternates(id: RouteId) {
  return {
    ...Object.fromEntries(locales.map((l) => [localeTags[l].hreflang, routeUrl(id, l)])),
    "x-default": routeUrl(id, defaultLocale),
  };
}

/** Ruta del slug localizado (`[lang]/[slug]`) → id de ruta. */
export function routeBySlug(locale: Locale, slug: string) {
  return (Object.keys(siteConfig.routes) as RouteId[]).find(
    (id) => id !== "home" && siteConfig.routes[id].path[locale] === slug,
  );
}

/** Ruta relativa de una entrada del blog (`/es/blog/{slug}/`). */
export function postPath(locale: Locale, slug: string) {
  return `${routePath("blog", locale)}${slug}/`;
}

/** URL canónica de una entrada del blog. */
export function postUrl(locale: Locale, slug: string) {
  return localizedUrl(locale, `${siteConfig.routes.blog.path[locale]}/${slug}`);
}

/** hreflang → URL de las traducciones existentes de una entrada (x-default: idioma por defecto o el primero). */
export function postAlternates(slug: string, available: readonly Locale[]) {
  const fallback = available.includes(defaultLocale) ? defaultLocale : available[0];
  return {
    ...Object.fromEntries(available.map((l) => [localeTags[l].hreflang, postUrl(l, slug)])),
    ...(fallback && { "x-default": postUrl(fallback, slug) }),
  };
}
