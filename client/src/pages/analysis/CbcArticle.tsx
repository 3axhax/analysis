import "./CbcArticle.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArticleReferences } from "@pages/articles/ArticleReferences";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import {
  guideArticles,
  guidePath,
  pointPath,
} from "@shared/catalog/article-routes.mjs";
import { sources } from "@shared/config/guide-content.json";

const codes: Record<string, string> = {
  hemoglobin: "HGB",
  erythrocyte: "RBC",
  hematocrit: "HCT",
  platelets: "PLT",
  leukocytes: "WBC",
  reticulocytes: "RET",
  esr: "ESR",
  "neutrophil-count": "NEU#",
  "neutrophil-percentage": "NEU%",
  "lymphocyte-count": "LYM#",
  "lymphocyte-percentage": "LYM%",
  "monocyte-count": "MON#",
  "monocyte-percentage": "MON%",
  "eosinophil-count": "EOS#",
  "eosinophil-percentage": "EOS%",
  "basophil-count": "BASO#",
  "basophil-percentage": "BAS%",
};

const links = [
  ["cbc-points", "Обозначения"],
  ["cbc-ranges", "Нормы по возрасту"],
  ["cbc-formula", "Лейкоформула"],
  ["cbc-preparation", "Подготовка к ОАК"],
  ["cbc-questions", "Частые вопросы"],
  ["cbc-guides-title", "Статьи и источники"],
];
const linkStyle =
  "text-cyan-800 underline underline-offset-4 hover:decoration-2 dark:text-cyan-200";

function Directory({ points }: { points: ArticlePoint[] }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase().replace(/ё/g, "е");
  const rows = points
    .map((point) => ({
      point,
      code: codes[point.alias] ?? point.alias.toUpperCase(),
    }))
    .filter(({ point, code }) =>
      [point.name, code, point.alias === "hemoglobin" ? "Hb" : ""].some(
        (value) => value.toLowerCase().replace(/ё/g, "е").includes(term),
      ),
    );
  return (
    <section id="cbc-points">
      <h2>Показатели ОАК и их обозначения</h2>
      <p>
        В справочнике собраны и дополнительные исследования. Состав вашего
        анализа зависит от назначения. Нажмите на название, чтобы прочитать о
        показателе подробнее.
      </p>
      <input
        type="search"
        aria-label="Поиск показателя ОАК"
        placeholder="Например, WBC или лейкоциты"
        className="w-full rounded-xl border border-slate-400 bg-transparent px-4 py-3 focus:outline-cyan-600"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p role="status" className="text-sm">
        {rows.length
          ? `Найдено ${rows.length} из ${points.length}`
          : "Совпадений нет. Попробуйте часть названия или очистите поиск."}
      </p>
      {rows.length > 0 && (
        <div
          className="max-h-[28rem] overflow-auto rounded-xl border border-slate-300 dark:border-slate-600"
          tabIndex={0}
          role="region"
          aria-label="Справочник ОАК"
        >
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="sticky top-0 bg-cyan-900 text-white">
              <tr>
                <th scope="col" className="p-3">
                  Код
                </th>
                <th scope="col" className="p-3">
                  Показатель
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ point, code }) => (
                <tr
                  key={point.id}
                  className="border-t border-slate-200 dark:border-slate-700"
                >
                  <th scope="row" className="p-3 align-top font-mono">
                    {code}
                  </th>
                  <td className="p-3">
                    <Link to={pointPath(point.alias)} className={linkStyle}>
                      {point.name.replace(/ \([A-ZА-Я%#-]+\)$/, "")}
                    </Link>
                    {point.hint && (
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                        {point.hint}
                      </p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export function CbcArticle({
  heading,
  points,
}: {
  heading: string;
  points: ArticlePoint[];
}) {
  const [alias, setAlias] = useState("leukocytes");
  const current = points.find((point) => point.alias === alias) ?? points[0];
  return (
    <article className="text-left leading-7">
      <header className="grid items-center overflow-hidden rounded-3xl bg-cyan-950 text-white md:grid-cols-[3fr_2fr]">
        <div className="p-6 sm:p-8">
          <p className="mb-4 text-sm font-medium tracking-widest text-cyan-200">
            СПРАВОЧНИК АНАЛИЗОВ
          </p>
          <h1 className="max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">
            {heading}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-cyan-50">
            В общем анализе крови начните с трёх строк —{" "}
            <Link className="underline" to={pointPath("hemoglobin")}>
              HGB
            </Link>{" "}
            (концентрация гемоглобина),{" "}
            <Link className="underline" to={pointPath("leukocytes")}>
              WBC
            </Link>{" "}
            (общее число лейкоцитов) и{" "}
            <Link className="underline" to={pointPath("platelets")}>
              PLT
            </Link>{" "}
            (число тромбоцитов).
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href="#group-analysis"
              className="rounded-xl bg-cyan-100 px-5 py-3 font-semibold text-cyan-950 hover:bg-white"
            >
              Расшифровать свой анализ
            </a>
            <a href="#cbc-points" className="underline underline-offset-4">
              Найти показатель
            </a>
          </div>
        </div>
        <picture className="hidden md:block">
          <source
            media="(min-width: 48rem)"
            srcSet="/images/cbc/cover-600.webp 600w, /images/cbc/cover-1200.webp 1200w"
            sizes="(min-width: 1024px) 390px, 40vw"
          />
          <img
            src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
            width="1200"
            height="800"
            fetchPriority="high"
            className="h-full w-full object-cover"
            alt="Эритроциты, лейкоцит с сегментированным ядром и тромбоциты в кровотоке"
          />
        </picture>
      </header>
      <div className="mt-9 grid items-start gap-8 lg:grid-cols-[12rem_minmax(0,1fr)]">
        <nav aria-label="Содержание статьи" className="lg:sticky lg:top-28">
          <p className="mb-3 font-semibold">Содержание</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 border-l-2 border-cyan-600 pl-4 lg:flex-col">
            {links.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-cyan-800 hover:underline dark:text-cyan-200"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
        <div className="min-w-0 space-y-10 [&_section]:scroll-mt-28 [&_section]:space-y-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h3]:font-semibold">
          <Directory points={points} />
          {current && (
            <section id="cbc-ranges">
              <h2>Нормы ОАК у взрослых и детей</h2>
              <p>
                Для детского анализа выберите интервал, который соответствует
                возрасту ребёнка на день сдачи крови. У взрослых для некоторых
                показателей границы зависят от пола. Если диапазоны здесь и в
                бланке различаются, ориентируйтесь на бланк — лаборатории могут
                использовать разные методы.
              </p>
              <label className="block font-medium">
                Показатель
                <select
                  className="mt-2 block w-full min-w-0 rounded-lg border border-slate-400 bg-white p-3 dark:bg-gray-900"
                  value={current.alias}
                  onChange={(event) => setAlias(event.target.value)}
                >
                  {points.map((point) => (
                    <option key={point.id} value={point.alias}>
                      {point.name}
                    </option>
                  ))}
                </select>
              </label>
              <ArticleReferences key={current.id} point={current} />
            </section>
          )}
          <section id="cbc-formula">
            <h2>Лейкоцитарная формула — доля и абсолютное число клеток</h2>
            <p>
              В формуле лейкоциты разделены на пять групп — нейтрофилы,
              лимфоциты, моноциты, эозинофилы и базофилы. Для каждой группы
              лаборатория может указать долю в процентах и абсолютное число
              клеток в единице объёма крови.
            </p>
            <figure>
              <img
                src="/images/cbc/leukocytes-1000.webp"
                srcSet="/images/cbc/leukocytes-600.webp 600w, /images/cbc/leukocytes-1000.webp 1000w"
                sizes="(min-width: 768px) 750px, 100vw"
                width="1000"
                height="667"
                loading="lazy"
                className="w-full rounded-2xl"
                alt="Пять видов лейкоцитов с разной формой ядра и зернистостью цитоплазмы"
              />
              <figcaption className="mt-2 text-sm">
                Верхний ряд слева направо — нейтрофил, лимфоцит и моноцит.
                Нижний ряд — эозинофил и базофил. Цвета и размеры условные.
              </figcaption>
            </figure>
            <div className="rounded-xl border-l-4 border-cyan-600 bg-slate-50 p-5 dark:bg-slate-800">
              <h3>Пример расчёта</h3>
              <p className="mt-2">
                Допустим, нейтрофилы составляют 50% всех лейкоцитов. При общем
                числе лейкоцитов 6 × 10⁹/л их абсолютное число составит 3 ×
                10⁹/л. При 10 × 10⁹/л с той же долей нейтрофилов получится 5 ×
                10⁹/л.
              </p>
            </div>
            <figure>
              <img
                src="/images/cbc/counts.svg"
                width="480"
                height="296"
                loading="lazy"
                className="w-full rounded-2xl"
                alt="Нейтрофилы составляют три из шести или пять из десяти условных долей."
              />
              <figcaption className="mt-2 text-sm">
                Каждый кружок соответствует 1 × 10⁹ клеток на литр.
              </figcaption>
            </figure>
            <p>
              Сопоставьте{" "}
              <Link
                className={linkStyle}
                to={pointPath("neutrophil-percentage")}
              >
                NEU%
              </Link>{" "}
              (доля нейтрофилов) и{" "}
              <Link className={linkStyle} to={pointPath("neutrophil-count")}>
                NEU#
              </Link>{" "}
              (абсолютное число нейтрофилов). Так же проверьте{" "}
              <Link
                className={linkStyle}
                to={pointPath("lymphocyte-percentage")}
              >
                LYM%
              </Link>{" "}
              (доля лимфоцитов) и{" "}
              <Link className={linkStyle} to={pointPath("lymphocyte-count")}>
                LYM#
              </Link>{" "}
              (абсолютное число лимфоцитов). Для каждой строки используйте её
              референсный интервал.
            </p>
          </section>
          <section id="cbc-preparation">
            <h2>Как подготовиться к сдаче общего анализа крови</h2>
            <h3>Нужно ли сдавать ОАК натощак?</h3>
            <p>
              Если назначен только ОАК, сдавать кровь натощак обычно не
              требуется. Если одновременно назначены другие исследования,
              уточните правила подготовки у врача или в лаборатории.
            </p>
            <h3>Если нужна более строгая подготовка</h3>
            <ol className="space-y-4 rounded-2xl bg-cyan-50 p-5 dark:bg-cyan-950">
              <li>
                <strong>За 1–2 дня</strong> исключить алкоголь, в идеале — за 72
                часа.
              </li>
              <li>
                <strong>За 24 часа</strong> исключить тепловые процедуры (баню и
                сауну) и физические нагрузки.
              </li>
              <li>
                <strong>Накануне</strong> воздержаться от жирной и жареной пищи,
                в идеале — в течение 2–3 дней. Ужин должен быть лёгким и ранним,
                без кофе и крепкого чая.
              </li>
              <li>
                <strong>Если назначена сдача натощак,</strong> обычно
                рекомендован перерыв 8–12 часов после последнего приёма пищи.
                После ужина исключить еду, сок, чай и кофе.
              </li>
              <li>
                <strong>Не менее чем за час</strong> до сдачи крови воздержаться
                от курения.
              </li>
              <li>
                <strong>Утром за 40–60 минут</strong> до анализа выпить 1–2
                стакана простой негазированной воды, если врач не ограничил
                приём жидкости.
              </li>
              <li>
                <strong>Перед сдачей крови</strong> избегать физического
                напряжения (бега, подъёма по лестнице) и эмоционального
                возбуждения. Перед кабинетом отдохнуть 10–15 минут.
              </li>
            </ol>
            <h3>Процедуры и лекарства</h3>
            <p>
              Сообщите врачу, какие препараты вы принимаете. Уточните, нужно ли
              сдать кровь до рентгена, уколов, массажа или приёма лекарств.
            </p>
            <p>
              Обсудите с врачом, нужно ли сдать кровь до начала приёма
              препаратов или выждать 10–14 дней после их отмены. Этот срок не
              универсален. Не отменяйте лекарства, не меняйте время их приёма и
              не откладывайте назначенный анализ самостоятельно.
            </p>
            <h3>Если сдаёте ОАК повторно</h3>
            <p>
              Желательно сдавать анализ в одно и то же время суток и в одной и
              той же лаборатории.
            </p>
          </section>
          <section id="cbc-questions">
            <h2>Частые вопросы</h2>
            <h3>Почему в бланке нет СОЭ?</h3>
            <p>
              Скорость оседания эритроцитов измеряют отдельно. Проверьте, входит
              ли СОЭ в заказ. Повышенная СОЭ может сопровождать воспаление, но
              по ней нельзя определить его причину.
            </p>
            <h3>Что делать, если один показатель выше нормы?</h3>
            <p>
              Проверьте единицы и возрастную группу. Если сохранились предыдущие
              результаты из той же лаборатории, возьмите их на приём. Врач
              оценит изменения вместе с жалобами и другими показателями.
              Расшифровка на сайте носит справочный характер и не заменяет
              консультацию врача.
            </p>
          </section>
          <section id="cbc-guides-title">
            <h2>Статьи об общем анализе крови</h2>
            <ul className="space-y-3">
              {guideArticles.map((guide) => (
                <li key={guide.slug}>
                  <Link className={linkStyle} to={guidePath(guide.slug)}>
                    {guide.title}
                  </Link>
                </li>
              ))}
            </ul>
            <h3>Источники</h3>
            <ul className="space-y-2 text-sm">
              {[
                sources.cbc,
                sources.fasting,
                {
                  name: "American Society of Hematology — Blood Basics",
                  url: "https://www.hematology.org/education/patients/blood-basics",
                },
                sources.differential,
                sources.results,
                {
                  name: "MedlinePlus — Red Blood Cell Indices",
                  url: "https://medlineplus.gov/lab-tests/red-blood-cell-rbc-indices/",
                },
                {
                  name: "MedlinePlus — Erythrocyte Sedimentation Rate",
                  url: "https://medlineplus.gov/lab-tests/erythrocyte-sedimentation-rate-esr/",
                },
              ].map((source) => (
                <li key={source.url}>
                  <a href={source.url} className={linkStyle}>
                    {source.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
