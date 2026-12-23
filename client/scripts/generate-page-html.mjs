// Generate static public content and route-specific heads, never private data.
import { JSDOM } from 'jsdom';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { getPageMetadata, renderPageHead, publicPaths, servicePaths } from '../src/shared/lib/seo/page-metadata.mjs';
import { getArticleRoute, groupPath, pointPath, guidePath, guideArticles, isArticleCatalogPath } from '../src/shared/catalog/article-routes.mjs';
import { publicMarkdown } from './public-markdown.mjs';
import http from 'node:http';
import https from 'node:https';

const catalogFile = process.env.ARTICLE_CATALOG_FILE;
const catalogUrl = process.env.ARTICLE_CATALOG_URL;
let catalog;
if (catalogFile) {
  catalog = JSON.parse(readFileSync(catalogFile, 'utf8'));
} else if (catalogUrl) {
  const response = await fetch(catalogUrl, { signal: AbortSignal.timeout(10000), redirect: 'error' });
  if (!response.ok) throw new Error(`Article catalog request failed (HTTP ${response.status})`);
  catalog = await response.json();
} else if (process.env.REQUIRE_ARTICLE_CATALOG === '1') {
  throw new Error('Set ARTICLE_CATALOG_FILE or ARTICLE_CATALOG_URL to the public DB-backed catalog');
}

if (catalog) {
  const validAlias = ({ alias }) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(alias);
  if (!catalog.groups?.length || !catalog.points?.length ||
      !catalog.groups.every(validAlias) || !catalog.points.every(validAlias)) {
    throw new Error('Empty or invalid article catalog');
  }
}

// Fetch dictionary references before disabling network for pure SSR. Attach only
// the current point's rows, so home/catalog payloads do not grow with all tables.
const articleReferences = new Map();
const referenceBase = process.env.ARTICLE_REFERENCE_BASE_URL ||
  (catalogUrl ? new URL('analysisPoint/', catalogUrl).href : null);
if (catalog && referenceBase) {
  const pending = catalog.points.filter(point => !['esr', 'hemoglobin'].includes(point.alias));
  await Promise.all(Array.from({ length: Math.min(6, pending.length) }, async () => {
    while (pending.length) {
      const point = pending.shift();
      const response = await fetch(new URL(`${point.id}/references`, referenceBase), {
        signal: AbortSignal.timeout(15000), redirect: 'error',
      });
      if (!response.ok) throw new Error(`Article reference request failed (HTTP ${response.status})`);
      const rows = await response.json();
      if (!Array.isArray(rows)) throw new Error('Invalid public article references');
      articleReferences.set(point.id, rows);
    }
  }));
}

// Rendering is pure and uses only the public data loaded above.
const denyNetwork = () => { throw new Error('Network access is forbidden during public prerender'); };
globalThis.fetch = denyNetwork;
http.request = denyNetwork;
http.get = denyNetwork;
https.request = denyNetwork;
https.get = denyNetwork;
const { renderPublicPage } = await import('../.prerender/entry-server.js');

const dist = new URL('../dist/', import.meta.url);
const shell = readFileSync(new URL('index.html', dist), 'utf8');
// Public first paint must not wait for a separate stylesheet round trip. Vite's
// CSS is shared with the SPA, including forms that become interactive after hydration.
const inlinePublicStyles = html => html.replace(
  /<link\b(?=[^>]*\brel=["']stylesheet["'])(?=[^>]*\bhref=["']([^"']+)["'])[^>]*>/gi,
  (_tag, href) => {
    if (!href.startsWith('/assets/') || !href.endsWith('.css')) throw new Error('Unexpected public stylesheet');
    const css = readFileSync(new URL(href.slice(1), dist), 'utf8');
    return `<style data-public-styles>${css.replace(/<\/style/gi, '<\\/style')}</style>`;
  },
);

if (!shell.includes('<div id="root"></div>')) {
  throw new Error('Expected fresh client HTML template; run npm run build first');
}

const routes = catalog ? [
  ...catalog.groups.map(({ alias }) => groupPath(alias).slice(0, -1)),
  ...catalog.points.map(({ alias }) => pointPath(alias).slice(0, -1)),
] : [];
const publicPages = new Set([...publicPaths, ...routes, ...guideArticles.map(({ slug }) => guidePath(slug).slice(0, -1))]);

for (const path of [...publicPages, ...servicePaths, '/result/synthetic', '/not-found']) {
  if (path !== '/' && !/^\/[a-zA-Z0-9/-]+$/.test(path)) throw new Error('Invalid metadata route');
  const article = getArticleRoute(path, catalog);
  const destination = new URL(getPageMetadata(path, article?.title).htmlFile, dist);
  mkdirSync(new URL('./', destination), { recursive: true });
  let html = shell;
  let root;
  if (publicPages.has(path)) {
    html = inlinePublicStyles(html);
    let pageCatalog = path === '/' || isArticleCatalogPath(path) ? catalog : undefined;
    const activePoint = catalog?.points.find(point => pointPath(point.alias).slice(0, -1) === path);
    if (activePoint && articleReferences.has(activePoint.id)) {
      pageCatalog = { ...catalog, points: catalog.points.map(point => point.id === activePoint.id
        ? { ...point, references: articleReferences.get(point.id) } : point) };
    }
    const body = renderPublicPage(path, pageCatalog);
    if (article) root = JSDOM.fragment(body);
    if (!body.includes('<h1')) throw new Error('Public prerender missing primary heading');
    const data = pageCatalog ? `<script id="article-catalog-data" type="application/json">${JSON.stringify(pageCatalog).replace(/</g, '\\u003c')}</script>` : '';
    html = html.replace('<div id="root"></div>', () => `<div id="root" data-prerendered="true">${body}</div>${data}`);
  }
  html = renderPageHead(html, path, article?.title, article?.description, root);
  writeFileSync(destination, html);
  if (publicPages.has(path)) {
    const markdownPath = path === '/' ? '_markdown/index.md' : `_markdown${path}.md`;
    const markdownDestination = new URL(markdownPath, dist);
    mkdirSync(new URL('./', markdownDestination), { recursive: true });
    writeFileSync(markdownDestination, publicMarkdown(html, getPageMetadata(path, article?.title).canonical));
    // Let jsdom finish pending document lifecycle callbacks before the next page.
    await new Promise(resolve => setImmediate(resolve));
  }
}

const sitemap = [...publicPages].map((path) => {
  const { canonical } = getPageMetadata(path, getArticleRoute(path, catalog)?.title);
  return `  <url><loc>${canonical}</loc></url>`;
}).join('\n');
writeFileSync(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`);
console.log(`Prerendered ${publicPages.size} public pages; private/service HTML remains client-only`);
