# Totherise

Agency website for **Totherise** - web development, AI automation, digital marketing, app development and custom software.

- Live: https://totherise.in
- Also available at: https://totheriseprivate.vercel.app

## Tech stack

- React 19 + Vite
- Three.js for the desktop background (lazy-loaded after first paint)
- Static pre-rendering for SEO using `react-dom/server` and a small Vite script

## Getting started

```bash
npm install
npm run dev
npm run build     # builds the client and pre-renders every route into dist/
npm run preview
npm run lint
```

## Structure

```
index.html               base template with SEO markers
scripts/prerender.mjs    renders each route to static HTML + sitemap.xml + robots.txt
scripts/generate_assets.py  regenerates favicons and og-image.png from the logo (Python + Pillow)
src/content/             site facts, service copy and insight guides
src/seo/routes.js        per-page metadata, canonical URLs and JSON-LD schema
src/pages/               service, services hub, insights, article, about, contact, Sikar local and 404 pages
src/components/          shared sections and effects
public/                  static assets, verification file, llms.txt
dist/                    generated build (do not edit by hand)
```

## Adding a page

1. Add page copy in `src/content/` or the relevant file in `src/pages/`.
2. Register its title, description, breadcrumbs and schema in `src/seo/routes.js`.
3. Map the route to a page component in `src/App.jsx`.
4. Run `npm run build` and confirm the new route appears in `dist/sitemap.xml`.

## Search indexing

- Google Search Console verification file: `public/google0809dcbc6528e17d.html` (do not remove).
- IndexNow key file: `public/fed339a640c618846f639aeb98b93e08.txt` (do not remove; used to notify Bing and other participating search engines when URLs change).
- Sitemap and robots.txt are generated automatically by `scripts/prerender.mjs`.

## Author

Rehan Tanwar
