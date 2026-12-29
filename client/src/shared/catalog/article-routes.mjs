import guides from '../config/guide-catalog.json' with { type: 'json' };

export const guideArticles = guides;
export const guidePath = (slug) => `/articles/${slug}/`;
export const getGuideArticle = (path) => guides.find(({ slug }) => guidePath(slug) === `${path.replace(/\/+$/, '')}/`);
export const groupPath = (alias) => `/analizy/${alias}/`;
export const pointPath = (alias) => `/pokazateli/${alias}/`;
export const isArticleCatalogPath = (path) =>
  /^\/articles\/?$|^\/(analizy|pokazateli)\/[^/]+\/?$/.test(path);

export function articlePointName({ alias, name }) {
  if (/^((alpha|beta)(-[12])?|gamma)-globulin(s|-fraction)$/.test(alias)) return name.replace(/^(Альфа|Бета|Гамма)(-[12])?-? +глобулины/, '$1$2-глобулины');
  return alias === 'ammonia' ? name.replace('Амиак', 'Аммиак') : name;
}

export function getArticleRoute(path, catalog) {
  const guide = getGuideArticle(path);
  if (guide) return { title: guide.title, description: guide.description };
  const normalized = path.replace(/\/+$/, '');
  const group = catalog?.groups.find(({ alias }) => groupPath(alias) === `${normalized}/`);
  if (group) return { title: group.title, description: `Показатели раздела «${group.title}».` };
  const point = catalog?.points.find(({ alias }) => pointPath(alias) === `${normalized}/`);
  if (point) {
    const title = articlePointName(point);
    return { title, description: `Справочная информация о показателе «${title}».` };
  }
}
