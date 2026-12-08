import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { AnalysisPointDataList } from "@widgets/analysisPointdataList/ui/AnalysisPointDataList";
vi.mock("react-i18next", () => ({ useTranslation: () => ({ t: (key: string) => key }) }));
vi.mock("@shared/store/hooks.ts", () => ({ useAppSelector: () => [5, 9, 9.001].map((value, index) => ({
  id: index + 1,
  point: { id: index + 1, name: `synthetic-${index}`, translationRu: `Показатель ${index}`, pointHintRu: null },
  pointUnit: { id: 1, name: "mm/hour" }, value, displayValue: String(value),
  displayReferences: [
    { id: 1, sourceId: null, source: null, status: "NORMAL", minValue: "2", maxValue: "20", minValueEqual: true, maxValueEqual: true },
    { id: 2, sourceId: null, source: null, status: "OPTIMUM", minValue: "5", maxValue: "9", minValueEqual: true, maxValueEqual: true },
  ],
  matchingIntervals: [{ id: 1, sourceId: null, source: null, status: "NORMAL" },
    ...(value <= 9 ? [{ id: 2, sourceId: null, source: null, status: "OPTIMUM" }] : [])],
})) }));
afterEach(cleanup);
it("separates optimum from references and uses server matches for the value message", () => {
  render(<AnalysisPointDataList resultId="synthetic" />);
  expect(screen.getByRole("columnheader", { name: "Оптимум" })).toBeTruthy();
  const rows = screen.getAllByRole("row").slice(-3);
  rows.forEach((row, index) => {
    const cells = within(row).getAllByRole("cell");
    expect(cells).toHaveLength(4);
    expect(cells[1].textContent).toContain("2 - 20");
    expect(cells[1].textContent).not.toContain("5 - 9");
    expect(cells[2].textContent).toContain("5 - 9");
    expect(cells[3].textContent?.includes("Отлично, входит в Оптимум")).toBe(index < 2);
  });
});
