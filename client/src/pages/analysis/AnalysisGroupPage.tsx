import { OtherHormonesArticle } from "./OtherHormonesArticle";
import { MineralArticle } from "./MineralArticle";
import { InflammationArticle } from "./InflammationArticle";
import { VitaminArticle } from "./VitaminArticle";
import { ElectrolyteArticle } from "./ElectrolyteArticle";
import { ProteinArticle } from "./ProteinArticle";
import { ThyroidArticle } from "./ThyroidArticle";
import { KidneyArticle } from "./KidneyArticle";
import { CarbohydrateArticle } from "./CarbohydrateArticle";
import { IronArticle } from "./IronArticle";
import { LiverArticle } from "./LiverArticle";
import { LipidProfileArticle } from "./LipidProfileArticle";
import { Link, useParams } from "react-router-dom";
import { NotFoundPage } from "@pages/404";
import { ArticleBreadcrumbs } from "@pages/articles/ArticleBreadcrumbs";
import { ArticleCatalogState } from "@pages/articles/ArticleCatalogState";
import { useArticleCatalog } from "@shared/catalog/article-catalog";
import { pointPath } from "@shared/catalog/article-routes.mjs";
import articleSeo from "@shared/config/article-seo.json";
import { useState } from "react";
import { Provider } from "react-redux";
import { createAppStore } from "@shared/store";
import { CbcArticle } from "./CbcArticle";
import { AnalysisForm } from "./AnalysisForm";

function GroupAnalysisForm() {
  const [store] = useState(createAppStore);
  return (
    <Provider store={store}>
      <AnalysisForm />
    </Provider>
  );
}

export function AnalysisGroupPage() {
  const { slug } = useParams();
  const { catalog, failed } = useArticleCatalog();
  if (!catalog) return <ArticleCatalogState failed={failed} />;
  const group = catalog.groups.find(({ alias }) => alias === slug);
  if (!group) return <NotFoundPage />;
  const GroupArticle =
    group.alias === "drugie-gormony" ? OtherHormonesArticle :
    group.alias === "mineralnyy-obmen" ? MineralArticle :
    group.alias === "vospalenie" ? InflammationArticle :
    group.alias === "vitaminy-i-mikroelementy" ? VitaminArticle :
    group.alias === "elektrolity" ? ElectrolyteArticle :
    group.alias === "belkovyy-obmen" ? ProteinArticle :
    group.alias === "gormony" ? ThyroidArticle :
    group.alias === "pochki" ? KidneyArticle :
    group.alias === "uglevodnyy-obmen" ? CarbohydrateArticle :
    group.alias === "anemiya-i-zhelezo" ? IronArticle : group.alias === "pechen"
      ? LiverArticle
      : group.alias === "lipidnyy-obmen"
        ? LipidProfileArticle
        : null;
  const points = new Map(catalog.points.map((point) => [point.id, point]));
  const seo = (articleSeo as Record<string, { heading: string }>)[
    `/analizy/${group.alias}`
  ];

  return (
    <main
      className={
        GroupArticle
          ? "mt-[calc(20px-2rem)] w-full flex-1 px-4 pb-8 sm:px-6"
          : "mx-auto w-full max-w-5xl flex-1 px-6 pb-8 -mt-3"
      }
    >
      <ArticleBreadcrumbs title={group.title} />
      {group.alias === "obshchiy-analiz-krovi" ? (
        <CbcArticle
          heading={seo?.heading ?? group.title}
          points={group.pointIds.flatMap((id) => points.get(id) ?? [])}
        />
      ) : GroupArticle ? (
        <GroupArticle
          heading={seo?.heading ?? group.title}
          points={group.pointIds.flatMap((id) => points.get(id) ?? [])}
        />
      ) : (
        <>
          <h1 className="mb-6 text-3xl lg:text-4xl">
            {seo?.heading ?? group.title}
          </h1>
          <div className="space-y-6">
            {group.pointIds.map((id) => {
              const point = points.get(id);
              if (!point) return null;
              return (
                <Link
                  key={point.id}
                  to={pointPath(point.alias)}
                  className="block rounded-xl border border-cyan-600 bg-linear-to-br from-sky-100 to-white p-5 text-gray-900 hover:shadow-md"
                >
                  <h2 className="text-2xl">{point.name}</h2>
                  {point.hint?.trim() && (
                    <p className="mt-3 whitespace-pre-line">{point.hint}</p>
                  )}
                </Link>
              );
            })}
          </div>
        </>
      )}
      <section
        id="group-analysis"
        aria-labelledby="group-analysis-title"
        className={`mt-10 scroll-mt-28 text-left ${GroupArticle ? "mx-auto max-w-5xl" : ""}`}
      >
        <h2 id="group-analysis-title" className="mb-3 text-2xl font-medium">
          Расшифруйте свои анализы
        </h2>
        <p className="mb-5 text-gray-600 dark:text-gray-300">
          Загрузите PDF или введите показатели вручную.
        </p>
        <GroupAnalysisForm key={group.alias} />
      </section>
    </main>
  );
}
