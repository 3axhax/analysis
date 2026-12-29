import { getPageMetadata } from "../src/shared/lib/seo/page-metadata.mjs";
import { ThyroidArticle } from "../src/pages/analysis/ThyroidArticle";
import { thyroidTests } from "../src/pages/articles/thyroid-data";
import { thyroidPointContent } from "../src/pages/articles/thyroid-point-content";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
afterEach(cleanup);
const points = Object.entries(thyroidTests).map(([alias, name], id) => ({
  id,
  alias,
  name,
  hint: null,
  description: null,
  references: [],
}));
it("links all six thyroid tests and compares hormone patterns", () => {
  const { container } = render(
    <MemoryRouter>
      <ThyroidArticle heading="Щитовидная железа" points={points} />
    </MemoryRouter>,
  );
  expect(points).toHaveLength(6);
  for (const { alias } of points)
    expect(
      container.querySelector('table a[href="/pokazateli/' + alias + '/"]'),
    ).toBeTruthy();
  expect(container.querySelectorAll("table")[1].tBodies[0].rows).toHaveLength(
    6,
  );
  expect(container.querySelectorAll("h1")).toHaveLength(1);
});
it.each(points)("explains $alias with an example, FAQ and sources", (point) => {
  const data = thyroidPointContent(point, [])!;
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
  "/analizy/gormony/",
  ...points.map((p) => "/pokazateli/" + p.alias + "/"),
])("classifies the article and specimen for %s", (path) => {
  const graph = getPageMetadata(path, "Щитовидная железа").structuredData?.[
    "@graph"
  ];
  const type =
    path.includes("urine-") || path.startsWith("/analizy/")
      ? "MedicalTest"
      : "BloodTest";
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
