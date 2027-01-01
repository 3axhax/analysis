import { BiochemistryPreparationLink } from "./BiochemistryPreparationLink";
import { newTab } from "./article-link-target";
import { homaGuide } from "./HomaGuide";
import { HomaFaq } from "./HomaFaq";
import { CarbohydrateRanges } from "./CarbohydrateRanges";
import { sugarDetails } from "./SugarDetails";
import { insulinDetails } from "./InsulinDetails";
import { AnalysisIntro } from "./AnalysisIntro";
import { CarbohydrateImage } from "./CarbohydrateImage";
import { Link } from "react-router-dom";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { groupPath, pointPath } from "@shared/catalog/article-routes.mjs";
import articleSeo from "@shared/config/article-seo.json";
import { ArticleReferences } from "./ArticleReferences";
import { HomaIntroduction } from "./HomaIntroduction";
import {
  carbohydrateNames,
  isCarbohydrateTest,
  type CarbohydrateAlias,
} from "./carbohydrate-data";
import { sugarEntries } from "./sugar-entries";
import { insulinEntries } from "./insulin-entries";

const entries = { ...sugarEntries, ...insulinEntries };
const link = "bg-underline-hover text-cyan-800 dark:text-cyan-200";
const related: Record<CarbohydrateAlias, CarbohydrateAlias[]> = {
  glucose: ["glycated-hemoglobin", "insulin"],
  "glycated-hemoglobin": ["glucose", "fructosamine"],
  fructosamine: ["glycated-hemoglobin", "glucose"],
  insulin: ["glucose", "c-peptide", "homa-ir"],
  "c-peptide": ["insulin", "glucose"],
  "homa-ir": ["glucose", "insulin", "glycated-hemoglobin"],
};
export function carbohydratePointContent(
  point: ArticlePoint,
  existingSources: string[],
) {
  const alias = point.alias;
  if (!isCarbohydrateTest(alias)) return;
  const entry = entries[alias];
  const meta = articleSeo[`/pokazateli/${alias}`];
  return {
    updatedDate: meta.updated,
    aboutContent: (
      <>
        <AnalysisIntro image={<CarbohydrateImage test={alias} />}>
          <p>{entry.intro}</p>
        </AnalysisIntro>
        {alias === "homa-ir" && <HomaIntroduction />}
        <p>
          <Link
            {...(alias === "homa-ir" ? newTab : {})}
            className={link}
            to={groupPath("uglevodnyy-obmen")}
          >
            Какие анализы сдать для оценки углеводного обмена
          </Link>
        </p>
      </>
    ),
    referenceContent: (
      <>
        {alias === "homa-ir" && <p>{insulinEntries["homa-ir"].ref}</p>}
        <CarbohydrateRanges alias={alias} />
        <div className="iron-references">
          <ArticleReferences point={point} sourcesBelow emptyMessage={null} />
        </div>
      </>
    ),
    changesTitle: entry.heading,
    changesContent: (
      <>
        {entry.questions.map(([q, a]) => (
          <div key={q} className="space-y-2">
            <h3 className="text-xl font-medium">{q}</h3>
            <p>{a}</p>
          </div>
        ))}
      </>
    ),
    factorsTitle: "Как подготовиться к исследованию",
    factorsContent: (
      <>
        <p>{entry.prep}</p>
        {(alias === "glucose" || alias === "insulin") && (
          <p>
            <BiochemistryPreparationLink>
              Что можно пить перед сдачей крови натощак
            </BiochemistryPreparationLink>
          </p>
        )}
      </>
    ),
    extraSections: [
      ...(alias === "homa-ir" ? homaGuide() : []),
      ...sugarDetails(alias),
      ...insulinDetails(alias),
      {
        id: "comparison",
        title: "Пример расшифровки",
        content: (
          <>
            <p className="rounded-xl bg-cyan-50 p-4 dark:bg-cyan-950">
              {entry.example}
            </p>
            <h3 className="text-xl font-medium">Связанные показатели</h3>
            <ul className="list-disc space-y-2 pl-5">
              {related[alias].map((key) => (
                <li key={key}>
                  <Link
                    {...(alias === "homa-ir" ? newTab : {})}
                    className={link}
                    to={pointPath(key)}
                  >
                    {carbohydrateNames[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ),
      },
      ...(alias === "homa-ir"
        ? [
            {
              id: "homa-faq",
              title: "Частые вопросы об индексе ХОМА",
              content: <HomaFaq />,
            },
          ]
        : []),
    ],
    doctorContent: <p>{entry.doctor}</p>,
    additionalSources: (
      <ul className="list-disc space-y-2 pl-5">
        {entry.sources.map(([label, url]) =>
          existingSources.includes(url) ? null : (
            <li key={url}>
              <a
                href={url}
                className={link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
              </a>
            </li>
          ),
        )}
      </ul>
    ),
  };
}
