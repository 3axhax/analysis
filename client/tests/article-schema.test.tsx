import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { usePageMetadata } from "../src/shared/hooks/usePageMetadata";

function Page({ path }: { path: string }) {
  usePageMetadata(path, path.startsWith("/pokazateli/") ? "Показатель" : undefined);
  return <main><article>
    <h1>{path}</h1>
    <a href="https://example.org/study">Источник</a>
    <div data-reference-filter=""><a href="https://example.org/filter">Фильтр</a></div>
    <form><input defaultValue="private-example" /></form>
  </article></main>;
}

it("replaces the graph on navigation and removes it for private pages", () => {
  const view = render(<Page path="/pokazateli/cholesterol/" />);
  function current() {
    const scripts = document.querySelectorAll('script[type="application/ld+json"]');
    expect(scripts).toHaveLength(1);
    return scripts[0].textContent!;
  }
  expect(JSON.parse(current())["@graph"]).toContainEqual(
    expect.objectContaining({ "@type": "Organization", sameAs: ["https://vk.ru/club244479210"] }),
  );
  expect(current()).toContain("BloodTest");
  expect(current()).toContain("example.org/study");
  expect(current()).not.toMatch(/private-example|example.org\/filter/);
  view.rerender(<Page path="/pokazateli/homa-ir/" />);
  expect(current()).toContain("homa-ir");
  expect(current()).not.toMatch(/cholesterol|BloodTest/);
  view.rerender(<Page path="/result/synthetic" />);
  expect(document.querySelector("#page-structured-data")).toBeNull();
  view.unmount();
});
