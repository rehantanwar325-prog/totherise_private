import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE_URL = 'https://totherise.in';

const server = await createServer({
  root,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { render, headFor, getRoutes, getNotFoundRoute, getContentUpdated } =
    await server.ssrLoadModule('/src/entry-server.jsx');

  let template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
  if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
    throw new Error('Prerender markers are missing from dist/index.html');
  }

  // The site's CSS is small enough to inline into each page. That removes the
  // last render-blocking stylesheet request and lets the hero paint immediately.
  const cssLink = template.match(/<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
  if (cssLink) {
    const cssFile = path.join(dist, cssLink[1].replace(/^\//, ''));
    const css = await fs.readFile(cssFile, 'utf8');
    template = template.replace(cssLink[0], () => `<style>${css}</style>`);
  }
  if (template.includes('rel="stylesheet"')) {
    throw new Error('A render-blocking stylesheet link is still present in dist/index.html');
  }

  const buildPage = (url) => {
    const html = render(url);
    const head = headFor(url);
    return template
      .replace('<!--app-head-->', () => head)
      .replace('<!--app-html-->', () => html);
  };

  const routes = getRoutes();
  for (const route of routes) {
    const page = buildPage(route.path);
    const outFile =
      route.path === '/'
        ? path.join(dist, 'index.html')
        : path.join(dist, route.path.replace(/^\/+|\/+$/g, ''), 'index.html');
    await fs.mkdir(path.dirname(outFile), { recursive: true });
    await fs.writeFile(outFile, page, 'utf8');
    console.log(`prerendered ${route.path}`);
  }

  const notFound = getNotFoundRoute();
  await fs.writeFile(path.join(dist, '404.html'), buildPage(notFound.path), 'utf8');

  const lastmod = getContentUpdated();
  const sitemapEntries = routes
    .map(
      (route) =>
        `  <url>\n    <loc>${SITE_URL}${route.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
    )
    .join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
  await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8');

  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  await fs.writeFile(path.join(dist, 'robots.txt'), robots, 'utf8');

  console.log(`prerendered ${routes.length} pages + 404, sitemap and robots.txt`);
} finally {
  await server.close();
}
