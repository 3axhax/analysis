import { BiochemistryPreparationLink } from "../articles/BiochemistryPreparationLink";
import { AnalysisIntro } from "../articles/AnalysisIntro";
import { LipoproteinFlow } from "./LipoproteinFlow";
import { LipidIllustration } from "@pages/articles/LipidIllustration";
import { Link } from "react-router-dom";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { pointPath } from "@shared/catalog/article-routes.mjs";
import articleSeo from "@shared/config/article-seo.json";

const sections = {
  "profile-markers": "Что входит в липидограмму",
  "extra-markers": "Какие ещё показатели встречаются в липидограмме?",
  "profile-example": "Как прочитать липидограмму на примере",
  "elevated-lipids": "Что делать, если повышены и холестерин, и триглицериды",
  "risk-factors": "Что ещё влияет на риск атеросклероза?",
  preparation: "Нужно ли сдавать липидограмму натощак?",
  sources: "Источники",
};

const markers: Record<string, [string, string, string]> = {
  cholesterol: [
    "CHOL (общий холестерин)",
    "Показывает, сколько холестерина в крови во всех фракциях вместе. Организм сам вырабатывает большую его часть. Холестерин входит в состав клеточных мембран и нужен для синтеза гормонов и желчных кислот.",
    "Ориентир для здоровых взрослых — ниже 5 ммоль/л.",
  ],
  "ldl-cholesterol": [
    "ЛПНП (липопротеины низкой плотности)",
    "Переносят холестерин к тканям. Если холестерина ЛПНП в крови много, он может накапливаться в стенках артерий. Одна из возможных причин повышения — снижение функции щитовидной железы.",
    "При низком сердечно-сосудистом риске ориентир — ниже 3,0 ммоль/л. При более высоком риске цель ниже.",
  ],
  "hdl-cholesterol": [
    "ЛПВП (липопротеины высокой плотности)",
    "Переносят часть холестерина из тканей обратно в печень. Низкий уровень холестерина ЛПВП встречается при метаболическом синдроме и жировой болезни печени.",
    "Для здоровых женщин ориентир — выше 1,2 ммоль/л, для мужчин — выше 1,0 ммоль/л.",
  ],
  triglycerides: [
    "ТГ (триглицериды)",
    "Если с пищей поступает больше энергии, чем организм расходует, он запасает её в виде триглицеридов. Их уровень может повышаться при сниженной чувствительности тканей к инсулину.",
    "Для взрослых натощак ориентир — ниже 1,7 ммоль/л, после еды — ниже 2,0 ммоль/л.",
  ],
};

export function LipidProfileArticle({
  heading,
  points,
}: {
  heading: string;
  points: ArticlePoint[];
}) {
  return (
    <article className="mx-auto grid max-w-7xl grid-cols-1 gap-y-5 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-x-8 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-x-10 text-left leading-7 wrap-break-word [&_:is(h1,h2,h3,h4)]:text-cyan-900 dark:[&_:is(h1,h2,h3,h4)]:text-cyan-200 [&_h3_a]:text-inherit [&_h2]:text-2xl [&_h2]:font-medium [&_a]:text-cyan-800 dark:[&_a]:text-cyan-200">
      <div className="min-w-0 space-y-5">
        <h1 className="text-3xl lg:text-4xl">{heading}</h1>
        <AnalysisIntro image={<LipidIllustration kind="profile" />}>
          <p>
            Липидограмма, или липидный профиль, показывает, сколько в крови
            холестерина и триглицеридов и как холестерин распределён между
            разными частицами. Если в бланке есть только общий холестерин, по
            нему одному нельзя оценить риск атеросклероза.
          </p>
          <a
            className="inline-block lg:mt-4 bg-underline-hover"
            href="#group-analysis"
          >
            Перейти к расшифровке своих анализов
          </a>
        </AnalysisIntro>
      </div>
      <nav
        aria-label="Содержание статьи"
        className="min-w-0 rounded-xl border border-cyan-800/20 p-4 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto"
      >
        <p className="mb-2 text-lg font-medium">Содержание</p>
        <ol className="list-decimal space-y-2 pl-5">
          {Object.entries(sections).map(([id, title]) => (
            <li key={id}>
              <a href={"#" + id} className="bg-underline-hover">
                {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="min-w-0 space-y-5">
        <h2 className="scroll-mt-28" id="profile-markers">
          {sections["profile-markers"]}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {points.map((point) => {
            const [name, text, guide] = markers[point.alias] ?? [
              point.name,
              point.hint,
            ];
            return (
              <div
                key={point.id}
                className="flex min-w-0 flex-col rounded-xl border border-cyan-700/30 p-4"
              >
                <h3 className="mb-2 font-medium">
                  <Link
                    className="bg-underline-hover"
                    to={pointPath(point.alias)}
                  >
                    {name}
                  </Link>
                </h3>
                <p className="grow">{text}</p>
                {guide && (
                  <p className="mt-3 border-t border-cyan-700/20 pt-3 font-medium">
                    {guide}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <p>
          Если триглицериды повышены, а холестерин ЛПВП снижен, врач может
          дополнительно оценить состояние печени. Для этого используют анализы
          на{" "}
          <Link
            className="bg-underline-hover"
            to={pointPath("alanine-aminotransferase")}
          >
            АЛТ (аланинаминотрансферазу)
          </Link>{" "}
          и{" "}
          <Link
            className="bg-underline-hover"
            to={pointPath("aspartate-aminotransferase")}
          >
            АСТ (аспартатаминотрансферазу)
          </Link>
          .
        </p>
        <h2 className="scroll-mt-28" id="extra-markers">
          {sections["extra-markers"]}
        </h2>
        <p>
          В расширенном бланке могут быть ещё две строки. ЛПОНП (липопротеины
          очень низкой плотности) и ЛППП (липопротеины промежуточной плотности)
          связаны между собой.
        </p>
        <LipoproteinFlow />
        <p>
          <strong>Холестерин не-ЛПВП</strong> включает холестерин всех трёх
          групп на схеме и других частиц, кроме ЛПВП. Ниже покажем, как
          рассчитать его по двум строкам бланка.
        </p>
        <p>
          <strong>КА (коэффициент атерогенности)</strong> — отношение
          холестерина не-ЛПВП к холестерину ЛПВП. Это число без единиц
          измерения. По нему одному нельзя определить вероятность инфаркта.
        </p>
        <h2 className="scroll-mt-28" id="profile-example">
          {sections["profile-example"]}
        </h2>
        <figure className="rounded-2xl border border-cyan-200 bg-cyan-50/50 p-4 leading-snug text-slate-900 sm:p-6 dark:border-cyan-800 dark:bg-slate-900 dark:text-slate-100">
          <figcaption className="mb-5 text-sm text-slate-600 dark:text-slate-300">
            Пример анализа взрослого натощак · Все значения в ммоль/л
          </figcaption>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 font-medium">
            <span>Общий холестерин</span>
            <strong className="text-2xl">5,6</strong>
          </div>
          <div
            aria-hidden="true"
            className="mt-3 grid grid-cols-[12fr_34fr_10fr] overflow-hidden rounded-lg text-center text-sm font-semibold leading-10 sm:text-base"
          >
            <span className="bg-teal-700 text-white">1,2</span>
            <span className="bg-cyan-900 text-white">3,4</span>
            <span className="bg-sky-200 text-slate-900">1,0</span>
          </div>
          <ul className="my-4 space-y-2 text-sm sm:text-base">
            {[
              ["bg-teal-700", "Холестерин ЛПВП", "1,2"],
              ["bg-cyan-900", "Холестерин ЛПНП", "3,4"],
              ["bg-sky-200", "Холестерин других частиц", "1,0"],
            ].map(([color, label, value]) => (
              <li key={label} className="flex items-baseline gap-2">
                <span
                  aria-hidden="true"
                  className={`size-3 shrink-0 rounded-sm ${color}`}
                />
                <span>{label}</span>
                <strong className="ml-auto">{value}</strong>
              </li>
            ))}
          </ul>
          <div className="rounded-xl bg-cyan-100 p-3 text-cyan-950 sm:p-4">
            <p className="font-medium">Холестерин не-ЛПВП</p>
            <p className="my-1 text-xl">
              5,6 − 1,2 = <strong>4,4</strong>
            </p>
            <p className="text-sm">
              В эту сумму входят холестерин ЛПНП (3,4) и холестерин других
              частиц (1,0).
            </p>
          </div>
          <div className="mt-4 border-t border-cyan-200 pt-4 dark:border-cyan-800">
            <p className="font-medium">Триглицериды — 2,2</p>
            <p className="mt-1 text-sm">
              Оцениваем отдельно. В сумму холестерина они не входят.
            </p>
          </div>
        </figure>
        <ol className="list-decimal space-y-3 pl-5">
          <li>
            <strong>Посмотрите на холестерин ЛПНП.</strong> Значение 3,4 ммоль/л
            выше ориентира даже для взрослых с низким сердечно-сосудистым
            риском. Чтобы определить личную цель, врач учитывает возраст,
            давление, курение, диабет и перенесённые сосудистые заболевания.
          </li>
          <li>
            <strong>Вычтите холестерин ЛПВП из общего.</strong> Получится
            холестерин не-ЛПВП — 5,6 − 1,2 = 4,4 ммоль/л. Сюда входят холестерин
            ЛПНП и холестерин других частиц, участвующих в образовании бляшек.
          </li>
          <li>
            <strong>Отдельно оцените триглицериды.</strong> Результат 2,2
            ммоль/л выше ориентира натощак 1,7 ммоль/л. Прибавлять триглицериды
            к холестерину не нужно. Это разные вещества.
          </li>
        </ol>
        <h2 className="scroll-mt-28" id="elevated-lipids">
          {sections["elevated-lipids"]}
        </h2>
        <p>
          В нашем примере повышены оба показателя. Вспомните, какие лекарства вы
          принимаете, и найдите предыдущие анализы. Врач может уточнить, как
          работает щитовидная железа, проверить{" "}
          <Link className="bg-underline-hover" to={pointPath("glucose")}>
            глюкозу крови
          </Link>{" "}
          и оценить состояние печени. По одной липидограмме установить причину
          нельзя.
        </p>
        <h2 className="scroll-mt-28" id="risk-factors">
          {sections["risk-factors"]}
        </h2>
        <p>
          Даже при одинаковой липидограмме риск может различаться. На приёме
          пригодятся записи артериального давления, сведения о курении и
          диабете. Если у родителей, братьев или сестёр был инфаркт или инсульт,
          уточните, в каком возрасте это произошло.
        </p>
        <h2 className="scroll-mt-28" id="preparation">
          {sections["preparation"]}
        </h2>
        <p>
          Для первичной оценки часто можно сдать кровь после обычной еды. Если
          раньше триглицериды были высокими, врач может попросить повторить
          анализ натощак. Заранее уточните в лаборатории продолжительность
          перерыва в еде. Сообщите врачу, когда вы ели и принимали лекарства.{" "}
          <BiochemistryPreparationLink>
            Как подготовиться, если вместе с липидограммой назначили другие анализы
          </BiochemistryPreparationLink>
        </p>
        <h2 className="scroll-mt-28" id="sources">
          {sections["sources"]}
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <a
              className="bg-underline-hover"
              href="https://www.ncbi.nlm.nih.gov/books/NBK305896/"
            >
              Endotext — состав и обмен липопротеинов
            </a>
          </li>
          <li>
            <a
              className="bg-underline-hover"
              href="https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash/diagnosis"
            >
              NIDDK — анализы при подозрении на жировую болезнь печени
            </a>
          </li>
          <li>
            <a
              className="bg-underline-hover"
              href="https://academic.oup.com/eurheartj/article/41/1/111/5556353"
            >
              Европейские рекомендации по оценке риска и целевым уровням липидов
            </a>
          </li>
          <li>
            <a
              className="bg-underline-hover"
              href="https://pubmed.ncbi.nlm.nih.gov/27235445/"
            >
              Европейский консенсус о сдаче липидограммы натощак и после еды
            </a>
          </li>
          <li>
            <a
              className="bg-underline-hover"
              href="https://www.nhs.uk/conditions/high-cholesterol/cholesterol-levels/"
            >
              NHS — как читать результаты анализа на холестерин
            </a>
          </li>
        </ul>
        <p>
          Обновлено{" "}
          <time dateTime={articleSeo["/analizy/lipidnyy-obmen"].updated}>
            23 декабря 2026 года
          </time>
        </p>
      </div>
    </article>
  );
}
