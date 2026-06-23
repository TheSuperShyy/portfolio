import {
  Stethoscope,
  Brush,
  ShieldCheck,
  Scale,
  Boxes,
  Landmark,
  ArrowUpRight,
  Github,
  type LucideIcon,
} from "lucide-react";
import { projects, type Project, type ProjectStatus } from "@/lib/projects";

const ICONS: Record<string, LucideIcon> = {
  Stethoscope,
  Brush,
  ShieldCheck,
  Scale,
  Boxes,
  Landmark,
};

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Live: "bg-emerald-400/15 text-emerald-300 ring-emerald-400/30",
  Complete: "bg-sky-400/15 text-sky-300 ring-sky-400/30",
  "In progress": "bg-amber-400/15 text-amber-300 ring-amber-400/30",
};

function ProjectCard({ project }: { project: Project }) {
  const Icon = ICONS[project.icon] ?? Boxes;
  const [from, to] = project.accent;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-1.5 hover:border-white/25 hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-black/40">
      {/* Artwork */}
      <div
        className="relative aspect-[16/10] overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full bg-white/20 blur-2xl" />
        <Icon
          className="absolute bottom-5 left-6 size-14 text-white/95 drop-shadow-lg transition-transform duration-500 group-hover:scale-110"
          strokeWidth={1.4}
        />
        <span
          className={`absolute right-4 top-4 rounded-full px-3 py-1 text-[0.7rem] font-medium uppercase tracking-wider ring-1 ring-inset backdrop-blur-sm ${STATUS_STYLES[project.status]}`}
        >
          {project.status}
        </span>
        <span className="absolute right-5 bottom-5 font-display text-sm font-semibold tracking-widest text-white/70">
          {project.year}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="font-display text-xl font-bold text-white">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-white/45">
            {project.client} · {project.category}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-white/65">{project.summary}</p>

        <ul className="flex flex-col gap-1.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-[0.82rem] text-white/55">
              <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-[var(--color-primary)]" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[0.7rem] text-white/55"
            >
              {t}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-sm">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 font-medium text-white/85 transition-colors hover:text-[var(--color-primary)]"
              >
                Visit site
                <ArrowUpRight className="size-4" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 font-medium text-white/65 transition-colors hover:text-white"
              >
                <Github className="size-4" />
                Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <header className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.35em] text-[var(--color-primary)]">
            Selected Work
          </p>
          <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-6xl">
            Things I&apos;ve shipped.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-white/55">
          Client websites and the no-code automation systems behind them — built
          for real businesses, mostly bilingual (Hebrew / RTL).
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
