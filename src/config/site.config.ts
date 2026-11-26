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

export const siteConfig = {
  /** URL pública sin barra final. Se puede sobreescribir con NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fernandomelgar.dev").replace(/\/$/, ""),

  name: "Fernando Melgar",
  /** Nombre comercial del servicio (ProfessionalService). */
  businessName: "Fernando Melgar · Visibilidad Omnicanal",

  person: {
    name: "Fernando Melgar",
    jobTitle: { es: "Ingeniero Frontend y Especialista SEO/GEO", en: "Frontend Engineer & SEO/GEO Specialist" },
    image: "/og-image.png", // TODO: foto/retrato real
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

  /** Rutas indexables (sin prefijo de idioma). Alimenta sitemap.xml y llms.txt. */
  routes: [{ path: "", priority: 1, changeFrequency: "monthly" as const }],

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
