import type { ArticleReference } from "@shared/catalog/article-catalog";

export function referenceBounds(row: ArticleReference) {
  const min = row.minValue?.replace(".", ",");
  const max = row.maxValue?.replace(".", ",");
  if (min === undefined && max === undefined) return "Границы не заданы";
  if (min === max && row.minValueEqual && row.maxValueEqual) return min;
  return [min !== undefined ? `${min} ${row.minValueEqual ? "≤" : "<"}` : "", "значение", max !== undefined ? `${row.maxValueEqual ? "≤" : "<"} ${max}` : ""].filter(Boolean).join(" ");
}

export function referenceAge(row: ArticleReference) {
  const { ageStartDays: start, ageEndDays: end } = row;
  // SENIORLAB has an open upper age limit. The database uses 72000 days as a sentinel.
  if (start === 60 * 360 && end === 72000 && row.source?.name.includes("SENIORLAB")) return "60 лет и старше";
  if (start === 0 && end === 0) return "При рождении";
  if (start % 360 === 0 && (end + 1) % 360 === 0) return `${start / 360}–<${(end + 1) / 360} лет`;
  if (end < 360 && start % 30 === 0 && (end + 1) % 30 === 0) return `${start / 30}–<${(end + 1) / 30} мес.`;
  const divisor = start % 360 === 0 && end % 360 === 0 ? 360 : start % 30 === 0 && end % 30 === 0 ? 30 : 1;
  return `${start / divisor}–${end / divisor} ${divisor === 360 ? "лет" : divisor === 30 ? "мес." : "дней"}`;
}
