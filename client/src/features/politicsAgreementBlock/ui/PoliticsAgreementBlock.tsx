import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  consentEvent,
  readStatisticsConsent,
  settingsEvent,
  setStatisticsConsent,
} from "@shared/config/statistics-consent";

const subscribe = (notify: () => void) => {
  window.addEventListener(consentEvent, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(consentEvent, notify);
    window.removeEventListener("storage", notify);
  };
};
const link = "text-cyan-100 underline underline-offset-2 hover:text-white";
const panel = "text-white text-left text-sm leading-5 shadow-xl";
const button =
  "min-h-11 cursor-pointer rounded-lg border border-cyan-100 px-2 font-medium sm:px-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";

export const PoliticsAgreementBlock = () => {
  const consent = useSyncExternalStore(
    subscribe,
    readStatisticsConsent,
    () => null,
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    if (opened) dialog.current?.showModal();
  }, [opened]);
  const [error, setError] = useState(false);
  useEffect(() => {
    const open = () => setOpened(true);
    window.addEventListener(settingsEvent, open);
    return () => window.removeEventListener(settingsEvent, open);
  }, []);
  const choose = (allowed: boolean) => {
    setError(!setStatisticsConsent(allowed));
    dialog.current?.close();
  };
  const controls = (settings: boolean) => (
    <>
      <div className="col-span-full min-h-0 overflow-y-auto space-y-2">
        <p>
          С вашего согласия мы собираем статистику посещений, чтобы улучшать
          работу сайта. Для этого ООО «ЯНДЕКС» передаются IP-адрес, сведения о
          браузере, устройстве и действиях на сайте.
        </p>
        <p>
          {settings && consent === "1"
            ? "Вы дали "
            : "Нажимая «Принять», вы даёте "}
          <a
            className={link}
            href="/consent-statistics"
            target="_blank"
            rel="noopener noreferrer"
          >
            согласие на обработку персональных данных
          </a>{" "}
          для сбора статистики. Отказ не влияет на работу сервиса.
        </p>
        <a
          className={link}
          href="/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Политика обработки данных
        </a>
      </div>
      <div
        className={
          settings
            ? "mt-3 grid grid-cols-2 gap-3 sm:flex sm:justify-end"
            : "contents"
        }
      >
        <button
          type="button"
          className={button + " bg-cyan-100 text-cyan-950 hover:bg-white"}
          onClick={() =>
            settings && consent === "1" ? dialog.current?.close() : choose(true)
          }
        >
          {settings && consent === "1" ? "Закрыть" : "Принять"}
        </button>
        <button
          type="button"
          className={button + " hover:bg-cyan-800"}
          onClick={() => choose(false)}
        >
          {settings && consent === "1" ? "Отозвать согласие" : "Отказаться"}
        </button>
      </div>
    </>
  );
  return (
    <>
      {consent === null && (
        <aside
          aria-label="Согласие на статистику"
          data-nosnippet=""
          className={
            panel +
            " bg-cyan-600 bg-gradient-to-r from-cyan-800 via-cyan-500 to-cyan-800 bg-[length:300%_100%] sticky bottom-0 z-100 mx-auto max-h-[55dvh] w-full max-w-[1080px] shrink-0 grid grid-cols-2 grid-rows-[auto_minmax(0,1fr)_auto] gap-3 sm:grid-cols-[1fr_auto_auto] sm:[&_button:first-of-type]:col-start-2 rounded-t-2xl border-t border-cyan-700 px-4 py-4 sm:px-7"
          }
        >
          <p className="col-span-full text-lg font-semibold leading-6">
            Мы используем cookie и Яндекс Метрику
          </p>
          {controls(false)}
        </aside>
      )}
      {error && (
        <div
          role="alert"
          className={panel + " bg-cyan-950 sticky bottom-0 z-100 p-4"}
        >
          Не удалось сохранить выбор в браузере. Статистика на этой странице
          отключена. Проверьте настройки хранения данных.{" "}
          <button className={link} onClick={() => setError(false)}>
            Закрыть
          </button>
        </div>
      )}
      {opened && (
        <dialog
          onClose={() => setOpened(false)}
          ref={dialog}
          data-nosnippet=""
          aria-labelledby="cookie-title"
          className={
            panel +
            " bg-cyan-950 fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg space-y-3 overflow-auto rounded-2xl p-5 backdrop:bg-slate-950/60"
          }
        >
          <div className="flex items-center justify-between gap-2">
            <h2 id="cookie-title" className="text-xl font-semibold">
              Настройки cookie
            </h2>
            <button
              type="button"
              className="size-10 cursor-pointer text-2xl"
              aria-label="Закрыть настройки cookie"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
          </div>
          <p className="rounded-lg bg-cyan-900 p-3 font-medium">
            Яндекс Метрика — {consent === "1" ? "разрешена" : "отключена"}
          </p>
          <p>
            Выбор сохраняется в этом браузере. Изменить его можно в любой
            момент.
          </p>
          {controls(true)}
        </dialog>
      )}
    </>
  );
};
