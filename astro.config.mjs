import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// SITE / BASE_PATH setzt der GitHub-Actions-Workflow (configure-pages).
// Lokal und mit eigener Domain: https://webservice-marchfeld.at, Basis "/".
const site = process.env.SITE_URL || "https://webservice-marchfeld.at";
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  build: { format: "directory" },
  vite: { plugins: [tailwindcss()] },
});
