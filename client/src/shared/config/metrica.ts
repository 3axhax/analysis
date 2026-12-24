import { consentEvent, readStatisticsConsent } from './statistics-consent';
import publicPages from './canonical-pages.json' with { type: 'json' };

import seo from './article-seo.json' with { type: 'json' };
import guides from './guide-catalog.json' with { type: 'json' };

const allowed = new Set([
  ...publicPages.paths,
  ...Object.keys(seo).map(path => path + '/'),
  ...guides.map(({ slug }) => '/articles/' + slug + '/'),
]);

const stages = ['form_start', 'form_submit', 'form_empty', 'pdf_no_points', 'form_validation_error', 'form_network_error', 'form_invalid', 'form_saved', 'form_error'] as const;
type Stage = typeof stages[number];
let report: ((stage: Stage) => boolean) | undefined;

export function trackFormStage(stage: Stage) {
  // Analytics must never interrupt submission or navigation.
  try {
    return stages.includes(stage) && report?.(stage) === true;
  } catch { return false; }
}

export const METRICA_ID = 109419092;
export const METRICA_CONSENT_EVENT = consentEvent;

type MetricaCall = (id: number, method: string, ...args: unknown[]) => void;
type MetricaWindow = Window & { ym?: MetricaCall };

export function createMetricaTracker(browser: Window, document: Document) {
  let script: HTMLScriptElement | undefined;
  let ready = false;
  let active = false;
  let lastUrl: string | undefined;
  let pendingUrl: string | undefined;
  const win = browser as MetricaWindow;

  const permittedUrl = () => {
    try {
      const { origin, pathname, search, hash } = browser.location;
      return readStatisticsConsent(browser) === '1' &&
        origin === publicPages.origin && !search && !hash &&
        allowed.has(pathname)
        ? `${publicPages.origin}${pathname}` : undefined;
    } catch {
      return undefined;
    }
  };

  const goal = (stage: Stage) => {
    if (active && lastUrl && permittedUrl() === lastUrl) {
      win.ym?.(METRICA_ID, 'reachGoal', stage);
      return true;
    }
    return false;
  };

  const stop = () => {
    if (report === goal) report = undefined;
    if (active) win.ym?.(METRICA_ID, 'destruct');
    active = false;
    lastUrl = undefined;
    pendingUrl = undefined;
    if (!ready && script) {
      script.onload = null;
      script.remove();
      script = undefined;
    }
  };

  const send = () => {
    const url = permittedUrl();
    if (!url || url !== pendingUrl) { stop(); return; }
    if (!win.ym) return;
    if (!active) {
      win.ym(METRICA_ID, 'init', {
        defer: true, url, referrer: '', sendTitle: false,
        webvisor: false, clickmap: false, trackLinks: false,
        trackHash: false, ecommerce: false, accurateTrackBounce: false,
        disableYtm: true,
      });
      active = true;
    }
    if (lastUrl !== url) {
      win.ym(METRICA_ID, 'hit', url, { title: 'Проанализируй', referer: '' });
      lastUrl = url;
      report = goal;
    }
  };

  const update = () => {
    pendingUrl = permittedUrl();
    if (!pendingUrl) { stop(); return; }
    if (ready) { send(); return; }
    if (script) return;
    if (!win.ym) {
      const queue = Object.assign(
        (...args: Parameters<MetricaCall>) => { queue.a.push(args); },
        { a: [] as Parameters<MetricaCall>[], l: Date.now() },
      );
      win.ym = queue;
    }
    script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://mc.yandex.ru/metrika/tag.js';
    script.onload = () => { ready = true; send(); };
    script.onerror = () => { script?.remove(); script = undefined; };
    document.head.append(script);
  };

  return { update, stop };
}
