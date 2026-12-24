export const consentVersion = "2026-12-24";
export const consentEvent = "metrica-consent-change";
export const settingsEvent = "open-cookie-settings";
export const openCookieSettings = () =>
  window.dispatchEvent(new Event(settingsEvent));
const key = "statistics_consent";
let blocked = false;

export function readStatisticsConsent(browser: Window = window) {
  if (blocked) return "0";
  try {
    const value = browser.localStorage.getItem("accept_ym");
    if (value === "0") return "0";
    if (value !== "1") return null;
    const record = JSON.parse(browser.localStorage.getItem(key) ?? "null");
    return record?.version === consentVersion &&
      record.allowed === true &&
      typeof record.at === "string" &&
      !record.revokedAt
      ? "1"
      : null;
  } catch {
    return null;
  }
}

export function setStatisticsConsent(allowed: boolean) {
  const previous = readStatisticsConsent();
  const at = new Date().toISOString();
  try {
    const store = window.localStorage;
    // Invalidate a prior opt-in even if saving the new record fails.
    store.setItem("accept_ym", "0");
    let grantedAt;
    if (previous === "1") {
      grantedAt = JSON.parse(store.getItem(key) ?? "null")?.at;
    }
    store.setItem(
      key,
      JSON.stringify({
        version: consentVersion,
        allowed,
        at,
        id: window.crypto.randomUUID(),
        ...(!allowed && grantedAt ? { grantedAt, revokedAt: at } : {}),
      }),
    );
    if (allowed) store.setItem("accept_ym", "1");
    blocked = false;
  } catch {
    blocked = true;
  }
  window.dispatchEvent(new Event(consentEvent));
  return !blocked;
}
