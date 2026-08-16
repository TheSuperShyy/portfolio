import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { site } from "./lib/site.js";

const rootDir = dirname(fileURLToPath(import.meta.url));

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      // Keeps lib/site.ts the single source of truth for <title> / meta tags,
      // the job the `metadata` export in app/layout.tsx used to do.
      name: "html-site-meta",
      transformIndexHtml(html) {
        const replacements: Record<string, string> = {
          "%APP_TITLE%": `${site.name} — ${site.role}`,
          "%APP_DESCRIPTION%": site.intro,
          "%APP_TAGLINE%": site.tagline,
        };
        return Object.entries(replacements).reduce(
          (out, [token, value]) => out.split(token).join(escapeHtml(value)),
          html
        );
      },
    },
  ],
  resolve: {
    // Mirrors the `@/*` path alias in tsconfig.json.
    alias: { "@": resolve(rootDir) },
  },
  server: { port: 3000 },
  preview: { port: 3000 },
});
