import type { SiteContent } from "./types";

const en: SiteContent = {
  meta: {
    title: "Get Your Business on Google & Google Maps | Fernando Melgar",
    description:
      "Not showing up on Google Maps or ChatGPT? Fast small business websites, Google profile setup and short videos to get more customers. US, Canada, Mexico.",
    tagline:
      "Fast websites and visibility on Google, Google Maps, and ChatGPT for businesses in Arandas, Jalisco, and the U.S.",
  },
  nav: {
    services: "Services",
    method: "Method",
    faq: "FAQ",
    contact: "Free audit",
    about: "About",
    skipToContent: "Skip to content",
    switchLanguage: "Switch language",
  },
  hero: {
    badge: "Web architecture & SEO proven on high-traffic platforms",
    title: "Get customers to find you on Google, Google Maps and ChatGPT",
    subtitle:
      "One system that connects short-form video, an ultra-fast website and structured data, so customers find you on Google Maps, on Instagram and TikTok, and when they ask ChatGPT, Gemini or Perplexity.",
    primaryCta: "Book a free audit",
    secondaryCta: "See the case study",
  },
  problem: {
    title: "Why your business doesn't show up on Google, even if you post on social",
    intro:
      "Most businesses post on social, have a website and hope for results. Without a link between channels, every effort leaks away.",
    traditionalTitle: "What most businesses do",
    traditional: [
      "Social media disconnected from search intent",
      "Slow websites on heavy platforms Google penalizes",
      "Zero presence in ChatGPT, Gemini or Perplexity",
      "Neglected Google Maps reviews",
    ],
    omnichannelTitle: "What I do: everything connected",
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
    title: "Real experience building websites Google can find",
    intro:
      "Before working with local businesses, I optimized performance and technical SEO in high-volume environments. The same rigor goes into every site I ship.",
    highlights: [
      {
        title: "4+ years in the US",
        body: "Web engineering and technical SEO (2022–2026) for a US online education group: 670+ merged pull requests across 6 repositories and 9 brands, using Angular SSR, WordPress, Laravel and Craft CMS.",
      },
      {
        title: "Technical SEO and structured data",
        body: "Audit of 700 URLs and a Schema.org template for 211 product pages, validated by 71 automated tests with 0 errors in Rich Results Test. Automated sitemaps for 11 sites and videos with AI-readable transcripts.",
      },
      {
        title: "Measurable performance",
        body: "Core Web Vitals fixes measured with Lighthouse and Playwright: hero image cut from 173 KB to 80 KB, header layout shift (CLS) removed on SSR pages, and 166 pages taken out of quirks mode after crawling 665 URLs.",
      },
    ],
    caseStudyTitle: "Case study: dental clinic in Arandas, Mexico",
    caseStudyPending:
      "Pilot project in progress. Real metrics will be published here: calls, organic reach, bookings and AI mentions.",
  },
  services: {
    title: "Pricing: website, Google Maps and video for your business",
    intro: "Start with the digital foundations, then scale with a monthly content and visibility retainer.",
    cta: "Request an audit",
    packages: [
      {
        id: "digital-foundations",
        name: "Website + Google Maps profile",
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
        name: "Monthly plan: Google Maps & video",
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
        name: "Full monthly plan: Google, social & ChatGPT",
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
        question: "How do I get my business recommended by ChatGPT?",
        answer:
          "Through GEO (Generative Engine Optimization), optimization for generative engines like ChatGPT, Gemini and Perplexity. More and more people ask AI which dentist, lawyer or clinic to choose. If your business lacks structured data and clear, crawlable information, AI recommends your competitors instead.",
      },
      {
        question: "Why is my website slow and not showing up on Google?",
        answer:
          "Template-heavy sites with many plugins load slowly and ship messy HTML. Google rewards speed and semantic clarity, and AI crawlers need clean information. A modern static site loads in under a second and gets indexed better.",
      },
      {
        question: "Do Reels and TikTok videos help my business show up on Google?",
        answer:
          "Each video answers a real customer question. Its transcript becomes a web article with structured data that Google and AI can index. The same piece of content works on social, in search and in AI engines.",
      },
      {
        question: "How do I get my business to show up first on Google Maps?",
        answer:
          "Through local SEO, which gets you into Google Maps and location-based searches such as “dental implants in Austin”. It relies on your Google Business Profile, reviews and location data. Traditional SEO competes for general searches with no location intent.",
      },
      {
        question: "How long does it take for my business to show up on Google?",
        answer:
          "Technical and Google Business Profile improvements show up within the first weeks. Sustained growth in reviews, local searches and AI mentions usually consolidates between the second and third month of consistent production.",
      },
      {
        question: "Do I have to film or edit the videos myself?",
        answer:
          "No. We use the One-Shoot method: a single 90-minute session at your location with a script of 8 to 10 frequently asked questions. That session produces all of the month's videos and web articles, with no filming or editing on your side.",
      },
      {
        question: "How much does a website for a small business cost?",
        answer:
          "A website with a Google Maps profile is a one-time payment of $8,500 to $14,000 MXN. Monthly video and visibility plans range from $7,000 to $18,000 MXN per month. I set the exact price after the free audit.",
      },
    ],
  },
  contact: {
    title: "Free audit: where does your business show up today?",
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
  },
  about: {
    metaTitle: "Fernando Melgar — Web Development & Search Visibility",
    metaDescription:
      "I’m Fernando Melgar. I build fast websites and optimize local and U.S. businesses to show up on Google, Google Maps, and AI assistants.",
    eyebrow: "Web Development & Search Visibility · Based in Mexico",
    lead: "I’m Fernando Melgar. I build fast websites and search-ready digital presences so clinics, service firms, and local businesses show up where customers look—on Google, Google Maps, and AI assistants like ChatGPT.",
    bioTitle: "About me",
    bio: [
      "I’m based in Arandas, Jalisco, Mexico, working seamlessly in both English and Spanish with clients in the U.S. and locally. Since 2017 I’ve built websites independently, and since 2022 I’ve worked as a frontend developer at Scio, focusing on technical SEO, structured data, and web performance for a U.S. online education group operating nine high-traffic websites.",
      "Before moving full-time into software development, I spent five years in hospitality and retail management in Playa del Carmen and Jalisco. That background shapes how I build: clean code and fast load times only matter if they turn visitors into real inquiries and booked clients.",
    ],
    hobbiesTitle: "Outside of work",
    hobbies: [
      "I train for 70.3 half-Ironman triathlons across swimming, cycling, and trail running—having raced events like Ultra Trail Tequila, Ultra Trail Tapalpa, and the Guadalajara Marathon. Endurance training taught me to rely on steady execution and real metrics rather than guesswork, which is the exact approach I bring to web performance and SEO.",
      "I also shoot and edit short-form athletic videos on the road and trails. That hands-on video workflow carries straight into my client work, helping businesses show the real people and craft behind their brand on social media.",
    ],
    experienceTitle: "Experience",
    experience: [
      {
        period: "2022 – Present",
        role: "Frontend Developer",
        org: "Scio (U.S. Education Platform)",
        body: "Technical SEO, Schema.org structured data, and Core Web Vitals optimization across 9 web properties built with Angular SSR, WordPress, Laravel, and Craft CMS.",
      },
      {
        period: "2017 – Present",
        role: "Independent Web & Search Consultant",
        org: "Fernando Melgar",
        body: "Custom fast websites, local Google visibility, AI search readiness, and short-form video production for clinics, service firms, and local businesses.",
      },
      {
        period: "2014 – 2021",
        role: "Customer Operations & Management",
        org: "Playa del Carmen & Jalisco",
        body: "Five years of hands-on customer service and operations management at Cervecería Chapultepec and Vinícola Santa Bárbara.",
      },
    ],
    capabilitiesTitle: "What I do",
    capabilities: [
      "Fast, conversion-focused websites (Next.js, React, Angular)",
      "Technical SEO & Core Web Vitals optimization",
      "Structured data (Schema.org) for Google and AI search engines",
      "Local Google Business Profile setup & optimization",
      "Short-form video production for business social channels",
    ],
    locationTitle: "Location",
    location:
      "Based in Arandas, Jalisco, Mexico. Available for remote projects across the U.S. and Canada in English or Spanish, and on-site in Jalisco.",
    elsewhereTitle: "Official profiles",
    cta: "Book a free audit",
  },
  brandManual: {
    metaTitle: "Brand guidelines · Fernando Melgar",
    metaDescription: "Logo, colors, typography and usage rules for the Fernando Melgar brand.",
    title: "Brand guidelines",
    intro: "Minimal rules so the logo, colors and type look the same on the site, on social media and in print.",
    backHome: "Back to home",
    logo: {
      title: "Logo",
      intro: "FM mark with the accent dot (the “you are here” of the promise). It comes in three versions.",
      full: "Full: mark + name. Primary use (header, documents).",
      mark: "Mark: favicon, avatar and small spaces.",
      mono: "One color: colored backgrounds, stamps, single-ink print.",
    },
    clearSpace: {
      title: "Clear space and minimum size",
      text: "Keep a free margin of at least ¼ of the mark's side around it. No text or borders inside that area.",
      minSize: "Minimum size: 16 px on screen, 8 mm in print.",
    },
    usage: {
      title: "Do's and don'ts",
      dosTitle: "Do",
      dos: [
        "Use the files generated by the brand script; don't redraw them.",
        "Color mark on light backgrounds (off-white or cream).",
        "One-color version in ink black or white on colored or photo backgrounds.",
      ],
      dontsTitle: "Don't",
      donts: [
        "Stretch, rotate or change the proportions.",
        "Change the colors or remove the accent dot.",
        "Add shadows, gradients or outlines.",
        "Place the color mark on terracotta or dark backgrounds without contrast.",
      ],
    },
    colors: {
      title: "Colors",
      intro: "They come from theme.config.ts: changing them there updates the site, favicon and images. Terracotta is only for calls to action and the logo.",
    },
    type: {
      title: "Typography",
      display: "Bricolage Grotesque 700 — headings (h1, h2) and the name in the logo.",
      body: "Geist — body text, buttons and forms.",
      sample: "I bring you closer to your customers, wherever they look for you.",
    },
    icons: {
      title: "Icons",
      text: "Lucide (ISC license) as inline SVG: 2 px stroke, rounded joins and color inherited from text. No JS libraries.",
    },
    downloads: {
      title: "Files",
      intro: "Generated with npm run brand. For the email signature, link the public image (don't attach it).",
    },
  },
};

export default en;
