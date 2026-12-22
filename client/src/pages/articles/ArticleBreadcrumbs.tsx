import { Link } from "react-router-dom";

export function ArticleBreadcrumbs({ title }: { title: string }) {
  return (
    <nav aria-label="Хлебные крошки" className="mb-5">
      <ol itemScope itemType="https://schema.org/BreadcrumbList" className="text-left max-sm:text-sm [&>li]:inline [&>li[aria-hidden]]:mx-1.5">
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem"><Link itemProp="item" className="text-cyan-600" to="/"><span itemProp="name">Главная</span></Link><meta itemProp="position" content="1" /></li>
        <li aria-hidden="true">›</li>
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem"><Link itemProp="item" className="text-cyan-600" to="/articles"><span itemProp="name">Статьи</span></Link><meta itemProp="position" content="2" /></li>
        <li aria-hidden="true">›</li>
        <li aria-current="page" itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem"><span itemProp="name">{title}</span><meta itemProp="position" content="3" /></li>
      </ol>
    </nav>
  );
}
