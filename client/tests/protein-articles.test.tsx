import { getPageMetadata } from "../src/shared/lib/seo/page-metadata.mjs";
import { ProteinArticle } from "../src/pages/analysis/ProteinArticle";
import { proteinTests } from "../src/pages/articles/protein-data";
import { proteinPointContent } from "../src/pages/articles/protein-point-content";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
afterEach(cleanup);
const points = Object.entries(proteinTests).map(([alias, name], id) => ({
  id,
  alias,
  name,
  hint: null,
  description: null,
  references: [],
}));
it("links all eight protein tests and explains the proteinogram", () => {
  const { container } = render(
    <MemoryRouter>
      <ProteinArticle heading="Белковый обмен" points={points} />
    </MemoryRouter>,
  );
  expect(points).toHaveLength(8);
  expect(
    container.querySelector(
      'img[src="/images/protein/belkovyy-obmen-1200.webp"]',
    ),
  ).toBeTruthy();
  expect(container.querySelectorAll('figure svg[role="img"]')).toHaveLength(4);
  expect(container.querySelector("#metabolism + figure")).toBeTruthy();
  for (const { alias } of points)
    expect(
      container.querySelector('table a[href="/pokazateli/' + alias + '/"]'),
    ).toBeTruthy();
  expect(container.querySelectorAll("table")[1].tBodies[0].rows).toHaveLength(
    5,
  );
  expect(container.querySelectorAll("h1")).toHaveLength(1);
});
it.each(points)("explains $alias with an example, FAQ and sources", (point) => {
  const data = proteinPointContent(point, [])!;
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
    "/images/protein/" + point.alias + "-1200.webp",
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
  "/analizy/belkovyy-obmen/",
  ...points.map((p) => "/pokazateli/" + p.alias + "/"),
])("classifies the article and specimen for %s", (path) => {
  const graph = getPageMetadata(path, "Белковый обмен").structuredData?.[
    "@graph"
  ];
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
