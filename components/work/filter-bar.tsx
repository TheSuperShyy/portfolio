import { Bot, Briefcase, Gamepad2, LayoutGrid, type LucideIcon } from "lucide-react";
import type { ProjectGroup } from "@/lib/projects";

export type FilterKey = "all" | ProjectGroup;

type Filter = { key: FilterKey; label: string; Icon: LucideIcon };

/** The console's top icon row. Order is fixed; counts come from the data. */
export const FILTERS: Filter[] = [
  { key: "all", label: "All", Icon: LayoutGrid },
  { key: "client", label: "Client sites", Icon: Briefcase },
  { key: "automation", label: "Automation & AI", Icon: Bot },
  { key: "personal", label: "Personal", Icon: Gamepad2 },
];

type FilterBarProps = {
  active: FilterKey;
  counts: Record<FilterKey, number>;
  onChange: (key: FilterKey) => void;
};

export function FilterBar({ active, counts, onChange }: FilterBarProps) {
  // Roving tabindex: only the active tab is reachable by Tab, and Left/Right
  // move between tabs — the standard tablist keyboard contract.
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const delta =
      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (delta === 0) return;

    event.preventDefault();
    const index = FILTERS.findIndex((f) => f.key === active);
    const next = FILTERS[(index + delta + FILTERS.length) % FILTERS.length];
    onChange(next.key);

    const tab = event.currentTarget.querySelector<HTMLButtonElement>(
      `[data-filter="${next.key}"]`
    );
    tab?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Filter projects by type"
      onKeyDown={handleKeyDown}
      className="flex flex-wrap items-center justify-center gap-1 px-4 pb-5 pt-4 sm:gap-3 sm:px-6"
    >
      {FILTERS.map(({ key, label, Icon }) => {
        const isActive = key === active;
        return (
          <button
            key={key}
            type="button"
            role="tab"
            data-filter={key}
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(key)}
            className={`group flex flex-col items-center gap-1.5 rounded-xl px-3 py-2 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5 ${
              isActive ? "text-white" : "text-white/40 hover:text-white/70"
            }`}
          >
            <Icon
              className={`size-6 transition-transform duration-300 sm:size-7 ${
                isActive ? "scale-110 drop-shadow-[0_0_12px_rgba(99,102,241,0.9)]" : ""
              }`}
              strokeWidth={1.6}
              aria-hidden
            />
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] sm:text-[0.66rem]">
              {label}
              <span className="ml-1 text-white/35">{counts[key]}</span>
            </span>
            <span
              className={`h-px w-full transition-all duration-300 ${
                isActive ? "bg-[var(--color-primary)]" : "bg-transparent"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
