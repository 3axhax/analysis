import { getArticleRoute } from "../src/shared/catalog/article-routes.mjs";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import { KidneyArticle } from "../src/pages/analysis/KidneyArticle";
import { kidneyPointContent } from "../src/pages/articles/kidney-point-content";
import { kidneyNames } from "../src/pages/articles/kidney-data";

afterEach(cleanup);
const points = Object.entries(kidneyNames).map(([alias, name], id) => ({
  id,
  alias,
  name,
  hint: null,
  description: null,
  references: [],
}));
it("links the four tests from the kidney overview and includes both blood and urine", () => {
  const { container } = render(
    <MemoryRouter>
      <KidneyArticle heading="Почки" points={points} />
    </MemoryRouter>,
  );
  expect(
    container.querySelector('img[src="/images/kidneys/pochki-1200.webp"]'),
  ).toBeTruthy();
  expect(container.querySelector("#nephron + p + figure svg")).toBeTruthy();
  const risk = container.querySelector("table:has(th[scope=row]) caption");
  expect(risk).toBeTruthy();
  const tables = Array.from(container.querySelectorAll("table"));
  const matrix = tables.find((t) =>
    t.caption?.textContent?.includes("Риск осложнений"),
  );
  expect(matrix?.querySelectorAll("tbody td")).toHaveLength(18);
  expect(matrix?.rows[2].cells[2].textContent).toBe("Умеренный");
  expect(
    tables.find((t) => t.caption?.textContent?.includes("Как разбирать"))
      ?.tBodies[0].rows,
  ).toHaveLength(9);
  for (const { alias } of points)
    expect(
      container.querySelector('table a[href="/pokazateli/' + alias + '/"]'),
    ).toBeTruthy();
  expect(container.textContent).toContain("рСКФ");
  expect(container.textContent).toMatch(/альбумин/i);
  expect(container.querySelector('a[href="#group-analysis"]')).toBeTruthy();
});
it.each(points)(
  "renders an example, a table and public sources for $alias",
  (point) => {
    const data = kidneyPointContent(point, [])!;
    const { container } = render(
      <MemoryRouter>
        {data.lead}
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
    expect(
      container.querySelectorAll("table tbody tr").length,
    ).toBeGreaterThanOrEqual(2);
    expect(
      container.querySelectorAll('a[href^="https://"]').length,
    ).toBeGreaterThanOrEqual(2);
    expect(container.querySelector('a[href="/analizy/pochki/"]')).toBeTruthy();
    expect(container.querySelector('a[href="#article-analysis"]')).toBeTruthy();
    expect(container.querySelector('[id$="-faq"]')).toBeTruthy();
    if (point.alias === "ammonia" || point.alias === "urea")
      expect(container.querySelectorAll("#nitrogen-path li")).toHaveLength(4);
    if (point.alias === "ammonia")
      expect(container.firstElementChild?.textContent).toContain(
        "скорую помощь",
      );
    expect(container.innerHTML).not.toMatch(
      /методичк|file:\/\/|tmp\/materials|пока нет референсов/i,
    );
  },
);

it("uses the corrected ammonia label for the SEO breadcrumb", () => {
  const point = { ...points[0], alias: "ammonia", name: "Амиак (AMON)" };
  expect(
    getArticleRoute("/pokazateli/ammonia/", { groups: [], points: [point] })
      ?.title,
  ).toBe("Аммиак (AMON)");
});
