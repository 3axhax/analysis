import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import { LiverArticle } from "../src/pages/analysis/LiverArticle";
import { liverTests } from "../src/pages/articles/liver-data";
import { liverPointContent } from "../src/pages/articles/liver-point-content";
import { getPageMetadata } from "../src/shared/lib/seo/page-metadata.mjs";

afterEach(cleanup);

const points = Object.keys(liverTests).map((alias, id) => ({
  id, alias, name: alias, description: null, hint: null, references: [],
}));

it("links each catalog entry once in the liver test list and resolves every section", () => {
  const {container} = render(<MemoryRouter><main>
    <LiverArticle heading="Печёночные пробы" points={points} />
  </main></MemoryRouter>);
  for (const point of points) {
    expect(container.querySelectorAll(`#panel + p + ul a[href="/pokazateli/${point.alias}/"]`)).toHaveLength(1);
  }
  for (const a of container.querySelectorAll<HTMLAnchorElement>("nav a")) {
    expect(container.querySelector(a.hash)?.textContent).toBe(a.textContent);
  }
  const conditions = container.querySelectorAll('table[aria-label="Интерпретация коэффициента де Ритиса"] tbody th');
  expect(Array.from(conditions, cell => cell.textContent)).toEqual([
    "< 1", "= 1", "< 1,5", "= 1,7", "≥ 1,7", "≥ 2",
  ]);
  const meta = getPageMetadata("/analizy/pechen/", "Оценка работы печени", undefined, container);
  expect(meta.social["og:type"]).toBe("article");
  expect(meta.social["og:image"]).toContain("liver/liver-1200.webp");
  expect(container.textContent).toContain("60 ÷ 80 = 0,75");
});

it.each(points)("renders the guide, illustration and example for $alias", point => {
  const article = liverPointContent(point)!;
  const {container} = render(<MemoryRouter>
    {article.aboutContent}{article.changesContent}{article.factorsContent}
  </MemoryRouter>);
  expect(container.querySelector('a[href="/analizy/pechen/"]')).toBeTruthy();
  expect(container.querySelector("img")?.alt).toBeTruthy();
  expect(container.querySelector("img")?.srcset.split(",")).toHaveLength(3);
  expect(container.textContent).toContain("Пример расшифровки");
  expect(container.querySelectorAll('a[href^="/pokazateli/"]').length).toBeGreaterThan(0);
});
