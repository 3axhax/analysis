import { createContext, useContext } from "react";

export interface ArticlePoint {
  id: number;
  alias: string;
  name: string;
  hint: string | null;
  description: string | null;
  references?: ArticleReference[];
  hasOptimum?: boolean;
}

export interface ArticleReference {
  sourceId: number | null;
  ageId: number;
  age: string;
  ageStartDays: number;
  ageEndDays: number;
  gender: string;
  unit: string;
  minValue: string | null;
  maxValue: string | null;
  minValueEqual: boolean;
  maxValueEqual: boolean;
  requiredNormalPoint: string | null;
  source: { id: number; name: string; rootName: string; url: string | null; year: number | null } | null;
}

export interface ArticleGroup {
  alias: string;
  title: string;
  pointIds: number[];
}

export interface ArticleCatalog {
  groups: ArticleGroup[];
  points: ArticlePoint[];
}

export const ArticleCatalogContext = createContext<{
  catalog?: ArticleCatalog;
  failed: boolean;
}>({ failed: false });

export const useArticleCatalog = () => useContext(ArticleCatalogContext);
