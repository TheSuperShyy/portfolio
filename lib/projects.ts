/** "Early version" marks a build that a later one supersedes — the earlier Clix
 *  cuts, and the first Trichogenics deploy. */
export type ProjectStatus =
  | "Complete"
  | "Early version"
  | "Live"
  | "In progress";

/** Drives the category filter row on the console shelf. */
export type ProjectGroup = "client" | "automation" | "personal";

export type Project = {
  slug: string;
  group: ProjectGroup;
  title: string;
  client: string;
  category: string;
  year: string;
  status: ProjectStatus;
  language: string;
  /** One plain line — what the thing is. This is what the detail panel shows. */
  summary: string;
  /** Longer form. Not currently rendered; kept for future use. */
  description: string;
  tech: string[];
  highlights: string[];
  /** lucide-react icon name, mapped in components/work/project-icons.ts */
  icon: string;
  /** two-stop gradient [from, to], used as tile art when there is no screenshot */
  accent: [string, string];
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "trichogenics",
    group: "client",
    title: "Trichogenics",
    client: "Peretz Medical Clinic",
    category: "Medical · Web app",
    year: "2026",
    status: "Early version",
    language: "Bilingual (EN / HE · RTL)",
    summary: "A website for a hair-transplant clinic.",
    description:
      "A bilingual site for an ABHRS-certified hair-transplant clinic working in Greece and Israel, rebuilt from WordPress. Hebrew and English with full RTL, an AI hair-analysis feature, and HubSpot-connected consultation booking.",
    tech: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "next-intl",
      "Framer Motion",
      "HubSpot",
    ],
    highlights: [
      "Hebrew and English with full RTL",
      "AI hair-analysis feature",
      "HubSpot consultation booking",
    ],
    icon: "Stethoscope",
    accent: ["#0f766e", "#14b8a6"],
    liveUrl: "https://trichogenics.vercel.app",
  },
  {
    slug: "vtechazena",
    group: "automation",
    title: "V'Techazena",
    client: "Hadas · Custom Mural Studio",
    category: "Automation · Web",
    year: "2026",
    status: "Complete",
    language: "Hebrew (RTL)",
    summary: "A lead system for a custom mural studio, plus its website.",
    description:
      "Picks up Instagram and Facebook comments, qualifies the leads through a WhatsApp bot, logs them to a Google Sheets CRM, and books calls against Google Calendar. Paired with a portfolio site for the studio.",
    tech: [
      "n8n",
      "Next.js",
      "GreenAPI (WhatsApp)",
      "Claude (OpenRouter)",
      "Meta Graph API",
      "Google Sheets / Calendar",
    ],
    highlights: [
      "Instagram and Facebook comment capture",
      "WhatsApp bot that qualifies leads",
      "Call booking against Google Calendar",
    ],
    icon: "Brush",
    accent: ["#be185d", "#f97316"],
    liveUrl: "https://www.vtechazena.com",
    repoUrl: "https://github.com/TheSuperShyy/vtechazena",
  },
  {
    slug: "shaked-insurance",
    group: "client",
    title: "Shaked Insurance",
    client: "Didi Friedlander · Jerusalem",
    category: "Client website",
    year: "2026",
    status: "Complete",
    language: "Hebrew (RTL)",
    summary: "A website for an insurance agency in Jerusalem.",
    description:
      "A Hebrew landing page for an insurance, pension and finance broker, replacing an older site.",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "GSAP"],
    highlights: [
      "Hebrew, right-to-left",
      "Insurance, pension and finance sections",
      "Scroll animations with GSAP",
    ],
    icon: "ShieldCheck",
    accent: ["#4338ca", "#a78bfa"],
    liveUrl: "https://shaked-insurance.vercel.app",
  },
  {
    slug: "reuven-isaac-law",
    group: "client",
    title: "Reuven Isaac Law",
    client: "Reuven Isaac · Petah Tikva",
    category: "Client website",
    year: "2025",
    status: "Complete",
    language: "Hebrew (RTL)",
    summary: "A website for a law and notary office.",
    description:
      "A bilingual homepage for an Israeli law and notary office covering six practice areas. Built in plain HTML, CSS and JavaScript with no build step.",
    tech: ["HTML5", "CSS3", "JavaScript", "RTL"],
    highlights: [
      "Six practice areas",
      "Hebrew and English",
      "No build step — plain HTML, CSS and JS",
    ],
    icon: "Landmark",
    accent: ["#1e3a5f", "#c9a227"],
    liveUrl: "https://reuvenlaw-website.vercel.app",
  },
  {
    slug: "tal-shulmark",
    group: "client",
    title: "Tal Shulmark",
    client: "Tal Shulmark Ltd. · Israel",
    category: "Client website",
    year: "2026",
    status: "Complete",
    language: "Hebrew (RTL)",
    summary: "A website for a pest-control company.",
    description:
      "A Hebrew site for a licensed pest-management and bird-control company serving industrial, institutional and residential clients across Israel.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind", "RTL"],
    highlights: [
      "ISO 9001 and 14001 certifications",
      "'Themis' monitoring system",
      "Client portal login",
    ],
    icon: "Bug",
    accent: ["#166534", "#65a30d"],
    liveUrl: "https://www.shulmarkcontrol.com",
  },
  {
    slug: "or-hatzaddik",
    group: "client",
    title: "Or HaTzaddik — Hafrashat Challah",
    client: "Ronit Barash · Or HaTzaddik",
    category: "Event landing page",
    year: "2026",
    status: "Complete",
    language: "Hebrew (RTL)",
    summary: "A landing page for a hafrashat-challah evening.",
    description:
      "A Hebrew event page for Ronit Barash's Or HaTzaddik, promoting a hafrashat-challah evening.",
    tech: ["Next.js", "React", "Tailwind", "RTL"],
    highlights: [
      "Hebrew, right-to-left",
      "Single event page",
      "Or HaTzaddik branding",
    ],
    icon: "Flame",
    accent: ["#b45309", "#f59e0b"],
    liveUrl: "https://ronit-wedding.vercel.app",
  },
  {
    slug: "ronit-uman-journey",
    group: "client",
    title: "A Women's Journey to Uman",
    client: "Ronit Barash · Or HaTzaddik",
    category: "Event landing page",
    year: "2026",
    status: "Complete",
    language: "Hebrew (RTL)",
    summary: "A landing page for a women's trip to Uman.",
    description:
      "A Hebrew landing page for a women's guided journey to Uman led by Ronit Barash, built around a Tu B'Av campaign.",
    tech: ["Next.js", "React", "Tailwind", "RTL"],
    highlights: [
      "Hebrew, right-to-left",
      "Tu B'Av campaign hook",
      "Enquiry call-to-action",
    ],
    icon: "Compass",
    accent: ["#7c3aed", "#c084fc"],
    liveUrl: "https://www.orhazadik.online",
  },

  // The Clix brand, V0 → Final. Five rebuilds of my own studio site; the version
  // labels match the screenshots in assets/shots/clix-*.webp.
  {
    slug: "clix-v0",
    group: "automation",
    title: "Clix V0",
    client: "Clix · Own studio",
    category: "AI Automation · Web",
    year: "2026",
    status: "Early version",
    language: "Hebrew (RTL)",
    summary: "The first version of my studio site.",
    description:
      "A Hebrew site for Clix, my AI and automation studio, headlined 'hyper-automation, built for the people who execute.' Violet on black.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind", "RTL"],
    highlights: [
      "Violet-on-black design",
      "AI voice agents and lead bots as the headline offer",
      "Hebrew, right-to-left",
    ],
    icon: "Bot",
    accent: ["#2e1065", "#d946ef"],
    liveUrl: "https://clix-vert.vercel.app",
  },
  {
    slug: "clix-v1",
    group: "automation",
    title: "Clix V1",
    client: "Clix · Own studio",
    category: "AI Automation · Web",
    year: "2026",
    status: "Early version",
    language: "Hebrew (RTL)",
    summary: "The second version of my studio site.",
    description:
      "A white, near-empty page built around a 3D Clix logo you can drag to rotate, headlined 'engineered AI systems for your business.'",
    tech: ["React", "Vite", "TypeScript"],
    highlights: [
      "Draggable 3D logo as the whole hero",
      "White, minimal layout",
      "Hebrew, right-to-left",
    ],
    icon: "Sparkles",
    accent: ["#f3f4f6", "#111827"],
    liveUrl: "https://clixsolutions.vercel.app",
  },
  {
    slug: "clix-v2",
    group: "automation",
    title: "Clix V2",
    client: "Clix · Own studio",
    category: "AI Automation · Web",
    year: "2026",
    status: "Complete",
    language: "Hebrew (RTL)",
    summary: "The third version of my studio site.",
    description:
      "A fuller site with a particle-field logo, sections for services, industries, projects, insights and a playground, and an 'ask Clix' chat launcher.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind", "RTL"],
    highlights: [
      "Particle-field logo hero",
      "Services, industries, projects, insights, playground",
      "'Ask Clix' chat launcher",
    ],
    icon: "Workflow",
    accent: ["#020617", "#2563eb"],
    liveUrl: "https://clix-info.vercel.app",
  },
  {
    slug: "clix-v3",
    group: "automation",
    title: "Clix V3",
    client: "Clix · Own studio",
    category: "AI Automation · Web",
    year: "2026",
    status: "Complete",
    language: "Hebrew (RTL)",
    summary: "The fourth version of my studio site.",
    description:
      "A navy and crimson design built around a rendered sphere, with navigation covering solutions, capabilities, services, talks and industries.",
    tech: ["React", "Vite", "TypeScript", "Tailwind", "RTL"],
    highlights: [
      "Navy and crimson design",
      "Rendered sphere hero",
      "Adds talks and industries",
    ],
    icon: "LayoutTemplate",
    accent: ["#0b1020", "#dc2626"],
    liveUrl: "https://clix-main-page.vercel.app",
  },
  {
    slug: "clix-final",
    group: "automation",
    title: "Clix Final",
    client: "Clix · Own studio",
    category: "AI Automation · Web",
    year: "2026",
    status: "Complete",
    language: "English / Hebrew",
    summary: "The current version of my studio site.",
    description:
      "English-first with a Hebrew toggle, headlined 'you bring the business, we bring the intelligence.' Carries a live ticker of AI model prices.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind"],
    highlights: [
      "English with a Hebrew toggle",
      "Live AI model price ticker",
      "Product, Security, Company and Customers sections",
    ],
    icon: "Building2",
    accent: ["#312e81", "#fb923c"],
    liveUrl: "https://clixmainwebsite.vercel.app",
  },

  {
    slug: "rtech-assistant",
    group: "automation",
    title: "R-Tech Assistant",
    client: "R-Tech · JobNimbus",
    category: "Internal tool · AI",
    year: "2026",
    status: "Complete",
    language: "English",
    summary: "An assistant for JobNimbus.",
    description:
      "A read-only, natural-language assistant for the JobNimbus CRM, behind a login.",
    tech: ["Next.js", "React", "TypeScript"],
    highlights: ["Natural-language queries", "Read-only", "Login required"],
    icon: "Wrench",
    accent: ["#b45309", "#facc15"],
    liveUrl: "https://web-ebon-mu-39.vercel.app/login",
  },
  {
    slug: "netflix-clone",
    group: "personal",
    title: "Netflix ni Yul",
    client: "Personal project",
    category: "Personal build",
    year: "2026",
    status: "Complete",
    language: "English",
    summary: "A streaming site for public-domain films.",
    description:
      "A Netflix-style interface for public-domain and free-licensed films, with rows for new, trending and open movies.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind"],
    highlights: [
      "Netflix-style layout",
      "Public-domain and freely licensed films",
      "Browse rows by category",
    ],
    icon: "Film",
    accent: ["#7f1d1d", "#ef4444"],
    liveUrl: "https://netflix-clone-three-liart-52.vercel.app",
  },
  {
    slug: "tachiyul-manga-reader",
    group: "personal",
    title: "Tachiyul",
    client: "Personal project",
    category: "Personal build",
    year: "2026",
    status: "Complete",
    language: "English",
    summary: "A manga reader built on MangaDex.",
    description:
      "A manga reader using the MangaDex API, with popular and latest-update listings.",
    tech: ["Next.js", "React", "MangaDex API"],
    highlights: [
      "Popular and latest-update listings",
      "Built on the MangaDex API",
    ],
    icon: "BookOpen",
    accent: ["#6d28d9", "#f472b6"],
    liveUrl: "https://tachiyul-manga-reader.vercel.app",
  },
];
