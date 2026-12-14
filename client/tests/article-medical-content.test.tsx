import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import content from '@shared/config/article-medical-content.json';
import seo from '@shared/config/article-seo.json';
import { ArticleMedicalChanges, ArticleCompanionTests } from '@pages/articles/ArticleMedicalContent';

const points: Record<string, { source: string; related: string[]; low: string; high: string; note: string }> = content.points;
const sources: Record<string, { url: string; name: string }> = content.sources;
afterEach(cleanup);
it('covers every configured point article and uses valid sources and companion links', () => {
  const aliases = Object.keys(seo).filter(path => path.startsWith('/pokazateli/')).map(path => path.split('/').pop()!);
  expect(Object.keys(points).sort()).toEqual(aliases.filter(alias => !['hemoglobin', 'esr'].includes(alias)).sort());
  for (const [alias, entry] of Object.entries(points)) {
    expect(sources[entry.source]?.url).toMatch(/^https:\/\//);
    expect(entry.low || entry.high || entry.note).toBeTruthy();
    expect(entry.related.every(related => aliases.includes(related) && related !== alias)).toBe(true);
  }
});
it('keeps combination-dependent insulin explanations and their source visible without a request', () => {
  render(<ArticleMedicalChanges point={{ id: 45, alias: 'insulin', name: 'Инсулин', description: null, hint: null }} />);
  expect(screen.getByText(/Низкий инсулин при высокой глюкозе/)).toBeTruthy();
  expect(screen.getByText(/Повышенный инсулин при нормальной или немного повышенной глюкозе/)).toBeTruthy();
  expect(screen.getByRole('link').getAttribute('href')).toBe('https://medlineplus.gov/lab-tests/insulin-in-blood-test/');
});
it('does not manufacture low or high interpretations for a population iodine marker', () => {
  render(<ArticleMedicalChanges point={{ id: 97, alias: 'urine-iodine-concentration', name: 'Йод в моче', description: null, hint: null }} />);
  expect(screen.queryByRole('heading', { name: /Если показатель/ })).toBeNull();
  expect(screen.getByText(/разовая проба не подходит для диагностики/)).toBeTruthy();
});
it('links companion points through their canonical aliases and omits unavailable catalog points', () => {
  const point = { id: 45, alias: 'insulin', name: 'Инсулин', description: null, hint: null };
  render(<ArticleCompanionTests point={point} catalog={{ groups: [], points: [point, { ...point, id: 44, alias: 'glucose', name: 'Глюкоза' }] }} />);
  expect(screen.getByRole('link', { name: 'Глюкоза' }).getAttribute('href')).toBe('/pokazateli/glucose/');
  expect(screen.getAllByRole('listitem')).toHaveLength(1);
});
