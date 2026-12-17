import { useParams } from "react-router-dom";
import { NotFoundPage } from "@pages/404";
import { useArticleCatalog } from "@shared/catalog/article-catalog";
import { ArticleCatalogState } from "./ArticleCatalogState";
import { StructuredPointArticle } from "./StructuredPointArticle";
import { HomaIntroduction } from "./HomaIntroduction";
import articleSeo from "@shared/config/article-seo.json" with { type: "json" };
import { EsrArticle } from "./EsrArticle";
import { HemoglobinArticle } from "./HemoglobinArticle";

export function AnalysisPointArticlePage() {
  const { slug } = useParams();
  const { catalog, failed } = useArticleCatalog();
  if (!catalog) return <ArticleCatalogState failed={failed} />;
  const point = catalog.points.find(({ alias }) => alias === slug);
  if (!point) return <NotFoundPage />;
  if (point.alias === "esr") return <EsrArticle point={point} catalog={catalog} />;


  const [description, sources] = (point.description ?? "").split(
    /^Источники[ \t]*\r?$/m,
    2,
  );
  const paragraphs = description
    .trim()
    .split(/\r?\n(?:[ \t]*\r?\n)+/)
    .filter(Boolean);
  const sourceLines = sources?.trim().split(/\r?\n/).filter(Boolean) ?? [];

  if (point.alias === "hemoglobin") return <HemoglobinArticle key={point.id} point={point} catalog={catalog} paragraphs={paragraphs} sourceLines={sourceLines} />;

  const homa = point.alias === "homa-ir";
  return (
    <StructuredPointArticle
      key={point.id}
      point={point}
      catalog={catalog}
      paragraphs={paragraphs}
      sourceLines={sourceLines}
      aboutContent={homa ? <HomaIntroduction /> : undefined}
      changesTitle={homa ? "Как понять результат HOMA-IR" : undefined}
      updatedDate={homa ? articleSeo["/pokazateli/homa-ir"].updated : undefined}
    />
  );
}
