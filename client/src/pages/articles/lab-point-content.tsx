import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { pointPath } from "@shared/catalog/article-routes.mjs";
import { ArticleReferences } from "./ArticleReferences";
import { CarbTable } from "./CarbTable";
import { newTab } from "./article-link-target";

const link = "bg-underline-hover text-cyan-800 dark:text-cyan-200";
type Entry = {
  comparison?: ReactNode;
  inline?: (text: string) => ReactNode;
  Table?: typeof CarbTable;
  ref: string;
  heading: string;
  prep: string;
  caption: string;
  example: string;
  doctor: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
  questions: readonly (readonly string[])[];
  faq: readonly (readonly string[])[];
  sources: readonly (readonly string[])[];
};
export function labPointContent(
  point: ArticlePoint,
  existingSources: string[],
  entry: Entry,
  updatedDate: string,
  aboutContent: ReactNode,
  related: [string, string][],
  referenceExample?: ReactNode,
) {
  const inline = entry.inline ?? ((text: string) => text);
  const Table = entry.Table ?? CarbTable;
  return {
    updatedDate,
    aboutContent,
    referenceContent: (
      <>
        <p>{inline(entry.ref)}</p>
        {referenceExample}
        <div className="iron-references">
          <ArticleReferences
            point={point}
            explainSource
            sourcesBelow
            emptyMessage={
              referenceExample
                ? null
                : "В справочнике пока нет опубликованного интервала с источником. Сверьте результат с бланком лаборатории."
            }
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
            <p>{inline(a)}</p>
          </div>
        ))}
      </>
    ),
    factorsTitle: "Как подготовиться к анализу",
    factorsContent: <p>{inline(entry.prep)}</p>,
    extraSections: [
      {
        id: "comparison",
        title: "Как прочитать результат",
        content: (
          <>
            {entry.comparison}
            <Table
              caption={entry.caption}
              headers={entry.headers}
              rows={entry.rows}
            />
            <h3 className="text-xl font-medium">Пример расшифровки</h3>
            <p className="rounded-xl bg-cyan-50 p-4 dark:bg-cyan-950">
              {inline(entry.example)}
            </p>
            <h3 className="text-xl font-medium">Связанные исследования</h3>
            <ul className="list-disc pl-5">
              {related.map(([id, name]) => (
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
                <p>{inline(a)}</p>
              </div>
            ))}
          </>
        ),
      },
    ],
    doctorContent: (
      <>
        <p>{inline(entry.doctor)}</p>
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
