import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createAppStore } from '@shared/store';
import AppContainer from '../src/app/AppContainer';

const probe = vi.hoisted(() => ({ renders: 0 }));
vi.mock('@pages/analysis', async () => {
  const { useArticleCatalog } = await import('@shared/catalog/article-catalog');
  return { AnalysisPage: function CatalogProbe() {
    probe.renders++;
    const { catalog } = useArticleCatalog();
    return <p>{catalog?.points[0]?.name}</p>;
  } };
});
vi.mock('@widgets/navigation', () => ({ Navigation: () => null }));
vi.mock('@widgets/navigation/ui/PublicNavigation.tsx', () => ({ PublicNavigation: () => null }));
vi.mock('@features/infoModal', () => ({ InfoModal: () => null }));
vi.mock('@features/metrica/Metrica', () => ({ Metrica: () => null }));
vi.mock('@pages/basement', () => ({ Basement: () => null }));
const original = {
  groups: [{ alias: 'synthetic-group', title: 'Synthetic group', pointIds: [1] }],
  points: [{ id: 1, alias: 'synthetic-marker', name: 'Initial public title', hint: null, description: null }],
};
afterEach(() => { cleanup(); vi.unstubAllGlobals(); localStorage.clear(); probe.renders = 0; });

it('refreshes on focus without rendering the same catalog again, and applies changed content', async () => {
  let response = original;
  const fetchCatalog = vi.fn(async () => ({ ok: true, json: async () => structuredClone(response) }));
  vi.stubGlobal('fetch', fetchCatalog);
  render(<Provider store={createAppStore()}><MemoryRouter><AppContainer initialCatalog={original} /></MemoryRouter></Provider>);
  await act(async () => { await Promise.resolve(); });
  expect(fetchCatalog).toHaveBeenCalledTimes(1);
  expect(screen.getByText('Initial public title')).toBeTruthy();
  const renders = probe.renders;
  await act(async () => { window.dispatchEvent(new Event('focus')); });
  expect(fetchCatalog).toHaveBeenCalledTimes(2);
  expect(probe.renders).toBe(renders);
  response = { ...original, points: [{ ...original.points[0], name: 'Updated public title' }] };
  await act(async () => { window.dispatchEvent(new Event('focus')); });
  await waitFor(() => expect(screen.getByText('Updated public title')).toBeTruthy());
  expect(fetchCatalog).toHaveBeenCalledTimes(3);
  expect(probe.renders).toBeGreaterThan(renders);
});
