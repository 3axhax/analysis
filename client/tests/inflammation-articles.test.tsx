import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { InflammationArticle } from "../src/pages/analysis/InflammationArticle";
import { inflammationContent } from "../src/pages/articles/inflammation-content";

afterEach(cleanup);
const tests = ["c-reactive-protein", "procalcitonin"];
it("links both inflammation tests and explains the example and emergency symptoms", () => {
  const { container } = render(<InflammationArticle heading="Воспаление" />);
  for (const alias of tests) {
    expect(
      container
        .querySelector('a[href="/pokazateli/' + alias + '/"]')
        ?.getAttribute("target"),
    ).toBe("_blank");
  }
  expect(container.textContent).toContain("12 мг/л");
  expect(container.textContent).toContain("112");
});
it.each(tests)(
  "shows a method-specific example without catalog intervals for %s",
  (alias) => {
    const article = inflammationContent({
      alias,
      id: 1,
      name: alias,
      hint: null,
      description: null,
      references: [],
    })!;
    const { container } = render(
      <>
        {article.referenceContent}
        {article.extraSections.map((s) => (
          <section key={s.id}>{s.content}</section>
        ))}
      </>,
    );
    expect(container.querySelectorAll('[id$="-units"]')).toHaveLength(1);
    expect(container.textContent).toContain("Mayo Clinic Laboratories");
    expect(container.textContent).not.toContain("пока нет референсов");
    expect(article.extraSections.some((s) => s.id === "faq")).toBe(true);
  },
);
