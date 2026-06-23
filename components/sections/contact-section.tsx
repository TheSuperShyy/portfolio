import { MessageCircle, Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { site, whatsappUrl, mailtoUrl } from "@/lib/site";

type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: typeof Mail;
  primary?: boolean;
  configured: boolean;
};

const links: ContactLink[] = [
  {
    label: "WhatsApp",
    value: whatsappUrl ? "Message me" : "Add number in lib/site.ts",
    href: whatsappUrl || "#contact",
    icon: MessageCircle,
    primary: true,
    configured: Boolean(whatsappUrl),
  },
  {
    label: "GitHub",
    value: "TheSuperShyy",
    href: site.links.github,
    icon: Github,
    configured: Boolean(site.links.github),
  },
  {
    label: "LinkedIn",
    value: site.links.linkedin ? "View profile" : "Add URL in lib/site.ts",
    href: site.links.linkedin || "#contact",
    icon: Linkedin,
    configured: Boolean(site.links.linkedin),
  },
  {
    label: "Email",
    value: site.email,
    href: mailtoUrl,
    icon: Mail,
    configured: true,
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/5 px-6 py-28 md:py-36"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-primary)]/20 blur-[140px]" />

      <div className="relative mx-auto max-w-4xl text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-[var(--color-primary)]">
          Contact
        </p>
        <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-7xl">
          Let&apos;s build something
          <br />
          that works.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/60">
          Have a site to ship or a process to automate? I&apos;m based in{" "}
          {site.location.split(" · ")[0]} and work remotely. Pick whichever
          channel is easiest.
        </p>

        <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          {links.map((link) => {
            const Icon = link.icon;
            const isExternal = link.href.startsWith("http");
            return (
              <a
                key={link.label}
                href={link.href}
                {...(isExternal
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
                title={
                  link.configured
                    ? undefined
                    : `Set this value in lib/site.ts`
                }
                className={`group flex items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                  link.primary
                    ? "border-transparent bg-[var(--color-primary)] hover:bg-[var(--color-primary-2)]"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                }`}
              >
                <span
                  className={`flex size-11 shrink-0 items-center justify-center rounded-lg ${
                    link.primary ? "bg-white/20" : "bg-white/[0.06]"
                  }`}
                >
                  <Icon className="size-5 text-white" strokeWidth={1.6} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-white">
                    {link.label}
                  </span>
                  <span
                    className={`block truncate text-sm ${
                      link.primary ? "text-white/80" : "text-white/45"
                    }`}
                  >
                    {link.value}
                  </span>
                </span>
                <ArrowUpRight
                  className={`size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    link.primary ? "text-white" : "text-white/40"
                  }`}
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
