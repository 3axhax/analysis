import { Link } from "react-router-dom";
import { groupPath } from "@shared/catalog/article-routes.mjs";
import type { ArticleGroup } from "@shared/catalog/article-catalog";

export function ArticleBreadcrumbs({ title, group }: {
  title: string;
  group?: Pick<ArticleGroup, "alias" | "title">;
}) {
  return (
    <nav aria-label="Хлебные крошки" className="mb-5">
      <ol className="text-left wrap-anywhere max-sm:text-sm [&>li]:inline [&>li[aria-hidden]]:mx-1.5">
        <li><Link className="text-cyan-600" to="/"><span>Главная</span></Link></li>
        <li aria-hidden="true">›</li>
        <li><Link className="text-cyan-600" to="/articles"><span>Статьи</span></Link></li>
        <li aria-hidden="true">›</li>
        {group && (
          <>
            <li>
              <Link data-breadcrumb-group="" className="text-cyan-600" to={groupPath(group.alias)}>
                <span>{group.title}</span>
              </Link>
            </li>
            <li aria-hidden="true">›</li>
          </>
        )}
        <li aria-current="page"><span>{title}</span></li>
      </ol>
    </nav>
  );
}
