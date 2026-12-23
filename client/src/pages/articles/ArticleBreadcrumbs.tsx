import { Link } from "react-router-dom";

export function ArticleBreadcrumbs({ title }: { title: string }) {
  return (
    <nav aria-label="Хлебные крошки" className="mb-5">
      <ol className="text-left max-sm:text-sm [&>li]:inline [&>li[aria-hidden]]:mx-1.5">
        <li><Link className="text-cyan-600" to="/"><span>Главная</span></Link></li>
        <li aria-hidden="true">›</li>
        <li><Link className="text-cyan-600" to="/articles"><span>Статьи</span></Link></li>
        <li aria-hidden="true">›</li>
        <li aria-current="page"><span>{title}</span></li>
      </ol>
    </nav>
  );
}
