import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { AnalysisExamples } from "@pages/analysis/AnalysisExamples";
import { AnalysisIntroduction } from "@pages/analysis/AnalysisIntroduction";

beforeEach(() => {
  Object.assign(HTMLDialogElement.prototype, {
    showModal() { this.open = true; },
    close() { this.open = false; this.dispatchEvent(new Event("close")); },
  });
});

afterEach(() => {
  Reflect.deleteProperty(HTMLDialogElement.prototype, "showModal");
  Reflect.deleteProperty(HTMLDialogElement.prototype, "close");
  cleanup();
  vi.unstubAllGlobals();
});

it("opens two standalone examples without uploading or reading saved results", () => {
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  const { container } = render(<><AnalysisIntroduction /><AnalysisExamples /></>);
  fireEvent.click(screen.getByText("Посмотреть примеры расшифровок"));
  expect(document.activeElement?.id).toBe("examples");
  expect(screen.getByRole("heading", { name: "Пример отчёта нашего сервиса" })).toBeTruthy();
  const cards = container.querySelectorAll<HTMLButtonElement>('[aria-haspopup="dialog"]');
  expect(cards.length).toBe(2);
  cards.forEach((card, i) => {
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(card);
    const dialog = screen.getByRole("dialog");
    const id = i ? "combined" : "cbc";
    expect(within(dialog).getAllByRole("img").length).toBe(i + 2);
    expect(within(dialog).getByRole("link", { name: /Скачать/ }).getAttribute("href"))
      .toBe(`/report-examples/${id}.pdf`);
    fireEvent.click(within(dialog).getByLabelText("Следующий пример"));
    expect(within(dialog).getAllByRole("img").length).toBe(3 - i);
    fireEvent.keyDown(dialog, { key: "ArrowLeft" });
    expect(within(dialog).getAllByRole("img").length).toBe(i + 2);
    fireEvent.click(within(dialog).getByLabelText("Закрыть"));
  });
  expect(container.innerHTML).not.toMatch(/\/result\/|[a-f0-9]{40}/i);
  expect(request).not.toHaveBeenCalled();
});
