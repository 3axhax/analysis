import type { ArticleCatalog, ArticlePoint } from "@shared/catalog/article-catalog";
import { AltArticleLayout } from "./AltArticleLayout";
import { ArticlePointCheck } from "./ArticlePointCheck";
import { ArticleInterpretations } from "./ArticleInterpretations";

const headingClass = "mb-4 text-2xl font-medium leading-tight";
const linkClass = "text-cyan-800 underline underline-offset-2 dark:text-cyan-200";
const sections = [
  ["esr-about", "Что показывает СОЭ"],
  ["esr-references", "Референсы по полу и возрасту"],
  ["esr-changes", "Что может означать повышение или снижение"],
  ["esr-factors", "Какие факторы влияют на результат"],
  ["esr-doctor", "Когда обсудить результат с врачом"],
  ["esr-sources", "Источники и дата проверки"],
] as const;

export function EsrArticle({ point, catalog }: { point: ArticlePoint; catalog: ArticleCatalog }) {
  const articleSections = [
    ...(point.hasOptimum ? [["esr-check", "Проверка своего значения"]] : []),
    ...sections,
  ];
  const contents = (
      <nav aria-label="Содержание статьи" className="rounded-xl border border-gray-200 p-5 dark:border-gray-700">
        <ol className="list-decimal space-y-2 pl-5">
          {articleSections.map(([id, title]) => <li key={id}><a href={`#${id}`} className="bg-underline-hover text-cyan-800 no-underline dark:text-cyan-200">{title}</a></li>)}
        </ol>
      </nav>
  );
  return (
    <AltArticleLayout point={point} catalog={catalog} inlineCheck sidebar={contents} title="СОЭ в анализе крови: нормы, причины повышения и снижения">
      {point.hasOptimum && <section id="esr-check" aria-labelledby="esr-check-title" className="scroll-mt-28 space-y-4">
        <h2 id="esr-check-title" className={headingClass}>Проверка своего значения СОЭ</h2>
        <p>Введите значение, пол и возраст, чтобы сравнить результат с диапазонами, доступными в сервисе.</p>
        <div className="mt-4 space-y-3 text-sm text-gray-600 dark:text-gray-300">
            <p>Проверка использует заданный в сервисе оптимум 5–9 мм/ч и референс 2–20 мм/ч из материалов cardiodok (стр. 14).</p>
            <p>В пособии Юлии Крушановой указан другой оптимум: 3–5 мм/ч для СОЭ по Вестергрену (стр. 33). Это отдельный диапазон другого источника; он не подменяет референсы фотометрии из таблицы выше.</p>
        </div>
        <ArticlePointCheck point={point} wide optimumNote={<></>} />
      </section>}

      <section id="esr-about" aria-labelledby="esr-about-title" className="scroll-mt-28 space-y-3">
        <h2 id="esr-about-title" className={headingClass}>Что показывает СОЭ</h2>
        <p>СОЭ — скорость оседания эритроцитов. Показатель отражает, как быстро красные клетки крови оседают в образце с антикоагулянтом. Результат выражают в миллиметрах в час (мм/ч).</p>
        <p>СОЭ — неспецифический показатель, связанный с изменениями белкового состава плазмы. Он может повышаться при воспалении, но по одному значению нельзя определить его причину. Результат оценивают вместе с симптомами и другими анализами. <a href="#esr-source-mayo" className={linkClass}>[2]</a></p>
      </section>

      <section id="esr-references" aria-labelledby="esr-references-title" className="scroll-mt-28 space-y-3">
        <h2 id="esr-references-title" className={headingClass}>Референсы СОЭ по полу и возрасту</h2>
        <p>В методическом пособии Юлии Крушановой приведены следующие диапазоны для СОЭ, определяемой методом фотометрии (стр. 29).</p>
        <div className="overflow-x-auto rounded-xl border border-gray-300 dark:border-gray-600">
          <table className="w-full border-collapse text-left text-sm sm:text-base">
            <caption className="sr-only">Референсные значения СОЭ: фотометрия, методическое пособие Юлии Крушановой, страница 29</caption>
            <thead className="bg-cyan-800 text-white"><tr><th scope="col" className="p-3">Возраст</th><th scope="col" className="p-3">Мужской пол</th><th scope="col" className="p-3">Женский пол</th></tr></thead>
            <tbody>
              {[["15–50 лет", "2–15 мм/ч", "2–20 мм/ч"], ["Больше 50 лет", "2–20 мм/ч", "2–30 мм/ч"], ["До 15 лет", "2–20 мм/ч", "2–20 мм/ч"]].map(([age, male, female]) => <tr key={age} className="border-t border-gray-300 odd:bg-gray-50 even:bg-white dark:border-gray-600 dark:odd:bg-gray-800 dark:even:bg-gray-900"><th scope="row" className="p-3 font-medium">{age}</th><td className="p-3">{male}</td><td className="p-3">{female}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>Диапазоны зависят от лаборатории и метода исследования. Сверяйте результат с референсом на своём бланке. <a href="#esr-source-medline" className={linkClass}>[1]</a></p>
      </section>

      <section id="esr-changes" aria-labelledby="esr-changes-title" className="scroll-mt-28 space-y-3">
        <h2 id="esr-changes-title" className={headingClass}>Что может означать повышение или снижение СОЭ</h2>
        <h3 className="text-xl font-medium">Если СОЭ повышена</h3>
        <p>В методичке среди причин изменения СОЭ перечислены инфекционно-воспалительные, аутоиммунные и онкологические заболевания. Сам показатель не позволяет различить эти состояния.</p>
        <p>Повышение также встречается при анемии и беременности. Отклонение от референса само по себе не доказывает наличие определённого заболевания. <a href="#esr-source-encyclopedia" className={linkClass}>[3]</a></p>
        <h3 className="text-xl font-medium">Если СОЭ снижена</h3>
        <p>Снижение может быть связано с увеличением количества эритроцитов, повышенной вязкостью крови или снижением фибриногена. Причину уточняют по другим данным. <a href="#esr-source-encyclopedia" className={linkClass}>[3]</a></p>
        <details className="rounded-xl border border-gray-200 p-4 dark:border-gray-700">
          <summary className="cursor-pointer font-medium">Интерпретации и условия из справочника сервиса</summary>
          <ArticleInterpretations pointId={point.id} points={catalog.points} />
        </details>
      </section>

      <section id="esr-factors" aria-labelledby="esr-factors-title" className="scroll-mt-28 space-y-3">
        <h2 id="esr-factors-title" className={headingClass}>Какие факторы влияют на результат</h2>
        <ul className="list-disc pl-5">
          <li>Возраст, пол, беременность и менструальный цикл.</li>
          <li>Физическая нагрузка, ожирение и регулярное употребление алкоголя.</li>
          <li>Некоторые лекарства и добавки — сообщите о них врачу.</li>
        </ul>
        <p>Эти факторы учитывают при оценке результата. Нормальная СОЭ также не исключает воспалительное заболевание. <a href="#esr-source-medline" className={linkClass}>[1]</a></p>
        <p>В методичке отдельно отмечено: при беременности СОЭ может повышаться из-за изменения соотношения белковых факторов плазмы (стр. 50).</p>
      </section>

      <section id="esr-doctor" aria-labelledby="esr-doctor-title" className="scroll-mt-28 space-y-3">
        <h2 id="esr-doctor-title" className={headingClass}>Когда обсудить результат с врачом</h2>
        <p>Обсудите результат с назначившим анализ врачом, если СОЭ выходит за референс лаборатории, а также при необъяснимой температуре, мышечной или суставной боли. Врач сопоставит показатель с жалобами и другими результатами; при необходимости — с С-реактивным белком. <a href="#esr-source-mayo" className={linkClass}>[2]</a> <a href="#esr-source-encyclopedia" className={linkClass}>[3]</a></p>
        <p>В методичке рекомендовано учитывать анамнез и клинические данные, а в отдельных ситуациях — оценивать показатели в динамике (стр. 31). Возьмите на приём предыдущие результаты, если они есть.</p>
      </section>

      <section id="esr-sources" aria-labelledby="esr-sources-title" className="scroll-mt-28 space-y-3">
        <h2 id="esr-sources-title" className={headingClass}>Источники и дата проверки</h2>
        <ol className="list-decimal space-y-3 pl-5">
          <li id="esr-source-medline"><a href="https://medlineplus.gov/lab-tests/erythrocyte-sedimentation-rate-esr/" className={linkClass} target="_blank" rel="noopener noreferrer">MedlinePlus: Erythrocyte Sedimentation Rate (ESR)</a> — ограничения теста и факторы влияния.</li>
          <li id="esr-source-mayo"><a href="https://www.mayoclinic.org/tests-procedures/sed-rate/about/pac-20384797" className={linkClass} target="_blank" rel="noopener noreferrer">Mayo Clinic: Sed rate (erythrocyte sedimentation rate)</a> — назначение и оценка результата.</li>
          <li id="esr-source-encyclopedia"><a href="https://medlineplus.gov/ency/article/003638.htm" className={linkClass} target="_blank" rel="noopener noreferrer">MedlinePlus Medical Encyclopedia: ESR</a> — возможные причины отклонений.</li>
        </ol>
        <p className="text-sm text-gray-600 dark:text-gray-300">Сверено с перечисленными источниками: <time itemProp="dateModified" dateTime="2026-12-09">9 декабря 2026 года</time>. Материал носит справочный характер и не является диагнозом.</p>
      </section>
    </AltArticleLayout>
  );
}
