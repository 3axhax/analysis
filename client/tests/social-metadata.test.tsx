import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { usePageMetadata } from "../src/shared/hooks/usePageMetadata";
import { renderPageHead } from "../src/shared/lib/seo/page-metadata.mjs";

const tags = 'meta[property^="og:"], meta[name^="twitter:"]';
const content = (root: Document, key: string) =>
  root.querySelector<HTMLMetaElement>(`meta[property="${key}"],meta[name="${key}"]`)?.content;

it("renders one set of escaped tags, reusing the article illustration", () => {
  const root = document.createElement("div");
  root.innerHTML = '<main><article><img src="/images/lipids/tg-1200.webp" width="1200" height="675" alt="A &amp; B"></article></main>';
  const shell = renderPageHead("<html><head></head><body></body></html>", "/");
  const html = renderPageHead(shell, "/pokazateli/example/", 'A "quoted" title', '<sample> & $&', root);
  const doc = new DOMParser().parseFromString(html, "text/html");
  expect(doc.querySelectorAll(tags)).toHaveLength(15);
  expect(content(doc, "og:title")).toBe(doc.title);
  expect(content(doc, "twitter:description")).toBe("<sample> & $&");
  expect(content(doc, "og:image")).toBe("https://proanalize.ru/images/lipids/tg-1200.webp");
  expect(content(doc, "twitter:image")).toBe(content(doc, "og:image"));
  expect(content(doc, "og:image:alt")).toBe("A & B");
  expect(content(doc, "og:type")).toBe("article");
  for (const path of ["/admin", "/result/synthetic", "/not-found"]) {
    expect(renderPageHead(html, path)).not.toMatch(/(?:og|twitter):/);
  }
});

function Page({ path }: { path: string }) {
  usePageMetadata(path, path.startsWith("/pokazateli/") ? "Показатель" : undefined);
  return <main><article><img src="/images/lipids/tg-1200.webp" alt="Триглицериды" width="1200" height="675" /></article></main>;
}

it("replaces social metadata on navigation and removes it on private routes", () => {
  const view = render(<Page path="/pokazateli/triglycerides/" />);
  expect(content(document, "og:image")).toContain("tg-1200.webp");
  view.rerender(<Page path="/about" />);
  expect(content(document, "og:type")).toBe("website");
  expect(content(document, "og:url")).toBe("https://proanalize.ru/about");
  expect(content(document, "twitter:image")).toContain("social-default.png");
  expect(document.head.querySelectorAll(tags)).toHaveLength(15);
  view.rerender(<Page path="/result/synthetic" />);
  expect(document.head.querySelectorAll(tags)).toHaveLength(0);
  view.unmount();
});
