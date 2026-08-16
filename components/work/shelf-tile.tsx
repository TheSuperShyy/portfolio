import type { Project } from "@/lib/projects";
import { iconFor } from "./project-icons";

type ShelfTileProps = {
  project: Project;
  /** Bundled screenshot URL, or undefined to fall back to the accent gradient. */
  shot?: string;
  selected: boolean;
  /** Eagerly loaded for the first few tiles; the rest load lazily. */
  priority: boolean;
  onSelect: () => void;
};

export function ShelfTile({
  project,
  shot,
  selected,
  priority,
  onSelect,
}: ShelfTileProps) {
  const Icon = iconFor(project.icon);
  const [from, to] = project.accent;

  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      // Roving tabindex — only the selected tile is in the tab order, so Tab
      // moves past the whole shelf rather than through all 15 tiles.
      tabIndex={selected ? 0 : -1}
      data-slug={project.slug}
      onClick={onSelect}
      // Narrow enough on phones that the next tile peeks in and the strip
      // reads as scrollable; full-width once it becomes a column at lg.
      className="console-tile relative block w-[13.5rem] shrink-0 snap-start overflow-hidden rounded-xl border border-white/15 text-left sm:w-60 lg:w-full"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {shot ? (
          <img
            src={shot}
            alt=""
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="size-full object-cover object-top"
          />
        ) : (
          <div
            className="relative size-full"
            style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
          >
            <Icon
              className="absolute bottom-4 left-4 size-10 text-white/90"
              strokeWidth={1.4}
              aria-hidden
            />
          </div>
        )}

        {/* Title lockup, box-art style. */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-3 pb-2.5 pt-8">
          <p className="truncate font-display text-sm font-bold text-white">
            {project.title}
          </p>
          <p className="truncate text-[0.68rem] text-white/60">{project.client}</p>
        </div>
      </div>
    </button>
  );
}
