import { LabArticleImage } from "./LabArticleImage";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import type { ReactNode } from "react";
import { ArticleReferences } from "./ArticleReferences";
import { newTab } from "./article-link-target";

export function withLabSections<
  T extends {
    extraSections: { id: string; title: string; content: ReactNode }[];
    additionalSources: ReactNode;
  },
>(
  point: ArticlePoint,
  article: T,
  aboutContent: ReactNode,
  group: string,
  label: string,
) {
  const units = article.extraSections.find((section) =>
    section.id.endsWith("-units"),
  );
  return {
    ...article,
    aboutContent:
      point.alias === "prolactin" || point.alias === "urine-calcium-24h" ? (
        <div className="flow-root space-y-3">
          <LabArticleImage alias={point.alias} />
          {aboutContent}
        </div>
      ) : (
        aboutContent
      ),
    referenceContent: (
      <>
        {units && (
          <div id={units.id} className="scroll-mt-28 space-y-3">
            <h3 className="text-xl font-medium">{units.title}</h3>
            {units.content}
          </div>
        )}
        {point.alias === "prolactin" && (
          <h3 className="text-xl font-medium">
            Пролактин у мальчиков и мужчин по данным разных лабораторий
          </h3>
        )}
        <ArticleReferences
          point={point}
          readable
          sourcesBelow
          emptyMessage={null}
        />
      </>
    ),
    extraSections: article.extraSections.filter((section) => section !== units),
    additionalSources: (
      <>
        {article.additionalSources}
        <p>
          Материал подготовила{" "}
          <a
            {...newTab}
            className="bg-underline-hover text-cyan-800 dark:text-cyan-200"
            href="/about"
          >
            редакция проекта «Проанализируй»
          </a>
          . Подробнее о выборе исследований — в разделе{" "}
          <a
            className="bg-underline-hover text-cyan-800 dark:text-cyan-200"
            {...newTab}
            href={`/analizy/${group}/`}
          >
            «{label}»
          </a>
          .
        </p>
      </>
    ),
  };
}
