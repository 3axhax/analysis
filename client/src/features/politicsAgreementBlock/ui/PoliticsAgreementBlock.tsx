import { useSyncExternalStore } from "react";
import { METRICA_CONSENT_EVENT } from "@shared/config/metrica";
import { Link } from "react-router-dom";

const subscribeToConsent = (onChange: () => void) => {
  window.addEventListener(METRICA_CONSENT_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(METRICA_CONSENT_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};
const readConsent = () => localStorage.getItem("accept_ym");
const serverConsent = () => null;

export const PoliticsAgreementBlock = () => {
  // Render the same consent notice in public HTML and the hydration pass. Its
  // first paint must not wait for the application's JavaScript to download.
  const consent = useSyncExternalStore(subscribeToConsent, readConsent, serverConsent);
  const showBlock = !consent;

  const acceptHandler = () => {
    localStorage.setItem("accept_ym", "1");
    window.dispatchEvent(new Event(METRICA_CONSENT_EVENT));
  };

  const refusalHandler = () => {
    localStorage.setItem("accept_ym", "0");
    window.dispatchEvent(new Event(METRICA_CONSENT_EVENT));
  };

  return showBlock ? (
    <div
      data-nosnippet=""
      className={
        "w-full lg:w-9/12 mx-auto sticky flex flex-col shrink-0 z-100 bottom-0 max-h-[55dvh] sm:max-h-[80dvh] bg-cyan-600 text-white leading-tight bg-gradient-to-r from-cyan-800 via-cyan-500 to-cyan-800 bg-[length:300%_100%] dark:shadow-white/20 rounded-t-xl lg:rounded-t-3xl shadow-xl py-3 px-3 lg:py-4 lg:px-8"
      }
    >
      <div className="min-h-0 overflow-y-auto">
        <p className={"pb-2"}>
          Мы используем файлы cookie и сервис «Яндекс.Метрика». Это помогает нам
          анализировать трафик и улучшать работу сайта.
        </p>
        <p className={"pb-2"}>
          Статистические cookie и Яндекс.Метрика собирают IP‑адрес, тип браузера и
          действия на сайте. Они включаются только после вашего разрешения.
          Передача данных в ООО «ЯНДЕКС» осуществляется на основании{" "}
          <Link
            to={"/consent-personal-data"}
            className={"bg-underline-hover text-cyan-100"}
          >
            Согласия на обработку ПДн
          </Link>
          .
        </p>
        <p className={"pb-2"}>
          Нажимая «Принять», вы подтверждаете, что ознакомлены с{" "}
          <Link
            to={"/privacy-policy"}
            className={"bg-underline-hover text-cyan-100"}
          >
            Политикой обработки ПДн
          </Link>{" "}
          (сроки хранения до 5 лет) и даёте согласие на передачу данных в
          Яндекс.Метрику.
        </p>
      </div>
      <div className={"flex justify-center gap-5 mt-3 mb-2"}>
        <button
          className={"btn btn-light h-10 leading-10 py-0.5"}
          onClick={acceptHandler}
        >
          Принять
        </button>
        <button
          className={"btn  h-10 leading-10 py-0.5"}
          onClick={refusalHandler}
        >
          Отказаться
        </button>
      </div>
    </div>
  ) : null;
};
