// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PoliticsAgreementBlock } from '../src/features/politicsAgreementBlock/ui/PoliticsAgreementBlock';

afterEach(() => { cleanup(); localStorage.clear(); });
const mount = () => render(<MemoryRouter><PoliticsAgreementBlock /></MemoryRouter>);

it('shows the banner on first visit with the separate statistics consent', () => {
  mount();
  expect(screen.getByText(/Мы используем cookie и Яндекс Метрику/)).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Политика обработки данных' }).getAttribute('href')).toBe('/privacy-policy');
});

for (const [label, value] of [['Принять', '1'], ['Отказаться', '0']]) {
  it(`persists ${label} and hides the banner on subsequent visits`, () => {
    const view = mount();
    fireEvent.click(screen.getByRole('button', { name: label }));
    expect(localStorage.getItem('accept_ym')).toBe(value);
    expect(screen.queryByRole('button', { name: label })).toBeNull();
    view.unmount();
    mount();
    expect(screen.queryByRole('button', { name: label })).toBeNull();
  });
}

it('renders consent text in server HTML without touching browser storage', async () => {
  const { renderToString } = await import('react-dom/server');
  const html = renderToString(<MemoryRouter><PoliticsAgreementBlock /></MemoryRouter>);
  expect(html).toContain('Мы используем cookie');
  expect(html).toContain('Принять');
  expect(localStorage.getItem('accept_ym')).toBeNull();
});

it('requires a new opt-in for legacy grants and preserves refusals', () => {
  localStorage.setItem('accept_ym', '1');
  const view = mount();
  expect(screen.getByRole('link', {name: /согласие на обработку/}).getAttribute('href')).toBe('/consent-statistics');
  view.unmount();
  localStorage.setItem('accept_ym', '0');
  mount();
  expect(screen.queryByRole('button', {name: 'Принять'})).toBeNull();
});
