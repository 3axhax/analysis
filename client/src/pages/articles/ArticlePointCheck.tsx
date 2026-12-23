import { useEffect, useState, type FormEvent, type ReactNode } from "react";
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
import { AgeInDaysSelector } from "@features/ageInDaysSelector";
import { GenderIcon } from "@features/genderSelector/ui/GenderIcon";
import { RadioGroup } from "@shared/ui";

import { DescriptionItems } from "@widgets/analysisDescriptionList/ui/DescriptionItems";

const inputClass =
  "mt-1 block h-11 w-full min-w-0 rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus-visible:outline-2 focus-visible:outline-cyan-800 dark:border-gray-600 dark:bg-gray-900 dark:text-white";

function PointCheckForm({ point, labelledBy, wide = false }: { point: ArticlePoint; labelledBy?: string; wide?: boolean }) {
  useAnalysisPointsLoad();
  const data = useAppSelector((state) =>
    selectAnalysisPointById(state, point.id),
  );
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<string[] | null>(null);
  const [interpretations, setInterpretations] = useState<{ id: number; description: string; source: string | null }[] | null>(null);
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState("");
  const [gender, setGender] = useState<GenderType>("m");
  const [ageInDays, setAgeInDays] = useState(0);
  const [error, setError] = useState("");
  const tableUnit = point.references?.find(row => row.sourceId === null && row.ageEndDays >= 18 * 360)?.unit
    ?? point.references?.find(row => row.ageEndDays >= 18 * 360)?.unit
    ?? point.references?.[0]?.unit;
  const defaultUnit = point.alias === "hemoglobin" ? "g/l" : tableUnit;
  const selectedUnit = data?.units.includes(unit)
    ? unit
    : (defaultUnit && data?.units.includes(defaultUnit) ? defaultUnit : data?.units[0] ?? "");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const numericValue = Number(value.replace(",", "."));
    if (
      !data ||
      !selectedUnit ||
      !value.trim() ||
      !Number.isFinite(numericValue) ||
      numericValue < 0 ||
      ageInDays <= 0
    ) {
      setError("Укажите значение, единицу измерения и возраст.");
      return;
    }
    setError("");
    setPending(true);
    try {
      const response = await Request.post(`/analysisPoint/${point.id}/optimum`, {
        value: numericValue, unit: selectedUnit, gender,
        ageInDays,
      });
      setMessages(response.data.messages);
      setInterpretations(response.data.interpretations ?? []);
    } catch {
      setError("Не удалось проверить показатель. Попробуйте ещё раз.");
    } finally { setPending(false); }
  }
  if (messages) return (
    <div role="status" className="space-y-3 rounded-2xl border border-cyan-800/20 bg-cyan-50 p-5 dark:bg-gray-800">
      {messages.map((message, index) => <p key={index} className="text-[28px] leading-snug">{message}</p>)}
      {interpretations !== null && <section aria-label="Интерпретация по референсу" className="space-y-3">
        {interpretations.length ? interpretations.map(item => <div key={item.id} className="space-y-2">
          <div className="description__inner"><DescriptionItems description={item.description} /></div>
          {item.source && <p className="text-sm text-gray-600 dark:text-gray-300">Источник: {item.source}</p>}
        </div>) : <p>Для этого значения нет отдельной интерпретации по референсу в базе данных. Сочетания с другими показателями по одному значению не оцениваются.</p>}
      </section>}
      <button type="button" className="btn w-full" onClick={() => { setMessages(null); setInterpretations(null); }}>Проверить другое значение</button>
    </div>
  );

  return (
    <form
      onSubmit={submit}
      className="@container [--field-legend-background:var(--color-cyan-50)] dark:[--field-legend-background:var(--color-gray-800)] space-y-4 rounded-2xl border border-cyan-800/20 bg-cyan-50 p-4 sm:p-5 dark:bg-gray-800 [&_.gender-switch]:!bg-cyan-50 [&_.age-field]:!bg-cyan-50 [&_.radio-label:not(:has(input:checked))]:!bg-cyan-50 dark:[&_.gender-switch]:!bg-gray-800 dark:[&_.age-field]:!bg-gray-800 dark:[&_.radio-label:not(:has(input:checked))]:!bg-gray-800"
      aria-labelledby={labelledBy ?? "point-check-title"}
    >
      {!labelledBy && <h2 id="point-check-title" className="text-xl font-medium leading-snug">
        Проверьте, соответствует ли результат оптимуму для показателя{" "}
        «{point.name}»
      </h2>}
      <div className="grid max-w-lg grid-cols-[minmax(0,1fr)_9rem] items-start gap-3 pt-2">
      <label className="relative block min-w-0 rounded-xl border border-gray-300 bg-cyan-50 px-2 pb-2 pt-4 dark:bg-gray-800">
        <span className="absolute left-3 top-0 -translate-y-1/2 bg-cyan-50 px-1.5 text-sm font-medium text-cyan-800 dark:bg-gray-800 dark:text-cyan-200">Значение</span>
        <input
          aria-label="Значение показателя"
          required
          inputMode="decimal"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className={inputClass}
          placeholder="Введите значение"
        />
      </label>
      <label className="relative block min-w-0 rounded-xl border border-gray-300 bg-cyan-50 px-2 pb-2 pt-4 dark:bg-gray-800">
        <span className="absolute left-2 top-0 -translate-y-1/2 whitespace-nowrap bg-cyan-50 px-1 text-xs font-medium text-cyan-800 dark:bg-gray-800 dark:text-cyan-200">Единица измерения</span>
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
      </div>
      <div className={`grid items-start gap-3 ${wide ? "lg:grid-cols-[16rem_minmax(0,1fr)]" : "@min-[40rem]:grid-cols-[16rem_minmax(0,1fr)]"}`}>
        <RadioGroup<GenderType>
          label="Пол"
          name="optimum-gender"
          className="gender-switch min-w-0"
          labelClassName="gender-switch__legend"
          options={[
            { value: "m", label: "Мужской", mobileIcon: <GenderIcon male /> },
            { value: "f", label: "Женский", mobileIcon: <GenderIcon male={false} /> },
          ]}
          value={gender}
          onChange={setGender}
        />
        <AgeInDaysSelector compact={!wide} ageInDays={ageInDays} setAgeInDays={setAgeInDays} />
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

export function ArticlePointCheck({ point, optimumNote, labelledBy, wide = false }: { point: ArticlePoint; labelledBy?: string; optimumNote?: ReactNode; wide?: boolean }) {
  const [store] = useState(createAppStore);
  const [available, setAvailable] = useState(point.hasOptimum === true);
  useEffect(() => {
    if (typeof point.hasOptimum === "boolean") { setAvailable(point.hasOptimum); return; }
    let active = true;
    setAvailable(false);
    Request.get(`/analysisPoint/${point.id}/optimum`).then((response) => {
      if (active) setAvailable(response.data.hasOptimum === true);
    }).catch(() => { if (active) setAvailable(false); });
    return () => { active = false; };
  }, [point.id, point.hasOptimum]);
  if (!available) return null;
  return (
    <Provider store={store}>
      <div>
        <PointCheckForm point={point} wide={wide} labelledBy={labelledBy} />
        {optimumNote ?? <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          *<strong>Оптимум</strong> — это диапазон значений, который считается
          идеальным{" "}
          <strong>для поддержания здоровья и профилактики заболеваний</strong>{" "}
          (используют в превентивном подходе или нутрициологии).
        </p>}
      </div>
    </Provider>
  );
}
