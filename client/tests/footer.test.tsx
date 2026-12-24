import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { expect, it } from "vitest";
import { Basement } from "../src/pages/basement";

it.each(["/", "/articles", "/pokazateli/cholesterol/?from=test#section", "/analizy/obshchiy-analiz-krovi/", "/articles/obshchiy-analiz-krovi-u-detey/"])(
  "renders the same crawlable footer at %s before hydration",
  (location) => {
    const doc = new DOMParser().parseFromString(
      renderToStaticMarkup(<StaticRouter location={location}><Basement /></StaticRouter>),
      "text/html",
    );
    expect(doc.querySelectorAll("footer")).toHaveLength(1);
    expect(doc.querySelectorAll("footer nav[aria-label] h2")).toHaveLength(3);
    expect(doc.querySelector("footer")?.textContent).not.toContain("Показатели анализов");
    const navigation = doc.querySelectorAll('footer nav[aria-label="Навигация"] a');
    expect(Array.from(navigation, link => link.textContent)).toEqual([
      "Загрузить анализы", "Список анализов", "Часто задаваемые вопросы", "Статьи",
    ]);
    const articles = doc.querySelectorAll('footer nav[aria-label="Статьи"] a');
    expect(Array.from(articles, link => link.textContent)).toEqual([
      "Подготовка к ОАК", "Общий холестерин", "Общий анализ крови при беременности", "Референсы и оптимумы",
    ]);
    const legal = doc.querySelector('footer nav[aria-label="Проект и документы"]');
    expect(doc.querySelector("#footer-legal")).toBeNull();
    expect(legal?.textContent).not.toMatch(/ИП |ИНН /);
    const vk = doc.querySelector('footer a[href="https://vk.ru/club244479210"]');
    expect(vk?.getAttribute("aria-label")).toBe("Группа ВКонтакте");
    expect(vk?.querySelector("svg path")).toBeTruthy();
    expect(vk?.textContent?.trim()).toBe("");
    const links = Array.from(doc.querySelectorAll("footer a"), a => a.getAttribute("href"));
    expect(new Set(links).size).toBe(links.length);
    expect(links).toEqual([
      "/", expect.stringMatching(/^mailto:[^\s]+@[^\s]+$/), "https://vk.ru/club244479210",
      "/#analysis", "/#list", "/#faq",
      "/articles", "/articles/podgotovka-k-obshchemu-analizu-krovi/",
      "/pokazateli/cholesterol/", "/articles/obshchiy-analiz-krovi-pri-beremennosti/",
      "/articles/referensnye-znacheniya-i-optimumy/", "/about", "/contacts",
      "/privacy-policy", "/consent-personal-data", "/consent-statistics",
    ]);
  },
);
