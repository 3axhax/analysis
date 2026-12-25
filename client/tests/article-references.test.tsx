import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { ArticleReferences } from '@pages/articles/ArticleReferences';
import { referenceBounds, referenceAge } from '@pages/articles/article-reference-format';
import type { ArticleReference } from '@shared/catalog/article-catalog';

const row: ArticleReference = { sourceId: null, source: null, ageId: 1, age: 'fixture', ageStartDays: 360, ageEndDays: 720,
  gender: 'f', unit: 'mmol/L', minValue: '0.00000000001', maxValue: '9', minValueEqual: false, maxValueEqual: true, requiredNormalPoint: null };
afterEach(cleanup);
it('preserves strict bounds, one-sided intervals and exact age spans', () => {
  expect(referenceBounds(row)).toBe('0,00000000001 < значение ≤ 9');
  expect(referenceBounds({ ...row, minValue: null, maxValueEqual: false })).toBe('значение < 9');
  expect(referenceBounds({ ...row, minValue: null, maxValue: null })).toBe('Границы не заданы');
  expect(referenceAge(row)).toBe('1–2 лет');
  expect(referenceAge({ ...row, ageStartDays: 1, ageEndDays: 29 })).toBe('1–29 дней');
  expect(referenceAge({ ...row, ageStartDays: 6480, ageEndDays: 6839 })).toBe('18–<19 лет');
  expect(referenceAge({ ...row, ageStartDays: 30, ageEndDays: 59 })).toBe('1–<2 мес.');
});
it('separates sources and exposes the prerequisite with its row', () => {
  render(<ArticleReferences point={{ id: 1, alias: 'fixture', name: 'Показатель', description: null, hint: null, references: [
    row, { ...row, sourceId: 1, source: { id: 1, name: 'Первый источник', rootName: 'Первый источник', url: null, year: null } }, { ...row, sourceId: 2, requiredNormalPoint: 'Гемоглобин', source: { id: 2, name: 'Исследование', rootName: 'Исследование', url: 'https://example.org/study', year: 2024 } },
  ] }} />);
  expect(screen.getByText(/Выберите источник и найдите/)).toBeTruthy();
  expect(screen.queryByText(/При нормальном значении/)).toBeNull();
  expect(screen.queryByText('Без указанного источника')).toBeNull();
  fireEvent.change(screen.getByLabelText('Источник референсов'), { target: { value: '2' } });
  expect(screen.getByText('При нормальном значении: Гемоглобин')).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Исследование' }).getAttribute('href')).toBe('https://example.org/study');
  fireEvent.change(screen.getByLabelText('Источник референсов'), { target: { value: 'all' } });
  expect(screen.getByRole('table').querySelectorAll('tbody tr')).toHaveLength(2);
  expect(screen.queryByText('Без указанного источника')).toBeNull();
});
it('shows adult-applicable ranges before children without changing source order or bounds', () => {
  const child = { ...row, sourceId: 1, source: { id: 1, name: 'Источник', rootName: 'Источник', url: null, year: null }, ageStartDays: 0, ageEndDays: 359 };
  const adult = { ...child, ageStartDays: 6480, ageEndDays: 6839 };
  const mixed = { ...child, ageStartDays: 4320, ageEndDays: 7200 };
  const references = [child, adult, mixed];
  render(<ArticleReferences point={{ id: 1, alias: 'fixture', name: 'Показатель', description: null, hint: null, references }} />);
  expect(screen.getByText(/^Найдите строку/)).toBeTruthy();
  const displayed = Array.from(screen.getByRole('table').querySelectorAll('tbody tr')).map((tr) => tr.cells[0].textContent);
  expect(displayed).toEqual([referenceAge(adult), referenceAge(mixed), referenceAge(child)]);
  expect(references).toEqual([child, adult, mixed]);
});

it('shows an explicit empty state when only unsourced references exist', () => {
  render(<ArticleReferences point={{ id: 1, alias: 'fixture', name: 'Показатель', description: null, hint: null, references: [row, { ...row, sourceId: 2, source: null }] }} />);
  expect(screen.queryByText(/строку для своего возраста/)).toBeNull();
  expect(screen.queryByRole('table')).toBeNull();
  expect(screen.queryByLabelText('Источник референсов')).toBeNull();
  expect(screen.getByText(/пока нет референсов с указанным источником/)).toBeTruthy();
});

it('labels the open SENIORLAB age band and prints the year only once', () => {
  const name = 'SENIORLAB, 60 лет и старше (2026)';
  const example = { ...row, ageStartDays: 21600, ageEndDays: 72000, sourceId: 1, source: { id: 1, name, year: 2026, url: null, rootName: name } };
  expect(referenceAge(example)).toBe('60 лет и старше');
  const {container} = render(<ArticleReferences point={{ id: 1, alias: 'ferritin', name: 'Ферритин', description: null, hint: null, references: [example] }} sourcesBelow />);
  expect(container.textContent).not.toContain('(2026) (2026)');
  expect(container.textContent).not.toContain('200 лет');
});
