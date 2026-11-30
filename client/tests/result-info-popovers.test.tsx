import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { AnalysisPointDataList } from "@widgets/analysisPointdataList/ui/AnalysisPointDataList";

vi.mock("react-i18next", () => ({ useTranslation: () => ({ t: (key: string) => key }) }));
vi.mock("@shared/store/hooks.ts", () => ({ useAppSelector: () => [{
  id: 1, point: { id: 1, name: "synthetic", translationRu: "Показатель", pointHintRu: "Описание показателя" },
  pointUnit: { id: 16, name: "g/dl" }, value: 14, minValue: 12, maxValue: 17, pointDataStatus: "-1",
  calculation: { unitId: 2, unit: "g/l", value: "140" },
}] }));
afterEach(cleanup);

it("shows the point hint and keeps the unit conversion icon hidden", () => {
  render(<AnalysisPointDataList resultId="synthetic" />);
  expect(screen.queryByRole("button", { name: "Значение в расчётных единицах" })).toBeNull();
  const hintButton = screen.getByRole("button", { name: "Информация о показателе" });
  fireEvent.click(hintButton);
  expect(screen.getByRole("dialog").textContent).toBe("Описание показателя");
  fireEvent.keyDown(document, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
});


it("does not automatically pin a non-source tooltip", () => {
  vi.useFakeTimers();
  try {
    render(<AnalysisPointDataList resultId="synthetic" />);
    const button = screen.getByRole("button", { name: "Информация о показателе" });
    fireEvent.mouseEnter(button.parentElement!);
    expect(screen.getByRole("tooltip").textContent).toBe("Описание показателя");
    act(() => { vi.advanceTimersByTime(3000); });
    expect(screen.queryByRole("dialog")).toBeNull();
  } finally { vi.useRealTimers(); }
});
