// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://technowle.com",
  // Le français reste servi à la racine, l'anglais sous /en/. Les deux pages
  // sont générées au build : changer de langue est une navigation entre deux
  // fichiers HTML, aucun appel réseau ni dictionnaire chargé à l'exécution.
  i18n: {
    defaultLocale: "fr",
    locales: ["fr", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "fr",
        locales: { fr: "fr-FR", en: "en-US" },
      },
    }),
  ],
  build: {
    // Inline les petites feuilles de style dans le HTML : une requête de moins
    // au premier rendu, ce qui améliore le LCP mesuré par Google.
    inlineStylesheets: "auto",
  },
});
