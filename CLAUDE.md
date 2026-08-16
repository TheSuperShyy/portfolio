# CLAUDE.md

Engineering guide for this repository. Read `context.md` for the *why* (who the
portfolio is for, the projects it showcases, and the design system).

## What this is

A personal developer portfolio — a single scrolling page with an animated
WebGL "cosmos" hero, a kinetic fullscreen navigation menu, and sections that
showcase the owner's client projects.

## Stack

- **Vite 8** · **React 19** · **TypeScript** (strict) — a plain client-side SPA,
  no framework, no router, no server runtime. The whole site is one scrolling
  page; the nav links are in-page `#anchor` jumps, so nothing ever re-loads.
- **Tailwind CSS v4** via `@tailwindcss/vite` (no `tailwind.config.js`, no
  PostCSS config; tokens live in `src/globals.css`)
- **Three.js** + **GSAP** for the hero / nav animations
- **lucide-react** for icons
- shadcn-style structure: components in `/components`, the `@/*` import alias maps to the repo root

## Commands

```bash
npm run dev        # local dev (Vite) → http://localhost:3000
npm run build      # typecheck + production build → dist/
npm run preview    # serve the built dist/ on :3000
npm run typecheck  # tsc --noEmit on its own
```

## Project structure

```
index.html          Document shell: <title>/meta (%APP_*% tokens), Google Fonts, #root
vite.config.ts      React + Tailwind plugins, `@` alias, html-site-meta plugin
src/
  main.tsx          Entry — createRoot + globals.css
  App.tsx           Page composition: <Preloader/> + <KineticNav/> + <Hero/> + sections
  globals.css       Tailwind import, font stacks, theme tokens, .site-main surface
components/
  ui/                 Vendored animated components (each ships with co-located CSS)
    horizon-hero-section.tsx + .css            Three.js scroll-driven cosmos hero
    sterling-gate-kinetic-navigation.tsx + .css  Side-drawer menu + header
    layout-preloader.tsx + .css                Intro preloader (name + 0→100%)
  sections/           Portfolio content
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
- There is **no server rendering** — every component is a client component, so
  `"use client"` directives are neither needed nor present (Rollup warns about
  them). Freely use refs, `window`, and effects anywhere.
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
- There is **no ESLint setup** (the vendored components carry intentional unused
  vars, which is why it was disabled under Next too). **TypeScript checking
  stays on** and runs as part of `npm run build` — fix type errors, don't
  suppress them.
- Tailwind v4: there is no config file. Add design tokens in `src/globals.css`
  (`:root` for plain CSS vars, `@theme` for Tailwind-exposed tokens). `tw-animate-css`
  is imported there for animation utilities.
- **Fonts** are loaded by a Google Fonts `<link>` in `index.html` and surfaced as
  `--font-sans` / `--font-display` in `src/globals.css`. Changing a family means
  editing both places.
- **Page `<title>` / meta** still come from `lib/site.ts`: `index.html` holds
  `%APP_TITLE%` / `%APP_DESCRIPTION%` / `%APP_TAGLINE%` tokens that the
  `html-site-meta` plugin in `vite.config.ts` substitutes at build time. Add a
  new tag by adding a token in both files.
- The bundle is ~870 kB raw / ~250 kB gzipped, almost all Three.js. If that
  needs to come down, lazy-load the hero behind the preloader with
  `React.lazy` — it is the only Three.js consumer.

## Deploying

Pure static output — `npm run build` emits `dist/`, which any static host
(Vercel, Netlify, GitHub Pages, Cloudflare Pages) serves as-is. On Vercel pick
the **Vite** preset; build command `npm run build`, output directory `dist`.
Set the three `TODO`s in `lib/site.ts` before shipping.
