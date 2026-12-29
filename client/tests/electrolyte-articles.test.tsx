import { getPageMetadata } from "../src/shared/lib/seo/page-metadata.mjs";
import { ElectrolyteArticle } from "../src/pages/analysis/ElectrolyteArticle";
import { electrolyteTests } from "../src/pages/articles/electrolyte-data";
import { electrolytePointContent } from "../src/pages/articles/electrolyte-point-content";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
afterEach(cleanup);
const points = Object.entries(electrolyteTests).map(([alias, name], id) => ({
  id,
  alias,
  name,
  hint: null,
  description: null,
  references: [],
}));
it("links all seven electrolyte tests and explains the electrolyte panel", () => {
  const { container } = render(
    <MemoryRouter>
      <ElectrolyteArticle heading="Электролиты" points={points} />
    </MemoryRouter>,
  );
  expect(points).toHaveLength(7);
  expect(container.querySelector("#mineral-balance + figure")?.textContent).toContain("кальцитриол");
  expect(
    container.querySelector("#balance + figure ol")?.children,
  ).toHaveLength(3);
  expect(container.querySelectorAll("#pairs + figure a")).toHaveLength(6);
  expect(
    container.querySelector(
      'img[src="/images/electrolytes/elektrolity-1200.webp"]',
    ),
  ).toBeTruthy();
  expect(container.querySelectorAll("table")[0].tBodies[0].rows).toHaveLength(
    7,
  );
  expect(container.querySelectorAll("table")).toHaveLength(3);
  for (const point of points)
    expect(
      container.querySelector(
        'table a[href="/pokazateli/' + point.alias + '/"]',
      ),
    ).toBeTruthy();
  expect(container.querySelectorAll("h1")).toHaveLength(1);
});
it.each(points)("explains $alias with an example, FAQ and sources", (point) => {
  const data = electrolytePointContent(point, [])!;
  const { container } = render(
    <MemoryRouter>
      {data.aboutContent}
      {data.referenceContent}
      {data.changesContent}
      {data.factorsContent}
      {data.extraSections.map((s) => (
        <section key={s.id} id={s.id}>
          {s.content}
        </section>
      ))}
      {data.doctorContent}
      {data.additionalSources}
    </MemoryRouter>,
  );
  expect(container.querySelector("img")?.getAttribute("src")).toBe(
    "/images/electrolytes/" + point.alias + "-1200.webp",
  );
  expect(container.querySelector("img")?.alt).toBeTruthy();
  expect(container.textContent).not.toMatch(/\]\([a-z0-9-]+\)/);
  expect(container.querySelectorAll("#faq h3").length).toBeGreaterThanOrEqual(4);
  expect(container.querySelector('p a[href^="/pokazateli/"]')).toBeTruthy();
  if (["ca","ionized-calcium"].includes(point.alias)) {
    expect(container.textContent).toContain("Два исследования кальция");
  }
  expect(container.querySelector("#comparison table")).toBeTruthy();
  expect(container.querySelectorAll("#faq h3").length).toBeGreaterThanOrEqual(
    3,
  );
  expect(
    container.querySelectorAll('a[href^="https://"]').length,
  ).toBeGreaterThanOrEqual(2);
  expect(container.textContent).toContain("Пример расшифровки");
  expect(container.textContent).not.toMatch(/методичк|\/tmp\//i);
});
it.each([
  "/analizy/elektrolity/",
  ...points.map((p) => "/pokazateli/" + p.alias + "/"),
])("classifies the article and specimen for %s", (path) => {
  const graph = getPageMetadata(path, "Электролиты").structuredData?.["@graph"];
  const type = "BloodTest";
  expect(graph).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ "@type": "Article" }),
      expect.objectContaining({
        "@type": type,
        "@id": "https://proanalize.ru" + path + "#subject",
      }),
    ]),
  );
});
