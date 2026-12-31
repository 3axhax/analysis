import type { ArticleReference } from "@shared/catalog/article-catalog";

export function referenceBounds(row: ArticleReference, compactInclusive = false, readable = false) {
  const min = row.minValue?.replace(".", ",");
  const max = row.maxValue?.replace(".", ",");
  if (min === undefined && max === undefined) return "Границы не заданы";
  if (min === max && row.minValueEqual && row.maxValueEqual) return min;
  if (readable && min !== undefined && max === undefined) return row.minValueEqual ? "Не менее " + min : "Более " + min;
  if (readable && max !== undefined && min === undefined) return row.maxValueEqual ? "Не более " + max : "Менее " + max;
  if (compactInclusive && min !== undefined && max !== undefined && row.minValueEqual && row.maxValueEqual) {
    return `${min}–${max} (включительно)`;
  }
  return [min !== undefined ? `${min} ${row.minValueEqual ? "≤" : "<"}` : "", "значение", max !== undefined ? `${row.maxValueEqual ? "≤" : "<"} ${max}` : ""].filter(Boolean).join(" ");
}

export function referenceAge(row: ArticleReference, electrolyte = false, readable = false, completedYears = false) {
  const { ageStartDays: start, ageEndDays: end } = row;
  if (completedYears && start % 360 === 0 && (end + 1) % 360 === 0 && end - start >= 360) {
    return `${start / 360}–${Math.floor(end / 360)} лет (включительно)`;
  }
  if (readable && start % 360 === 0 && (end + 1) % 360 === 0) return `От ${start / 360} до ${(end + 1) / 360} лет (верхняя граница не включена)`;
  if (electrolyte || readable) {
    // The catalog uses 360-day years and 72000 as the open upper bound.
    if (end === 72000 && start > 0) {
      if (start % 360 === 0) return `${start / 360} лет и старше`;
      if ((start - 1) % 360 === 0) return `Старше ${(start - 1) / 360} лет`;
    }
    if (start > 0 && start < 360 && end >= 359 && (end + 1) % 360 === 0) {
      const from = start % 30 === 0 ? `${start / 30} мес.` : `${start} дней`;
      const years = (end + 1) / 360;
      return `${from} – <${years} ${years === 1 ? "года" : "лет"}`;
    }
  }
  // SENIORLAB has an open upper age limit. The database uses 72000 days as a sentinel.
  if (start === 60 * 360 && end === 72000 && row.source?.name.includes("SENIORLAB")) return "60 лет и старше";
  if (start === 0 && end === 0) return "При рождении";
  if (start % 360 === 0 && (end + 1) % 360 === 0) return `${start / 360}–<${(end + 1) / 360} лет`;
  if (end < 360 && start % 30 === 0 && (end + 1) % 30 === 0) return `${start / 30}–<${(end + 1) / 30} мес.`;
  const divisor = start % 360 === 0 && end % 360 === 0 ? 360 : start % 30 === 0 && end % 30 === 0 ? 30 : 1;
  return `${start / divisor}–${end / divisor} ${divisor === 360 ? "лет" : divisor === 30 ? "мес." : "дней"}`;
}
