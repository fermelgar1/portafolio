/** Contrato del contenido. Cada idioma implementa exactamente esta forma. */

export interface Faq {
  question: string;
  answer: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  /** "Pago único" / "Mensual" */
  billing: string;
  price: string;
  /** Precio mínimo numérico para Offer en JSON-LD */
  priceFrom: number;
  priceTo: number;
  currency: "MXN" | "USD";
  description: string;
  deliverables: string[];
  featured?: boolean;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
    /** Propuesta de valor en una oración (llms.txt) */
    tagline: string;
  };
  nav: {
    services: string;
    method: string;
    faq: string;
    contact: string;
    about: string;
    skipToContent: string;
    switchLanguage: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  problem: {
    title: string;
    intro: string;
    traditionalTitle: string;
    traditional: string[];
    omnichannelTitle: string;
    omnichannel: string[];
  };
  authority: {
    title: string;
    intro: string;
    highlights: { title: string; body: string }[];
    caseStudyTitle: string;
    caseStudyPending: string;
  };
  services: {
    title: string;
    intro: string;
    cta: string;
    packages: ServicePackage[];
  };
  faq: {
    title: string;
    items: Faq[];
  };
  contact: {
    title: string;
    intro: string;
    nameLabel: string;
    businessLabel: string;
    websiteLabel: string;
    websitePlaceholder: string;
    submit: string;
    /** Botón cuando no hay WhatsApp configurado (envío por correo). */
    submitEmail: string;
    /** Texto previo al email cuando no hay WhatsApp. */
    emailDirect: string;
    whatsappFallback: string;
    emailFallback: string;
    /** Placeholders: {name}, {business}, {website} */
    messageTemplate: string;
    websiteSuffix: string;
  };
  footer: {
    rights: string;
  };
  /** Página /sobre-mi (/about): entidad Person para búsquedas del nombre. */
  about: {
    /** <title> con el nombre primero. */
    metaTitle: string;
    metaDescription: string;
    /** Antetítulo sobre el <h1> (el h1 es el nombre). */
    eyebrow: string;
    lead: string;
    /** Descripción corta de la persona (JSON-LD Person.description y llms.txt). */
    summary: string;
    bioTitle: string;
    bio: string[];
    experienceTitle: string;
    experience: { period: string; role: string; org: string; body: string }[];
    specialtiesTitle: string;
    specialties: string[];
    locationTitle: string;
    location: string;
    elsewhereTitle: string;
    cta: string;
    /** Ocupación (JSON-LD hasOccupation). */
    occupation: string;
  };
  /** Mini manual de marca en /[lang]/marca (noindex). */
  brandManual: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    backHome: string;
    logo: { title: string; intro: string; full: string; mark: string; mono: string };
    clearSpace: { title: string; text: string; minSize: string };
    usage: { title: string; dosTitle: string; dos: string[]; dontsTitle: string; donts: string[] };
    colors: { title: string; intro: string };
    type: { title: string; display: string; body: string; sample: string };
    icons: { title: string; text: string };
    downloads: { title: string; intro: string };
  };
}
