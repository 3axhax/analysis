import type { ArticleCatalog, ArticleGroup } from "./article-catalog";
export interface GuideArticle {
  slug: string;
  group?: Pick<ArticleGroup, "alias" | "title">;
  title: string;
  seoTitle: string;
  description: string;
  updated: string;
}
export const guideArticles: GuideArticle[];
export function guidePath(slug: string): string;
export function getGuideArticle(path: string): GuideArticle | undefined;
export function groupPath(alias: string): string;
export function pointPath(alias: string): string;
export function isArticleCatalogPath(path: string): boolean;
export function articlePointName(point: {alias: string; name: string}): string;
export function getArticleRoute(path: string, catalog?: ArticleCatalog): { title: string; description: string } | undefined;
