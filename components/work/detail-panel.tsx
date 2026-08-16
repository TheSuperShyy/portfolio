import { ArrowUpRight, Github } from "lucide-react";
import type { Project, ProjectStatus } from "@/lib/projects";
import { iconFor } from "./project-icons";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Complete: "bg-emerald-400/15 text-emerald-200 ring-emerald-400/30",
  "Early version": "bg-white/10 text-white/60 ring-white/20",
  Live: "bg-sky-400/15 text-sky-200 ring-sky-400/30",
  "In progress": "bg-amber-400/15 text-amber-100 ring-amber-400/30",
};

export function DetailPanel({ project }: { project: Project }) {
  const Icon = iconFor(project.icon);

  return (
    // key on the slug so the entry animation replays on every selection change
    <div
      key={project.slug}
      className="console-detail flex h-full flex-col gap-5 px-4 pb-6 pt-2 sm:px-6 lg:px-2 lg:pt-6"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <span
          className="grid size-10 shrink-0 place-items-center rounded-xl ring-1 ring-white/15 sm:size-12"
          style={{
            background: `linear-gradient(135deg, ${project.accent[0]}, ${project.accent[1]})`,
          }}
        >
          <Icon
            className="size-5 text-white sm:size-6"
            strokeWidth={1.5}
            aria-hidden
          />
        </span>

        <div className="min-w-0 flex-1">
          {/* Badge sits on the meta line so it wraps under it on narrow
              screens instead of crushing the title's column. */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] sm:text-[0.66rem] sm:tracking-[0.2em]">
              {project.category}
              <span className="text-white/30"> · {project.year}</span>
            </p>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider ring-1 ring-inset ${STATUS_STYLES[project.status]}`}
            >
              {project.status}
            </span>
          </div>

          <h3 className="mt-1 font-display text-xl font-bold leading-tight text-white sm:text-2xl lg:text-3xl">
            {project.title}
          </h3>
          <p className="mt-0.5 text-sm text-white/50">{project.client}</p>
        </div>
      </div>

      <p className="text-[0.95rem] leading-relaxed text-white/75">
        {project.summary}
      </p>

      <ul className="space-y-1.5">
        {project.highlights.map((highlight) => (
          <li
            key={highlight}
            className="flex gap-2.5 text-[0.84rem] leading-relaxed text-white/55"
          >
            <span
              className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-[var(--color-primary)]"
              aria-hidden
            />
            {highlight}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1.5">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[0.68rem] text-white/60"
          >
            {tech}
          </span>
        ))}
      </div>

      <p className="text-[0.7rem] uppercase tracking-[0.18em] text-white/30">
        {project.language}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-2">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Visit site
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-white/75 transition-colors duration-300 hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Github className="size-4" aria-hidden />
            Code
          </a>
        )}
      </div>
    </div>
  );
}
