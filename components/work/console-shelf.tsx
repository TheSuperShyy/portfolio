import { useEffect, useMemo, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import { DetailPanel } from "./detail-panel";
import { FilterBar, type FilterKey } from "./filter-bar";
import { ShelfTile } from "./shelf-tile";
import { StatusBar } from "./status-bar";
import "./console-shelf.css";

/* Screenshots are resolved at build time, so Vite hashes and bundles them and
   we know which slugs actually have art — a project with no file simply falls
   back to its accent gradient, with no missing-image state to handle. */
const SHOT_MODULES = import.meta.glob<string>("../../assets/shots/*.webp", {
  eager: true,
  import: "default",
});

const SHOTS: Record<string, string> = Object.fromEntries(
  Object.entries(SHOT_MODULES).map(([path, url]) => [
    path.slice(path.lastIndexOf("/") + 1).replace(/\.webp$/, ""),
    url,
  ])
);

/** Tiles loaded eagerly; everything past this waits for the viewport. */
const EAGER_TILES = 3;

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

/* Both paths span a 2880-unit viewBox rendered at 200% width, so a -50%
   translate shifts by exactly 1440 units. Their periods (720 and 480) both
   divide 1440, which is what makes the loop seamless. Changing a period means
   keeping that property or the wave will visibly jump each cycle. */
const WAVE_BACK =
  "M0,150 C180,70 540,230 720,150 C900,70 1260,230 1440,150 C1620,70 1980,230 2160,150 C2340,70 2700,230 2880,150 L2880,320 L0,320 Z";
const WAVE_FRONT =
  "M0,180 C120,120 360,240 480,180 C600,120 840,240 960,180 C1080,120 1320,240 1440,180 C1560,120 1800,240 1920,180 C2040,120 2280,240 2400,180 C2520,120 2760,240 2880,180 L2880,320 L0,320 Z";

function ConsoleWaves() {
  return (
    <div className="console-waves" aria-hidden>
      <svg
        className="console-wave console-wave--back"
        viewBox="0 0 2880 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="console-wave-back" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#312e81" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#4f46e5" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#312e81" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <path fill="url(#console-wave-back)" d={WAVE_BACK} />
      </svg>

      <svg
        className="console-wave console-wave--front"
        viewBox="0 0 2880 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="console-wave-front" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.7" />
            <stop offset="55%" stopColor="#22d3ee" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path fill="url(#console-wave-front)" d={WAVE_FRONT} />
      </svg>
    </div>
  );
}

export function ConsoleShelf({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedSlug, setSelectedSlug] = useState(projects[0]?.slug ?? "");
  const listRef = useRef<HTMLDivElement>(null);
  const hasMounted = useRef(false);

  const visible = useMemo(
    () =>
      filter === "all" ? projects : projects.filter((p) => p.group === filter),
    [filter, projects]
  );

  const counts = useMemo(() => {
    const byGroup = { all: projects.length, client: 0, automation: 0, personal: 0 };
    for (const project of projects) byGroup[project.group] += 1;
    return byGroup as Record<FilterKey, number>;
  }, [projects]);

  const selected =
    visible.find((project) => project.slug === selectedSlug) ?? visible[0];

  const focusTile = (slug: string) => {
    listRef.current
      ?.querySelector<HTMLButtonElement>(`[data-slug="${slug}"]`)
      ?.focus();
  };

  // Switching filters keeps the current selection when it survives the filter,
  // and otherwise falls to the first tile of the new set.
  const changeFilter = (key: FilterKey) => {
    setFilter(key);
    const next = key === "all" ? projects : projects.filter((p) => p.group === key);
    if (!next.some((project) => project.slug === selectedSlug)) {
      setSelectedSlug(next[0]?.slug ?? "");
    }
  };

  // Both axes are handled because the shelf is a vertical column on desktop
  // and a horizontal strip below lg.
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const index = visible.findIndex((project) => project.slug === selected?.slug);
    let nextIndex: number;

    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
      case "s":
      case "S":
        nextIndex = Math.min(visible.length - 1, index + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
      case "w":
      case "W":
        nextIndex = Math.max(0, index - 1);
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = visible.length - 1;
        break;
      case "Enter":
      case " ":
        if (selected?.liveUrl) {
          event.preventDefault();
          window.open(selected.liveUrl, "_blank", "noopener,noreferrer");
        }
        return;
      default:
        return;
    }

    event.preventDefault();
    const next = visible[nextIndex];
    if (next) {
      setSelectedSlug(next.slug);
      focusTile(next.slug);
    }
  };

  // Keep the selection on screen as it moves, but never scroll on first paint.
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    listRef.current
      ?.querySelector(`[data-slug="${selectedSlug}"]`)
      ?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
  }, [selectedSlug]);

  return (
    <div className="console rounded-2xl border border-white/10 shadow-[0_45px_100px_-45px_rgba(0,0,0,0.95)]">
      <ConsoleWaves />

      <StatusBar />
      <FilterBar active={filter} counts={counts} onChange={changeFilter} />

      <div className="flex flex-col gap-1 lg:h-[34rem] lg:flex-row lg:gap-6 lg:px-6 lg:pb-6">
        <div
          ref={listRef}
          role="listbox"
          aria-label="Projects"
          onKeyDown={handleKeyDown}
          // Setting overflow on one axis makes the other compute to `auto`, so
          // the selected tile's scale + glow would be clipped by the scroll
          // box. The padding on both axes is what gives that room.
          className="console-scroll flex shrink-0 snap-x gap-3 overflow-x-auto px-4 py-3 sm:px-6 lg:w-[19rem] lg:snap-none lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:px-2 lg:py-2"
        >
          {visible.map((project, index) => (
            <ShelfTile
              key={project.slug}
              project={project}
              shot={SHOTS[project.slug]}
              selected={project.slug === selected?.slug}
              priority={index < EAGER_TILES}
              onSelect={() => setSelectedSlug(project.slug)}
            />
          ))}
        </div>

        <div className="console-scroll min-w-0 flex-1 lg:overflow-y-auto">
          {selected && <DetailPanel project={selected} />}
        </div>
      </div>

      <p className="hidden px-6 pb-4 text-[0.68rem] uppercase tracking-[0.18em] text-white/25 lg:block">
        ↑↓ select · ↵ open
      </p>
    </div>
  );
}
