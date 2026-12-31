import { useEffect, useState } from "react";
import type { ArticlePoint, ArticleReference } from "@shared/catalog/article-catalog";
import { unitLabel } from "@entities/units";
import Request from "@shared/transport/RestAPI";
import { referenceAge, referenceBounds } from "./article-reference-format";
import { isElectrolyte } from "./electrolyte-data";

function ReferenceSource({ source }: { source: ArticleReference["source"] }) {
  return <>{source?.url?.startsWith("https://") ? <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-cyan-800 bg-underline-hover dark:text-cyan-200">{source.name}</a> : source?.name ?? "Без указанного источника"}{source?.year && !source.name.includes(`(${source.year})`) ? ` (${source.year})` : ""}</>;
}

export function ArticleReferences({ point, readable = false, sourcesBelow = false, emptyMessage, explainSource = false }: { readable?: boolean; explainSource?: boolean; point: ArticlePoint; sourcesBelow?: boolean; emptyMessage?: string | null }) {
  const [rows, setRows] = useState(point.references);
  const [failed, setFailed] = useState(false);
  const [age, setAge] = useState<"all" | "adult" | "child">("all");
  const [selected, setSelected] = useState<string | null>(null);
  useEffect(() => {
    if (point.references) { setRows(point.references); return; }
    let active = true;
    Request.get(`/analysisPoint/${point.id}/references`).then(({ data }) => {
      if (active && Array.isArray(data)) setRows(data);
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [point.id, point.references]);
  if (failed && !rows) return <p role="status">Не удалось загрузить референсы. Сверьте диапазон с бланком лаборатории.</p>;
  if (!rows) return <p role="status">Загружаем референсы из справочника…</p>;
  const sourcedRows = rows.filter((row) => row.sourceId !== null && row.source?.name.trim());
  if (!sourcedRows.length) return emptyMessage === null ? null : <p>{emptyMessage ?? "Для этого показателя пока нет референсов с указанным источником. Используйте диапазон и метод, указанные на бланке лаборатории."}</p>;
  const electrolyte = isElectrolyte(point.alias);
  const adultDay = 18 * 360;
  const byAge = electrolyte && age !== "all"
    ? sourcedRows.filter(row => age === "adult" ? row.ageEndDays >= adultDay : row.ageStartDays < adultDay)
    : sourcedRows;
  const sources = [...new Map(byAge.map((r) => [String(r.sourceId), r.source])).entries()];
  const defaultSource = electrolyte ? "all" : sources[0][0];
  const activeSource = selected === "all" || sources.some(([key]) => key === selected) ? selected! : defaultSource;
  const visible = byAge.filter((r) => activeSource === "all" || String(r.sourceId) === activeSource)
    .sort((a, b) => Number(b.ageEndDays >= adultDay) - Number(a.ageEndDays >= adultDay)
      || (electrolyte ? a.ageStartDays - b.ageStartDays : 0));
  const displayedSources = sources.filter(([id]) => id === activeSource || activeSource === "all");
  const numbered = sourcesBelow && displayedSources.length > 1;
  const headers = ["Возраст", "Пол", "Референс", "Единица"];
  if (!sourcesBelow) headers.push("Источник");
  return <div data-reference-filter="" className="space-y-4">
    {electrolyte && <>
      <p>Выберите возраст на день анализа. Если в таблице несколько подходящих строк, сравните метод и единицы с бланком своей лаборатории.</p>
      <div role="group" aria-label="Возрастная группа" className="flex flex-wrap gap-2">
        {([["all","Все возрасты"],["adult","Взрослые"],["child","Дети"]] as const).map(([id,label]) => (
          <button key={id} type="button" aria-pressed={age===id}
            className="cursor-pointer rounded-lg border border-cyan-800 px-3 py-2 text-sm aria-pressed:bg-cyan-800 aria-pressed:text-white"
            onClick={()=>{setAge(id);setSelected("all");}}>{label}</button>
        ))}
      </div>
    </>}
    {!visible.length ? <p role="status">Для этой возрастной группы нет опубликованных интервалов. Сверьтесь с бланком лаборатории.</p> : <>
    <p>{sources.length > 1 ? "Выберите источник и найдите" : "Найдите"} строку для своего возраста, пола и единицы измерения.</p>
    {sources.length > 1 && <label className="block text-sm font-medium">Источник референсов
      <select value={activeSource} onChange={(e) => setSelected(e.target.value)} className="mt-2 block w-full min-w-0 rounded-lg border border-gray-300 bg-white p-2 text-gray-900 dark:bg-gray-900 dark:text-white">
        {sources.map(([id, source]) => <option key={id} value={id}>{source!.name}</option>)}
        <option value="all">Все источники</option>
      </select>
    </label>}
    {explainSource && <div aria-live="polite" className="space-y-1 rounded-xl bg-cyan-50 p-4 text-sm text-cyan-950 dark:bg-cyan-950 dark:text-cyan-50">
      <p className="font-medium">{numbered ? "Показаны все источники" : displayedSources[0][1]?.name}</p>
      <p>{numbered
        ? "Номер рядом с интервалом соответствует номеру источника в списке под таблицей. Сравнивайте строки только для своего возраста, пола и метода исследования."
        : "Границы относятся к указанной группе людей. Если вашего возраста нет в таблице, используйте интервал на бланке лаборатории."}</p>
      {sources.length > 1 && !numbered && <button type="button" className="bg-underline-hover cursor-pointer font-medium text-cyan-800 dark:text-cyan-200" onClick={() => setSelected("all")}>Показать все источники</button>}
    </div>}
    <div key={age + activeSource} role="region" aria-label="Таблица референсов" tabIndex={0} className="max-h-96 overflow-auto rounded-xl border border-gray-300 focus-visible:outline-2 focus-visible:outline-cyan-800 dark:border-gray-600">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Референсы: {point.name}</caption>
        <thead className="sticky top-0 bg-cyan-800 text-white"><tr>{headers.map((h) => <th key={h} scope="col" className="p-3">{h}</th>)}</tr></thead>
        <tbody>{visible.map((row, i) => <tr key={i} className="border-t border-gray-300 odd:bg-gray-50 even:bg-white dark:border-gray-600 dark:odd:bg-gray-800 dark:even:bg-gray-900">
          <td className="p-3">{referenceAge(row, electrolyte, readable, point.alias === "prolactin")}</td><td className="p-3">{row.gender === "m" ? "Мужской" : row.gender === "f" ? "Женский" : row.gender}</td>
          <td className="p-3"><span className={readable ? "whitespace-normal" : "whitespace-nowrap"}>{referenceBounds(row, electrolyte || readable, readable)}</span>
            {numbered && <sup className="ml-1">[{displayedSources.findIndex(([id]) => id === String(row.sourceId)) + 1}]</sup>}
            {row.requiredNormalPoint && <p className="mt-1">При нормальном значении: {row.requiredNormalPoint}</p>}</td>
          <td className="p-3">{readable ? unitLabel(row.unit).replace(/^pmol\/l$/i, "пмоль/л") : unitLabel(row.unit)}</td>
          {!sourcesBelow && <td className="p-3"><ReferenceSource source={row.source} /></td>}
        </tr>)}</tbody>
      </table>
    </div>
    {sourcesBelow && <div className="space-y-1 break-words text-sm">
      {displayedSources.map(([id, source], index) => (
        <p key={id}>{numbered ? `[${index + 1}] ` : "Источник: "}<ReferenceSource source={source} /></p>
      ))}
    </div>}
    </>}
  </div>;
}
