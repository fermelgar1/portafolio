/**
 * Generadores de datos estructurados Schema.org (JSON-LD).
 *
 * Sitio A (portafolio): Person + ProfessionalService + WebSite + FAQPage + OfferCatalog + ProfilePage + Blog/BlogPosting.
 * Sitio B (dental): reemplazar `businessType` por ["Dentist", "MedicalClinic"] y añadir
 * `openingHoursSpecification` y `medicalSpecialty` en `buildBusiness` (ver README).
 */

import type { Faq, SiteContent } from "@/content";
import type { BlogPost } from "@/content/blog";
import { cmsOgImage } from "@/lib/media";
import { absoluteUrl, localeTags, localizedUrl, postUrl, routeUrl, siteConfig, type Locale } from "./site.config";

type JsonLd = Record<string, unknown>;

/** Tipo(s) Schema.org del negocio. Sitio B: ["Dentist", "MedicalClinic"]. */
export const businessType: string | string[] = "ProfessionalService";

const ids = {
  person: absoluteUrl("/#person"),
  business: absoluteUrl("/#business"),
  website: absoluteUrl("/#website"),
};

function sameAs() {
  return Object.values(siteConfig.social).filter(Boolean);
}

function buildPerson(locale: Locale, content: SiteContent): JsonLd {
  const { person, location } = siteConfig;
  const address = {
    "@type": "PostalAddress",
    addressLocality: location.city,
    addressRegion: location.region,
    addressCountry: location.countryCode,
  };
  return {
    "@type": "Person",
    "@id": ids.person,
    name: person.name,
    alternateName: person.alternateName,
    description: content.about.lead,
    jobTitle: person.jobTitle[locale],
    image: absoluteUrl(person.photo || person.image),
    url: siteConfig.url,
    mainEntityOfPage: routeUrl("about", locale),
    worksFor: { "@type": "Organization", name: person.employer.name },
    address,
    homeLocation: { "@type": "Place", name: `${location.city}, ${location.region}`, address },
    ...(person.alumniOf && { alumniOf: { "@type": "EducationalOrganization", name: person.alumniOf } }),
    knowsLanguage: ["es", "en"],
    knowsAbout: [
      "Desarrollo web",
      "SEO local",
      "Google Business Profile",
      "Datos estructurados Schema.org",
      "Producción de video corto",
      "Next.js",
      "Angular",
    ],
    sameAs: sameAs(),
  };
}

function buildBusiness(locale: Locale, content: SiteContent): JsonLd {
  const { location, contact } = siteConfig;
  return {
    "@type": businessType,
    "@id": ids.business,
    name: siteConfig.businessName,
    description: content.meta.description,
    url: localizedUrl(locale),
    image: absoluteUrl(siteConfig.person.image),
    email: contact.email,
    ...(contact.whatsapp && { telephone: `+${contact.whatsapp}` }),
    founder: { "@id": ids.person },
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: location.city,
      addressRegion: location.region,
      addressCountry: location.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: location.geo.latitude,
      longitude: location.geo.longitude,
    },
    areaServed: siteConfig.areaServed.map((name) => ({ "@type": "Place", name })),
    sameAs: sameAs(),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: content.services.title,
      itemListElement: content.services.packages.map((pkg, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: pkg.name,
          description: pkg.description,
          provider: { "@id": ids.business },
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: pkg.priceFrom,
          maxPrice: pkg.priceTo,
          priceCurrency: pkg.currency,
        },
      })),
    },
  };
}

function buildWebSite(locale: Locale, content: SiteContent): JsonLd {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: siteConfig.url,
    name: siteConfig.businessName,
    description: content.meta.tagline,
    inLanguage: localeTags[locale].hreflang,
    publisher: { "@id": ids.business },
  };
}

export function buildFaqPage(faqs: Faq[], locale: Locale, pageUrl: string): JsonLd {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    inLanguage: localeTags[locale].hreflang,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** Grafo completo para la página de inicio. */
export function buildHomeGraph(locale: Locale, content: SiteContent): JsonLd {
  const pageUrl = localizedUrl(locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebSite(locale, content),
      buildPerson(locale, content),
      buildBusiness(locale, content),
      buildFaqPage(content.faq.items, locale, pageUrl),
    ],
  };
}

/** Grafo de /sobre-mi (/about): ProfilePage cuyo mainEntity es la Person del sitio. */
export function buildAboutGraph(locale: Locale, content: SiteContent): JsonLd {
  const pageUrl = routeUrl("about", locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        url: pageUrl,
        name: content.about.metaTitle,
        description: content.about.metaDescription,
        inLanguage: localeTags[locale].hreflang,
        isPartOf: { "@id": ids.website },
        mainEntity: { "@id": ids.person },
        hasPart: content.about.projects.map((p) => ({ "@id": `${pageUrl}#${p.id}` })),
      },
      ...content.about.projects.map((p) => ({
        "@type": "SoftwareSourceCode",
        "@id": `${pageUrl}#${p.id}`,
        url: `${pageUrl}#${p.id}`,
        name: p.title,
        description: p.summary,
        inLanguage: localeTags[locale].hreflang,
        author: { "@id": ids.person },
        keywords: p.tags.join(", "),
        ...(p.status && { creativeWorkStatus: p.status }),
        ...(p.repoUrl && { codeRepository: p.repoUrl }),
      })),
      buildWebSite(locale, content),
      buildPerson(locale, content),
      buildBusiness(locale, content),
    ],
  };
}

const blogId = (locale: Locale) => `${routeUrl("blog", locale)}#blog`;

/** Grafo del índice /blog: Blog con sus BlogPosting resumidos. */
export function buildBlogGraph(locale: Locale, content: SiteContent, posts: BlogPost[]): JsonLd {
  const pageUrl = routeUrl("blog", locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": blogId(locale),
        url: pageUrl,
        name: content.blog.metaTitle,
        description: content.blog.metaDescription,
        inLanguage: localeTags[locale].hreflang,
        isPartOf: { "@id": ids.website },
        author: { "@id": ids.person },
        publisher: { "@id": ids.business },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          "@id": `${postUrl(locale, post.slug)}#article`,
          url: postUrl(locale, post.slug),
          headline: post.title,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
        })),
      },
      buildWebSite(locale, content),
      buildPerson(locale, content),
      buildBusiness(locale, content),
    ],
  };
}

/** Grafo de una entrada: BlogPosting (autor = Person, editor = negocio) dentro del Blog. */
export function buildPostGraph(locale: Locale, content: SiteContent, post: BlogPost): JsonLd {
  const url = postUrl(locale, post.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        inLanguage: localeTags[locale].hreflang,
        image: post.image ? cmsOgImage(post.image).url : absoluteUrl(siteConfig.ogImage[locale]),
        ...(post.tags?.length && { keywords: post.tags.join(", ") }),
        author: { "@id": ids.person },
        publisher: { "@id": ids.business },
        isPartOf: { "@id": blogId(locale) },
      },
      buildWebSite(locale, content),
      buildPerson(locale, content),
      buildBusiness(locale, content),
    ],
  };
}
