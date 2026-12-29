import { CalciumComparison } from "./CalciumComparison";
import { ElectrolyteTable } from "./ElectrolyteTable";
import { AnalysisIntro } from "./AnalysisIntro";
import { ElectrolyteImage } from "./ElectrolyteImage";
import { Link } from "react-router-dom";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { groupPath, pointPath } from "@shared/catalog/article-routes.mjs";
import articleSeo from "@shared/config/article-seo.json" with { type: "json" };
import { newTab } from "./article-link-target";
import { labPointContent } from "./lab-point-content";
import { salts } from "./electrolyte-salts";
import { minerals } from "./electrolyte-minerals";
import { calcium } from "./electrolyte-calcium";
import {
  isElectrolyte,
  electrolyteTests,
  type Electrolyte,
} from "./electrolyte-data";
function inline(text: string) {
  return text.split(/(\[[^\]]+\]\([a-z0-9-]+\))/g).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([a-z0-9-]+)\)$/);
    if (!match) return part;
    return (
      <Link
        key={i}
        to={pointPath(match[2])}
        {...newTab}
        className="bg-underline-hover text-cyan-800 dark:text-cyan-200"
      >
        {match[1]}
      </Link>
    );
  });
}
const entries = { ...salts, ...minerals, ...calcium };
const related: Record<Electrolyte, Electrolyte[]> = {
  na: ["cl", "k"],
  k: ["mg", "na"],
  cl: ["na", "k"],
  mg: ["k", "ca"],
  ca: ["ionized-calcium", "p", "mg"],
  "ionized-calcium": ["ca", "mg", "p"],
  p: ["ca", "mg"],
};
export function electrolytePointContent(
  point: ArticlePoint,
  sourceLines: string[],
) {
  const { alias } = point;
  if (!isElectrolyte(alias)) return;
  const entry = entries[alias];
  const links: [string, string][] = related[alias].map((id) => [
    id,
    electrolyteTests[id],
  ]);
  links.push(["creatinine", "Креатинин"]);
  if (alias === "na") links.push(["glucose", "Глюкоза крови"]);
  return labPointContent(
    point,
    sourceLines,
    {
      ...entry,
      inline,
      Table: ElectrolyteTable,
      comparison:
        alias === "ca" || alias === "ionized-calcium" ? (
          <CalciumComparison ionized={alias === "ionized-calcium"} />
        ) : undefined,
    },
    articleSeo[`/pokazateli/${alias}`].updated,
    <>
      <AnalysisIntro image={<ElectrolyteImage test={alias} />}>
        <p>{inline(entry.intro)}</p>
      </AnalysisIntro>
      {["ca", "ionized-calcium", "p"].includes(alias) && (
        <p>
          <Link
            {...newTab}
            className="bg-underline-hover text-cyan-800 dark:text-cyan-200"
            to={groupPath("elektrolity") + "#mineral-balance"}
          >
            Как паратгормон и витамин D регулируют кальций и фосфор
          </Link>
        </p>
      )}
      {alias === "ca" && (
        <p>
          Если в протеинограмме указана{" "}
          <Link
            {...newTab}
            className="bg-underline-hover text-cyan-800 dark:text-cyan-200"
            to="/pokazateli/albumin-fraction/"
          >
            альбуминовая фракция
          </Link>{" "}
          в процентах, найдите также концентрацию альбумина в г/л. Доля
          альбумина и его концентрация — разные величины.
        </p>
      )}
      <Link
        {...newTab}
        className="bg-underline-hover text-cyan-800 dark:text-cyan-200"
        to={groupPath("elektrolity") + "#comparison"}
      >
        Как читать сочетания электролитов в анализе крови
      </Link>
    </>,
    links,
  );
}
