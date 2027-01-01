import { Link } from "react-router-dom";
import { useArticleCatalog } from "@shared/catalog/article-catalog";
import {
  groupPath,
  guidePath,
  guideArticles,
} from "@shared/catalog/article-routes.mjs";
import {
  groupImages,
  groupImageSrcSets,
} from "@shared/catalog/article-group-images";

function ArticleCard({
  to,
  title,
  imageAlias,
}: {
  to: string;
  title: string;
  imageAlias: string;
}) {
  return (
    <article
      itemScope
      itemType="https://schema.org/Article"
      className="overflow-hidden rounded-xl border border-cyan-600 transition-shadow hover:shadow-md"
    >
      <Link to={to} itemProp="url" className="group flex h-full flex-col text-white">
        {groupImages[imageAlias] && (
          <img
            src={groupImages[imageAlias]}
            srcSet={groupImageSrcSets[imageAlias]}
            sizes="(min-width: 1024px) 320px, (min-width: 768px) 45vw, calc(100vw - 48px)"
            alt=""
            width={960}
            height={640}
            className="aspect-[3/2] w-full object-cover"
            itemProp="image"
            decoding="async"
            loading="lazy"
          />
        )}
        <h3
          itemProp="headline"
          className="flex flex-1 items-center justify-center bg-gradient-to-br from-cyan-900 via-cyan-600 to-cyan-900 bg-[length:300%_100%] p-5 text-center text-lg font-medium text-white transition-[background-position] duration-300 group-hover:bg-right-top"
        >
          {title}
        </h3>
      </Link>
    </article>
  );
}

const guideImageAliases: Record<string, string> = {
  "podgotovka-k-obshchemu-analizu-krovi": "guide-preparation",
  "oak-pri-virusnoy-i-bakterialnoy-infektsii": "guide-infection",
  "obshchiy-analiz-krovi-u-detey": "guide-children",
  "obshchiy-analiz-krovi-pri-beremennosti": "guide-pregnancy",
  "podgotovka-k-biohimicheskomu-analizu-krovi": "guide-biochemistry-prep",
  "biohimicheskiy-analiz-krovi": "guide-biochemistry",
  "sindrom-zhilbera": "guide-gilbert",
  "referensnye-znacheniya-i-optimumy": "guide-ranges",
};

const gridClass = "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3";

export function ArticlesPage() {
  const { catalog, failed } = useArticleCatalog();

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 pb-8">
      <h1 className="mb-4 text-3xl lg:text-4xl">
        Полезные статьи о медицинских анализах
      </h1>
      <p className="mb-6">
        Как подготовиться к исследованию, расшифровать результаты и разобраться в
        показателях анализов.
      </p>
      <section aria-labelledby="guides-title" className="mb-10">
        <h2 id="guides-title" className="mb-4 text-2xl">
          Базовые знания
        </h2>
        <div className={gridClass}>
          {guideArticles.map((guide) => (
            <ArticleCard
              key={guide.slug}
              to={guidePath(guide.slug)}
              title={guide.title}
              imageAlias={guideImageAliases[guide.slug]}
            />
          ))}
        </div>
      </section>
      <section aria-labelledby="catalog-title">
        <h2 id="catalog-title" className="mb-4 text-2xl">
          Группы и показатели
        </h2>
        {!catalog ? (
          <p role="status">
            {failed
              ? "Не удалось загрузить справочник."
              : "Загрузка справочника…"}
          </p>
        ) : (
          <div className={gridClass}>
            {catalog.groups.map((group) => (
              <ArticleCard
                key={group.alias}
                to={groupPath(group.alias)}
                title={group.title}
                imageAlias={group.alias}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
