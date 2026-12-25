import { AnalysisIntro } from "../articles/AnalysisIntro";
import { Link } from "react-router-dom";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { guidePath, pointPath } from "@shared/catalog/article-routes.mjs";
import articleSeo from "@shared/config/article-seo.json";
import { isLiverTest, liverTests, liverLink } from "../articles/liver-data";
import { LiverImage, LiverSources, TestLink } from "../articles/LiverGuide";

const sections = {
  panel: "Какие анализы показывают состояние печени",
  markers: "Маркеры повреждения печени",
  patterns: "Как читать сочетания показателей",
  example: "Пример расшифровки АЛТ и АСТ",
  pigment: "Как связаны общий, прямой и непрямой билирубин",
  preparation: "Как подготовиться к сдаче крови",
  help: "Когда обратиться к врачу",
  sources: "Источники и дата обновления",
};
export function LiverArticle({
  heading,
  points,
}: {
  heading: string;
  points: ArticlePoint[];
}) {
  const updated = articleSeo["/analizy/pechen"].updated;
  return (
    <article className="mx-auto grid max-w-7xl grid-cols-1 gap-y-5 text-left leading-7 wrap-anywhere lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-x-8 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-x-10 [&_h2]:scroll-mt-28 [&_h2]:text-2xl [&_h2]:font-medium [&_h3]:text-xl [&_h3]:font-medium [&_:is(h1,h2,h3)]:text-cyan-900 dark:[&_:is(h1,h2,h3)]:text-cyan-200">
      <div className="min-w-0 space-y-5">
        <h1 className="text-3xl lg:text-4xl">{heading}</h1>
        <AnalysisIntro image={<LiverImage />}>
          <p>
            Печёночные пробы — несколько биохимических анализов крови. Одни
            помогают заметить повреждение клеток печени, другие показывают, как
            печень обрабатывает билирубин и выводит его с желчью. Состав набора
            зависит от лаборатории и задачи обследования.
          </p>
          <a
            href="#group-analysis"
            className={liverLink + " inline-block lg:mt-4"}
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
              <a href={"#" + id} className={liverLink}>
                {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="min-w-0 space-y-5">
        <h2 id="panel">{sections.panel}</h2>
        <p>
          Начните с тех строк, которые есть в вашем бланке. В разделе собраны
          основные и дополнительные показатели. Сдавать все девять одновременно
          обычно не требуется.
        </p>
        <ul className="divide-y divide-cyan-800/15 rounded-2xl border border-cyan-800/20 px-4 dark:divide-cyan-100/20">
          {points.map((p) => {
            const entry = isLiverTest(p.alias) ? liverTests[p.alias] : null;
            return (
              <li
                key={p.id}
                className="grid gap-1 py-3 sm:grid-cols-[2fr_3fr] sm:gap-5"
              >
                <div>
                  <Link
                    className={liverLink + " font-medium"}
                    to={pointPath(p.alias)}
                  >
                    {entry?.[0] ?? p.name}
                  </Link>
                </div>
                <p>{entry?.[3] ?? p.hint}</p>
              </li>
            );
          })}
        </ul>
        <h2 id="markers">{sections.markers}</h2>
        <p>
          АЛТ и АСТ помогают выявить повреждение клеток печени. ЩФ и ГГТ
          помогают оценить отток желчи, а альбумин и показатели свёртывания —
          способность печени вырабатывать белки. В таблице приведены возможные
          причины отклонений.
        </p>
        <LiverMarkers />
        <h2 id="patterns">{sections.patterns}</h2>
        <p>
          Если в бланке несколько отметок со стрелкой вверх, посмотрите, какие
          показатели изменились сильнее относительно своих верхних границ.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              high: ["АЛТ", "АСТ"],
              detail:
                "Оба фермента могут выходить в кровь из повреждённых клеток печени. При заметном росте АСТ учитывают и недавнюю нагрузку на мышцы.",
            },
            {
              high: ["ЩФ", "ГГТ"],
              detail:
                "Такое сочетание чаще указывает на источник в печени или желчных путях. Если растёт и прямой билирубин, врач проверит, свободно ли оттекает желчь.",
            },
            {
              high: ["ЩФ"],
              normal: "ГГТ",
              detail:
                "Возможен костный источник фермента. У ребёнка сначала проверьте, подходит ли возрастной интервал на бланке.",
            },
            {
              high: ["Непрямой билирубин"],
              detail:
                "При обычных значениях ферментов врач уточнит, нет ли ускоренного распада эритроцитов или особенностей связывания билирубина при синдроме Жильбера.",
            },
          ].map(({ high, normal, detail }) => (
            <section
              key={high.join("-")}
              className="overflow-hidden rounded-xl border border-cyan-800/20 bg-white shadow-sm dark:border-cyan-700 dark:bg-slate-900"
            >
              <h3 className="bg-cyan-900">
                <span className="flex flex-wrap items-center gap-3 px-4 py-3 text-lg font-semibold text-white">
                  {high.map((name, index) => (
                    <span key={name} className="inline-flex items-center gap-2">
                      {index > 0 && (
                        <span className="mr-1 font-normal text-cyan-200">
                          и
                        </span>
                      )}
                      {name}
                      <span
                        role="img"
                        aria-label="выше нормы"
                        className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-300 text-xl font-bold leading-none text-cyan-950"
                      >
                        ↑
                      </span>
                    </span>
                  ))}
                  {normal && (
                    <span className="rounded-full bg-teal-100 px-3 py-0.5 text-sm font-medium text-teal-950">
                      {normal} в норме
                    </span>
                  )}
                </span>
              </h3>
              <p className="px-4 py-3">{detail}</p>
            </section>
          ))}
        </div>
        <h3>Если одновременно повышен ферритин</h3>
        <p>
          Печень хранит часть запасов железа. Однако{" "}
          <Link className={liverLink} to={pointPath("ferritin")}>
            ферритин
          </Link>{" "}
          может повышаться и при воспалении или болезни печени. Для оценки
          возможной перегрузки железом врач сопоставляет его с{" "}
          <Link className={liverLink} to={pointPath("transferrin-saturation")}>
            насыщением трансферрина железом
          </Link>
          .
        </p>
        <h2 id="example">{sections.example}</h2>
        <p>
          Допустим, у взрослого АЛТ составляет 80 Ед/л, а АСТ — 60 Ед/л. Оба
          показателя в этом примере повышены.
        </p>
        <div className="rounded-2xl bg-cyan-950 p-5 text-white">
          <p className="text-cyan-100">Как рассчитать коэффициент де Ритиса?</p>
          <p className="mt-2 text-xl font-medium">
            АСТ ÷ АЛТ = 60 ÷ 80 ={" "}
            <strong className="text-amber-300">0,75</strong>
          </p>
        </div>
        <p>
          Для расчёта{" "}
          <Link className={liverLink} to={pointPath("de-ritis-ratio")}>
            коэффициента де Ритиса
          </Link>{" "}
          разделите значение АСТ на значение АЛТ из того же анализа. Оба
          результата должны быть в одинаковых единицах.
        </p>
        <h3>Как оценить коэффициент де Ритиса</h3>
        <ul className="grid gap-2 sm:grid-cols-3">
          {[
            ["< 0,91", "Ниже интервала"],
            ["0,91–1,75", "В пределах интервала"],
            ["> 1,75", "Выше интервала"],
          ].map(([range, label]) => (
            <li
              key={range}
              className="flex items-center justify-between gap-2 rounded-xl bg-cyan-50 p-3 sm:flex-col dark:bg-cyan-950"
            >
              <strong className="text-lg text-cyan-900 dark:text-cyan-100">
                {range}
              </strong>
              {label}
            </li>
          ))}
        </ul>
        <p>
          <strong>Как прочитать пример?</strong> Значение 0,75 ниже интервала
          сервиса. В таблице к нему относятся две строки — «меньше 1» и «меньше
          1,5». Условия пересекаются и не указывают на два разных диагноза.
        </p>
        <p>
          В таблице собраны пояснения из справочника сервиса. По одному
          коэффициенту нельзя установить причину изменения ферментов, оценить
          скорость обмена веществ или подтвердить заболевание.
        </p>
        <div className="overflow-hidden rounded-xl border border-cyan-800/20">
          <table
            aria-label="Интерпретация коэффициента де Ритиса"
            className="w-full text-left leading-6"
          >
            <thead className="bg-cyan-900 text-white">
              <tr>
                <th scope="col" className="w-24 p-3 sm:w-40">
                  АСТ / АЛТ
                </th>
                <th scope="col" className="p-3">
                  Что указано в справочнике
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cyan-800/20 align-top">
              {ratioDescriptions.map(([condition, description]) => (
                <tr
                  key={condition}
                  className="even:bg-cyan-50 dark:even:bg-cyan-950"
                >
                  <th scope="row" className="p-2 pt-3 sm:p-4">
                    <span className="inline-block whitespace-nowrap rounded-lg bg-cyan-900 px-2 py-1 text-white">
                      {condition}
                    </span>
                  </th>
                  <td className="p-3 sm:p-4">{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Знак «=» означает точное совпадение, «≥» включает саму границу.
          Например, при 1,7 подходят обе строки — «= 1,7» и «≥ 1,7».
        </p>
        <h2 id="pigment">{sections.pigment}</h2>
        <p>
          Билирубин — желчный пигмент, который образуется при распаде
          гемоглобина. В бланке три строки, потому что лаборатория указывает две
          фракции и их сумму.
        </p>
        <figure>
          <figcaption className="mb-3 font-medium text-cyan-900 dark:text-cyan-200">
            Как билирубин попадает из крови в желчь
          </figcaption>
          <ol className="grid gap-3 sm:grid-cols-3">
            {(
              [
                [
                  "indirect-bilirubin",
                  "В крови",
                  "Альбумин переносит непрямой билирубин к печени.",
                ],
                [
                  "alanine-aminotransferase",
                  "В клетках печени",
                  "Билирубин связывается с глюкуроновой кислотой и становится растворимым в воде.",
                ],
                [
                  "direct-bilirubin",
                  "В желчных путях",
                  "Прямой билирубин с желчью поступает в кишечник.",
                ],
              ] as const
            ).map(([key, title, detail], i) => {
              const [, file, alt] = liverTests[key];
              return (
                <li
                  key={key}
                  className="overflow-hidden rounded-xl border border-cyan-800/20 bg-cyan-50 dark:bg-cyan-950"
                >
                  <img
                    src={`/images/liver/${file}-480.webp`}
                    loading="lazy"
                    width={480}
                    height={270}
                    alt={alt}
                    className="w-full"
                  />
                  <div className="p-3">
                    <strong className="flex items-center gap-2 text-cyan-900 dark:text-cyan-100">
                      <span className="rounded-full bg-cyan-900 px-2.5 text-white">
                        {i + 1}
                      </span>
                      {title}
                    </strong>
                    <p className="mt-2">{detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </figure>
        <div className="overflow-hidden rounded-xl border border-cyan-800/20">
          <table
            aria-labelledby="pigment"
            className="w-full table-fixed text-left leading-6 [&_th]:p-2 [&_td]:p-2 sm:[&_th]:p-4 sm:[&_td]:p-4"
          >
            <thead className="bg-cyan-900 text-white">
              <tr>
                <th scope="col" className="w-[40%] sm:w-1/3">
                  Показатель
                </th>
                <th scope="col">Как понять результат</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cyan-800/20 align-top even:[&_tr]:bg-cyan-50 dark:even:[&_tr]:bg-cyan-950">
              <tr>
                <th scope="row">
                  <TestLink test="bilirubin" />
                </th>
                <td>
                  Сумма двух фракций. Если общий билирубин повышен, посмотрите,
                  за счёт какой фракции он вырос.
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <TestLink test="indirect-bilirubin" />
                </th>
                <td>
                  Не растворяется в воде. Может повышаться при{" "}
                  <Link
                    className={liverLink}
                    to={guidePath("sindrom-zhilbera")}
                  >
                    синдроме Жильбера
                  </Link>
                  , гемолитической анемии и некоторых анемиях, связанных с
                  дефицитом витамина B12.
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <TestLink test="direct-bilirubin" />
                </th>
                <td>
                  Растворяется в воде. Может повышаться при повреждении клеток
                  печени или нарушении оттока желчи, например если камень
                  перекрыл желчный проток.
                </td>
              </tr>
              <tr>
                <th scope="row">Снижение общего билирубина</th>
                <td>
                  Обычно не имеет диагностического значения. Сравнивайте
                  результат с интервалом на бланке лаборатории.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <h2 id="preparation">{sections.preparation}</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Уточните, нужно ли сдавать кровь натощак. Это зависит от набора
            исследований. Если назначен перерыв в еде, соблюдайте указанную
            продолжительность.
          </li>
          <li>
            Расскажите врачу о лекарствах, добавках и употреблении алкоголя. Не
            отменяйте назначенные препараты самостоятельно.
          </li>
          <li>
            Если накануне была тяжёлая тренировка или травма мышц, сообщите об
            этом при обсуждении АСТ и ЛДГ.
          </li>
        </ul>
        <h2 id="help">{sections.help}</h2>
        <p>
          Если кожа или белки глаз впервые пожелтели, обратитесь за медицинской
          помощью сегодня. Обратите внимание, не потемнела ли моча и не стал ли
          стул светлее обычного.
        </p>
        <p>
          Если отклонение нашли случайно и жалоб нет, покажите врачу весь бланк
          и прежние результаты. Даже при нормальной активности ферментов
          некоторые заболевания печени могут протекать без заметных изменений
          анализов.
        </p>
        <h2 id="sources">{sections.sources}</h2>
        <LiverSources
          items={["overview", "enzymes", "gilbert", "iron", "jaundice"]}
        />
        <p className="text-sm">
          Обновлено{" "}
          <time dateTime={updated}>
            {new Intl.DateTimeFormat("ru-RU", {
              dateStyle: "long",
              timeZone: "UTC",
            }).format(new Date(updated))}
          </time>
        </p>
      </div>
    </article>
  );
}

const low = "Обычно не имеет диагностического значения.";
const markers = [
  [
    <TestLink test="alanine-aminotransferase" />,
    "Повреждение клеток печени",
    "Вирусный гепатит, жировая болезнь печени, действие лекарств или токсинов.",
    low,
  ],
  [
    <TestLink test="aspartate-aminotransferase" />,
    "Повреждение печени, сердца или скелетных мышц",
    "Гепатит, цирроз, алкогольное поражение печени, повреждение мышц.",
    low,
  ],
  [
    <TestLink test="alkaline-phosphatase" />,
    "Отток желчи и состояние костной ткани",
    "Застой желчи, камень в желчном протоке, заболевания костей.",
    "Дефицит цинка, гипотиреоз, гипофосфатазия.",
  ],
  [
    <TestLink test="ggtp" />,
    "Состояние печени и желчных путей",
    "Застой желчи, употребление алкоголя, приём некоторых лекарств.",
    low,
  ],
  [
    <TestLink test="bilirubin" />,
    "Суммарное содержание обеих фракций",
    "Гепатит, цирроз, усиленный распад эритроцитов, нарушение оттока желчи.",
    low,
  ],
  [
    <TestLink test="direct-bilirubin" />,
    "Выведение связанного билирубина с желчью",
    "Гепатит, застой желчи, закупорка желчного протока.",
    low,
  ],
  [
    <TestLink test="indirect-bilirubin" />,
    "Образование билирубина и его связывание в печени",
    "Усиленный распад эритроцитов, синдром Жильбера.",
    low,
  ],
  [
    <Link className={liverLink} to={pointPath("total-protein")}>
      Общий белок
    </Link>,
    "Общее содержание белков крови",
    "Обезвоживание, хроническое воспаление.",
    "Цирроз, недостаточное питание, потеря белка через почки.",
  ],
  [
    "Альбумин",
    "Синтез основного белка плазмы в печени",
    "Обезвоживание.",
    "Цирроз, хроническая печёночная недостаточность, нефротический синдром, голодание.",
  ],
  [
    "ПВ (протромбиновое время)",
    "Время образования сгустка крови",
    "ПВ удлиняется при нарушении синтеза факторов свёртывания, дефиците витамина K или приёме варфарина.",
    "Укорочение ПВ оценивают вместе с другими показателями свёртывания.",
  ],
  [
    "МНО (международное нормализованное отношение)",
    "Стандартизированный результат ПВ",
    "Тяжёлое поражение печени, дефицит витамина K, приём варфарина.",
    "При приёме варфарина значение ниже индивидуальной цели может означать недостаточный эффект препарата.",
  ],
  [
    "Холинэстераза (псевдохолинэстераза)",
    "Синтез фермента в печени",
    "Иногда при ожирении и сахарном диабете.",
    "Цирроз, хроническая печёночная недостаточность.",
  ],
  [
    "Желчные кислоты",
    "Выведение желчных кислот с желчью",
    "Застой желчи, нарушение её оттока.",
    low,
  ],
  [
    "Аммиак",
    "Способность печени обезвреживать аммиак",
    "Возможно при тяжёлой печёночной недостаточности.",
    low,
  ],
] as const;

function LiverMarkers() {
  const columns = ["Что оценивают", "↑ Повышение", "↓ Снижение"];
  return (
    <div className="rounded-xl border border-cyan-800/20">
      <table
        aria-labelledby="markers"
        className="block w-full table-fixed text-left leading-6 md:table"
      >
        <thead className="sr-only bg-cyan-900 text-white md:not-sr-only">
          <tr>
            {["Показатель", ...columns].map((label) => (
              <th
                key={label}
                scope="col"
                className="p-3 first:rounded-tl-xl last:rounded-tr-xl"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block divide-y divide-cyan-800/20 md:table-row-group">
          {markers.map(([name, meaning, high, down]) => (
            <tr
              key={meaning}
              className="block align-top even:bg-cyan-50 dark:even:bg-cyan-950 md:table-row"
            >
              <th
                scope="row"
                className="block p-3 font-semibold text-cyan-900 dark:text-cyan-100 md:table-cell"
              >
                {name}
              </th>
              {[meaning, high, down].map((value, i) => (
                <td
                  key={columns[i]}
                  className="block px-3 pb-3 md:table-cell md:pt-3"
                >
                  <span
                    aria-hidden="true"
                    className="block font-medium text-cyan-800 dark:text-cyan-200 md:hidden"
                  >
                    {columns[i]}
                  </span>
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Локальный справочник de-ritis-ratio, описания 187, 191, 192, 190, 188, 189.
// Условия независимы, в том числе при точном совпадении с границей.
const ratioDescriptions = [
  [
    "< 1",
    "При повышенной АСТ в справочнике упомянуты острый вирусный и хронический гепатит, особенно на ранних стадиях, а также холестаз (застой желчи). Отдельно описано восстановление после травмы, гриппа или серьёзной лекарственной нагрузки с усилением синтеза новых клеток.",
  ],
  [
    "= 1",
    "АСТ и АЛТ равны. Указанное в справочнике замедление обмена веществ по этому совпадению определить нельзя.",
  ],
  [
    "< 1,5",
    "Упомянуты анаболизм (синтез веществ в организме) и заболевания печени. В этот диапазон попадает и часть нормальных значений.",
  ],
  [
    "= 1,7",
    "Заболевания сердца и мышечной ткани, преобладание процессов распада веществ (катаболизма), в том числе распада мышечных белков. Значение 1,7 входит в референсный интервал сервиса.",
  ],
  [
    "≥ 1,7",
    "Избыток углеводов и недостаток белка в питании, жировая дистрофия и другие поражения печени, целиакия, отравление. Также упомянуты аутоиммунный гепатит, болезнь Вильсона — Коновалова и нарушения работы сердца.",
  ],
  [
    "≥ 2",
    "В справочнике упомянуты гибель клеток печени и хроническая интоксикация при длительном истощающем паразитозе. Коэффициент не позволяет выявить паразитарную инфекцию или оценить степень повреждения печени.",
  ],
] as const;
