# CLAUDE.md

Engineering guide for this repository. Read `context.md` for the *why* (who the
portfolio is for, the projects it showcases, and the design system).

## What this is

A personal developer portfolio — a single scrolling page with an animated
WebGL "cosmos" hero, a kinetic fullscreen navigation menu, and sections that
showcase the owner's client projects.

## Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript** (strict)
- **Tailwind CSS v4** (no `tailwind.config.js`; theme lives in `app/globals.css` under `@theme`)
- **Three.js** + **GSAP** for the hero / nav animations
- **lucide-react** for icons
- shadcn-style structure: components in `/components`, the `@/*` import alias maps to the repo root

## Commands

```bash
npm run dev     # local dev (Turbopack) → http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npm run lint    # eslint (also runs in build unless ignored — see next.config.ts)
```

## Project structure

```
app/
  layout.tsx          Root layout, fonts (Inter + Space Grotesk via next/font), metadata
  page.tsx            Page composition: <KineticNav/> + <Hero/> + sections
  globals.css         Tailwind import, theme tokens, base styles, .site-main surface
components/
  ui/                 Vendored animated components (each ships with co-located CSS)
    horizon-hero-section.tsx + .css            Three.js scroll-driven cosmos hero
    sterling-gate-kinetic-navigation.tsx + .css  Side-drawer menu + header
  sections/           Portfolio content (server components)
    work-section.tsx  Project grid (reads lib/projects.ts)
    about-section.tsx Bio, capabilities, stats
    contact-section.tsx  Contact links (WhatsApp / GitHub / LinkedIn / Email)
    footer.tsx
lib/
  site.ts             ⭐ Identity & contact config — EDIT THIS FIRST
  projects.ts         ⭐ Project data (the Project type drives the Work grid)
  utils.ts            cn() helper (clsx + tailwind-merge)
public/favicon.svg
```

## Where to make common changes

- **Your name / WhatsApp / LinkedIn / email** → `lib/site.ts` (the three `TODO`s).
- **Add or edit a project** → `lib/projects.ts`. The `icon` field must match a key
  in the `ICONS` map inside `components/sections/work-section.tsx` (lucide names).
  `accent` is the two-stop card gradient `[from, to]`.
- **Hero copy / scroll screens** → the `screens` array in `horizon-hero-section.tsx`.
- **Menu links** → `NAV_LINKS` in `sterling-gate-kinetic-navigation.tsx`.

## Conventions & gotchas (read before editing the `ui/` components)

- `components/ui/*` are **vendored animation components** adapted from 21st.dev-style
  snippets. The snippets shipped **without their layout CSS**, so the `.css` files
  here were authored to match. **Do not rename the CSS class names** — the GSAP /
  scroll code queries elements by class (`.title-char`, `.backdrop-layer`,
  `.nav-link`, `.bg-shape-N`, etc.).
- Both `ui/` components are `"use client"` (they use refs / `window` / animation
  loops). The `sections/*` are server components — keep them that way unless a
  section needs interactivity.
- The nav menu open/close is **CSS-driven**: React only toggles
  `data-menu="open" | "closed"` on the nav root and CSS transitions (keyed on
  `[data-menu="open"]`) do everything — the backdrop panels sweep in
  (`translateX(101%)→0`, staggered 0/0.12/0.24s), links rise
  (`translateY(140%) rotate(10deg)→0`, starting +0.35s), button swap, footer
  fade. The easing is the original GSAP `main` ease expressed directly as
  `cubic-bezier(0.65, 0.01, 0.05, 0.99)`, so it's the *same animation* — but with
  no GSAP timeline / `querySelector` that can desync or miss its targets (an
  earlier GSAP version left only the button morphing while the drawer stayed
  hidden). GSAP is used only for the ambient hover shapes. To make it full-screen
  instead of a right drawer, set `.menu-content` to `inset: 0; width: 100%`.
- **Three.js addon imports must end in `.js`** (`three/examples/jsm/postprocessing/EffectComposer.js`),
  otherwise module resolution fails.
- The hero `<canvas>` is `position: fixed` behind everything. The portfolio
  (`.site-main` in `globals.css`) is `z-index: 1` with an **opaque background** so
  it covers the canvas as you scroll past the hero. If you make `.site-main`
  transparent, the cosmos will bleed through the content.
- The hero component renders **two parts**: a single-screen landing (`screens[0]`,
  the YUL hero) and a **cosmos scroll section after it** (`screens[1..]`, the
  CRAFT/SYSTEMS camera fly-through). It spans ~300vh total. The camera progress is
  tied to a fixed range — `maxScroll = innerHeight * totalSections` — so the
  fly-through finishes within this experience instead of being stretched across the
  whole document; the HUD (progress bar + side label) fades out past it. Adding or
  removing screens means keeping `totalSections`, `cameraPositions`, and the
  `screens` array in sync.
- ESLint is set to `ignoreDuringBuilds` in `next.config.ts` (the vendored
  components carry intentional unused vars). **TypeScript checking stays on** — fix
  type errors, don't suppress them.
- Tailwind v4: there is no config file. Add design tokens in `app/globals.css`
  (`:root` for plain CSS vars, `@theme` for Tailwind-exposed tokens). `tw-animate-css`
  is imported there for animation utilities.

## Deploying

Static-friendly Next app — deploys to Vercel out of the box (`npm run build`).
Set the three `TODO`s in `lib/site.ts` before shipping.
