import { VitaminImage } from "./VitaminImage";
import { VitaminComparison, comparisonTitle } from "./VitaminComparison";
import { ArticleReferences } from "./ArticleReferences";
import { mainVitamins } from "./vit-main";
import { bVitamins } from "./vit-b";
import { traceElements } from "./vit-trace";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { pointPath, groupPath } from "@shared/catalog/article-routes.mjs";
import { newTab } from "./article-link-target";
import { ArticleInterpretations } from "./ArticleInterpretations";
import { CarbTable } from "./CarbTable";
export const vitaminEntries = {
  ...mainVitamins,
  ...bVitamins,
  ...traceElements,
};
const link = "bg-underline-hover text-cyan-800 dark:text-cyan-200";
export function vitaminContent(
  point: ArticlePoint,
  points: ArticlePoint[],
  sources: string[],
) {
  const v = vitaminEntries[point.alias];
  if (!v) return;
  const compare = comparisonTitle(point.alias);
  return {
    updatedDate: "2026-12-30",
    aboutContent: (
      <>
        <div className="flow-root">
          <VitaminImage alias={point.alias} />
          <p>{v.intro}</p>
        </div>
        <h3 className="text-xl font-medium">Когда назначают исследование</h3>
        <p>{v.indications}</p>
      </>
    ),
    referenceContent: (
      <>
        <p>{v.ref}</p>
        <ArticleReferences
          point={point}
          readable
          sourcesBelow
          emptyMessage="Для этого теста в справочнике пока нет опубликованного интервала с источником. Используйте границы из вашего бланка."
        />
      </>
    ),
    changesTitle: "Как понять отклонение от нормы",
    changesContent: (
      <>
        <CarbTable
          caption={point.name}
          headers={["Результат", "Что учитывать"]}
          rows={[
            ["Ниже интервала", v.low],
            ["Выше интервала", v.high],
          ]}
        />
        <ArticleInterpretations pointId={point.id} points={points} embedded />
      </>
    ),
    factorsTitle: "Как подготовиться к анализу",
    factorsContent: <p>{v.preparation}</p>,
    extraSections: [
      ...(compare
        ? [
            {
              id: "test-comparison",
              title: compare,
              content: <VitaminComparison alias={point.alias} />,
            },
          ]
        : []),
      {
        id: "pregnancy",
        title: "Что учитывать при беременности",
        content: <p>{v.pregnancy}</p>,
      },
      {
        id: "example",
        title: "Пример расшифровки",
        content: (
          <>
            <p className="rounded-xl bg-cyan-50 p-4 dark:bg-cyan-950">
              {v.example}
            </p>
            <p>{v.practical}</p>
            <h3 className="text-xl font-medium">Связанные показатели</h3>
            <ul className="list-none space-y-1 text-left">
              {v.links.map((alias) => {
                const target = points.find((p) => p.alias === alias);
                return (
                  target && (
                    <li key={alias}>
                      <a {...newTab} className={link} href={pointPath(alias)}>
                        {target.name}
                      </a>
                    </li>
                  )
                );
              })}
            </ul>
          </>
        ),
      },
      {
        id: "question",
        title: v.question,
        content: (
          <>
            <p>{v.answer}</p>
            <a
              className={link}
              {...newTab}
              href={groupPath("vitaminy-i-mikroelementy")}
            >
              Все анализы на витамины и микроэлементы
            </a>
          </>
        ),
      },
    ],
    additionalSources: (
      <>
        {!sources.includes(v.source) && (
          <a className={link} {...newTab} href={v.source}>
            {v.sourceName}
          </a>
        )}
        <p>
          Материал подготовлен редакцией проекта «Проанализируй». Интервалы в
          таблицах относятся к указанным публикациям. Примеры в статье условные.
        </p>
      </>
    ),
  };
}
