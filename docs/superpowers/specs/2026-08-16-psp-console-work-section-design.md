# PSP-style console shelf for the Work section

**Date:** 2026-08-16
**Status:** Approved, implementing

## Goal

Replace the three-column card grid in the Work section with an interface modelled
on the PSP / PS Vita LiveArea home screen: a status bar, a row of category icons,
a vertically scrolling column of large artwork tiles, and a detail panel filling
the space to their right.

## Decisions

| Question | Decision |
|---|---|
| Scope | Work section only. Hero, About, Contact and Footer are untouched. |
| Palette | Dark console skin — PSP layout and chrome rendered in the site's existing indigo palette, not the screenshot's sky blue. |
| Tile art | Real screenshots of each live site, supplied manually. |
| Interaction | Icon row filters by group; selecting a tile fills the detail panel. |

The palette decision matters most: a faithful sky-blue block would seam hard
against the dark page above and below it. Keeping the layout but reskinning it
reads as "this site has a console mode" rather than a pasted screenshot.

## Architecture

The current `work-section.tsx` is a single 199-line file mixing card rendering,
icon mapping and section layout. The console adds real state (selection, filter,
keyboard handling), so it is split rather than grown:

```
components/work/
  console-shelf.tsx    Orchestrator — owns selectedSlug + activeFilter, keyboard nav
  status-bar.tsx       Clock, wifi glyph, battery
  filter-bar.tsx       Top icon row (tablist)
  shelf-tile.tsx       One tile — screenshot, or accent-gradient fallback
  detail-panel.tsx     Right-hand LiveArea panel
  console-shelf.css    Wave background, glow, transitions
components/sections/
  work-section.tsx     Slims to section header + <ConsoleShelf />
```

`console-shelf.tsx` is the only stateful file. The other four take props and
render. Each stays small enough to edit without reading its neighbours.

## Data

`Project` gains one required field:

```ts
group: "client" | "automation" | "personal"
```

Driving four filters: **All** (15), **Client sites** (6), **Automation & AI** (7),
**Personal** (2). Set explicitly on each project rather than string-matching the
freeform `category` field at runtime.

## Images

Screenshots are supplied manually at `assets/shots/<slug>.webp`, one per project
slug. They are imported with `import.meta.glob(..., { eager: true })`, so Vite
hashes and bundles them and the set of available shots is known at build time —
any project without one falls back to its accent-gradient + icon lockup with no
missing-image state.

The original uploads were 19 MB of PNG (1.3 MB average), which is 20× the JS
bundle and cannot ship. `scripts/optimize-shots.mjs` downscales to 960px wide and
converts to WebP as a one-off; only the WebP files are committed.

An earlier draft of this design captured screenshots automatically with
Playwright. That was dropped when the images were supplied by hand — it removes a
devDependency and a script that would need re-running whenever a site changed.

## Layout

| Breakpoint | Layout |
|---|---|
| ≥1024px | 304px shelf column (scrolls internally) + detail panel filling the rest, 34rem tall |
| <1024px | Shelf becomes a horizontal scrolling strip along the top, detail below it |

**Changed during implementation.** The approved design had a third case — tiles
stacked full-width below 640px with the detail expanding inline under the tapped
tile. That was dropped: stacking 15 full-width tiles pushes the detail panel far
below the fold, and the inline-expansion variant needs accordion semantics
(`aria-expanded` + region) that conflict with the `listbox`/`option` roles used
at every other size. Using the horizontal strip at all sizes below `lg` keeps the
detail adjacent to the tiles, keeps one set of ARIA roles, and needs no media
query in JS.

## Behaviour

- Click, or `↑`/`↓`/`W`/`S`, `Home`/`End` to move the selection; `Enter` opens the live site.
- Selected tile scales to 1.03 with an indigo ring and glow; unselected tiles dim to 55%.
- Detail panel crossfades and rises 8px on selection change.
- Changing filter resets selection to the first tile in the filtered set.
- Status bar shows real time (12-hour, updating each minute), a static wifi glyph,
  and battery via `navigator.getBattery()` where supported, falling back to 79%.

## Accessibility

- Filter row is a `tablist`; `←`/`→` move between tabs.
- Shelf is a `listbox` of `option` tiles with `aria-selected` and roving tabindex.
- Visible focus rings throughout.
- All motion gated behind `prefers-reduced-motion`, matching `layout-preloader.tsx`.

## Risks

1. **Image weight.** Mitigated by the optimize step plus lazy-loading everything
   past the first three tiles.
2. **Stale screenshots.** Sites change; shots go stale. The gradient fallback means
   a missing or outdated file degrades rather than breaks.
3. **Stylistic bet.** A console UI is a strong choice for a portfolio some clients
   will judge conservatively. Contained to one section, so it can be reverted
   without touching anything else.

## Verification

Typecheck and production build; all 15 tiles confirmed rendering with a shot or a
fallback; full keyboard walk-through; visual checks at 1440 / 900 / 375px.
