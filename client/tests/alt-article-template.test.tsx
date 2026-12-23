import { getPageMetadata } from "../src/shared/lib/seo/page-metadata.mjs";
import { useEffect } from "react";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createAppStore } from "@shared/store";
import { useAppDispatch } from "@shared/store/hooks";
import { getAnalysisPointList } from "@entities/analysisPoint/model/extraReducers";
import {
  addPointData,
  setPrepareDataAgeInDays,
} from "@entities/analysisResult";
import Request from "@shared/transport/RestAPI";
import { ArticlePointCheck } from "@pages/articles/ArticlePointCheck";
import { ArticleCatalogContext } from "@shared/catalog/article-catalog";
import { AnalysisPointArticlePage } from "@pages/articles/AnalysisPointArticlePage";

vi.mock("@shared/transport/RestAPI", () => ({ default: { post: vi.fn(), get: vi.fn() } }));
vi.mock("@entities/analysisPoint/analysisPont.hooks", () => ({
  useAnalysisPointsLoad: () => {
    const dispatch = useAppDispatch();
    useEffect(() => {
      dispatch(
        getAnalysisPointList.fulfilled(
          [
            {
              id: 32,
              name: "synthetic_alt",
              translationRu: "АЛТ",
              translationEn: "ALT",
              units: ["U/L"],
            },
            {id: 1, name: "hemoglobin", translationRu: "Гемоглобин", translationEn: "Hemoglobin", units: ["g/dl", "g/l"]},
          ],
          "fixture",
        ),
      );
    }, [dispatch]);
  },
}));
vi.mock("@pages/analysis/AnalysisForm", () => ({
  AnalysisForm: () => <form aria-label="Главная форма" />,
}));
vi.mock("@pages/articles/ArticleInterpretations", () => ({
  ArticleInterpretations: () => <section>Возможные интерпретации</section>,
}));
beforeEach(() => { vi.mocked(Request.get).mockResolvedValue({data:{hasOptimum:true}} as never); });
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
const point = {
  id: 32,
  alias: "alanine-aminotransferase",
  name: "АЛТ",
  hint: null,
  description: "Текст статьи",
};

it("submits only the sidebar value without changing the existing main form state", async () => {
  const store = createAppStore();
  store.dispatch(setPrepareDataAgeInDays(720));
  store.dispatch(addPointData({ name: "other", value: 42, units: "unit" }));
  vi.mocked(Request.post).mockResolvedValue({ data: {messages:["СОЭ входит в референс, но выше оптимума."]} } as never);
  render(
    <Provider store={store}>
      <MemoryRouter>
        <ArticlePointCheck point={point} />
      </MemoryRouter>
    </Provider>,
  );
  fireEvent.change(await screen.findByLabelText("Значение показателя"), {
    target: { value: "12,5" },
  });
  fireEvent.change(screen.getByLabelText("Возраст", { exact: true }), {
    target: { value: "30" },
  });
  fireEvent.submit(screen.getByRole("form"));
  await waitFor(() =>
    expect(Request.post).toHaveBeenCalledWith("/analysisPoint/32/optimum", {
      gender: "m",
      ageInDays: 10800,
      value:12.5, unit:"U/L",
    }),
  );
  expect(await screen.findByRole("status")).toHaveProperty("textContent", expect.stringContaining("выше оптимума"));
  expect(screen.queryByRole("form")).toBeNull();
  expect(store.getState().analysisResult.preparedData).toEqual({
    gender: "m",
    ageInDays: 720,
    pointData: {
      other: {
        name: "other",
        value: 42,
        units: "unit",
        sourceUnitText: undefined,
      },
    },
  });
});

it("shows a recoverable error when the sidebar save fails", async () => {
  vi.mocked(Request.post).mockRejectedValue(new Error("synthetic failure"));
  render(
    <MemoryRouter>
      <ArticlePointCheck point={point} />
    </MemoryRouter>,
  );
  fireEvent.change(await screen.findByLabelText("Значение показателя"), {
    target: { value: "25" },
  });
  fireEvent.change(screen.getByLabelText("Единица возраста"), {
    target: { value: "days" },
  });
  fireEvent.change(screen.getByLabelText("Возраст", { exact: true }), {
    target: { value: "1" },
  });
  fireEvent.submit(screen.getByRole("form"));
  expect(await screen.findByRole("alert")).toHaveProperty(
    "textContent",
    "Не удалось проверить показатель. Попробуйте ещё раз.",
  );
  expect(vi.mocked(Request.post).mock.calls[0][1]).toHaveProperty(
    "ageInDays",
    1,
  );
});

it.each(["alanine-aminotransferase", "other"])(
  "uses the shared article template (%s)",
  (alias) => {
    const catalog = {
      points: [point, { ...point, id: 33, alias: "other", name: "АСТ" }],
      groups: [{ alias: "pechen", title: "Печень", pointIds: [32, 33] }],
    };
    const { container } = render(
      <ArticleCatalogContext.Provider value={{ catalog, failed: false }}>
        <MemoryRouter initialEntries={[`/pokazateli/${alias}/`]}>
          <Routes>
            <Route
              path="/pokazateli/:slug"
              element={<AnalysisPointArticlePage />}
            />
          </Routes>
        </MemoryRouter>
      </ArticleCatalogContext.Provider>,
    );
    expect(
      !!container.querySelector('article'),
    ).toBe(true);
    expect(
      screen.queryAllByRole("heading", { name: "Сопутствующие статьи" }),
    ).toHaveLength(1);
    if (alias === point.alias) {
      const mainForm = screen.getByRole("form", { name: "Главная форма" });
      expect(
        mainForm.compareDocumentPosition(
          screen.getByRole("heading", { name: /Причины повышения и снижения/ }),
        ) & Node.DOCUMENT_POSITION_PRECEDING,
      ).toBeTruthy();
      expect(
        container
          .querySelector('[aria-labelledby="related-articles"] a')
          ?.getAttribute("href"),
      ).toBe("/pokazateli/other/");
      expect(
        container
          .querySelector('time[data-published]')
          ?.getAttribute("datetime"),
      ).toBe("2026-11-23");
    }
  },
);

it("does not show the check when the point has no optimum", async () => {
  vi.mocked(Request.get).mockResolvedValue({data:{hasOptimum:false}} as never);
  render(<MemoryRouter><ArticlePointCheck point={point} /></MemoryRouter>);
  await waitFor(()=>expect(Request.get).toHaveBeenCalled());
  expect(screen.queryByText(/Проверьте, соответствует/)).toBeNull();
});

it("shows the ESR checker first and preserves its method-specific references", async () => {
  const esr = { ...point, id: 21, alias: "esr", name: "СОЭ (ESR)", hasOptimum: true };
  const catalog = { points: [esr], groups: [] };
  const { container } = render(
    <ArticleCatalogContext.Provider value={{ catalog, failed: false }}>
      <MemoryRouter initialEntries={["/pokazateli/esr/"]}>
        <Routes><Route path="/pokazateli/:slug" element={<AnalysisPointArticlePage />} /></Routes>
      </MemoryRouter>
    </ArticleCatalogContext.Provider>,
  );
  await screen.findByRole("form", { name: /Проверьте, соответствует/ });
  const article = container.querySelector('[data-article-body]')!;
  expect(Array.from(article.children).filter((node) => node.tagName === "SECTION").map((node) => node.id)).toEqual([
    "esr-check", "esr-about", "esr-references", "esr-changes", "esr-factors", "esr-doctor", "esr-sources",
  ]);
  expect(screen.getByRole("navigation", { name: "Содержание статьи" }).closest("aside")).not.toBeNull();
  expect(screen.getAllByRole("form", { name: /Проверьте, соответствует/ })).toHaveLength(1);
  const table = screen.getByRole("table");
  expect(table.textContent).toContain("фотометрия");
  expect(table.textContent).toContain("2–30 мм/ч");
  expect(screen.getByText(/Проверка использует заданный/).textContent).toContain("5–9 мм/ч");
  expect(screen.getByText(/В пособии Юлии Крушановой указан другой/).textContent).toContain("3–5 мм/ч");
  expect(container.querySelector('time[datetime]:not([data-published])')?.getAttribute("datetime")).toBe("2026-12-09");
});

it("uses published reference tables and plain-language causes only for hemoglobin", () => {
  const hemoglobin = { ...point, id: 1, alias: "hemoglobin", name: "Гемоглобин (HGB)", hasOptimum: false };
  const { container } = render(
    <ArticleCatalogContext.Provider value={{ catalog: { points: [hemoglobin], groups: [] }, failed: false }}>
      <MemoryRouter initialEntries={["/pokazateli/hemoglobin/"]}>
        <Routes><Route path="/pokazateli/:slug" element={<AnalysisPointArticlePage />} /></Routes>
      </MemoryRouter>
    </ArticleCatalogContext.Provider>,
  );
  const table = screen.getByRole("table");
  expect(table.textContent).toContain("145–225");
  expect(table.textContent).toContain("138–172");
  expect(table.textContent).toContain("121–151");
  expect(table.querySelectorAll("tbody tr")).toHaveLength(14);
  const referenceRows = Array.from(table.querySelectorAll("tbody tr"));
  expect(referenceRows.slice(0, 4).every((row) => row.textContent?.includes("Взрослые") || row.textContent?.includes("включая взрослых"))).toBe(true);
  expect(referenceRows[4].textContent).toContain("0–3 дня");
  const breadcrumbs = container.querySelector('nav[aria-label="Хлебные крошки"] ol');
  expect(breadcrumbs?.querySelectorAll('li:not([aria-hidden])')).toHaveLength(3);
  expect(Array.from(breadcrumbs!.querySelectorAll('a')).map((item) => item.getAttribute("href"))).toEqual(["/", "/articles"]);
  expect(breadcrumbs?.querySelector('[aria-current="page"] span')?.textContent).toBe("Гемоглобин (HGB)");
  expect(container.querySelector("#point-changes table")).toBeNull();
  expect(screen.queryByText("Возможные интерпретации")).toBeNull();
  expect(screen.queryByRole("heading", { name: "Что может означать повышение или снижение" })).toBeNull();
  expect(screen.getByRole("heading", { name: "Почему гемоглобин может быть низким" })).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Почему гемоглобин может быть высоким" })).toBeTruthy();
  expect(container.querySelector('time[datetime]:not([data-published])')?.getAttribute("datetime")).toBe("2026-12-10");
  expect(container.querySelector("#point-sources")?.textContent).not.toContain("г..");
  expect(vi.mocked(Request.get)).not.toHaveBeenCalled();
});

it('shows database reference explanations inline for hemoglobin', async () => {
  vi.mocked(Request.post).mockResolvedValue({data:{
    messages:['Гемоглобин — ниже оптимума.'],
    interpretations:[{id:1,description:'<p>Пояснение из базы</p>',source:'Источник справочника'}],
  }} as never);
  render(<ArticlePointCheck point={{...point,alias:'hemoglobin',hasOptimum:true}} />);
  fireEvent.change(await screen.findByLabelText('Значение показателя'), {target:{value:'90'}});
  fireEvent.change(screen.getByLabelText('Возраст', {exact:true}), {target:{value:'30'}});
  fireEvent.submit(screen.getByRole('form'));
  expect(await screen.findByText('Пояснение из базы')).toBeTruthy();
  expect(screen.getByText('Источник: Источник справочника')).toBeTruthy();
  fireEvent.click(screen.getByRole('button',{name:'Проверить другое значение'}));
  expect(screen.queryByText('Пояснение из базы')).toBeNull();
  expect(screen.getByRole('form')).toBeTruthy();
});


it('defaults hemoglobin to g/l but preserves an explicit g/dl selection', async () => {
  vi.mocked(Request.post).mockResolvedValue({data:{messages:['Гемоглобин — ниже оптимума.'],interpretations:[]}} as never);
  render(<ArticlePointCheck point={{...point,id:1,alias:'hemoglobin',hasOptimum:true}} />);
  fireEvent.change(await screen.findByLabelText('Значение показателя'), {target:{value:'100'}});
  fireEvent.change(screen.getByLabelText('Возраст', {exact:true}), {target:{value:'40'}});
  fireEvent.submit(screen.getByRole('form'));
  await waitFor(() => expect(Request.post).toHaveBeenLastCalledWith('/analysisPoint/1/optimum', expect.objectContaining({value:100,unit:'g/l'})));
  fireEvent.click(await screen.findByRole('button',{name:'Проверить другое значение'}));
  fireEvent.change(screen.getAllByRole('combobox')[0], {target:{value:'g/dl'}});
  fireEvent.submit(screen.getByRole('form'));
  await waitFor(() => expect(Request.post).toHaveBeenLastCalledWith('/analysisPoint/1/optimum', expect.objectContaining({unit:'g/dl'})));
});

it.each([true, false])('places the shared checker first only when optimum is available (%s)', (hasOptimum) => {
  const articlePoint = { ...point, hasOptimum, references: [] };
  const { container } = render(
    <ArticleCatalogContext.Provider value={{ catalog: { points: [articlePoint], groups: [] }, failed: false }}>
      <MemoryRouter initialEntries={['/pokazateli/alanine-aminotransferase/']}>
        <Routes><Route path='/pokazateli/:slug' element={<AnalysisPointArticlePage />} /></Routes>
      </MemoryRouter>
    </ArticleCatalogContext.Provider>,
  );
  const article = container.querySelector('[data-article-body]')!;
  expect(article.firstElementChild?.id).toBe(hasOptimum ? 'point-check' : 'point-about');
  expect(container.querySelectorAll('#point-check')).toHaveLength(hasOptimum ? 1 : 0);
  expect(container.querySelectorAll('a[href="#point-check"]')).toHaveLength(hasOptimum ? 1 : 0);
  expect(container.querySelector('#point-changes table')).toBeNull();
  expect(container.querySelector('#point-changes')?.textContent).toContain('MedlinePlus');
});

it('shows reference explanations after checking a point other than hemoglobin', async () => {
  vi.mocked(Request.post).mockResolvedValue({data:{ messages:['АЛТ — ниже оптимума.'], interpretations:[{id:10,description:'Пояснение из справочника',source:'Проверенный источник'}] }} as never);
  render(<ArticlePointCheck point={{ ...point, hasOptimum: true }} />);
  fireEvent.change(await screen.findByLabelText('Значение показателя'), { target: { value: '10' } });
  fireEvent.change(screen.getByLabelText('Единица возраста'), { target: { value: 'days' } });
  fireEvent.change(screen.getByLabelText('Возраст', { exact: true }), { target: { value: '1' } });
  fireEvent.submit(screen.getByRole('form'));
  expect(await screen.findByText('Пояснение из справочника')).toBeTruthy();
  expect(screen.getByText('Источник: Проверенный источник')).toBeTruthy();
});

it("explains HOMA-IR once with a worked example and a link to the full form", () => {
  const homa = { ...point, alias: "homa-ir", name: "Индекс HOMA-IR", hasOptimum: false,
    description: "Старый текст\n\nИсточники\nhttps://pubmed.ncbi.nlm.nih.gov/3899825/", references: [] };
  const { container } = render(
    <ArticleCatalogContext.Provider value={{ catalog: { points: [homa], groups: [] }, failed: false }}>
      <MemoryRouter initialEntries={["/pokazateli/homa-ir/"]}>
        <Routes><Route path="/pokazateli/:slug" element={<AnalysisPointArticlePage />} /></Routes>
      </MemoryRouter>
    </ArticleCatalogContext.Provider>,
  );
  expect(screen.queryByText("Старый текст")).toBeNull();
  expect(screen.getByText(/HOMA-IR = глюкоза/).textContent).toContain("инсулин (мкЕд/мл) ÷ 22,5");
  expect(screen.getByText(/5 × 9 ÷ 22,5/)).toBeTruthy();
  expect(container.querySelector('#point-about a[href="#article-analysis"]')).toBeTruthy();
  expect(container.querySelector("#article-analysis")).toBeTruthy();
  expect(container.querySelector('#point-sources a[href*="3899825"]')).toBeTruthy();
});

it("separates adult cholesterol guidance from age-specific references", () => {
  const cholesterol = { ...point, alias: "cholesterol", name: "Холестерин (CHOL)",
    hasOptimum: false, description: "Старый текст", references: [] };
  const { container } = render(
    <ArticleCatalogContext.Provider value={{ catalog: { points: [cholesterol], groups: [] }, failed: false }}>
      <MemoryRouter initialEntries={["/pokazateli/cholesterol/"]}>
        <Routes><Route path="/pokazateli/:slug" element={<AnalysisPointArticlePage />} /></Routes>
      </MemoryRouter>
    </ArticleCatalogContext.Provider>,
  );
  expect(screen.queryByText("Старый текст")).toBeNull();
  const cells = container.querySelectorAll("#point-about tbody tr:last-child td");
  expect(Array.from(cells, cell => cell.textContent)).toEqual(["4,4", "3,8"]);
  const schema = getPageMetadata("/pokazateli/cholesterol/", cholesterol.name, undefined, container).structuredData!;
  const graph = schema["@graph"] as Record<string, unknown>[];
  const byType = (type: string) => graph.filter(node => node["@type"] === type);
  expect(byType("Article")).toHaveLength(1);
  const article = byType("Article")[0];
  expect(article.headline).toBe(container.querySelector("h1")!.textContent);
  expect(article.mentions).toHaveLength(5);
  for (const alias of ["alanine-aminotransferase", "aspartate-aminotransferase"]) {
    expect(container.querySelector(`#point-factors a[href="/pokazateli/${alias}/"]`)).toBeTruthy();
  }
  expect(article.citation).toContainEqual({ "@type": "WebPage", url: "https://medlineplus.gov/cholesterol.html" });
  expect(article.author).toEqual({ "@id": byType("Organization")[0]["@id"] });
  expect(article.about).toEqual({ "@id": byType("BloodTest")[0]["@id"] });
  expect(byType("MedicalWebPage")[0].mainEntity).toEqual({ "@id": article["@id"] });
  expect(byType("BreadcrumbList")[0].itemListElement).toMatchObject([
    { position: 1, name: "Главная" }, { position: 2, name: "Статьи" }, { position: 3, name: cholesterol.name },
  ]);
  expect(byType("ImageObject")[0].url).toBe("https://proanalize.ru/images/lipids/ldl-hdl-1200.webp");
  expect(JSON.stringify(schema)).not.toMatch(/reviewedBy|lastReviewed|localhost|cholesterol-1200/);
  expect(container.querySelector("[itemscope]")).toBeNull();
  expect(container.querySelector("#point-references")?.textContent).toContain("ниже 5 ммоль/л");
  expect(container.querySelector('#point-references a[href*="nhs.uk"]')).toBeTruthy();
  expect(container.querySelector('#point-changes')?.textContent).toContain("гипотиреозе");
  expect(container.querySelector('#point-sources a[href*="hypolipidemia"]')).toBeTruthy();
  expect(container.querySelector('#article-analysis')).toBeTruthy();
});

it("uses the first matching catalog group in breadcrumbs and preserves the point URL", () => {
  const marker = { ...point, alias: "triglycerides", name: "Триглицериды (TG)", hasOptimum: false, references: [] };
  const path = "/pokazateli/triglycerides/";
  const catalog = { points: [marker], groups: [
    { alias: "other", title: "Другая группа", pointIds: [] },
    { alias: "lipidnyy-obmen", title: "Липидный обмен", pointIds: [marker.id] },
    { alias: "secondary", title: "Дополнительная группа", pointIds: [marker.id] },
  ] };
  const { container } = render(
    <ArticleCatalogContext.Provider value={{ catalog, failed: false }}>
      <MemoryRouter initialEntries={[path]}>
        <Routes><Route path="/pokazateli/:slug" element={<AnalysisPointArticlePage />} /></Routes>
      </MemoryRouter>
    </ArticleCatalogContext.Provider>,
  );
  const nav = screen.getByRole("navigation", { name: "Хлебные крошки" });
  expect(Array.from(nav.querySelectorAll("a"), link => link.getAttribute("href"))).toEqual([
    "/", "/articles", "/analizy/lipidnyy-obmen/",
  ]);
  expect(nav.querySelector('[aria-current="page"]')?.textContent).toBe(marker.name);
  const metadata = getPageMetadata(path, marker.name, undefined, container);
  expect(metadata.canonical).toBe("https://proanalize.ru" + path);
  const graph = metadata.structuredData!["@graph"] as Record<string, unknown>[];
  expect(graph.find(node => node["@type"] === "BreadcrumbList")?.itemListElement).toMatchObject([
    { position: 1, name: "Главная" }, { position: 2, name: "Статьи" },
    { position: 3, name: "Липидный обмен", item: "https://proanalize.ru/analizy/lipidnyy-obmen/" },
    { position: 4, name: marker.name, item: metadata.canonical },
  ]);
});
