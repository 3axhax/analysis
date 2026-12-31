import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { OtherHormonesArticle } from "../src/pages/analysis/OtherHormonesArticle";
import { MineralArticle } from "../src/pages/analysis/MineralArticle";
import { withLabSections } from "../src/pages/articles/lab-sections";
import { prolactinContent } from "../src/pages/articles/prolactin-content";
import { urineCalciumContent } from "../src/pages/articles/urine-calcium-content";
afterEach(cleanup);
for (const [Group, content, slug, alias] of [
  [OtherHormonesArticle, prolactinContent, "drugie-gormony", "prolactin"],
  [
    MineralArticle,
    urineCalciumContent,
    "mineralnyy-obmen",
    "urine-calcium-24h",
  ],
] as const) {
  it("connects the group and reference example for " + alias, () => {
    const { container } = render(<Group heading={slug} />);
    expect(
      container.querySelector('a[href="/pokazateli/' + alias + '/"]'),
    ).toBeTruthy();
    const article = content();
    const result = withLabSections(
      {
        id: 1,
        alias,
        name: alias,
        hint: null,
        description: null,
        references: [],
      },
      article,
      article.aboutContent,
      slug,
      slug,
    );
    const page = render(
      <>
        {result.referenceContent}
        {result.additionalSources}
        {result.extraSections.map((s) => (
          <section key={s.id}>{s.content}</section>
        ))}
      </>,
    ).container;
    expect(page.querySelectorAll('[id$="-units"]')).toHaveLength(1);
    expect(page.querySelector('a[href="/analizy/' + slug + '/"]')).toBeTruthy();
    expect(page.textContent).toContain(
      alias === "prolactin" ? "макропролактин" : "4,5 ммоль за сутки",
    );
  });
}
