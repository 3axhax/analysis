import { prolactinContent } from "./prolactin-content";
import { urineCalciumContent } from "./urine-calcium-content";
import { withLabSections } from "./lab-sections";
import { inflammationContent } from "./inflammation-content";
import { vitaminContent } from "./vitamin-content";
import { electrolytePointContent } from "./electrolyte-point-content";
import { proteinPointContent } from "./protein-point-content";
import { thyroidPointContent } from "./thyroid-point-content";
import { articlePointName } from "@shared/catalog/article-routes.mjs";
import { kidneyPointContent } from "./kidney-point-content";
import { ironPointContent } from "./iron-point-content";
import medical from "@shared/config/article-medical-content.json";
import { isLiverTest } from "./liver-data";
import { liverPointContent } from "./liver-point-content";
import { lipidPointContent } from "./LipidPointContent";
import { useParams } from "react-router-dom";
import { NotFoundPage } from "@pages/404";
import { useArticleCatalog } from "@shared/catalog/article-catalog";
import { ArticleCatalogState } from "./ArticleCatalogState";
import { StructuredPointArticle } from "./StructuredPointArticle";
import { CholesterolAdultGuide, CholesterolComparison, CholesterolIntroduction } from "./CholesterolIntroduction";
import { ArticleReferences } from "./ArticleReferences";
import { ArticleMedicalSources } from "./ArticleMedicalContent";
import { carbohydratePointContent } from "./carbohydrate-point-content";
import articleSeo from "@shared/config/article-seo.json" with { type: "json" };
import { EsrArticle } from "./EsrArticle";
import { HemoglobinArticle } from "./HemoglobinArticle";

export function AnalysisPointArticlePage() {
  const { slug } = useParams();
  const { catalog, failed } = useArticleCatalog();
  if (!catalog) return <ArticleCatalogState failed={failed} />;
  const found = catalog.points.find(({ alias }) => alias === slug);
  if (!found) return <NotFoundPage />;
  const name = articlePointName(found);
  const point = name === found.name ? found : { ...found, name };
  if (point.alias === "esr") return <EsrArticle point={point} catalog={catalog} />;


  const [description, sources] = (point.description ?? "").split(
    /^Источники[ \t]*\r?$/m,
    2,
  );
  const paragraphs = description
    .trim()
    .split(/\r?\n(?:[ \t]*\r?\n)+/)
    .filter(Boolean);
  const inlineSource = isLiverTest(point.alias)
    ? medical.sources[medical.points[point.alias].source as keyof typeof medical.sources]?.url
    : undefined;
  const sourceLines = sources?.trim().split(/\r?\n/).filter(line => line && line.trim() !== inlineSource) ?? [];

  if (point.alias === "hemoglobin") return <HemoglobinArticle key={point.id} point={point} catalog={catalog} paragraphs={paragraphs} sourceLines={sourceLines} />;

  const labArticle = point.alias === "prolactin" ? prolactinContent() : point.alias === "urine-calcium-24h" ? urineCalciumContent() : null;
  const customContent = labArticle ? withLabSections(point, labArticle, labArticle.aboutContent, point.alias === "prolactin" ? "drugie-gormony" : "mineralnyy-obmen", point.alias === "prolactin" ? "Другие гормоны" : "Минеральный обмен") : point.alias === "cholesterol" ? {
    aboutContent: <CholesterolIntroduction />,
    factorsContent: <CholesterolComparison />,
    referenceContent: <>
      <CholesterolAdultGuide />
      <h3 className="text-xl font-medium">Референсные интервалы по возрасту</h3>
      <ArticleReferences point={point} sourcesBelow />
    </>,
    changesTitle: "Почему общий холестерин повышен или понижен",
    additionalSources: <>
      <ArticleMedicalSources alias={point.alias} />
      <ul className="list-disc space-y-2 pl-5">
        {[
          ["Американская кардиологическая ассоциация — заблуждения о весе и холестерине", "https://www.heart.org/en/health-topics/cholesterol/about-cholesterol/common-misconceptions-about-cholesterol"],
          ["Американская кардиологическая ассоциация — яйца и пищевой холестерин", "https://www.heart.org/en/news/2023/08/25/heres-the-latest-on-dietary-cholesterol-and-how-it-fits-in-with-a-healthy-diet/"],
          ["MedlinePlus — питание и холестерин", "https://medlineplus.gov/howtolowercholesterolwithdiet.html"],
          ["Американская кардиологическая ассоциация — ЛПНП, ЛПВП и триглицериды", "https://www.heart.org/en/health-topics/cholesterol/hdl-good-ldl-bad-cholesterol-and-triglycerides"],
          ["NIDDK — нарушения обмена веществ при жировой болезни печени", "https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash/symptoms-causes"],
          ["NIDDK — диагностика жировой болезни печени", "https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash/diagnosis"],
          ["MedlinePlus — подготовка к анализу на холестерин", "https://medlineplus.gov/lab-tests/cholesterol-levels/"],
          ["HEART UK — липиды при беременности", "https://www.heartuk.org.uk/cholesterol/pregnancy-and-blood-fats"],
          ["NHLBI — причины повышения холестерина", "https://www.nhlbi.nih.gov/health/blood-cholesterol/causes"],
          ["MSD Manual — причины низкого холестерина", "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/lipid-disorders/hypolipidemia"],
          ["NHS — как снизить холестерин", "https://www.nhs.uk/conditions/high-cholesterol/how-to-lower-your-cholesterol/"],
        ].map(([label, url]) => <li key={url}>
          <a className="text-cyan-800 bg-underline-hover dark:text-cyan-200"
            href={url} target="_blank" rel="noopener noreferrer">{label}</a>
        </li>)}
      </ul>
    </>,
    updatedDate: articleSeo["/pokazateli/cholesterol"].updated,
  } : inflammationContent(point) ?? vitaminContent(point, catalog.points, sourceLines) ?? electrolytePointContent(point, sourceLines) ?? proteinPointContent(point, sourceLines) ?? thyroidPointContent(point, sourceLines) ?? kidneyPointContent(point, sourceLines) ?? carbohydratePointContent(point, sourceLines) ?? ironPointContent(point) ?? liverPointContent(point) ?? lipidPointContent(point);
  return (
    <StructuredPointArticle
      key={point.id}
      point={point}
      catalog={catalog}
      paragraphs={paragraphs}
      sourceLines={sourceLines}
      {...customContent}
    />
  );
}
