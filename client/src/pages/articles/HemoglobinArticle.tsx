import type { ArticleCatalog, ArticlePoint } from "@shared/catalog/article-catalog";
import { StructuredPointArticle } from "./StructuredPointArticle";

const laboratory = "https://seattlechildrenslab.testcatalog.org/show/LAB291-1";
const encyclopedia = "https://medlineplus.gov/ency/article/003645.htm";
const patientGuide = "https://medlineplus.gov/lab-tests/hemoglobin-test/";
const linkClass = "text-cyan-800 underline underline-offset-2 dark:text-cyan-200";

// Published laboratory ranges. g/dL values from Seattle Children's converted
// exactly to g/L (×10). These article rows do not change the calculation engine.
const rows: [string, string, number, number][] = [
  ["С 12 лет, включая взрослых", "Женский", 120, 160],
  ["С 18 лет, включая взрослых", "Мужской", 135, 175],
  ["0–3 дня", "Оба пола", 145, 225],
  ["3 дня – 1 неделя", "Оба пола", 135, 215],
  ["1–2 недели", "Оба пола", 125, 205],
  ["2 недели – 1 месяц", "Оба пола", 100, 180],
  ["1–2 месяца", "Оба пола", 90, 140],
  ["2–6 месяцев", "Оба пола", 95, 135],
  ["6 месяцев – 2 года", "Оба пола", 105, 135],
  ["2–6 лет", "Оба пола", 115, 135],
  ["6–12 лет", "Оба пола", 115, 155],
  ["12–18 лет", "Мужской", 130, 160],
];

function OfficialReferences() {
  return <div className="space-y-4">
    <p>Ниже приведены диапазоны из лабораторного каталога Seattle Children’s Hospital и справочника MedlinePlus — сервиса Национальной медицинской библиотеки США. Источники показаны отдельно, поскольку их референсы различаются.</p>
    <div role="region" aria-label="Официальные референсы гемоглобина" tabIndex={0} className="max-h-96 overflow-auto rounded-xl border border-gray-300 focus-visible:outline-2 focus-visible:outline-cyan-800 dark:border-gray-600">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Референсы гемоглобина из опубликованных медицинских источников, г/л</caption>
        <thead className="sticky top-0 bg-cyan-800 text-white"><tr>{["Возраст", "Пол", "Гемоглобин, г/л", "Источник"].map((h) => <th scope="col" key={h} className="p-3">{h}</th>)}</tr></thead>
        <tbody>
          {[["Мужской", 138, 172], ["Женский", 121, 151]].map(([gender, min, max]) => <tr key={gender} className="border-t border-gray-300 odd:bg-gray-50 even:bg-white dark:border-gray-600 dark:odd:bg-gray-800 dark:even:bg-gray-900">
            <th scope="row" className="p-3 font-medium">Взрослые</th><td className="p-3">{gender}</td><td className="whitespace-nowrap p-3">{min}–{max}</td><td className="p-3"><a className={linkClass} href={encyclopedia} target="_blank" rel="noopener noreferrer">MedlinePlus</a></td>
          </tr>)}
          {rows.map(([age, gender, min, max], i) => <tr key={i} className="border-t border-gray-300 odd:bg-gray-50 even:bg-white dark:border-gray-600 dark:odd:bg-gray-800 dark:even:bg-gray-900">
            <th scope="row" className="p-3 font-medium">{age}</th><td className="p-3">{gender}</td><td className="whitespace-nowrap p-3">{min}–{max}</td>
            <td className="p-3"><a className={linkClass} href={laboratory} target="_blank" rel="noopener noreferrer">Seattle Children’s Hospital</a></td>
          </tr>)}

        </tbody>
      </table>
    </div>
    <p className="text-sm text-gray-600 dark:text-gray-300">Для Seattle Children’s Hospital указан метод Sysmex XN-3000/XN-1000, измерение поглощения света. Значения из г/дл переведены в г/л: 1 г/дл = 10 г/л. Возрастные группы сохранены как в источнике. Диапазоны по триместрам беременности в этой таблице не представлены.</p>
    <p className="text-sm text-gray-600 dark:text-gray-300">Проверка оптимума ниже использует интервалы справочника сервиса; эта таблица отдельно приводит диапазоны опубликованных источников.</p>
  </div>;
}

function PlainLanguageCauses() {
  return <div className="space-y-4">
    <div className="space-y-3">
      <h3 className="text-xl font-medium">Почему гемоглобин может быть низким</h3>
      <ul className="list-disc space-y-2 pl-5">
        <li><strong>Потеря крови.</strong> Например, при обильных месячных или кровотечении.</li>
        <li><strong>Нехватка железа, витамина B12 или фолата.</strong> Эти вещества нужны для образования красных клеток крови.</li>
        <li><strong>Длительные заболевания.</strong> Снижение может сопровождать хронические болезни, в том числе болезни почек.</li>
        <li><strong>Нарушение образования или разрушение клеток крови.</strong> Красные клетки могут разрушаться слишком быстро или образовываться в недостаточном количестве.</li>
      </ul>
      <p>Эти причины описаны в <a href={encyclopedia} className={linkClass} target="_blank" rel="noopener noreferrer">справочнике MedlinePlus</a>. По одному гемоглобину нельзя определить, какая из них действует.</p>
    </div>
    <div className="space-y-3">
      <h3 className="text-xl font-medium">Почему гемоглобин может быть высоким</h3>
      <ul className="list-disc space-y-2 pl-5">
        <li><strong>Недостаток жидкости.</strong> При обезвоживании кровь становится более концентрированной, поэтому значение может вырасти.</li>
        <li><strong>Недостаток кислорода.</strong> Повышение бывает при некоторых болезнях сердца и лёгких, курении и пребывании высоко в горах.</li>
        <li><strong>Избыточное образование красных клеток крови.</strong> Иногда организм производит их слишком много; причину выясняют при обследовании.</li>
      </ul>
      <p><a href={encyclopedia} className={linkClass} target="_blank" rel="noopener noreferrer">MedlinePlus: причины повышения</a>. При оценке результата врач также учитывает жалобы и другие анализы: <a href={patientGuide} className={linkClass} target="_blank" rel="noopener noreferrer">пояснения для пациентов</a>.</p>
    </div>
  </div>;
}

const companionGroups: { label: string; ids: number[] }[] = [
  { label: "Другие показатели общего анализа крови", ids: [2, 3, 8, 9, 10, 14] },
  { label: "Показатели обмена железа", ids: [24, 22, 23, 25] },
  { label: "Другие сопутствующие показатели из интерпретаций", ids: [30, 44, 37, 39, 65, 34] },
];

function CompanionTests({ catalog }: { catalog: ArticleCatalog }) {
  return <div className="space-y-4">
    <p>Чтобы уточнить причину изменения гемоглобина и диагноз, врач оценивает его вместе с другими показателями. Если они уже есть в вашем бланке, учитывайте их при сравнении. Необходимость дополнительных анализов обсудите с врачом.</p>
    <p>В интерпретациях сервиса гемоглобин рассматривается в сочетании со следующими показателями:</p>
    <ul className="list-disc space-y-3 pl-5">
      {companionGroups.map(({ label, ids }) => <li key={label}>
        <strong>{label}:</strong>{" "}{ids.map((id, index) => {
          const point = catalog.points.find((item) => item.id === id);
          return point ? <span key={id}>{index > 0 && ", "}<a href={`/pokazateli/${point.alias}/`} className={linkClass}>{point.name}</a></span> : null;
        })}.
      </li>)}
    </ul>
    <p>Это перечень сочетаний из справочника сервиса. Выбор показателей зависит от результата гемоглобина, жалоб и других данных обследования.</p>
    <p>Сравнивайте значения с референсами на своём бланке, учитывая возраст, пол и единицы измерения. <a href={patientGuide} className={linkClass} target="_blank" rel="noopener noreferrer">MedlinePlus: оценка гемоглобина вместе с другими результатами</a>.</p>
  </div>;
}

export function HemoglobinArticle(props: { point: ArticlePoint; catalog: ArticleCatalog; paragraphs: string[]; sourceLines: string[] }) {
  return <StructuredPointArticle {...props}
    referenceContent={<OfficialReferences />}
    factorsContent={<CompanionTests catalog={props.catalog} />}
    changesTitle="Причины повышения и снижения гемоглобина"
    changesContent={<PlainLanguageCauses />}
    updatedDate="2026-12-10"
    additionalSources={<ul className="list-disc space-y-2 pl-5">
      <li><a href={laboratory} className={linkClass} target="_blank" rel="noopener noreferrer">Seattle Children’s Hospital — Hemoglobin, LAB291</a>: референсы и метод; обновление каталога — июнь 2023 года.</li>
      <li><a href={encyclopedia} className={linkClass} target="_blank" rel="noopener noreferrer">MedlinePlus — Hemoglobin</a>: общие референсы взрослых и причины отклонений; дата проверки источника — 27 февраля 2026 года.</li>
      <li><a href={patientGuide} className={linkClass} target="_blank" rel="noopener noreferrer">MedlinePlus — Hemoglobin Test</a>: объяснение анализа для пациентов.</li>
    </ul>}
  />;
}
