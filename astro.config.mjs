// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://technowle.com",
  integrations: [sitemap()],
  build: {
    // Inline les petites feuilles de style dans le HTML : une requête de moins
    // au premier rendu, ce qui améliore le LCP mesuré par Google.
    inlineStylesheets: "auto",
  },
});
