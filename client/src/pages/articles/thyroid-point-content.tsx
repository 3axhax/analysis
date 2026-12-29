import { AnalysisIntro } from "./AnalysisIntro";
import {
  ThyroidImage,
  ThyroidFeedback,
  ThyroidConversion,
} from "./ThyroidFigures";
import { hormones } from "./thyroid-hormones";
import { markers } from "./thyroid-markers";
import { thyroidTests, isThyroidTest } from "./thyroid-data";
import { Link } from "react-router-dom";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { groupPath, pointPath } from "@shared/catalog/article-routes.mjs";
import articleSeo from "@shared/config/article-seo.json" with { type: "json" };
import { ArticleReferences } from "./ArticleReferences";
import { CarbTable } from "./CarbTable";
import { newTab } from "./article-link-target";

const entries = { ...hormones, ...markers };
const link = "bg-underline-hover text-cyan-800 dark:text-cyan-200";
export function thyroidPointContent(
  point: ArticlePoint,
  existingSources: string[],
) {
  const { alias } = point;
  if (!isThyroidTest(alias)) return;
  const entry = entries[alias];
  return {
    updatedDate: articleSeo[`/pokazateli/${alias}`].updated,
    aboutContent: (
      <>
        <AnalysisIntro image={<ThyroidImage test={alias} />}>
          <p>{entry.intro}</p>
        </AnalysisIntro>
        {alias === "tsh" ? (
          <ThyroidFeedback />
        ) : alias === "ft3" || alias === "ft4" ? (
          <ThyroidConversion />
        ) : null}
        <Link
          {...newTab}
          className={link}
          to={groupPath("gormony") + "#comparison"}
        >
          Как сопоставить ТТГ и свободные Т4 и Т3
        </Link>
      </>
    ),
    referenceContent: (
      <>
        <p>{entry.ref}</p>
        <div className="iron-references">
          <ArticleReferences
            point={point}
            explainSource
            sourcesBelow
            emptyMessage="В справочнике пока нет опубликованного интервала с источником. Сверьте результат с бланком лаборатории."
          />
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
    factorsTitle: "Как подготовиться к анализу",
    factorsContent: <p>{entry.prep}</p>,
    extraSections: [
      {
        id: "comparison",
        title: "Как прочитать результат",
        content: (
          <>
            <CarbTable
              caption={entry.caption}
              headers={entry.headers}
              rows={entry.rows}
            />
            <h3 className="text-xl font-medium">Пример расшифровки</h3>
            <p className="rounded-xl bg-cyan-50 p-4 dark:bg-cyan-950">
              {entry.example}
            </p>
            <h3 className="text-xl font-medium">Связанные исследования</h3>
            <ul className="list-disc pl-5">
              {Object.entries(thyroidTests)
                .filter(
                  ([id]) =>
                    id !== alias &&
                    (["tsh", "ft4"].includes(id) ||
                      (alias.startsWith("antibod")
                        ? id.startsWith("antibod")
                        : id === "ft3" ||
                          id === "antibody-to-thyroid-peroxidase")),
                )
                .map(([id, name]) => (
                  <li key={id}>
                    <Link {...newTab} className={link} to={pointPath(id)}>
                      {name}
                    </Link>
                  </li>
                ))}
            </ul>
          </>
        ),
      },
      {
        id: "faq",
        title: "Частые вопросы",
        content: (
          <>
            {entry.faq.map(([q, a]) => (
              <div key={q}>
                <h3 className="text-xl font-medium">{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </>
        ),
      },
    ],
    doctorContent: (
      <>
        <p>{entry.doctor}</p>
        <a className={link} href="#article-analysis">
          Перейти к расшифровке анализов
        </a>
      </>
    ),
    additionalSources: (
      <ul className="list-disc space-y-2 break-words pl-5">
        {entry.sources.map(([label, url]) =>
          existingSources.includes(url) ? null : (
            <li key={url}>
              <a {...newTab} className={link} href={url}>
                {label}
              </a>
            </li>
          ),
        )}
      </ul>
    ),
  };
}
