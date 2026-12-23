export interface PageMetadata {
  lang: string;
  title: string;
  description: string;
  favicon: string;
  canonical: string | null;
  structuredData: Record<string, unknown> | null;
  social: Record<string, string>;
  htmlFile: string;
}

export const publicPaths: string[];
export const servicePaths: string[];
export function getPageMetadata(pathname: string, articleTitle?: string, articleDescription?: string, root?: ParentNode): PageMetadata;
export function renderPageHead(html: string, pathname: string, articleTitle?: string, articleDescription?: string, root?: ParentNode): string;
export function socialAttribute(key: string): "property" | "name";
