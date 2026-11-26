/**
 * Generadores de datos estructurados Schema.org (JSON-LD).
 *
 * Sitio A (portafolio): Person + ProfessionalService + WebSite + FAQPage + OfferCatalog + ProfilePage.
 * Sitio B (dental): reemplazar `businessType` por ["Dentist", "MedicalClinic"] y añadir
 * `openingHoursSpecification` y `medicalSpecialty` en `buildBusiness` (ver README).
 */

import type { Faq, SiteContent } from "@/content";
import { absoluteUrl, localeTags, localizedUrl, routeUrl, siteConfig, type Locale } from "./site.config";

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
  return {
    "@type": "Person",
    "@id": ids.person,
    name: person.name,
    ...(person.alternateName && { alternateName: person.alternateName }),
    description: content.about.summary,
    jobTitle: person.jobTitle[locale],
    image: absoluteUrl(person.photo || person.image),
    url: siteConfig.url,
    mainEntityOfPage: routeUrl("about", locale),
    worksFor: [{ "@id": ids.business }, { "@type": "Organization", name: person.employer.name }],
    homeLocation: {
      "@type": "Place",
      name: `${location.city}, ${location.region}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: location.city,
        addressRegion: location.region,
        addressCountry: location.countryCode,
      },
    },
    ...(person.alumniOf && { alumniOf: { "@type": "EducationalOrganization", name: person.alumniOf } }),
    hasOccupation: {
      "@type": "Occupation",
      name: content.about.occupation,
      occupationLocation: { "@type": "City", name: location.city },
      skills: content.about.specialties.join(", "),
    },
    sameAs: sameAs(),
    knowsAbout: [
      "Technical SEO",
      "Local SEO",
      "Generative Engine Optimization",
      "Core Web Vitals",
      "Schema.org",
      "Next.js",
      "Short-form video marketing",
    ],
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
      },
      buildWebSite(locale, content),
      buildPerson(locale, content),
      buildBusiness(locale, content),
    ],
  };
}
