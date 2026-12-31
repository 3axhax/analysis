import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { withLabSections } from "./lab-sections";
import { LabArticleImage } from "./LabArticleImage";
import { crpContent } from "./crp-content";
import { pctContent } from "./pct-content";

export function inflammationContent(point: ArticlePoint) {
  const alias = point.alias;
  if (alias !== "c-reactive-protein" && alias !== "procalcitonin") return;
  const article = alias === "procalcitonin" ? pctContent() : crpContent();
  return withLabSections(
    point,
    article,
    <div className="flow-root">
      <LabArticleImage alias={alias} />
      {article.aboutContent}
    </div>,
    "vospalenie",
    "Анализы на воспаление",
  );
}
