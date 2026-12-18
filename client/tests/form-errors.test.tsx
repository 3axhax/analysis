import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import { analysisResultSlice, addPointData, setPrepareDataAgeInDays } from "@entities/analysisResult";
import { AnalysisForm } from "@pages/analysis/AnalysisForm";
import { trackFormStage } from "@shared/config/metrica";
import Request from "@shared/transport/RestAPI";

vi.mock("@features/genderSelector", () => ({ GenderSelector: () => null }));
vi.mock("@features/analysisPointList", () => ({ AnalysisPointList: () => null }));
vi.mock("@shared/config/metrica", () => ({ trackFormStage: vi.fn(() => true) }));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

function setup(withPoint = true) {
  const post = vi.spyOn(Request, "post");
  const store = configureStore({ reducer: { analysisResult: analysisResultSlice.reducer } });
  render(<Provider store={store}><MemoryRouter><AnalysisForm /></MemoryRouter></Provider>);
  act(() => {
    store.dispatch(setPrepareDataAgeInDays(360));
    if (withPoint) store.dispatch(addPointData({ name: "test", units: "unit", value: 1 }));
  });
  return { store, post, submit: () => fireEvent.click(screen.getByText("Расшифровать")) };
}

it("blocks empty saves before submit", () => {
  const { post, submit } = setup(false);
  submit();
  expect(screen.getByRole("alert").textContent).toContain("хотя бы один показатель");
  expect(post).not.toHaveBeenCalled();
  expect(vi.mocked(trackFormStage).mock.calls).toEqual([["form_start"], ["form_empty"]]);
});

it.each([
  [400, "invalid_result_input", "form_validation_error", "до 200"],
  [422, "source_unit_not_allowed", "form_validation_error", "единицы"],
  [422, "invalid_age_or_gender", "form_validation_error", "возраст"],
  [503, "result_save_failed", "form_error", "позже"],
  [0, "offline", "form_network_error", "интернету"],
] as const)("classifies %s %s and permits retry", async (status, message, goal, hint) => {
  const { post, submit } = setup();
  post.mockRejectedValueOnce({ isAxiosError: true, request: {}, response: status ? { status, data: { message } } : undefined });
  submit();
  expect((await screen.findByRole("alert")).textContent).toContain(hint);
  expect(vi.mocked(trackFormStage).mock.calls).toEqual([["form_start"], ["form_submit"], [goal]]);
  post.mockResolvedValueOnce({ data: { resultId: "test" } } as never);
  submit();
  await waitFor(() => expect(trackFormStage).toHaveBeenCalledWith("form_saved"));
  expect(screen.queryByRole("alert")).toBeNull();
});

it("reports an empty PDF without erasing manual entries", async () => {
  const { post, store } = setup();
  post.mockResolvedValueOnce({ data: { findings: [] } } as never);
  fireEvent.change(screen.getByLabelText("Выбрать PDF с анализами"), {
    target: { files: [new File(["test"], "sample.pdf", { type: "application/pdf" })] },
  });
  expect((await screen.findByRole("alert")).textContent).toContain("распознать");
  expect(store.getState().analysisResult.preparedData.pointData.test.value).toBe(1);
  expect(vi.mocked(trackFormStage).mock.calls).toEqual([["form_start"], ["pdf_no_points"]]);
});
