import { ArticleContents } from "./ArticleContents";
import { vitaminEntries } from "./vitamin-content";
import { isElectrolyte } from "./electrolyte-data";
import { isProteinTest } from "./protein-data";
import { isThyroidTest } from "./thyroid-data";
import { isKidneyTest } from "./kidney-data";
import { isCarbohydrateTest } from "./carbohydrate-data";
import { isIronTest } from "./iron-data";
import { isLiverTest } from "./liver-data";
import type { ArticleCatalog, ArticlePoint } from "@shared/catalog/article-catalog";
import articleMedical from "@shared/config/article-medical-content.json";
import articleSeo from "@shared/config/article-seo.json" with { type: "json" };
import { AltArticleLayout } from "./AltArticleLayout";
import { ArticlePointCheck } from "./ArticlePointCheck";
import { ArticleInterpretations } from "./ArticleInterpretations";
import { ArticleReferences } from "./ArticleReferences";
import type { ReactNode } from "react";
import { ArticleMedicalChanges, ArticleMedicalSources, ArticleCompanionTests } from "./ArticleMedicalContent";

const headingClass = "mb-4 text-2xl font-medium leading-tight";
const linkClass = "text-cyan-800 bg-underline-hover dark:text-cyan-200";
const sourceLabels: Record<string, string> = {
  "https://www.ncbi.nlm.nih.gov/books/NBK305/": "Clinical Methods — азот мочевины и креатинин",
  "https://medlineplus.gov/lab-tests/ammonia-levels/": "MedlinePlus — анализ крови на аммиак",
  "https://medlineplus.gov/lab-tests/uric-acid-test/": "MedlinePlus — исследование мочевой кислоты",
  "https://pubmed.ncbi.nlm.nih.gov/3899825/": "Мэттьюс и соавторы — исходная модель HOMA, 1985",
  "https://nutritionalassessment.org/iron/": "Principles of Nutritional Assessment — оценка обмена железа",
  "https://nutritionalassessment.org/copper/": "Principles of Nutritional Assessment — оценка обмена меди",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC3866949/": "Botros и Sikaris — диагностическое значение коэффициента де Ритиса",
  "https://www.ncbi.nlm.nih.gov/books/NBK203/": "Clinical Methods — щелочная фосфатаза и гамма-глутамилтрансфераза",
  "https://www.ncbi.nlm.nih.gov/books/NBK413/": "Clinical Methods — желтуха и обмен билирубина",
  "https://www.ncbi.nlm.nih.gov/books/NBK591140/": "NCBI Bookshelf — лактатдегидрогеназа",
  "https://medlineplus.gov/lab-tests/lactate-dehydrogenase-ldh-test/": "MedlinePlus — анализ крови на ЛДГ",
  "https://www.ncbi.nlm.nih.gov/books/NBK305896/": "Endotext — обмен липидов и липопротеинов",
  "https://www.ncbi.nlm.nih.gov/books/NBK355892/": "Endotext — методы измерения липидов и липопротеинов",
};
const guide = "https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/";

function Paragraphs({ paragraphs }: { paragraphs: string[] }) {
  return <div className="space-y-3">{paragraphs.map((text, index) => {
    const lines = text.split(/\r?\n/);
    const listStart = lines.findIndex((line) => line.startsWith("- "));
    if (listStart >= 0 && lines.slice(listStart).every((line) => line.startsWith("- "))) return <div key={index}>
      {listStart > 0 && <p className="mb-2 whitespace-pre-line">{lines.slice(0, listStart).join("\n")}</p>}
      <ul className="list-disc pl-5">{lines.slice(listStart).map((line, i) => <li key={i}>{line.slice(2)}</li>)}</ul>
    </div>;
    return <p key={index} className="whitespace-pre-line break-words">{text}</p>;
  })}</div>;
}

export function StructuredPointArticle({ point, catalog, paragraphs, sourceLines, aboutContent, referenceContent, changesContent, changesTitle, additionalSources, factorsContent, lead, factorsTitle = "Что учитывать при сравнении", extraSections = [], doctorContent, updatedDate = "2026-12-14" }: {
  point: ArticlePoint; catalog: ArticleCatalog; paragraphs: string[]; sourceLines: string[];
  aboutContent?: ReactNode;
  factorsContent?: ReactNode;
  lead?: ReactNode;
  factorsTitle?: string;
  extraSections?: { id: string; title: string; content: ReactNode }[];
  doctorContent?: ReactNode;
  referenceContent?: ReactNode;
  changesContent?: ReactNode;
  changesTitle?: string;
  additionalSources?: ReactNode;
  updatedDate?: string;
}) {
  const seo = (articleSeo as Record<string, { heading: string }>)[`/pokazateli/${point.alias}`];
  const medical = point.alias in articleMedical.points;
  const grouped = point.alias in vitaminEntries || ["c-reactive-protein", "procalcitonin", "prolactin", "urine-calcium-24h"].includes(point.alias);
  const compactCheck = grouped || isElectrolyte(point.alias) || isProteinTest(point.alias) || isThyroidTest(point.alias) || isKidneyTest(point.alias) || isCarbohydrateTest(point.alias) || isIronTest(point.alias) || isLiverTest(point.alias) || point.alias === "triglycerides" || point.alias === "ldl-cholesterol";
  const changeHeading = changesTitle ?? `Причины повышения и снижения: ${point.name}`;
  const sections = [
    ...(point.hasOptimum ? [["point-check", "Проверка своего значения"]] : []),
    ["point-about", "Что показывает анализ"],
    ["point-references", "Нормы и референсы"],
    ["point-changes", changeHeading],
    ["point-factors", factorsTitle],
    ...extraSections.map(({ id, title }) => [id, title]),
    ["point-doctor", "Когда обсудить результат с врачом"],
    ["point-sources", "Источники и дата обновления"],
  ];
  const contents = grouped ? <ArticleContents sections={sections} /> : <nav aria-label="Содержание статьи" className="rounded-xl border border-gray-200 p-5 dark:border-gray-700">
    <ol className="list-decimal space-y-2 pl-5">{sections.map(([id, title]) => <li key={id}><a href={`#${id}`} className="bg-underline-hover text-cyan-800 no-underline dark:text-cyan-200">{title}</a></li>)}</ol>
  </nav>;
  return <AltArticleLayout point={point} catalog={catalog} inlineCheck groupContents={grouped} sidebar={contents} title={seo?.heading ?? point.name}>
    {lead}
    {point.hasOptimum && <section id="point-check" aria-labelledby="point-check-title-section" className="scroll-mt-28 space-y-3">
      <h2 id="point-check-title-section" className={headingClass}>Проверка своего значения</h2>
      <ArticlePointCheck point={point} wide labelledBy={compactCheck ? "point-check-title-section" : undefined} optimumNote={!compactCheck && <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">Сервис подбирает подходящий оптимум из справочника и показывает его отдельно от референсного интервала.</p>} />
    </section>}
    <section id="point-about" aria-labelledby="point-about-title" className="scroll-mt-28 space-y-3">
      <h2 id="point-about-title" className={headingClass}>Что показывает анализ</h2>
      {aboutContent && point.alias in vitaminEntries && paragraphs.length > 0 && <details><summary className="cursor-pointer text-cyan-800 dark:text-cyan-200">Подробнее о методе и показателе</summary><Paragraphs paragraphs={paragraphs} /></details>}
      {aboutContent ?? <Paragraphs paragraphs={paragraphs.length ? paragraphs : point.hint ? [point.hint] : []} />}
    </section>
    <section id="point-references" aria-labelledby="point-references-title" className="scroll-mt-28 space-y-3">
      <h2 id="point-references-title" className={headingClass}>Нормы и референсы: {point.name}</h2>
      {referenceContent ?? <ArticleReferences point={point} />}
      {!grouped && point.alias !== "homa-ir" && !isElectrolyte(point.alias) && !isProteinTest(point.alias) && !isThyroidTest(point.alias) && !isKidneyTest(point.alias) && <p>При сравнении используйте референс на своём бланке: метод и единицы измерения должны совпадать. <a href="#point-general-source" className={linkClass}>Как читать результат</a>.</p>}
    </section>
    <section id="point-changes" aria-labelledby="point-changes-title" className="scroll-mt-28 space-y-3">
      <h2 id="point-changes-title" className={headingClass}>{changeHeading}</h2>
      {changesContent ?? (medical ? <ArticleMedicalChanges point={point} /> : <>
        <p>Проверьте, совпадают ли условия в описании с вашими результатами. Учитывайте сочетания показателей и источник интерпретации.</p>
        <ArticleInterpretations pointId={point.id} points={catalog.points} embedded />
      </>)}
    </section>
    <section id="point-factors" aria-labelledby="point-factors-title" className="scroll-mt-28 space-y-3">
      <h2 id="point-factors-title" className={headingClass}>
        {factorsTitle}
      </h2>
      {factorsContent ?? <ArticleCompanionTests point={point} catalog={catalog} />}
    </section>
    {extraSections.map(({ id, title, content }) => (
      <section key={id} id={id} aria-labelledby={id + "-title"} className="scroll-mt-28 space-y-3">
        <h2 id={id + "-title"} className={headingClass}>{title}</h2>
        {content}
      </section>
    ))}
    <section id="point-doctor" aria-labelledby="point-doctor-title" className="scroll-mt-28 space-y-3">
      <h2 id="point-doctor-title" className={headingClass}>Когда обсудить результат с врачом</h2>
      {doctorContent ?? <p>Если результат выходит за применимый референс или у вас есть жалобы, обсудите его с врачом, который назначил анализ. При оценке врач учитывает симптомы, историю болезни и результаты других исследований. <a href="#point-general-source" className={linkClass}>Подробнее об оценке анализов</a>.</p>}
    </section>
    <section id="point-sources" aria-labelledby="point-sources-title" className="scroll-mt-28 space-y-3">
      <h2 id="point-sources-title" className={headingClass}>Источники и дата обновления</h2>
      <p>{grouped || isElectrolyte(point.alias) || isProteinTest(point.alias) || isThyroidTest(point.alias) || isKidneyTest(point.alias) || isCarbohydrateTest(point.alias) || isIronTest(point.alias) ? "Материалы для проверки и пояснения результатов" : changesContent || medical ? "Источники пояснений указаны рядом с ними." : "Источники интерпретаций указаны рядом с описаниями."}</p>
      {sourceLines.length > 0 && <ul className="list-disc space-y-2 break-words pl-5">{sourceLines.map((source, i) => {
        const url = source.trim();
        return <li key={i}>{URL.canParse(url) && new URL(url).protocol === "https:" ? <a href={url} className={linkClass} target="_blank" rel="noopener noreferrer">{sourceLabels[url] ?? url}</a> : source}</li>;
      })}</ul>}
      {additionalSources ?? <ArticleMedicalSources alias={point.alias} />}
      <p id="point-general-source"><a href={guide} className={linkClass} target="_blank" rel="noopener noreferrer">MedlinePlus: как понимать результаты лабораторных исследований</a> — общие рекомендации по сравнению и обсуждению результатов.</p>
      <p className="text-sm text-gray-600 dark:text-gray-300">Страница обновлена: <time dateTime={updatedDate}>{updatedDate === "2026-12-09" ? "9 декабря 2026 года" : new Intl.DateTimeFormat("ru-RU", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${updatedDate}T00:00:00Z`)).replace(/\.$/, "")}</time>.</p>
    </section>
  </AltArticleLayout>;
}
