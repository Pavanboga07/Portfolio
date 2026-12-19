export const PROFILE = {
  displayName: "Pavan Boga",
  fullName: "Parshuram Boga",
  monogram: "PB",
  role: "Freelance Web Developer & AI Builder",
  education: "Final-year B.Tech, Artificial Intelligence & Data Science",
  college: "N. K. Orchid College",
  graduationYear: "2027",
  location: "India · Working with clients worldwide",
  availability: "Available for remote work worldwide",
  email: "pavanboga07@gmail.com",
  github: "https://github.com/Pavanboga07",
  linkedin: "https://www.linkedin.com/in/parshuramboga07",
  achievement: "1st Place, Hack to Future 3.0 National Hackathon (2026) — SentinelX",
} as const;

export const HERO = {
  eyebrow: "Available for freelance projects",
  headlineLead: "I build websites that bring local businesses",
  headlineEmphasis: "more enquiries.",
  subheadline:
    "I'm Pavan Boga, a web developer and AI builder from India working with clients worldwide. I create fast, mobile-first websites for salons, clinics, shops and startups — with clear pricing, online booking/enquiry flows and clean design that builds trust.",
  primaryCta: "See my work",
  secondaryCta: "Start a project",
  proofStrip: [
    "Live client website",
    "3 live demo builds",
    "Hack to Future 3.0 winner",
    "Websites from $199",
  ],
} as const;

export interface ProjectItem {
  id: "vasundhara" | "solis" | "noma" | "relayops";
  title: string;
  label: string;
  labelTone: "live" | "demo";
  category: string;
  description: string;
  features: string[];
  tags: string[];
  liveUrl: string;
  githubUrl?: string;
  disclaimer?: string;
  featured?: boolean;
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "vasundhara",
    title: "Vasundhara Makeover",
    label: "Live client project",
    labelTone: "live",
    category: "Beauty Parlour, Salon & Makeup Artist · Solapur",
    description:
      "A complete multi-page website built for a local beauty parlour, salon, and makeup studio in Solapur. Designed for mobile visitors to browse clear service pricing and send structured booking enquiries straight to WhatsApp.",
    features: [
      "6 pages: Home, Services, Makeup, Bridal, About, and Contact",
      "Around 56 priced services across 7 filterable categories",
      "3 bridal packages clearly laid out (₹14,999 / ₹19,999 / ₹24,999)",
      "WhatsApp-first structured enquiry form (name, service, date, salon/on-location, notes)",
      "Instagram reels section, Google Maps directions, clean URLs & local-SEO page titles",
    ],
    tags: ["Client Website", "6 Pages", "Filterable Pricing", "WhatsApp Booking", "Local SEO"],
    liveUrl: "https://vasundharamakeover.live/",
    featured: true,
  },
  {
    id: "solis",
    title: "Solis Dental Studio",
    label: "Demo",
    labelTone: "demo",
    category: "Clinic Website Demo",
    description:
      "A calm, trustworthy dental clinic website demo presenting treatments with upfront pricing, specialist profiles, clinic hours, location details, and a clear appointment-booking flow.",
    features: [
      "Transparent treatment menu with clear descriptions",
      "Specialist profiles, clinic hours & location/map section",
      "Structured appointment-booking flow built for mobile",
    ],
    tags: ["Healthcare Demo", "Clear Pricing", "Booking Flow", "Responsive UI"],
    liveUrl: "https://clinic-site-one.vercel.app",
    githubUrl: "https://github.com/Pavanboga07/clinic-site",
    disclaimer:
      "Demo build — the clinic, doctors, reviews, and numbers shown on this site are fictional sample content.",
  },
  {
    id: "noma",
    title: "Noma Carry Co.",
    label: "Demo",
    labelTone: "demo",
    category: "E-Commerce Website Demo",
    description:
      "A minimalist e-commerce storefront demo for everyday-carry and desk essentials. Built to showcase products cleanly with clear pricing, material breakdowns, shipping/warranty sections, and a focused shopping experience.",
    features: [
      "Clean product collection layout with clear pricing",
      "Dedicated materials, shipping & warranty information sections",
      "Minimalist, mobile-first browsing and product detail flow",
    ],
    tags: ["E-Commerce Demo", "Product Catalogue", "Clear Pricing", "Minimalist UI"],
    liveUrl: "https://e-commerce-site-pavanboga07s-projects.vercel.app",
    githubUrl: "https://github.com/Pavanboga07/e-commerce-site",
    disclaimer:
      "Demo build — products, shipping, and warranty details shown on this site are fictional sample content.",
  },
  {
    id: "relayops",
    title: "RelayOps AI",
    label: "Demo",
    labelTone: "demo",
    category: "SaaS / AI Product Website Demo",
    description:
      "A modern SaaS landing page demo for an AI agents product. Structured around a strong hero with product visual, clear how-it-works walkthrough, feature grid, pricing tiers, and demo/waitlist CTA.",
    features: [
      "Product-focused hero visual with clear positioning",
      "How-it-works sequence, feature grid & pricing tiers",
      "Conversion-oriented demo and waitlist call-to-action",
    ],
    tags: ["SaaS Demo", "AI Product UI", "Pricing Tiers", "Waitlist CTA"],
    liveUrl: "https://saas-ai-site-pavanboga07s-projects.vercel.app",
    githubUrl: "https://github.com/Pavanboga07/saas-ai-site",
    disclaimer:
      "Demo build — metrics and testimonials shown on this site are fictional sample content.",
  },
];

export interface AIProjectItem {
  title: string;
  badge?: string;
  description: string;
  stack: string[];
  githubUrl: string;
}

export const AI_PROJECTS: AIProjectItem[] = [
  {
    title: "AI Nexus",
    description:
      "Multi-agent LLM orchestration system with RAG and retrieval pipelines designed for grounded responses.",
    stack: ["Python", "FastAPI", "PostgreSQL/pgvector", "Redis", "Docker"],
    githubUrl: "https://github.com/Pavanboga07",
  },
  {
    title: "SentinelX",
    badge: "1st Place · Hack to Future 3.0 (2026)",
    description:
      "Verification-first AI safety and guardrail project awarded 1st place at the Hack to Future 3.0 National Hackathon.",
    stack: ["AI Safety", "Verification", "Guardrails", "Hackathon Winner"],
    githubUrl: "https://github.com/Pavanboga07",
  },
  {
    title: "TrackSense",
    description:
      "AI project developed over roughly six months, using local models via Ollama for cost-effective inference.",
    stack: ["Ollama", "Local LLMs", "Python", "Inference"],
    githubUrl: "https://github.com/Pavanboga07",
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  benefit: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "business",
    title: "Business websites",
    description:
      "Complete multi-page sites for salons, clinics, gyms, coaching classes, cafés, and local shops.",
    benefit: "Clear services, prices, photos, and directions so visitors know what you offer right away.",
  },
  {
    id: "landing",
    title: "Landing pages",
    description:
      "One focused, fast-loading page built around a specific offer, service, or new business launch.",
    benefit: "Direct messaging and a clear enquiry path without clutter or distractions.",
  },
  {
    id: "ecommerce",
    title: "E-commerce / catalogue websites",
    description:
      "Clean product listings, cart flows, and WhatsApp ordering tailored for local shops.",
    benefit: "Makes browsing products easy on phones and keeps ordering simple for your customers.",
  },
  {
    id: "webapps",
    title: "Web apps & MVPs",
    description:
      "Dashboards, booking systems, admin panels, and login-based tools for growing businesses and startups.",
    benefit: "Practical full-stack builds designed to validate ideas or replace messy manual tracking.",
  },
  {
    id: "ai",
    title: "AI add-ons",
    description:
      "WhatsApp FAQ assistants, AI chat, document Q&A (RAG), and practical workflow automation.",
    benefit: "Handle repetitive questions and internal lookups without complicated enterprise tooling.",
  },
  {
    id: "care",
    title: "Care & maintenance",
    description:
      "Ongoing content updates, bug fixes, and small improvements after your website goes live.",
    benefit: "Keep prices, photos, and offers current without worrying about code or hosting.",
  },
];

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  period?: string;
  tag?: string;
  highlight?: boolean;
  summary: string;
  features: string[];
  ctaLabel: string;
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: "Landing Page — $199",
    name: "Landing Page",
    price: "$199",
    tag: "Starter package",
    summary: "A focused single-page website ready in about 3–5 days.",
    features: [
      "One mobile-first page",
      "Services, prices & photo gallery",
      "Google Maps location & directions",
      "Booking / enquiry button (WhatsApp, email or your booking tool)",
      "Two revision rounds included",
    ],
    ctaLabel: "Choose Landing Page",
  },
  {
    id: "Business Website — $399",
    name: "Business Website",
    price: "$399",
    tag: "Most popular",
    highlight: true,
    summary: "A full multi-page presence built to present everything clearly.",
    features: [
      "Around 5 custom pages",
      "Service catalogue with clear pricing",
      "Photo gallery & business story",
      "Enquiry / booking form flow",
      "Basic Google / local SEO setup",
    ],
    ctaLabel: "Choose Business Website",
  },
  {
    id: "Web App / MVP — from $799",
    name: "Web App / MVP",
    price: "$799",
    period: "starting from",
    summary: "Custom interactive products, portals, and startup MVPs.",
    features: [
      "User login & authentication",
      "Dashboard or admin panel",
      "Bookings or custom workflows",
      "Database & API integration",
      "AI features quoted by scope",
    ],
    ctaLabel: "Discuss Web App / MVP",
  },
  {
    id: "Maintenance — $49/month",
    name: "Maintenance",
    price: "$49",
    period: "/month",
    summary: "Simple post-launch care so your site stays accurate and healthy.",
    features: [
      "Text, price & photo updates",
      "Small layout adjustments",
      "Bug fixes & quick checks",
      "Email support when you need changes",
      "Cancel anytime — no lock-in",
    ],
    ctaLabel: "Add Maintenance",
  },
];

export const PRICING_TERMS =
  "50% advance to start, balance on delivery. Two revision rounds included. Domain is registered in the client's name — you own it. Prices in USD for international clients; India pricing available on request.";

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Chat & quote",
    description:
      "Tell me about your business; I suggest the right package and a fixed price.",
  },
  {
    number: "02",
    title: "Design & build",
    description:
      "I build the site with your services, prices and photos; you review a live preview link.",
  },
  {
    number: "03",
    title: "Revisions",
    description:
      "Two revision rounds to polish content, wording, and design details.",
  },
  {
    number: "04",
    title: "Launch & support",
    description:
      "Your site goes live on your own domain; optional $49/month maintenance after that.",
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Web",
    items: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Node.js",
    ],
  },
  {
    category: "Backend & data",
    items: [
      "Python",
      "FastAPI",
      "Java",
      "SQL",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Docker",
    ],
  },
  {
    category: "AI",
    items: [
      "LLM applications",
      "multi-agent systems",
      "RAG",
      "prompt engineering",
      "NLP",
      "Whisper",
      "Ollama",
      "scikit-learn",
    ],
  },
  {
    category: "Tools & deployment",
    items: ["Git", "GitHub", "Vercel"],
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "How much does a website cost?",
    answer:
      "Packages start at $199 for a focused Landing Page, $399 for a Business Website (~5 pages), and from $799 for a Web App or MVP. Ongoing maintenance is optional at $49/month. Prices are in USD for international clients, with India pricing available on request. All terms are clear upfront: 50% advance to start, balance on delivery.",
  },
  {
    question: "How long does it take?",
    answer:
      "A Landing Page is typically ready in about 3–5 days once I have your business details, services, and photos. Larger business websites, e-commerce catalogues, and web apps are scheduled with a clear timeline based on scope.",
  },
  {
    question: "Do I own my website and domain?",
    answer:
      "Yes. Your domain is always registered in your own name — you own it completely. There is no lock-in.",
  },
  {
    question: "Can customers book or order online?",
    answer:
      "Yes. I design booking, enquiry and ordering flows around how your customers already reach you — WhatsApp, email, or your existing booking tool (Fresha, Square, Calendly and similar).",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "Your business details, list of services and prices, photos (if you have them), your logo (if available), and the 50% advance to kick off the build.",
  },
  {
    question: "Do you maintain the site after launch?",
    answer:
      "Yes. I offer an optional $49/month maintenance plan covering updates, small changes, fixes, and ongoing support whenever you need tweaks.",
  },
];

export const BUSINESS_TYPES = [
  "Salon / Beauty Parlour",
  "Clinic / Healthcare",
  "Local Shop / Retail",
  "Café / Restaurant",
  "Gym / Fitness Studio",
  "Coaching Class / Education",
  "Startup / SaaS",
  "Other",
] as const;

export const PACKAGE_OPTIONS = [
  "Landing Page — $199",
  "Business Website — $399",
  "Web App / MVP — from $799",
  "Maintenance — $49/month",
  "AI Add-on / Custom Quote",
  "Not sure yet — help me choose",
] as const;
