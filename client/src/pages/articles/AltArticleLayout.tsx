import { isElectrolyte } from "./electrolyte-data";
import { isProteinTest } from "./protein-data";
import { isThyroidTest } from "./thyroid-data";
import { isKidneyTest } from "./kidney-data";
import { newTab } from "./article-link-target";
import { isCarbohydrateTest } from "./carbohydrate-data";
import { isIronTest } from "./iron-data";
import { isLiverTest } from "./liver-data";
import { useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { Link } from "react-router-dom";
import type {
  ArticleCatalog,
  ArticlePoint,
} from "@shared/catalog/article-catalog";
import { articlePointName, groupPath, pointPath } from "@shared/catalog/article-routes.mjs";
import { createAppStore } from "@shared/store";
import { AnalysisForm } from "@pages/analysis/AnalysisForm";
import { ArticleBreadcrumbs } from "./ArticleBreadcrumbs";
import { ArticleInterpretations } from "./ArticleInterpretations";
import { ArticlePointCheck } from "./ArticlePointCheck";

// Keep each form's inputs, pending state and redirect independent of the other form.
function ArticleAnalysisForm() {
  const [store] = useState(createAppStore);
  return (
    <Provider store={store}>
      <AnalysisForm />
    </Provider>
  );
}

export function AltArticleLayout({
  point,
  catalog,
  children,
  inlineCheck = false,
  title,
  groupContents = false,
  sidebar,
}: {
  point: ArticlePoint;
  catalog: ArticleCatalog;
  children: ReactNode;
  inlineCheck?: boolean;
  title?: string;
  groupContents?: boolean;
  sidebar?: ReactNode;
}) {
  const groups = catalog.groups.filter(({ pointIds }) =>
    pointIds.includes(point.id),
  );
  const related = catalog.points.filter(
    (candidate) =>
      candidate.id !== point.id &&
      groups.some(({ pointIds }) => pointIds.includes(candidate.id)),
  );

  return (
    <>
      <div
        className="w-full px-4 text-left sm:px-6"
        style={{ marginTop: groupContents || isElectrolyte(point.alias) || isProteinTest(point.alias) || isThyroidTest(point.alias) || isKidneyTest(point.alias) || isCarbohydrateTest(point.alias) || isIronTest(point.alias) || isLiverTest(point.alias) ? "calc(20px - 2rem)" : "calc(24px - 2rem)" }}
      >
        <ArticleBreadcrumbs openInNewTab={point.alias === "homa-ir"} title={point.name} group={groups[0]} />
      </div>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-8 text-left sm:px-6 lg:pb-12">
        <div className={`grid min-w-0 ${groupContents ? "grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-8" : inlineCheck && !sidebar ? "mx-auto max-w-4xl gap-8" : "gap-8 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-10 xl:has-[aside:empty]:grid-cols-1"}`}>
          <div className="min-w-0">
            <article className={groupContents || ["cholesterol", "hdl-cholesterol", "ldl-cholesterol", "triglycerides"].includes(point.alias) || isElectrolyte(point.alias) || isProteinTest(point.alias) || isThyroidTest(point.alias) || isKidneyTest(point.alias) || isCarbohydrateTest(point.alias) || isIronTest(point.alias) || isLiverTest(point.alias)
              ? "min-w-0 [&_:is(h1,h2,h3,h4)]:text-cyan-900 dark:[&_:is(h1,h2,h3,h4)]:text-cyan-200"
              : "min-w-0"}>
              <header className="mb-8 border-b border-cyan-800/15 pb-6">
                <h1
                  className="text-3xl font-medium leading-tight sm:text-4xl"
                >
                  {title ?? point.name}
                </h1>
                {point.alias === "alanine-aminotransferase" && <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                  Опубликовано:{" "}
                  <time data-published="" dateTime="2026-11-23">
                    23 ноября 2026 года
                  </time>
                </p>}
              </header>
              <div
                data-article-body=""
                className={inlineCheck
                  ? "space-y-8 text-base leading-relaxed [&_p]:indent-0 [&_ul]:space-y-2"
                  : "space-y-6 text-base leading-relaxed [&_p]:indent-0 [&_section]:mt-8 [&_section]:rounded-xl [&_section]:bg-cyan-50 [&_section]:p-5 dark:[&_section]:bg-gray-800 [&_ul]:space-y-2"}
              >
                {children}
              </div>
            </article>
            <section
              aria-labelledby="article-analysis-title"
              className="mt-10 scroll-mt-6"
              id="article-analysis"
            >
              <h2
                id="article-analysis-title"
                className="mb-3 text-2xl font-medium"
              >
                Расшифруйте свои анализы
              </h2>
              <p className="mb-5 text-gray-600 dark:text-gray-300">
                Загрузите PDF или введите показатели вручную.
              </p>
              <ArticleAnalysisForm />
            </section>
            {!inlineCheck && <ArticleInterpretations
              pointId={point.id}
              points={catalog.points}
            />}
            {groups.length > 0 && (
              <nav
                aria-label="Разделы показателя"
                className="mt-8 flex flex-wrap gap-3"
              >
                {groups.map((group) => (
                  <Link {...(point.alias === "homa-ir" ? newTab : {})}
                    key={group.alias}
                    className="rounded-full bg-gradient-to-br from-cyan-900 via-cyan-600 to-cyan-900 px-4 py-2 text-white hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-800"
                    to={groupPath(group.alias)}
                  >
                    {group.title}
                  </Link>
                ))}
              </nav>
            )}
          </div>
          {sidebar ? <aside
            aria-label="Содержание статьи"
            className={groupContents ? "order-first min-w-0 lg:order-last" : "order-first min-w-0 xl:order-last xl:sticky xl:top-28 xl:self-start"}
          >
            {sidebar}
          </aside> : !inlineCheck && <aside
            aria-label="Проверка показателя"
            className="min-w-0 empty:hidden xl:self-start xl:sticky xl:top-6"
          >
            <ArticlePointCheck point={point} />
          </aside>}
        </div>
        {related.length > 0 && (
          <section
            aria-labelledby="related-articles"
            className="mt-12 border-t border-cyan-800/15 pt-8"
          >
            <h2 id="related-articles" className="mb-6 text-2xl font-medium">
              Сопутствующие статьи
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((candidate) => (
                <Link {...(point.alias === "homa-ir" ? newTab : {})}
                  key={candidate.id}
                  to={pointPath(candidate.alias)}
                  className="group rounded-xl border border-cyan-800/20 bg-cyan-50 shadow-md shadow-black/10 transition-shadow duration-200 hover:shadow-black/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-800"
                >
                  <h3 className="flex items-center px-3 py-2 text-base font-medium text-black">
                    {articlePointName(candidate)}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
