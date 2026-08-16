import { projects } from "@/lib/projects";
import { ConsoleShelf } from "@/components/work/console-shelf";

export function WorkSection() {
  const liveCount = projects.filter((project) => project.liveUrl).length;

  return (
    <section id="work" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-32">
      <header className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.35em] text-[var(--color-primary)]">
            Selected Work
          </p>
          <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-6xl">
            Things I&apos;ve shipped.
          </h2>
        </div>
        <div className="max-w-md md:text-right">
          <p className="text-sm leading-relaxed text-white/55">
            Client websites and the no-code automation systems behind them —
            built for real businesses, mostly bilingual (Hebrew / RTL).
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.25em] text-white/35">
            {projects.length} projects · {liveCount} live
          </p>
        </div>
      </header>

      <ConsoleShelf projects={projects} />
    </section>
  );
}
