# cristianapost0l.github.io

Personal site of Cristian Apostol, built with [Astro](https://astro.build/) and the
[Polytope](https://github.com/dario-loi/polytope) design system.

## Develop

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/
```

## Where things are

| Path | What it holds |
|---|---|
| `src/data/site.ts` | Name, description, role, email, profiles (`sameAs`), Search Console codes |
| `src/data/content.ts` | Thesis, projects, CV entries, skills |
| `src/layouts/Base.astro` | `<head>` (Polytope `<Seo>`), top bar, footer |
| `src/pages/` | One file per page |
| `public/pdf/` | CV and thesis PDFs |
| `astro.config.mjs` | Site URL, sitemap, redirects from the old al-folio addresses |

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and pushes
`dist/` to the `gh-pages` branch that GitHub Pages serves.

## Search engines

- `<Seo>` writes the title, description, canonical link, Open Graph and Twitter cards, and
  schema.org records (Person on the home page and CV, Thesis on the thesis page, with the
  `citation_*` tags Google Scholar reads).
- The sitemap is at `/sitemap-index.xml` and listed in `/robots.txt`.
- To register the site in Google Search Console, choose the "HTML tag" method and paste the
  code into `googleVerification` in `src/data/site.ts`; then submit the sitemap there.
