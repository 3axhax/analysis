import { useEffect, useId, useRef, useState } from "react";

interface AgeSelectorProps {
  compact?: boolean;
  ageInDays: number;
  setAgeInDays: (value: number) => void;
}

type AgeUnit = "years" | "months" | "days";
const units = {
  years: { label: "Лет", multiplier: 360, max: 100 },
  months: { label: "Месяцев", multiplier: 30, max: 11 },
  days: { label: "Дней", multiplier: 1, max: 29 },
};

function fromDays(days: number): { value: string; unit: AgeUnit } {
  if (!days) return { value: "", unit: "years" };
  if (days % 360 === 0) return { value: String(days / 360), unit: "years" };
  if (days % 30 === 0) return { value: String(days / 30), unit: "months" };
  return { value: String(days), unit: "days" };
}

export const AgeInDaysSelector = ({
  ageInDays,
  setAgeInDays,
  compact = false,
}: AgeSelectorProps) => {
  const id = useId();
  const [input, setInput] = useState(() => fromDays(ageInDays));
  const lastEmitted = useRef(ageInDays);
  useEffect(() => {
    if (ageInDays !== lastEmitted.current) {
      setInput(fromDays(ageInDays));
      lastEmitted.current = ageInDays;
    }
  }, [ageInDays]);

  const valid = (value: string, unit: AgeUnit) =>
    /^\d+$/.test(value) &&
    Number(value) >= 1 &&
    Number(value) <= units[unit].max;
  const invalid = input.value !== "" && !valid(input.value, input.unit);
  function update(value: string, unit: AgeUnit) {
    setInput({ value, unit });
    const days = valid(value, unit)
      ? Number(value) * units[unit].multiplier
      : 0;
    lastEmitted.current = days;
    setAgeInDays(days);
  }
  function adjust(delta: number) {
    const current = Number(input.value);
    const next = Number.isFinite(current) ? current + delta : 1;
    update(String(Math.max(1, Math.min(units[input.unit].max, next))), input.unit);
  }
  const inputClass =
    "min-w-0 rounded-md border border-gray-300 bg-white px-4 py-2 text-base text-gray-900 shadow-sm focus-visible:outline-2 focus-visible:outline-cyan-800 dark:border-gray-600 dark:bg-gray-900 dark:text-white";
  const stepButtonClass =
    "flex w-8 shrink-0 items-center justify-center self-stretch bg-cyan-800 text-3xl font-semibold text-white hover:bg-cyan-700 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white disabled:text-white/50";

  return (
    <div className={`age-field relative grid w-full min-w-0 grid-cols-[minmax(0,1fr)_6rem] items-center gap-x-2 gap-y-1 ${compact ? "" : "lg:w-auto lg:flex-1 lg:grid-cols-[minmax(7rem,1fr)_6rem_minmax(0,1.3fr)]"}`}>
      <label
        htmlFor={`${id}-value`}
        className="age-field__legend block text-lg font-medium text-gray-700 dark:text-gray-100"
      >
        Возраст
      </label>
      <div className="flex min-w-0 items-center col-start-1 row-start-1 overflow-hidden rounded-md border border-gray-300 shadow-sm focus-within:ring-2 focus-within:ring-cyan-800 dark:border-gray-600">
        <button
          type="button"
          aria-label="Уменьшить возраст"
          disabled={input.value !== "" && Number(input.value) <= 1}
          onClick={() => adjust(-1)}
          className={stepButtonClass}
        >
          −
        </button>
        <input
          id={`${id}-value`}
          type="number"
          inputMode="numeric"
          required
          min={1}
          max={units[input.unit].max}
          step={1}
          placeholder="Число"
          value={input.value}
          onChange={(event) => update(event.target.value, input.unit)}
          aria-invalid={invalid}
          aria-describedby={`${id}-hint${invalid ? ` ${id}-error` : ""}`}
          className={`${inputClass} w-full flex-1 min-h-11 appearance-textfield rounded-none border-0 px-1 text-center text-xl shadow-none focus-visible:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
        />
        <button
          type="button"
          aria-label="Увеличить возраст"
          disabled={Number(input.value) >= units[input.unit].max}
          onClick={() => adjust(1)}
          className={stepButtonClass}
        >
          +
        </button>
      </div>
        <div className="relative col-start-2 row-start-1 min-w-0">
          <select
            aria-label="Единица возраста"
            value={input.unit}
            onChange={(event) =>
              update(input.value, event.target.value as AgeUnit)
            }
            className={`${inputClass} age-unit-select w-full appearance-none h-11 pl-2 pr-9`}
          >
            {Object.entries(units).map(([unit, { label }]) => (
              <option key={unit} value={unit}>
                {label}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="pointer-events-none absolute right-2 top-1/2 size-7 -translate-y-1/2 bg-white text-gray-600 dark:bg-gray-900 dark:text-gray-300"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m6 9 6 6 6-6"
            />
          </svg>
        </div>
      <p
        id={`${id}-hint`}
        className={`mt-2 text-sm text-gray-500 dark:text-gray-300 col-span-2 row-start-2 ${compact ? "" : "lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:mt-0"}`}
      >
        Для детей младше года укажите возраст в месяцах или днях.
      </p>
      {invalid && (
        <p
          id={`${id}-error`}
          role="alert"
          className="col-span-2 mt-2 text-sm text-red-700 dark:text-red-300"
        >
          Введите целое число от 1 до {units[input.unit].max}.
        </p>
      )}
    </div>
  );
};
