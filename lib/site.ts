/**
 * Central identity / contact config for the portfolio.
 *
 * 👉 Fill in the three TODO values below and the whole site updates:
 *    1. name        – your real name (shows in the hero + nav logo)
 *    2. whatsapp     – your WhatsApp number, digits only with country code (no "+")
 *    3. links.linkedin – your LinkedIn profile URL
 */
export const site = {
  name: "Yul",
  // Optional shorter label for the nav logo; falls back to `name`.
  shortName: "",
  role: "Full-Stack Developer & No-Code Automation Builder",
  tagline:
    "I design conversion-focused websites and build the automations that run quietly behind them.",
  intro:
    "I'm a full-stack developer focused on the Israeli market — shipping fast, bilingual (Hebrew/RTL) web experiences and the no-code automation systems (n8n, WhatsApp, CRM) that turn them into working businesses.",
  location: "Israel · Remote",
  email: "ygrant.gatchalian@gmail.com",
  whatsapp: {
    // digits only, country code first, no "+"
    number: "639603913514",
  },
  links: {
    github: "https://github.com/TheSuperShyy",
    linkedin:
      "https://www.linkedin.com/in/yul-grant-gatchalian-188309361/",
  },
} as const;

export const navName = site.shortName || site.name;

export const whatsappUrl = site.whatsapp.number
  ? `https://wa.me/${site.whatsapp.number}`
  : "";

export const mailtoUrl = `mailto:${site.email}`;
