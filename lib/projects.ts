export type ProjectStatus = "Live" | "Complete" | "In progress";

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  status: ProjectStatus;
  language: string;
  summary: string;
  description: string;
  tech: string[];
  highlights: string[];
  /** lucide-react icon name, mapped in the WorkSection component */
  icon: string;
  /** two-stop gradient [from, to] used for the card artwork */
  accent: [string, string];
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "trichogenics",
    title: "Trichogenics",
    client: "Peretz Medical Clinic",
    category: "Medical · Web app",
    year: "2026",
    status: "In progress",
    language: "Bilingual (EN / HE · RTL)",
    summary:
      "A premium, motion-rich rebuild of a hair-restoration clinic site — bilingual, SEO-preserving, and conversion-optimized.",
    description:
      "A full Next.js 15 rebuild of an ABHRS-certified hair-transplant clinic operating in Greece and Israel. Designed to preserve existing search rankings during the WordPress migration while modernizing UX with an AI hair-analysis hero, before/after galleries, and HubSpot-integrated booking. Fully bilingual with independent EN/HE content strategies and true RTL.",
    tech: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "next-intl",
      "Framer Motion",
      "Zod",
      "HubSpot",
    ],
    highlights: [
      "SEO-preserving URL migration with 301s, hreflang & JSON-LD",
      "AI hair-analysis hero (HairGen) + HubSpot consultation flow",
      "True RTL with independent Hebrew/English content",
    ],
    icon: "Stethoscope",
    accent: ["#0f766e", "#14b8a6"],
    liveUrl: "https://www.trichogenics.com",
  },
  {
    slug: "vtechazena",
    title: "V'Techazena",
    client: "Hadas · Custom Mural Studio",
    category: "Automation · Web",
    year: "2026",
    status: "In progress",
    language: "Hebrew (RTL)",
    summary:
      "An Instagram-to-WhatsApp lead funnel with an AI qualification bot, CRM, and self-service call booking — plus a premium portfolio site.",
    description:
      "An end-to-end, no-code lead-management system for a custom wall-mural business. It captures Instagram & Facebook comments, routes them into a WhatsApp chatbot powered by Claude that qualifies leads, logs everything to a Google Sheets CRM, books phone consultations against a Google Calendar, and nurtures stalled leads automatically. Paired with a motion-rich Next.js portfolio site.",
    tech: [
      "n8n",
      "Next.js",
      "GreenAPI (WhatsApp)",
      "Claude (OpenRouter)",
      "Meta Graph API",
      "Google Sheets / Calendar",
      "GSAP",
    ],
    highlights: [
      "LLM-classified IG/FB comment auto-reply funnel",
      "WhatsApp AI bot with lead qualification + memory",
      "Self-service call booking with calendar conflict checks",
    ],
    icon: "Brush",
    accent: ["#be185d", "#f97316"],
    repoUrl: "https://github.com/TheSuperShyy/vtechazena",
  },
  {
    slug: "shaked-insurance",
    title: "Shaked Insurance",
    client: "Didi Friedlander · Jerusalem",
    category: "Client website",
    year: "2026",
    status: "Complete",
    language: "Hebrew (RTL)",
    summary:
      "A modern, glassmorphic Hebrew landing page redesigning a dated insurance-agency site for a 25-year broker.",
    description:
      "A sophisticated RTL landing page for a Jerusalem insurance agency, replacing a dated legacy site. Built with a fintech-grade design language — indigo & gold branding, glassmorphism, and GSAP scroll animations — across 13 sections spanning insurance, pension, and financial services, with an interactive service toggle and animated trust stats.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "GSAP ScrollTrigger",
    ],
    highlights: [
      "13-section single-page layout with GSAP smooth scroll",
      "Interactive insurance / pension / finance toggle",
      "Glassmorphic UI with animated CountUp stats",
    ],
    icon: "ShieldCheck",
    accent: ["#4338ca", "#a78bfa"],
  },
  {
    slug: "naama-yosef-law",
    title: "Naama Yosef Law",
    client: "Adv. Naama Yosef",
    category: "Client website",
    year: "2026",
    status: "In progress",
    language: "Hebrew (RTL)",
    summary:
      "A luxury attorney landing page with an intentional editorial identity — built to avoid the generic AI-template look.",
    description:
      "A single-page marketing site for an attorney, built with React + Vite and an editorial luxury design system (warm ink, ivory, muted brass). It ships with an explicit anti-AI-slop design brief enforcing intentional typography and asymmetric layouts, scroll-reveal animations, and a WhatsApp-routed contact form that needs no backend.",
    tech: ["React", "Vite", "JavaScript", "Lenis", "CSS3"],
    highlights: [
      "Editorial luxury design system (Bellefair + Assistant)",
      "Lenis smooth scroll + Fade/Mask/Directional reveals",
      "Backend-free WhatsApp contact form",
    ],
    icon: "Scale",
    accent: ["#92400e", "#d6b370"],
  },
  {
    slug: "ofir-events-inventory",
    title: "Ofir Events Inventory",
    client: "Ofir Events · Equipment Rental",
    category: "Automation · ERP",
    year: "2026",
    status: "In progress",
    language: "Hebrew (RTL)",
    summary:
      "Automatic sync between Priority ERP orders and a Google Sheets inventory tracker, with a WhatsApp availability bot.",
    description:
      "An inventory-automation system for an event-rental business. A Next.js upload page ingests Priority ERP quote/order PDFs, a deterministic (no-LLM) parser extracts Hebrew items and quantities, routes them to the right per-event-date inventory tab, and updates the sheet — superseding quotes with orders so nothing is double-counted. An n8n-powered WhatsApp bot answers real-time availability queries in Hebrew.",
    tech: [
      "Next.js",
      "n8n",
      "Google Sheets API",
      "GreenAPI (WhatsApp)",
      "Node.js",
      "PDF parsing",
    ],
    highlights: [
      "Deterministic Hebrew Priority-PDF parser",
      "Per-event-date routing with quote→order supersession",
      "Hebrew WhatsApp bot for live availability",
    ],
    icon: "Boxes",
    accent: ["#0e7490", "#22d3ee"],
    repoUrl: "https://github.com/TheSuperShyy/ofir-events",
  },
  {
    slug: "reuven-isaac-law",
    title: "Reuven Isaac Law",
    client: "Reuven Isaac · Petah Tikva",
    category: "Client website",
    year: "2025",
    status: "Live",
    language: "Hebrew (RTL)",
    summary:
      "A clean, fully responsive bilingual homepage for a law & notary office across six practice areas.",
    description:
      "A modern, bilingual (Hebrew/English) homepage for an Israeli law and notary office covering tort, family, inheritance, real-estate, labor, and insolvency law. Hand-built in pure HTML/CSS/JS with a sticky header, practice-area cards, attorney bio, articles, scroll-reveal animations, and WhatsApp contact — no build step, deploys anywhere.",
    tech: ["HTML5", "CSS3", "JavaScript", "RTL"],
    highlights: [
      "Six practice-area cards with custom imagery",
      "IntersectionObserver scroll animations",
      "Zero-dependency — pure HTML/CSS/JS, deploys anywhere",
    ],
    icon: "Landmark",
    accent: ["#1e3a5f", "#c9a227"],
  },
];
