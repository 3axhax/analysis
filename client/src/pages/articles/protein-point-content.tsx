import { AnalysisIntro } from "./AnalysisIntro";
import { ProteinImage } from "./ProteinImage";
import { CarbTable } from "./CarbTable";
import { Link } from "react-router-dom";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { groupPath } from "@shared/catalog/article-routes.mjs";
import articleSeo from "@shared/config/article-seo.json" with { type: "json" };
import { newTab } from "./article-link-target";
import { proteinBase } from "./protein-base";
import { proteinAlpha } from "./protein-alpha";
import { proteinBeta, electrophoresis } from "./protein-beta";
import { isProteinTest, proteinTests, type ProteinTest } from "./protein-data";
import { labPointContent } from "./lab-point-content";

const entries = { ...proteinBase, ...proteinAlpha, ...proteinBeta };
const related: Record<ProteinTest, ProteinTest[]> = {
  "total-protein": ["albumin-fraction", "gamma-globulins", "beta-globulins"],
  "albumin-fraction": ["total-protein", "alpha-2-globulins", "gamma-globulins"],
  "alpha-1-globulin-fraction": [
    "alpha-2-globulins",
    "albumin-fraction",
    "total-protein",
  ],
  "alpha-2-globulins": [
    "alpha-1-globulin-fraction",
    "albumin-fraction",
    "gamma-globulins",
  ],
  "beta-globulins": ["beta-1-globulins", "beta-2-globulins", "gamma-globulins"],
  "beta-1-globulins": ["beta-globulins", "beta-2-globulins", "total-protein"],
  "beta-2-globulins": ["beta-globulins", "beta-1-globulins", "gamma-globulins"],
  "gamma-globulins": ["total-protein", "albumin-fraction", "beta-globulins"],
};
const labcorp = (
  <a
    className="bg-underline-hover text-cyan-800 dark:text-cyan-200"
    {...newTab}
    href="https://www.labcorp.com/tests/001487/protein-electrophoresis-serum"
  >
    Labcorp
  </a>
);
function referenceExample(alias: ProteinTest) {
  if (alias === "gamma-globulins")
    return (
      <>
        <CarbTable
          caption="Гамма-глобулины при электрофорезе сыворотки — пример возрастных интервалов"
          headers={["Возраст", "Концентрация, г/л"]}
          rows={[
            ["1–6 месяцев", "3–16"],
            ["От 7 месяцев до 5 лет включительно", "4–13"],
            ["6–17 лет", "6–15"],
            ["18 лет и старше", "4–18"],
          ]}
        />
        <p>
          Источник — {labcorp}. Значения переведены из г/дл в г/л. Для первых 30
          дней жизни лаборатория не приводит интервал. Если в вашем бланке
          границы другие, используйте их.
        </p>
      </>
    );
  if (alias === "alpha-1-globulin-fraction" || alias === "alpha-2-globulins")
    return (
      <p>
        Для электрофореза сыворотки лаборатория {labcorp} указывает для
        пациентов старше 30 дней интервал{" "}
        {alias === "alpha-1-globulin-fraction"
          ? "0,0–0,4 г/дл (0–4 г/л)"
          : "0,4–1,0 г/дл (4–10 г/л)"}
        . У вашей лаборатории границы могут отличаться. Для новорождённых в
        первые 30 дней этот интервал не применяют.
      </p>
    );
  if (alias.startsWith("beta-")) {
    const source =
      alias === "beta-globulins" ? (
        labcorp
      ) : (
        <a
          {...newTab}
          className="bg-underline-hover text-cyan-800 dark:text-cyan-200"
          href={electrophoresis[1]}
        >
          Eurofins Biomnis
        </a>
      );
    return <p className="text-sm">Источник интервала — {source}.</p>;
  }
}
export function proteinPointContent(
  point: ArticlePoint,
  existingSources: string[],
) {
  const { alias } = point;
  if (!isProteinTest(alias)) return;
  const entry = entries[alias];
  const links: [string, string][] = related[alias].map((id) => [
    id,
    proteinTests[id],
  ]);
  if (alias === "beta-1-globulins")
    links.push(["transferrin", "Трансферрин"], ["ferritin", "Ферритин"]);
  if (alias === "alpha-2-globulins")
    links.push(["ceruloplasmin", "Церулоплазмин"]);
  return labPointContent(
    point,
    existingSources,
    entry,
    articleSeo[`/pokazateli/${alias}`].updated,
    <>
      <AnalysisIntro image={<ProteinImage test={alias} />}>
        <p>{entry.intro}</p>
      </AnalysisIntro>
      <Link
        {...newTab}
        className="bg-underline-hover text-cyan-800 dark:text-cyan-200"
        to={groupPath("belkovyy-obmen") + "#example"}
      >
        Как прочитать протеинограмму и пересчитать проценты в г/л
      </Link>
    </>,
    links,
    referenceExample(alias),
  );
}
