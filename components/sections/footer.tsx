import { site, navName, whatsappUrl } from "@/lib/site";

const year = new Date().getFullYear();

export function Footer() {
  const links = [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
    { label: "GitHub", href: site.links.github, external: true },
  ].filter((l) => l.href && l.href !== "#");

  return (
    <footer className="border-t border-white/10 px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <a
            href="#top"
            className="font-display text-lg font-bold uppercase tracking-[0.18em] text-white"
          >
            {navName}
          </a>
          <p className="mt-1 text-sm text-white/40">{site.role}</p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.external
                ? { target: "_blank", rel: "noreferrer noopener" }
                : {})}
              className="text-sm text-white/55 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="text-sm text-white/55 transition-colors hover:text-white"
            >
              WhatsApp
            </a>
          )}
        </nav>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-white/5 pt-6 text-xs text-white/35">
        © {year} {site.name}. Built with Next.js, Three.js & GSAP.
      </div>
    </footer>
  );
}
