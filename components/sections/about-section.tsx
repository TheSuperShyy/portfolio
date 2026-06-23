import {
  Code2,
  Languages,
  Workflow,
  MessageCircle,
  Search,
  Gauge,
} from "lucide-react";
import { site } from "@/lib/site";
import { projects } from "@/lib/projects";

const CAPABILITIES = [
  {
    icon: Code2,
    title: "Web Development",
    body: "Next.js, React & TypeScript apps — typed, fast, and production-ready.",
  },
  {
    icon: Languages,
    title: "Bilingual & RTL",
    body: "Native Hebrew / RTL builds with independent multilingual content.",
  },
  {
    icon: Workflow,
    title: "No-Code Automation",
    body: "n8n workflows that wire up CRMs, sheets, calendars and LLMs.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp & Chatbots",
    body: "GreenAPI + AI bots that qualify leads and book calls on their own.",
  },
  {
    icon: Search,
    title: "SEO & Migrations",
    body: "Rank-preserving rebuilds with redirects, hreflang and JSON-LD.",
  },
  {
    icon: Gauge,
    title: "Conversion-Focused",
    body: "Motion-rich, performance-minded UI designed to turn visits into leads.",
  },
];

const shipped = projects.filter(
  (p) => p.status === "Live" || p.status === "Complete"
).length;

const STATS = [
  { value: `${projects.length}`, label: "Projects built" },
  { value: `${shipped}`, label: "Live & delivered" },
  { value: "2", label: "Disciplines · Web + Automation" },
  { value: "RTL", label: "Hebrew-native by default" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/5 px-6 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.1fr_1fr]">
        {/* Bio */}
        <div>
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.35em] text-[var(--color-primary)]">
            About
          </p>
          <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-5xl">
            I build the site <span className="text-white/40">and</span> the
            machine behind it.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
            {site.intro}
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-white/50">
            From hair-restoration clinics to insurance agencies, law offices,
            mural studios and event-rental businesses — I ship the front-end and
            the automation that quietly runs the operation.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-[var(--color-dark)] p-5">
                <div className="font-display text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs leading-snug text-white/45">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Capabilities */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="group rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/20 hover:bg-white/[0.05]"
              >
                <Icon
                  className="size-7 text-[var(--color-primary)] transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.5}
                />
                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {cap.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
