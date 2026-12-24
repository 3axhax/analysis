import { openCookieSettings } from "@shared/config/statistics-consent";
import { Link } from "react-router-dom";
import { publicNavigationItems } from "@widgets/navigation/ui/publicNavigationItems";
import { guidePath, pointPath } from "@shared/catalog/article-routes.mjs";
import metadata from "@shared/config/page-metadata.json";
import { Laboratory } from "@shared/ui/Icons";

const groups = [
  {
    title: "Навигация",
    links: publicNavigationItems().map(
      ({ label, key, path }) =>
        [label, path.startsWith("/") ? path : `/#${key}`] as const,
    ),
  },
  {
    title: "Статьи",
    links: [
      ["Подготовка к ОАК", guidePath("podgotovka-k-obshchemu-analizu-krovi")],
      ["Общий холестерин", pointPath("cholesterol")],
      [
        "Общий анализ крови при беременности",
        guidePath("obshchiy-analiz-krovi-pri-beremennosti"),
      ],
      ["Референсы и оптимумы", guidePath("referensnye-znacheniya-i-optimumy")],
    ],
  },
  {
    title: "Проект и документы",
    settings: true,
    links: [
      ["О проекте", "/about"],
      ["Контакты", "/contacts"],
      ["Политика обработки данных", "/privacy-policy"],
      ["Согласие на обработку данных", "/consent-personal-data"],
      ["Согласие на сбор статистики", "/consent-statistics"],
    ],
  },
] as const;

const email = "proanalize@yandex.ru";
const heading = "text-sm font-semibold uppercase tracking-[0.04em] text-white";
const linkClass =
  "inline-flex min-h-11 items-center rounded-sm py-1 transition-colors hover:text-orange-200 hover:underline underline-offset-4 md:min-h-6 md:py-0";

export const Basement = () => (
  <footer className="mt-auto border-t border-cyan-800 bg-cyan-950 relative after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-dvh after:bg-inherit text-left text-sm leading-5 text-cyan-50 dark:bg-slate-950 [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-orange-200">
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-sm text-base font-semibold text-white"
          >
            <Laboratory className="size-6 shrink-0 text-orange-200" />
            {metadata.name}
          </a>
          <p className="mt-3 text-cyan-100">
            Онлайн-расшифровка анализов крови и других лабораторных
            исследований. Сравните результаты с референсными значениями с учётом
            возраста и пола.
          </p>
          <a
            href={`mailto:${email}`}
            className={`${linkClass} mt-1 font-medium text-orange-200 hover:text-orange-100 md:mt-3`}
          >
            {email}
          </a>
          <a
            href={metadata.vkGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Группа ВКонтакте"
            title="Группа ВКонтакте"
            className="-ml-2 mt-1 flex size-11 items-center justify-center rounded-lg text-white hover:text-orange-200"
          >
            {/* VK — Simple Icons v13 */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-7"
            >
              <path d="m9.489.004.729-.003h3.564l.73.003.914.01.433.007.418.011.403.014.388.016.374.021.36.025.345.03.333.033c1.74.196 2.933.616 3.833 1.516.9.9 1.32 2.092 1.516 3.833l.034.333.029.346.025.36.02.373.025.588.012.41.013.644.009.915.004.98-.001 3.313-.003.73-.01.914-.007.433-.011.418-.014.403-.016.388-.021.374-.025.36-.03.345-.033.333c-.196 1.74-.616 2.933-1.516 3.833-.9.9-2.092 1.32-3.833 1.516l-.333.034-.346.029-.36.025-.373.02-.588.025-.41.012-.644.013-.915.009-.98.004-3.313-.001-.73-.003-.914-.01-.433-.007-.418-.011-.403-.014-.388-.016-.374-.021-.36-.025-.345-.03-.333-.033c-1.74-.196-2.933-.616-3.833-1.516-.9-.9-1.32-2.092-1.516-3.833l-.034-.333-.029-.346-.025-.36-.02-.373-.025-.588-.012-.41-.013-.644-.009-.915-.004-.98.001-3.313.003-.73.01-.914.007-.433.011-.418.014-.403.016-.388.021-.374.025-.36.03-.345.033-.333c.196-1.74.616-2.933 1.516-3.833.9-.9 2.092-1.32 3.833-1.516l.333-.034.346-.029.36-.025.373-.02.588-.025.41-.012.644-.013.915-.009ZM6.79 7.3H4.05c.13 6.24 3.25 9.99 8.72 9.99h.31v-3.57c2.01.2 3.53 1.67 4.14 3.57h2.84c-.78-2.84-2.83-4.41-4.11-5.01 1.28-.74 3.08-2.54 3.51-4.98h-2.58c-.56 1.98-2.22 3.78-3.8 3.95V7.3H10.5v6.92c-1.6-.4-3.62-2.34-3.71-6.92Z" />
            </svg>
          </a>
        </div>
        {groups.map((group) => {
          const { title, links } = group;
          return (
            <nav key={title} aria-label={title}>
              <h2 className={heading}>{title}</h2>
              <ul className="mt-2 md:mt-3 md:space-y-2">
                {links.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      to={href}
                      reloadDocument={!href.includes("#")}
                      className={linkClass}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
                {"settings" in group && (
                  <li>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      className={linkClass + " cursor-pointer"}
                      onClick={openCookieSettings}
                    >
                      Настройки cookie
                    </button>
                  </li>
                )}
              </ul>
            </nav>
          );
        })}
      </div>
      <div className="mt-8 border-t border-cyan-100/25 pt-6 pr-12 text-sm leading-relaxed text-cyan-100">
        <p>
          Расшифровка носит справочный характер. Она не заменяет консультацию
          врача и не является диагнозом.
        </p>
        <p className="mt-3">
          © {new Date().getFullYear()} {metadata.name}
        </p>
      </div>
    </div>
  </footer>
);
