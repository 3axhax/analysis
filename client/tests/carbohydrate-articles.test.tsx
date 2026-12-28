import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import { CarbohydrateArticle } from "../src/pages/analysis/CarbohydrateArticle";
import { carbohydratePointContent } from "../src/pages/articles/carbohydrate-point-content";
import { carbohydrateNames } from "../src/pages/articles/carbohydrate-data";

afterEach(cleanup);
const points = Object.keys(carbohydrateNames).map((alias, id) => ({
  alias,
  id,
  name: alias,
  hint: null,
  description: null,
  references: [],
}));
it("links all six carbohydrate tests and the analysis form", () => {
  const { container } = render(
    <MemoryRouter>
      <CarbohydrateArticle heading="Углеводный обмен" points={points} />
    </MemoryRouter>,
  );
  expect(
    container.querySelectorAll('table[aria-labelledby="panel"] tbody tr'),
  ).toHaveLength(6);
  for (const { alias } of points)
    expect(
      container.querySelector('table a[href="/pokazateli/' + alias + '/"]'),
    ).toBeTruthy();
  expect(container.querySelector('a[href="#group-analysis"]')).toBeTruthy();
});
it.each(points)(
  "provides an example, preparation, links and sources for $alias",
  (point) => {
    const data = carbohydratePointContent(point, [])!;
    const { container } = render(
      <MemoryRouter>
        {data.aboutContent}
        {data.changesContent}
        {data.factorsContent}
        {data.referenceContent}
        {data.extraSections.map(({ id, content }) => (
          <section key={id} id={id}>
            {content}
          </section>
        ))}
        {data.additionalSources}
      </MemoryRouter>,
    );
    expect(container.querySelectorAll("h3").length).toBeGreaterThanOrEqual(4);
    expect(
      container.querySelectorAll('a[href^="https://"]').length,
    ).toBeGreaterThanOrEqual(2);
    expect(
      container.querySelector('a[href="/analizy/uglevodnyy-obmen/"]'),
    ).toBeTruthy();
    expect(
      container.querySelectorAll('a[href^="/pokazateli/"]').length,
    ).toBeGreaterThanOrEqual(2);
    if (point.alias === "homa-ir") {
      expect(container.querySelectorAll("#homa-faq details")).toHaveLength(10);
      expect(container.querySelector("#homa-resistance img")).toBeTruthy();
      expect(container.querySelector("#homa-patterns table")).toBeTruthy();
      expect(container.textContent).toContain("2,7");
    }
    expect(container.querySelector("table caption")).toBeTruthy();
    expect(container.textContent).not.toContain("пока нет референсов");
    if (point.alias === "insulin")
      expect(container.querySelector("#insulin-resistance")).toBeTruthy();
    if (point.alias === "glucose")
      expect(container.textContent).toContain("5,9");
    if (point.alias === "glycated-hemoglobin")
      expect(container.textContent).toContain("6,5 %");
    expect(container.innerHTML).not.toMatch(
      /методичк|file:\/\/|tmp\/materials/i,
    );
  },
);
