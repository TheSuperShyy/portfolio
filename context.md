# Portfolio — Context

The *why* behind this repo. For build/engineering details see `CLAUDE.md`.

## Purpose

A personal portfolio site to showcase the projects I've built — client websites
and the no-code automation systems behind them. One scrolling page: an animated
WebGL hero, a kinetic fullscreen menu, then Work → About → Contact.

## Owner / identity

Set in `lib/site.ts`. Current values:

| Field | Value |
|---|---|
| Name | **TODO** — real name (drives hero title + nav logo) |
| Role | Full-Stack Developer & No-Code Automation Builder |
| Location | Israel · Remote |
| Email | clixteam579@gmail.com |
| GitHub | https://github.com/TheSuperShyy |
| WhatsApp | **TODO** — digits only, country code, no `+` |
| LinkedIn | **TODO** — profile URL |

Focus: the Israeli market — fast, bilingual (Hebrew / RTL) web experiences plus
the automation (n8n, WhatsApp, CRM, Google Sheets/Calendar) that turns them into
working businesses.

## Projects showcased

Data lives in `lib/projects.ts`. Summary:

| Project | Client | What it is | Stack | Status |
|---|---|---|---|---|
| **Trichogenics** | Peretz Medical | Bilingual hair-transplant clinic rebuild, SEO-preserving, AI hair-analysis hero | Next.js 15, next-intl, Framer Motion, HubSpot | In progress · [live](https://www.trichogenics.com) |
| **V'Techazena** | Hadas (mural studio) | IG/FB→WhatsApp lead funnel + AI qualification bot + CRM + call booking, plus a portfolio site | n8n, Next.js, GreenAPI, Claude, Google APIs | In progress |
| **Shaked Insurance** | Didi Friedlander | Glassmorphic RTL insurance landing page (redesign) | Next.js 16, GSAP | Complete |
| **Naama Yosef Law** | Adv. Naama Yosef | Luxury attorney landing page, editorial / anti-AI-slop design | React, Vite, Lenis | In progress |
| **Ofir Events Inventory** | Ofir Events | Priority ERP → Google Sheets inventory sync via PDF parsing + WhatsApp availability bot | Next.js, n8n, Sheets API | In progress |
| **Reuven Isaac Law** | Reuven Isaac | Bilingual law & notary homepage, six practice areas | HTML/CSS/JS | Live |

Common thread: Hebrew / RTL, conversion-focused design, and automation glue.

> The source projects live elsewhere on disk (the Desktop). This repo only
> *describes* them — it does not import their code. To feature real screenshots,
> drop images in `public/` and add an `image` field to the `Project` type.

## Design system

Dark, cinematic, "space" aesthetic to make the cosmic hero feel intentional.

- **Background**: near-black `#05060a` with faint indigo/violet radial glows.
- **Primary**: indigo `#6366f1` → violet `#8b5cf6`; accent pink `#ec4899`.
- **Type**: Space Grotesk (display / headings, uppercase) + Inter (body), via
  `next/font`, exposed as `--font-display` / `--font-sans`.
- **Per-project accents**: each card has a two-color gradient + a lucide icon
  (see `lib/projects.ts`).
- **Status colors**: Live = emerald, Complete = sky, In progress = amber.

### The two signature components

1. **Hero** (`components/ui/horizon-hero-section.tsx`) — a Three.js scene
   (star fields, nebula, parallax mountains, bloom) whose camera flies as you
   scroll through 3 full-height screens. The owner's name is the hero title.
2. **Kinetic nav** (`components/ui/sterling-gate-kinetic-navigation.tsx`) — a
   minimal header with a Menu/Close button that opens a **side drawer** (a panel
   sliding in from the right with kinetic links + ambient hover shapes; the page
   dims behind it). Open/close is driven by a single `data-menu` attribute + CSS
   transitions. Links scroll to Home / Work / About / Contact; GitHub opens
   externally.

Both were integrated from external snippets that did **not** include their layout
CSS — the stylesheets were authored here to make them cohere.

## Key decisions

- **Next.js 15 + App Router** — consistent with most of the showcased projects and
  good for SEO; the animation components run as client components.
- **Tailwind v4** — matches the CSS the nav snippet expected (`@import "tailwindcss"`).
- **Components in `/components/ui`** (not `/src`) — the integration spec called for
  this exact path, and it keeps the `@/components/ui/...` imports from the snippets
  working unchanged.
- **Gradient + icon card artwork** instead of screenshots — self-contained, no
  external image dependencies / 404 risk. Swap in real screenshots later.

## Outstanding TODOs

- [ ] Fill the three values in `lib/site.ts` (name, WhatsApp, LinkedIn).
- [ ] (Optional) Add real project screenshots to `public/` + an `image` field.
- [ ] Deploy (Vercel recommended).
