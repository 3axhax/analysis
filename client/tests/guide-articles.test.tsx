import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { GuideArticlePage } from "../src/pages/articles/GuideArticlePage";
import { ArticlesPage } from "../src/pages/articles/ArticlesPage";
import { ArticleCatalogContext } from "../src/shared/catalog/article-catalog";
import {
  getArticleRoute,
  guideArticles,
  guidePath,
} from "../src/shared/catalog/article-routes.mjs";
import { getPageMetadata } from "../src/shared/lib/seo/page-metadata.mjs";
import { getCanonicalUrl } from "../src/shared/lib/seo/canonical";
import { publicMarkdown } from "../scripts/public-markdown.mjs";

vi.mock("../src/pages/analysis/AnalysisForm", () => ({
  AnalysisForm: () => <div data-testid="analysis-form">Форма анализа</div>,
}));
afterEach(cleanup);

function open(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/articles/:slug" element={<GuideArticlePage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("editorial CBC guides", () => {
  it("retains article headings and leads in Markdown while removing the site header", () => {
    const markdown = publicMarkdown('<header>Global navigation</header><main><article><header><h1>Article title</h1><p>Article lead</p></header><section><h2>Section</h2><p>Body</p></section></article></main>', 'https://proanalize.ru/articles/synthetic/');
    expect(markdown).toContain('# Article title');
    expect(markdown).toContain('Article lead');
    expect(markdown).not.toContain('Global navigation');
  });
  it.each(guideArticles)(
    "renders $slug with working contents, sources and a full form",
    (guide) => {
      const { container } = open(guidePath(guide.slug));
      expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
        guide.title,
      );
      expect(
        screen
          .getByRole("navigation", { name: "Хлебные крошки" })
          .querySelector('nav[aria-label="Хлебные крошки"] ol'),
      ).not.toBeNull();
      expect(screen.getByTestId("analysis-form")).toBeTruthy();
      const ids = [...container.querySelectorAll("[id]")].map(
        (node) => node.id,
      );
      expect(new Set(ids).size).toBe(ids.length);
      for (const anchor of container.querySelectorAll<HTMLAnchorElement>(
        'a[href^="#"]',
      )) {
        expect(ids).toContain(anchor.hash.slice(1));
      }
      expect(
        container.querySelectorAll('#guide-sources a[href^="https://"]').length,
      ).toBeGreaterThan(1);
      expect(container.innerHTML).not.toContain("/tmp/");
    },
  );

  it("keeps SSR and client canonical consistent without needing a DB catalog", () => {
    for (const guide of guideArticles) {
      const path = guidePath(guide.slug);
      expect(getArticleRoute(path)?.title).toBe(guide.title);
      const metadata = getPageMetadata(path);
      expect(metadata.canonical).toBe(`https://proanalize.ru${path}`);
      expect(getCanonicalUrl(path)).toBe(metadata.canonical);
      expect(metadata.htmlFile).toBe(`_pages/articles/${guide.slug}.html`);
      expect(JSON.stringify(metadata.structuredData)).toContain(
        '"@type":"Article"',
      );
      expect(metadata.title).toBe(guide.seoTitle);
    }
    for (const path of [
      "/articles/missing/",
      "/articles/result/",
      "/result/synthetic",
    ]) {
      expect(getArticleRoute(path)).toBeUndefined();
      expect(getPageMetadata(path).canonical).toBeNull();
      expect(getCanonicalUrl(path)).toBeNull();
    }
  });

  it("does not render a guide or analysis form for an unknown slug", () => {
    open("/articles/missing/");
    expect(screen.queryByTestId("analysis-form")).toBeNull();
    expect(
      screen.queryByRole("navigation", { name: "Содержание статьи" }),
    ).toBeNull();
  });

  it("keeps guides discoverable when the API catalog is unavailable", () => {
    render(
      <MemoryRouter>
        <ArticleCatalogContext.Provider value={{ failed: true }}>
          <ArticlesPage />
        </ArticleCatalogContext.Provider>
      </MemoryRouter>,
    );
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("main")).toHaveLength(1);
    for (const guide of guideArticles) {
      expect(
        screen
          .getAllByRole("link")
          .some((link) => link.getAttribute("href") === guidePath(guide.slug)),
      ).toBe(true);
    }
  });
});

it("keeps the table caption and omits repeated mobile column labels in Markdown", () => {
  const markdown = publicMarkdown('<main><table><caption>Расчёт</caption><tr><th>Глюкоза</th></tr><tr><td><span class="md:hidden" aria-hidden="true">Глюкоза</span>5 ммоль/л</td></tr></table></main>', 'https://proanalize.ru/');
  expect(markdown).toContain('Расчёт');
  expect(markdown).toContain('| 5 ммоль/л |');
  expect(markdown.match(/Глюкоза/g)).toHaveLength(1);
});

it("keeps biochemistry preparation separate from the overview", () => {
  const path = "/articles/podgotovka-k-biohimicheskomu-analizu-krovi/";
  const { container, unmount } = open(path);
  expect(container.querySelectorAll("#tests tbody th a")).toHaveLength(15);
  expect(container.querySelectorAll("#dinner figure li")).toHaveLength(5);
  const items = screen.getAllByRole("checkbox") as HTMLInputElement[];
  expect(items).toHaveLength(5);
  items[0].click();
  expect(items[0].checked).toBe(true);
  expect(items[1].checked).toBe(false);
  expect(container.querySelectorAll("#guide-faq details")).toHaveLength(8);
  unmount();
  const overview = open("/articles/biohimicheskiy-analiz-krovi/");
  expect(overview.container.querySelector(`#preparation a[href="${path}"]`)).not.toBeNull();
  expect(overview.container.querySelector("#dinner")).toBeNull();
});
