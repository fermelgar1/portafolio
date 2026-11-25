import type { SiteContent } from "./types";

const en: SiteContent = {
  meta: {
    title: "Omnichannel Visibility: SEO, GEO & Vertical Video | Fernando Melgar",
    description:
      "I make your business the first answer on Google, social media and AI assistants. Ultra-fast websites, local SEO, Generative Engine Optimization and short-form video for US, Canada and Mexico.",
    tagline:
      "Boutique agency that makes high-ticket businesses the first answer on Google, social media and AI search through technical SEO, GEO and vertical video.",
  },
  nav: {
    services: "Services",
    method: "Method",
    faq: "FAQ",
    contact: "Free audit",
    skipToContent: "Skip to content",
    switchLanguage: "Switch language",
  },
  hero: {
    badge: "Web architecture & SEO proven on high-traffic platforms",
    title: "I make your business the first answer on Google, social media and AI",
    subtitle:
      "One system that connects short-form video, an ultra-fast website and structured data, so customers find you on Google Maps, on Instagram and TikTok, and when they ask ChatGPT, Gemini or Perplexity.",
    primaryCta: "Book a free audit",
    secondaryCta: "See the case study",
  },
  problem: {
    title: "Fragmented presence vs. an omnichannel system",
    intro:
      "Most businesses post on social, have a website and hope for results. Without a link between channels, every effort leaks away.",
    traditionalTitle: "Traditional approach",
    traditional: [
      "Social media disconnected from search intent",
      "Slow websites on heavy platforms Google penalizes",
      "Zero presence in ChatGPT, Gemini or Perplexity",
      "Neglected Google Maps reviews",
    ],
    omnichannelTitle: "Omnichannel system",
    omnichannel: [
      "Short videos answering real customer questions",
      "Retention that turns into website visits",
      "Ultra-fast, indexed website (Core Web Vitals 95+)",
      "Structured data in JSON-LD and llms.txt",
      "Active recommendations in ChatGPT and Gemini",
      "More calls, messages and bookings",
    ],
  },
  authority: {
    title: "Frontend engineering and SEO proven at scale",
    intro:
      "Before working with local businesses, I optimized performance and technical SEO in high-volume environments. The same rigor goes into every site I ship.",
    highlights: [
      {
        title: "Experience at Aceable",
        body: "Frontend engineering and SEO optimization on a high-traffic US education platform.",
      },
      {
        title: "Measurable performance",
        body: "Static sites with semantic HTML, sub-second loads and 95+ PageSpeed targets on mobile and desktop.",
      },
      {
        title: "AI-ready",
        body: "Schema.org entity graphs, llms.txt files and robots.txt rules that welcome AI crawlers.",
      },
    ],
    caseStudyTitle: "Case study: dental clinic in Arandas, Mexico",
    caseStudyPending:
      "Pilot project in progress. Real metrics will be published here: calls, organic reach, bookings and AI mentions.",
  },
  services: {
    title: "Services & pricing",
    intro: "Start with the digital foundations, then scale with a monthly content and visibility retainer.",
    cta: "Request an audit",
    packages: [
      {
        id: "digital-foundations",
        name: "Digital Foundations",
        billing: "One-time",
        price: "$750 – $1,200 USD",
        priceFrom: 750,
        priceTo: 1200,
        currency: "USD",
        description: "The technical base that lets Google and AI understand your business.",
        deliverables: [
          "Ultra-fast landing page or website built for conversion",
          "Complete Schema.org JSON-LD (LocalBusiness, Service and more)",
          "/llms.txt file for AI engines",
          "Core Web Vitals 95+ on PageSpeed",
          "Google Business Profile setup and optimization",
        ],
      },
      {
        id: "local-visibility-retainer",
        name: "Local Visibility Retainer",
        billing: "Monthly",
        price: "$650 – $950 USD/mo",
        priceFrom: 650,
        priceTo: 950,
        currency: "USD",
        description: "Steady content to own your area on Google Maps and social.",
        deliverables: [
          "8 vertical videos per month (Reels, TikTok, Shorts)",
          "2 web articles or guides derived from the videos",
          "Strategic Google Maps review management",
          "Monthly visibility report",
        ],
        featured: true,
      },
      {
        id: "omnichannel-pro-retainer",
        name: "Omnichannel Pro Retainer",
        billing: "Monthly",
        price: "$1,200 – $1,800 USD/mo",
        priceFrom: 1200,
        priceTo: 1800,
        currency: "USD",
        description: "Dominant visibility across search, social and AI engines.",
        deliverables: [
          "12 to 16 vertical videos per month",
          "4 structured web pieces (dynamic FAQs and success stories)",
          "Ongoing optimization of mentions in ChatGPT, Perplexity and Gemini",
          "SEO/GEO rank tracking and executive attribution report",
        ],
      },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      {
        question: "What is GEO (Generative Engine Optimization) and why does my business need it?",
        answer:
          "GEO is optimization for generative engines like ChatGPT, Gemini and Perplexity. More and more people ask AI which dentist, lawyer or clinic to choose. If your business lacks structured data and clear, crawlable information, AI recommends your competitors instead.",
      },
      {
        question: "Why isn't a traditional WordPress website enough anymore?",
        answer:
          "Template-heavy sites with many plugins load slowly and ship messy HTML. Google rewards speed and semantic clarity, and AI crawlers need clean information. A modern static site loads in under a second and gets indexed better.",
      },
      {
        question: "How do short videos help with Google rankings?",
        answer:
          "Each video answers a real customer question. Its transcript becomes a web article with structured data that Google and AI can index. The same piece of content works on social, in search and in AI engines.",
      },
      {
        question: "What is the difference between local SEO and traditional SEO?",
        answer:
          "Local SEO gets you into Google Maps and location-based searches such as “dental implants in Austin”. It relies on your Google Business Profile, reviews and location data. Traditional SEO competes for general searches with no location intent.",
      },
      {
        question: "How long does it take to see results from an omnichannel retainer?",
        answer:
          "Technical and Google Business Profile improvements show up within the first weeks. Sustained growth in reviews, local searches and AI mentions usually consolidates between the second and third month of consistent production.",
      },
      {
        question: "How does video production work without disrupting my business?",
        answer:
          "We use the One-Shoot method: a single 90-minute session at your location with a script of 8 to 10 frequently asked questions. That session produces all of the month's videos and web articles, with no filming or editing on your side.",
      },
    ],
  },
  contact: {
    title: "Request your express audit",
    intro:
      "I'll send you a 60-second video showing where your competitors show up on Google and ChatGPT, and what's missing for you to appear. Free of charge.",
    nameLabel: "Your name",
    businessLabel: "Business name",
    websiteLabel: "Website or profile (optional)",
    websitePlaceholder: "https://",
    submit: "Send via WhatsApp",
    submitEmail: "Send via email",
    emailDirect: "Or email me directly at",
    whatsappFallback: "Message me directly on WhatsApp",
    emailFallback: "or by email",
    messageTemplate:
      "Hi, I'm {name} from {business}. I'd like to request the free visibility audit for my business.",
    websiteSuffix: " Website: {website}",
  },
  footer: {
    rights: "All rights reserved.",
    builtWith: "Static site built with Next.js and Tailwind CSS.",
  },
};

export default en;
