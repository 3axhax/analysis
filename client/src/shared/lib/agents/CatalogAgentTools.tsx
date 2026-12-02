import { useArticleCatalog } from "@shared/catalog/article-catalog";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { registerCatalogTools } from "./webmcp";

export function CatalogAgentTools() {
  const { pathname } = useLocation();
  const { catalog } = useArticleCatalog();
  useEffect(() => registerCatalogTools(pathname, catalog), [pathname, catalog]);
  return null;
}
