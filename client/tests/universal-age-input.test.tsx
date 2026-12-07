import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { AgeInDaysSelector } from "@features/ageInDaysSelector/ui/AgeInDaysSelector";
afterEach(cleanup);
it("adjusts age with buttons, respects boundaries and keeps keyboard input", () => {
  render(<Form />);
  const input = screen.getByLabelText("Возраст") as HTMLInputElement;
  fireEvent.click(screen.getByLabelText("Увеличить возраст"));
  expect(input.value).toBe("1");
  expect((screen.getByLabelText("Уменьшить возраст") as HTMLButtonElement).disabled).toBe(true);
  fireEvent.change(input, { target: { value: "99" } });
  fireEvent.click(screen.getByLabelText("Увеличить возраст"));
  expect(input.value).toBe("100");
  expect((screen.getByLabelText("Увеличить возраст") as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(screen.getByLabelText("Уменьшить возраст"));
  expect(input.value).toBe("99");
  expect(screen.getByTestId("days").textContent).toBe("35640");
});
function Form() {
  const [days, setDays] = useState(0);
  return (
    <>
      <AgeInDaysSelector ageInDays={days} setAgeInDays={setDays} />
      <output data-testid="days">{days}</output>
      <button onClick={() => setDays(0)}>Reset</button>
    </>
  );
}
it.each([
  ["years", "35", 12600],
  ["months", "8", 240],
  ["days", "12", 12],
])(
  "converts %s without changing existing day conventions",
  (unit, value, days) => {
    render(<Form />);
    fireEvent.change(screen.getByLabelText("Единица возраста"), {
      target: { value: unit },
    });
    fireEvent.change(screen.getByLabelText("Возраст"), { target: { value } });
    expect(screen.getByTestId("days").textContent).toBe(String(days));
  },
);
it("preserves the number when switching units and prevents invalid age from being submitted", () => {
  render(<Form />);
  const input = screen.getByLabelText("Возраст") as HTMLInputElement;
  fireEvent.change(input, { target: { value: "35" } });
  fireEvent.change(screen.getByLabelText("Единица возраста"), {
    target: { value: "months" },
  });
  expect(input.value).toBe("35");
  expect(screen.getByRole("alert").textContent).toContain("от 1 до 11");
  expect(screen.getByTestId("days").textContent).toBe("0");
  fireEvent.change(input, { target: { value: "8" } });
  expect(screen.queryByRole("alert")).toBeNull();
  fireEvent.click(screen.getByText("Reset"));
  expect(input.value).toBe("");
});
it.each([
  ["years", "100", 36000],
  ["years", "101", 0],
  ["months", "11", 330],
  ["months", "12", 0],
  ["days", "29", 29],
  ["days", "30", 0],
  ["days", "0", 0],
  ["years", "1.5", 0],
])("validates %s boundary %s", (unit, value, days) => {
  render(<Form />);
  fireEvent.change(screen.getByLabelText("Единица возраста"), {
    target: { value: unit },
  });
  fireEvent.change(screen.getByLabelText("Возраст"), { target: { value } });
  expect(screen.getByTestId("days").textContent).toBe(String(days));
});
