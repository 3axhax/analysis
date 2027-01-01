import { useState } from "react";
import { Provider } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { AnalysisForm } from "@pages/analysis/AnalysisForm";
import { NotFoundPage } from "@pages/404";
import { guideArticles, guidePath } from "@shared/catalog/article-routes.mjs";
import { createAppStore } from "@shared/store";
import content from "@shared/config/guide-content.json";
import { ArticleBreadcrumbs } from "./ArticleBreadcrumbs";

import "./GuideArticlePage.css";

interface GuideSection {
  timeline?: string[][];
  checklist?: string[];
  image?: { base: string; alt: string; caption: string };
  closing?: string;
  afterTable?: string;
  links?: Record<string, string>;
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  sourceIds?: string[];
  table?: { headers: string[]; rows: string[][]; symbols?: string[][] };
}
interface GuideContent {
  intro: string[];
  analysisLink?: { label: string; note: string };
  image?: { base: string; alt: string };
  methodPages?: string;
  sourceIds: string[];
  sections: GuideSection[];
  faq: { question: string; answer: string }[];
  related: { path: string; label: string }[];
}
const guides = content.articles as Record<string, GuideContent>;
const sources = content.sources as Record<
  string,
  { name: string; url: string }
>;
const linkClass = "bg-underline-hover text-cyan-800 dark:text-cyan-200";

function indicatorLink(section: GuideSection, label: string) {
  const path = section.links?.[label];
  return path ? (
    <Link className="text-cyan-800 bg-underline-hover dark:text-cyan-200" to={path}>
      {label}
    </Link>
  ) : label;
}

function linkedParagraph(text: string, links?: Record<string, string>) {
  if (!links) return text;
  const labels = Object.keys(links)
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map((label) => label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!labels.length) return text;
  const pattern = new RegExp(
    `(^|[^\\p{L}\\p{N}])(${labels.join("|")})(?![\\p{L}\\p{N}#%])`,
    "gu",
  );
  return text.split(pattern).map((part, i) =>
    i % 3 === 2 ? (
      <Link key={i} className={linkClass} to={links[part]}>
        {part}
      </Link>
    ) : part,
  );
}

function GuideAnalysisForm() {
  const [store] = useState(createAppStore);
  return (
    <Provider store={store}>
      <AnalysisForm />
    </Provider>
  );
}

export function GuideArticlePage() {
  const { slug } = useParams();
  const guide = guideArticles.find((item) => item.slug === slug);
  const body = slug ? guides[slug] : undefined;
  if (!guide || !body) return <NotFoundPage />;
  const toc = [
    ...body.sections.map(({ id, title }) => ({ id, title })),
    { id: "guide-faq", title: "Частые вопросы" },
    { id: "guide-sources", title: "Источники" },
    { id: "guide-analysis", title: "Расшифровать анализы" },
  ];

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-8 text-left sm:px-6 lg:pb-12">
      <ArticleBreadcrumbs title={guide.title} group={guide.group} />
      <div className="grid min-w-0 grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-10">
        <div className="min-w-0">
          <article className={(guide.slug === "sindrom-zhilbera" || guide.slug === "biohimicheskiy-analiz-krovi" || guide.slug === "podgotovka-k-biohimicheskomu-analizu-krovi") ? "min-w-0 wrap-anywhere [&_:is(h1,h2,h3)]:text-cyan-900 dark:[&_:is(h1,h2,h3)]:text-cyan-200" : "min-w-0"}>
            <header className="mb-8 space-y-4 border-b border-cyan-800/15 pb-6">
              <h1 className="text-3xl font-medium leading-tight sm:text-4xl">
                {guide.title}
              </h1>
              {body.intro.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
              {body.analysisLink && (
                <div className="space-y-2 rounded-xl bg-cyan-50 p-4 dark:bg-cyan-950">
                  <a
                    className="inline-block font-semibold text-cyan-800 bg-underline-hover dark:text-cyan-200"
                    href="#guide-analysis"
                  >
                    {body.analysisLink.label}
                  </a>
                  <p>{body.analysisLink.note}</p>
                </div>
              )}
              {body.image && (
                <img
                  src={`${body.image.base}-1200.webp`}
                  srcSet={`${body.image.base}-600.webp 600w, ${body.image.base}-1200.webp 1200w`}
                  sizes="(min-width: 1280px) 872px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                  width="1200"
                  height="800"
                  fetchPriority="high"
                  className="w-full rounded-2xl"
                  alt={body.image.alt}
                />
              )}
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Обновлено:{" "}
                <time dateTime={guide.updated}>
                  {new Intl.DateTimeFormat("ru-RU", {
                    dateStyle: "long",
                    timeZone: "UTC",
                  }).format(new Date(`${guide.updated}T12:00:00Z`))}
                </time>
              </p>
            </header>
            <div className="space-y-8 text-base leading-relaxed [&_p]:indent-0">
              {body.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-title`}
                  className="scroll-mt-28 space-y-4"
                >
                  <h2
                    id={`${section.id}-title`}
                    className="text-2xl font-medium"
                  >
                    {section.title}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>
                      {linkedParagraph(paragraph, section.links)}
                    </p>
                  ))}
                  {section.image && (
                    <figure>
                      <img
                        src={`${section.image.base}-1200.webp`}
                        srcSet={`${section.image.base}-600.webp 600w, ${section.image.base}-1200.webp 1200w`}
                        sizes="(min-width: 1280px) 872px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                        width="1200"
                        height="800"
                        className="w-full rounded-2xl"
                        alt={section.image.alt}
                      />
                      <figcaption className="mt-2 text-sm">{section.image.caption}</figcaption>
                    </figure>
                  )}
                  {section.closing && <p>{section.closing}</p>}
                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-6">
                      {section.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {section.table && (
                    <div role="region" aria-label={section.title} tabIndex={0} className={section.table.symbols
                      ? "min-w-0 max-w-full rounded-xl border border-cyan-800/20"
                      : "max-w-full overflow-x-auto rounded-xl border border-cyan-800/20 focus-visible:outline-2 focus-visible:outline-cyan-800"}>
                      <table className={section.table.symbols
                          ? "guide-comparison w-full text-left text-sm"
                          : "w-full text-left text-sm sm:text-base"}>
                        <caption className="sr-only">{section.title}</caption>
                        <thead className="bg-cyan-50 text-gray-900 dark:bg-gray-800 dark:text-gray-100">
                          <tr>
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                scope="col"
                                className={section.table?.headers.length === 2 ? "p-3 align-top" : "min-w-36 p-3 align-top"}
                              >
                                {indicatorLink(section, header)}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, rowIndex) => (
                            <tr
                              key={row[0]}
                              className="border-t border-cyan-800/15"
                            >
                              {row.map((cell, index) =>
                                index === 0 ? (
                                  <th
                                    key={index}
                                    scope="row"
                                    className="p-3 align-top font-medium"
                                  >
                                    {indicatorLink(section, cell)}
                                  </th>
                                ) : (
                                  <td key={index} className="p-3 align-top">
                                    {section.table?.symbols && (
                                      <div className="mb-1 font-semibold">
                                        <span className="guide-marker">{indicatorLink(section, section.table.headers[index])}</span>
                                        <span className="text-lg text-cyan-800 dark:text-cyan-200">
                                          {section.table.symbols[rowIndex][index - 1]}
                                        </span>
                                      </div>
                                    )}
                                    {cell}
                                  </td>
                                ),
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {section.afterTable && <p>{section.afterTable}</p>}
                  {section.timeline && (
                    <figure className="rounded-xl bg-cyan-50 p-4 text-cyan-950">
                      <figcaption className="mb-4 font-semibold">Пример для перерыва в 12 часов</figcaption>
                      <ol className="grid gap-3 md:grid-cols-5">
                        {section.timeline.map(([time, note]) => (
                          <li key={time} className="border-l-4 border-cyan-600 pl-3 md:border-t-4 md:border-l-0 md:pt-2 md:pl-0">
                            <strong className="block text-cyan-900">{time}</strong>{note}
                          </li>
                        ))}
                      </ol>
                    </figure>
                  )}
                  {section.checklist && (
                    <fieldset className="space-y-2 rounded-xl border border-cyan-600 p-4">
                      <legend className="px-2 font-semibold">Что уже готово</legend>
                      {section.checklist.map((item) => (
                        <label key={item} className="flex cursor-pointer items-start gap-3 py-1">
                          <input type="checkbox" className="mt-1 size-5 shrink-0 accent-cyan-800" />
                          {item}
                        </label>
                      ))}
                    </fieldset>
                  )}
                  {section.sourceIds && (
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Источники:{" "}
                      {section.sourceIds.map((id, index) => (
                        <span key={id}>
                          {index > 0 && "; "}
                          <a
                            className={linkClass}
                            href={sources[id].url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {sources[id].name}
                          </a>
                        </span>
                      ))}
                    </p>
                  )}
                </section>
              ))}
              <section
                id="guide-faq"
                aria-labelledby="guide-faq-title"
                className="scroll-mt-28 space-y-4"
              >
                <h2 id="guide-faq-title" className="text-2xl font-medium">
                  Частые вопросы
                </h2>
                {body.faq.map((item) => (
                  <details
                    key={item.question}
                    className="rounded-xl border border-cyan-800/20 p-4"
                  >
                    <summary className="cursor-pointer font-medium">
                      {item.question}
                    </summary>
                    <p className="mt-3">{item.answer}</p>
                  </details>
                ))}
              </section>
              <section
                id="guide-sources"
                aria-labelledby="guide-sources-title"
                className="scroll-mt-28 space-y-4"
              >
                <h2 id="guide-sources-title" className="text-2xl font-medium">
                  Источники и материалы
                </h2>
                <ul className="list-disc space-y-2 pl-6">
                  {body.sourceIds.map((id) => (
                    <li key={id}>
                      <a
                        className={linkClass}
                        href={sources[id].url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {sources[id].name}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Справочный материал помогает понять бланк и подготовить
                  вопросы врачу. Он не является диагнозом или индивидуальным
                  назначением.
                </p>
              </section>
            </div>
          </article>
          <section
            id="guide-analysis"
            aria-labelledby="guide-analysis-title"
            className="mt-10 scroll-mt-28 pb-6"
          >
            <h2 id="guide-analysis-title" className="mb-3 text-2xl font-medium">
              Расшифруйте свои анализы
            </h2>
            <p className="mb-5 text-gray-600 dark:text-gray-300">
              Загрузите PDF или введите показатели вручную. Укажите пол и
              возраст на момент сдачи анализа.
            </p>
            <GuideAnalysisForm key={guide.slug} />
          </section>
        </div>
        <aside
          aria-label="Содержание статьи"
          className="order-first min-w-0 xl:sticky xl:top-28 xl:order-last xl:self-start"
        >
          <nav className="rounded-2xl border border-cyan-800/20 bg-cyan-50 p-5 dark:bg-gray-800">
            <h2 className="mb-3 text-lg font-medium">Содержание</h2>
            <ul className="space-y-3">
              {toc.map((item) => (
                <li key={item.id}>
                  <a className={linkClass} href={`#${item.id}`}>
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
      <nav
        aria-label="Связанные показатели и материалы"
        className="mt-10 border-t border-cyan-800/15 pt-6"
      >
        <h2 className="mb-4 text-2xl">Читайте также</h2>
        <ul className="flex flex-wrap gap-3">
          {body.related.map((item) => (
            <li key={item.path}>
              <Link
                className={`${linkClass} inline-flex min-h-6`}
                to={item.path}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Другие статьи" className="mt-8">
        <h2 className="mb-4 text-2xl">Другие статьи</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {guideArticles
            .filter((item) => item.slug !== guide.slug)
            .map((item) => (
              <Link
                key={item.slug}
                to={guidePath(item.slug)}
                className="rounded-xl border border-cyan-800/20 bg-linear-to-br from-sky-100 to-white p-4 text-gray-900 hover:shadow-md"
              >
                {item.title}
              </Link>
            ))}
        </div>
      </nav>
    </main>
  );
}
