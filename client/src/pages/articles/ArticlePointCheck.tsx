import { useEffect, useState, type FormEvent } from "react";
import { Provider } from "react-redux";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { createAppStore } from "@shared/store";
import { useAppSelector } from "@shared/store/hooks";
import {
  selectAnalysisPointById,
  useAnalysisPointsLoad,
} from "@entities/analysisPoint";
import Request from "@shared/transport/RestAPI";
import { unitLabel } from "@entities/units";
import type { GenderType } from "@shared/lib/types";

const inputClass =
  "mt-2 block w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 focus-visible:outline-2 focus-visible:outline-cyan-800 dark:border-gray-600 dark:bg-gray-900 dark:text-white";

function PointCheckForm({ point }: { point: ArticlePoint }) {
  useAnalysisPointsLoad();
  const data = useAppSelector((state) =>
    selectAnalysisPointById(state, point.id),
  );
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<string[] | null>(null);
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState("");
  const [gender, setGender] = useState<GenderType>("m");
  const [age, setAge] = useState("");
  const [ageUnit, setAgeUnit] = useState("years");
  const [error, setError] = useState("");
  const selectedUnit = data?.units.includes(unit)
    ? unit
    : (data?.units[0] ?? "");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const numericValue = Number(value.replace(",", "."));
    if (
      !data ||
      !selectedUnit ||
      !value.trim() ||
      !Number.isFinite(numericValue) ||
      numericValue < 0 ||
      !age.trim()
    ) {
      setError("Укажите значение, единицу измерения и возраст.");
      return;
    }
    setError("");
    setPending(true);
    try {
      const response = await Request.post(`/analysisPoint/${point.id}/optimum`, {
        value: numericValue, unit: selectedUnit, gender,
        ageInDays: Number(age) * (ageUnit === "years" ? 360 : ageUnit === "months" ? 30 : 1),
      });
      setMessages(response.data.messages);
    } catch {
      setError("Не удалось проверить показатель. Попробуйте ещё раз.");
    } finally { setPending(false); }
  }
  if (messages) return (
    <div role="status" className="space-y-3 rounded-2xl border border-cyan-800/20 bg-cyan-50 p-5 dark:bg-gray-800">
      {messages.map((message, index) => <p key={index} className="text-[28px] leading-snug">{message}</p>)}
      <button type="button" className="btn w-full" onClick={() => setMessages(null)}>Проверить другое значение</button>
    </div>
  );

  return (
    <form
      onSubmit={submit}
      className="space-y-4 rounded-2xl border border-cyan-800/20 bg-cyan-50 p-5 dark:bg-gray-800"
      aria-labelledby="point-check-title"
    >
      <h2 id="point-check-title" className="text-xl font-medium leading-snug">
        Проверьте, соответствует ли ваш показатель{" "}
        {point.name.replace(/\s+\(/g, "(")} оптимуму
      </h2>
      <label className="block text-sm font-medium">
        Значение показателя
        <input
          required
          inputMode="decimal"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className={inputClass}
          placeholder="Введите значение"
        />
      </label>
      <label className="block text-sm font-medium">
        Единица измерения
        <select
          required
          disabled={!data}
          value={selectedUnit}
          onChange={(event) => setUnit(event.target.value)}
          className={inputClass}
        >
          {!data && <option value="">Загрузка единиц…</option>}
          {data?.units.map((unit) => (
            <option key={unit} value={unit}>
              {unitLabel(unit)}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium">
        Пол
        <select
          value={gender}
          onChange={(event) => setGender(event.target.value as GenderType)}
          className={inputClass}
        >
          <option value="m">Мужской</option>
          <option value="f">Женский</option>
        </select>
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-medium">
          Возраст
          <input
            required
            type="number"
            min="1"
            max={ageUnit === "years" ? 100 : ageUnit === "months" ? 11 : 29}
            step="1"
            value={age}
            onChange={(event) => setAge(event.target.value)}
            className={inputClass}
          />
        </label>
        <label className="block text-sm font-medium">
          Единица возраста
          <span className="relative block">
            <select
              value={ageUnit}
              onChange={(event) => {
                setAgeUnit(event.target.value);
                setAge("");
              }}
              className={`${inputClass} appearance-none pr-12`}
            >
              <option value="years">Лет</option>
              <option value="months">Месяцев</option>
              <option value="days">Дней</option>
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="pointer-events-none absolute right-4 top-1/2 size-6 -translate-y-1/2 text-gray-600 dark:text-gray-300"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m6 9 6 6 6-6"
              />
            </svg>
          </span>
        </label>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-300">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending || !data?.units.length}
        className="btn w-full"
      >
        {pending ? "Проверяем…" : "Проверить бесплатно"}
      </button>
      <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
        Сопоставим значение с доступными нормами и оптимумами с учётом пола и
        возраста. Результат носит справочный характер.
      </p>
    </form>
  );
}

export function ArticlePointCheck({ point }: { point: ArticlePoint }) {
  const [store] = useState(createAppStore);
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    let active = true;
    setAvailable(false);
    Request.get(`/analysisPoint/${point.id}/optimum`).then((response) => {
      if (active) setAvailable(response.data.hasOptimum === true);
    }).catch(() => { if (active) setAvailable(false); });
    return () => { active = false; };
  }, [point.id]);
  if (!available) return null;
  return (
    <Provider store={store}>
      <div>
        <PointCheckForm point={point} />
        <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          *<strong>Оптимум</strong> — это диапазон значений, который считается
          идеальным{" "}
          <strong>для поддержания здоровья и профилактики заболеваний</strong>{" "}
          (используют в превентивном подходе или нутрициологии).
        </p>
      </div>
    </Provider>
  );
}
