import { articleGraph } from './article-schema.mjs';
// Shared by the build generator and the browser: no request or medical data.
import config from '../../config/page-metadata.json' with { type: 'json' };
import canonical from '../../config/canonical-pages.json' with { type: 'json' };
import articleSeo from '../../config/article-seo.json' with { type: 'json' };
import { getGuideArticle } from '../../catalog/article-routes.mjs';

export const publicPaths = canonical.paths;
export const servicePaths = Object.keys(config.servicePages);

function socialMetadata(page, pages) {
  const image = pages.find(node => node['@type'] === 'ImageObject' && /\.(png|jpe?g|webp)$/i.test(node.url));
  const src = image?.url ?? canonical.origin + '/images/social-default.png';
  const alt = image?.description || config.name;
  return {
    'og:type': pages.some(node => node['@type'] === 'Article') ? 'article' : 'website',
    'og:site_name': config.name,
    'og:locale': 'ru_RU',
    'og:url': page.url,
    'og:title': page.name,
    'og:description': page.description,
    'og:image': src,
    'og:image:width': String(image?.width ?? 1200),
    'og:image:height': String(image?.height ?? 630),
    'og:image:alt': alt,
    'twitter:card': 'summary_large_image',
    'twitter:title': page.name,
    'twitter:description': page.description,
    'twitter:image': src,
    'twitter:image:alt': alt,
  };
}

export function socialAttribute(key) {
  return key.startsWith('og:') ? 'property' : 'name';
}

export function getPageMetadata(pathname, articleTitle, articleDescription, root) {
  let path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/analysis') path = '/';
  const guide = getGuideArticle(path);
  const isArticle = !!guide || (!!articleTitle && /^\/(analizy|pokazateli)\/[a-z0-9-]+$/.test(path));
  const isPublic = isArticle || publicPaths.includes(path);
  const isResult = /^\/result\/[^/]+$/.test(path);
  const service = config.servicePages[path];
  const articleEntry = articleSeo[path];
  const entry = guide ? { title: guide.seoTitle, description: guide.description, schemaType: 'WebPage' } : isArticle ? {
    title: articleEntry?.title ?? `${articleTitle} — ${config.name}`,
    description: articleEntry?.description ?? articleDescription ?? articleTitle,
    schemaType: 'WebPage',
  } : isPublic ? config.pages[path] : service ?? (isResult ? config.result : config.notFound);
  if (!entry) throw new Error('Missing public page metadata');
  const url = isPublic ? `${canonical.origin}${path}${isArticle ? '/' : ''}` : null;
  const organizationId = `${canonical.origin}/#organization`;
  const websiteId = `${canonical.origin}/#website`;
  const page = { '@type': entry.schemaType, '@id': `${url}#webpage`, url, name: entry.title, description: entry.description, inLanguage: config.lang, isPartOf: { '@id': websiteId } };
  const pages = isArticle ? articleGraph({
    page, path, title: guide?.title ?? articleTitle, entry: articleEntry, guide,
    publisher: { '@id': organizationId }, root,
  }) : [page];
  const structuredData = isPublic ? {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': organizationId, name: config.name, alternateName: config.alternateName, url: `${canonical.origin}/`, logo: `${canonical.origin}${config.favicon}`, sameAs: [config.vkGroupUrl] },
      { '@type': 'WebSite', '@id': websiteId, name: config.name, alternateName: config.alternateName, url: `${canonical.origin}/`, inLanguage: config.lang, publisher: { '@id': organizationId } },
      ...pages,
      ...(path === '/' ? [{
        '@type': 'WebApplication',
        name: config.name,
        url,
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Web',
        inLanguage: config.lang,
        description: 'Онлайн-сервис справочной расшифровки лабораторных анализов',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'RUB' },
      }] : []),
    ],
  } : null;
  const htmlFile = isPublic || service
    ? path === '/' ? 'index.html' : `_pages${path}.html`
    : isResult ? '_result.html' : '_spa.html';
  return { lang: config.lang, title: entry.title, description: entry.description, favicon: config.favicon, canonical: url, structuredData, social: isPublic ? socialMetadata(page, pages) : {}, htmlFile };
}

const escapeHtml = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderPageHead(html, pathname, articleTitle, articleDescription, root) {
  const metadata = getPageMetadata(pathname, articleTitle, articleDescription, root);
  const shell = html
    .replace(/<meta\b(?=[^>]*\b(?:property|name)=["'](?:og|twitter):)[^>]*>\s*/gi, '')
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\b(?=[^>]*\bname=["']description["'])[^>]*>\s*/gi, '')
    .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>\s*/gi, '')
    .replace(/<script\b(?=[^>]*\btype=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>\s*/gi, '');
  const tags = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    `<meta name="description" content="${escapeHtml(metadata.description)}">`,
  ];
  for (const [key, value] of Object.entries(metadata.social)) {
    tags.push(`<meta ${socialAttribute(key)}="${key}" content="${escapeHtml(value)}">`);
  }
  if (metadata.canonical) tags.push(`<link rel="canonical" href="${metadata.canonical}">`);
  if (metadata.structuredData) {
    const json = JSON.stringify(metadata.structuredData).replace(/</g, '\\u003c');
    tags.push(`<script id="page-structured-data" type="application/ld+json">${json}</script>`);
  }
  if (!shell.includes('</head>')) throw new Error('Built HTML head missing');
  return shell.replace('</head>', () => `${tags.join('\n')}\n</head>`);
}
