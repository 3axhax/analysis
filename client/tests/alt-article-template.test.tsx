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
      !!container.querySelector('[itemtype="https://schema.org/Article"]'),
    ).toBe(true);
    expect(
      screen.queryAllByRole("heading", { name: "Сопутствующие статьи" }),
    ).toHaveLength(1);
    if (alias === point.alias) {
      const mainForm = screen.getByRole("form", { name: "Главная форма" });
      expect(
        mainForm.compareDocumentPosition(
          screen.getByText("Возможные интерпретации"),
        ) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        container
          .querySelector('[aria-labelledby="related-articles"] a')
          ?.getAttribute("href"),
      ).toBe("/pokazateli/other/");
      expect(
        container
          .querySelector('time[itemprop="datePublished"]')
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
