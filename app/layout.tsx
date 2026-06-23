import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.intro,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
    type: "website",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: browser extensions (Grammarly, Dark Reader, etc.)
    // inject attributes onto <html>/<body> before React hydrates, which would
    // otherwise log a hydration-mismatch warning. This only ignores attribute
    // diffs on these two elements — it does not hide real mismatches deeper in
    // the tree.
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${sans.variable} ${display.variable}`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
