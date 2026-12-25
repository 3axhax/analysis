import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import { IronArticle } from "../src/pages/analysis/IronArticle";
import { ironPointContent } from "../src/pages/articles/iron-point-content";
import { isIronTest } from "../src/pages/articles/iron-data";

afterEach(cleanup);
const points = [
  "ferritin",
  "transferrin",
  "ferrum",
  "tibc",
  "ceruloplasmin",
  "transferrin-saturation",
].map((alias, id) => ({
  id,
  alias,
  name: alias,
  hint: null,
  description: null,
  references: [],
}));

it("keeps all iron tests in catalog order and resolves the navigation", () => {
  const { container } = render(
    <MemoryRouter>
      <IronArticle heading="Анализы на анемию" points={points} />
      <section id="group-analysis" />
    </MemoryRouter>,
  );
  expect(
    Array.from(container.querySelectorAll("#panel + p + ul a"), (el) =>
      el.getAttribute("href"),
    ),
  ).toEqual(points.map((p) => "/pokazateli/" + p.alias + "/"));
  for (const a of container.querySelectorAll<HTMLAnchorElement>("nav a"))
    expect(container.querySelector(a.hash)).toBeTruthy();
  expect(
    container.querySelector("table")?.querySelectorAll("tbody tr"),
  ).toHaveLength(4);
  expect(
    container.querySelector("#iron-medicines + p strong")?.textContent,
  ).toContain("после консультации с врачом");
  const medicines = container.querySelector(
    'table[aria-labelledby="iron-medicines"]',
  );
  expect(medicines?.querySelectorAll("tbody tr")).toHaveLength(7);
  expect(medicines?.textContent).toContain("БАДы");
  expect(medicines?.textContent).not.toMatch(/\d+\s*мг|\.pdf/i);
  expect(container.querySelector("figure")?.textContent).toMatch(/30%.*20%/);
  expect(isIronTest("hemoglobin")).toBe(false);
});
it.each(points)(
  "links $alias to its group with an example and public sources",
  (p) => {
    const data = ironPointContent(p)!;
    const { container } = render(
      <MemoryRouter>
        {data.aboutContent}
        {data.factorsContent}
        {data.additionalSources}
      </MemoryRouter>,
    );
    expect(
      container.querySelector('a[href="/analizy/anemiya-i-zhelezo/"]'),
    ).toBeTruthy();
    expect(container.textContent).toContain("Условный пример");
    expect(
      container.querySelectorAll('a[href^="https://"]').length,
    ).toBeGreaterThanOrEqual(2);
    expect(container.innerHTML).not.toMatch(/методичк|tmp\/materials/i);
  },
);

it("keeps transferrin lab examples separate from catalog intervals and links to the saturation calculation", () => {
  const point = points.find((p) => p.alias === "transferrin")!;
  const data = ironPointContent(point)!;
  if (!("extraSections" in data))
    throw new Error("Missing transferrin sections");
  const { container } = render(
    <MemoryRouter>
      {data.lead}
      {data.referenceContent}
      {data.factorsContent}
      {data.extraSections.map(({ id, content }) => (
        <section key={id} id={id}>
          {content}
        </section>
      ))}
    </MemoryRouter>,
  );
  expect(container.textContent).toContain("1,7–3,6");
  expect(container.textContent).toContain("1,7–3,4");
  expect(container.querySelectorAll("tbody tr")).toHaveLength(5);
  expect(container.querySelector("#transferrin-preparation ol")).toBeTruthy();
  expect(
    container.querySelector(
      '#transferrin-faq a[href="/pokazateli/transferrin-saturation/#point-changes"]',
    ),
  ).toBeTruthy();
});

it.each(points.filter((p) => p.alias !== "transferrin"))(
  "shows the laboratory example with a public source on $alias",
  (p) => {
    const data = ironPointContent(p)!;
    const { container } = render(
      <MemoryRouter>{data.referenceContent}</MemoryRouter>,
    );
    expect(
      container.querySelector('a[href^="https://www.mayocliniclabs.com/"]'),
    ).toBeTruthy();
    expect(container.querySelector("dl")).toBeTruthy();
    if (p.alias === "ferritin")
      expect(container.textContent).toContain("18–50 лет");
  },
);
