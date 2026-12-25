// Personal site of Cristian Apostol, built with Astro and the Polytope design system.
// Deployed to GitHub Pages as a user site, so it lives at the root of the host: no `base`.
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // Must match the real host exactly (the username has a zero: Apost0L), or the canonical
  // links, the sitemap and the preview cards point at a site that does not exist.
  site: "https://cristianapost0l.github.io",
  trailingSlash: "ignore",
  integrations: [
    sitemap({
      // The redirect stubs for the old al-folio addresses are not pages of their own.
      filter: (page) => !/\/(repositories|projects\/[1-4]_project)\/?$/.test(page),
    }),
  ],
  // Addresses of the old Jekyll site, so links already shared or indexed keep working.
  redirects: {
    "/repositories": "/projects/",
    "/projects/1_project": "/projects/#oscilloscope",
    "/projects/2_project": "/projects/#sqli-ml-defense",
    "/projects/3_project": "/projects/#dunkzone",
    "/projects/4_project": "/projects/#hexmasterai",
  },
  build: { inlineStylesheets: "always" },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  vite: {
    ssr: { noExternal: ["@dario-loi/polytope"] },
  },
});
