import { Link } from "react-router-dom";
import { pointPath } from "@shared/catalog/article-routes.mjs";

import { ironLink, ironTests, type IronTest } from "./iron-data";
export function IronLink({ test }: { test: IronTest }) {
  return (
    <Link className={ironLink} to={pointPath(test)}>
      {ironTests[test][0]}
    </Link>
  );
}
const sources = {
  anaemia: [
    "ВОЗ — симптомы и причины анемии",
    "https://www.who.int/news-room/fact-sheets/detail/anaemia",
  ],
  diet: [
    "Национальные институты здоровья США — железо в питании",
    "https://ods.od.nih.gov/factsheets/Iron-Consumer/",
  ],
  vitamins: [
    "NHS — диагностика анемии при дефиците витамина B12 и фолатов",
    "https://www.nhs.uk/conditions/vitamin-b12-or-folate-deficiency-anaemia/diagnosis/",
  ],
  urgent: [
    "NHS — когда при одышке нужна экстренная помощь",
    "https://www.nhs.uk/symptoms/shortness-of-breath/",
  ],
  zinc: [
    "Национальные институты здоровья США — дефицит меди и влияние цинка",
    "https://ods.od.nih.gov/factsheets/Copper-HealthProfessional/",
  ],
  transport: [
    "Передача железа от церулоплазмина к трансферрину, 2014",
    "https://pubmed.ncbi.nlm.nih.gov/24418516/",
  ],
  wilson: [
    "Национальный институт диабета, болезней органов пищеварения и почек США — диагностика болезни Вильсона",
    "https://www.niddk.nih.gov/health-information/liver-disease/wilson-disease/diagnosis",
  ],
  hepcidin: [
    "Cleveland Clinic — как гепсидин регулирует обмен железа",
    "https://my.clevelandclinic.org/health/body/23944-hepcidin",
  ],
  periods: [
    "Национальная служба здравоохранения Великобритании — как распознать обильные менструации",
    "https://www.nhs.uk/conditions/heavy-periods/",
  ],
  adult: [
    "Британское общество гастроэнтерологии — диагностика железодефицитной анемии у взрослых, 2021",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC8515119/",
  ],
  iron: [
    "Mayo Clinic Laboratories — железо, железосвязывающая способность и насыщение трансферрина",
    "https://www.mayocliniclabs.com/test-catalog/overview/621385",
  ],
  who: [
    "ВОЗ — применение ферритина для оценки запасов железа, 2020",
    "https://www.who.int/publications/i/item/9789240000124",
  ],
  stores: [
    "MedlinePlus — анализ крови на ферритин",
    "https://medlineplus.gov/lab-tests/ferritin-blood-test/",
  ],
  excess: [
    "Минздрав Британской Колумбии — высокий ферритин и перегрузка железом",
    "https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/bc-guidelines/iron-overload",
  ],
  capacity: [
    "Cleveland Clinic — как понимать железосвязывающую способность сыворотки",
    "https://my.clevelandclinic.org/health/diagnostics/24979-total-iron-binding-capacity-tibc",
  ],
  copper: [
    "MedlinePlus — анализ на церулоплазмин",
    "https://medlineplus.gov/lab-tests/ceruloplasmin-test/",
  ],
  prep: [
    "MedlinePlus — подготовка к исследованиям обмена железа",
    "https://medlineplus.gov/lab-tests/iron-tests/",
  ],
};
export type IronSource = keyof typeof sources;
export function IronSources({ items }: { items: IronSource[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((id) => (
        <li key={id}>
          <a
            className={ironLink}
            href={sources[id][1]}
            target="_blank"
            rel="noopener noreferrer"
          >
            {sources[id][0]}
          </a>
        </li>
      ))}
    </ul>
  );
}
export function SaturationDiagram() {
  return (
    <figure className="space-y-4 rounded-2xl border border-cyan-700/25 bg-white p-4 text-cyan-950 sm:p-6">
      <figcaption className="font-medium">
        Условный пример. Одинаковое железо, разное насыщение
      </figcaption>
      {[40, 60].map((capacity) => (
        <div key={capacity} className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <span>12 ÷ {capacity} × 100</span>
            <strong className="text-2xl text-cyan-900">
              {1200 / capacity}%
            </strong>
          </div>
          <div aria-hidden="true" className="flex h-5 gap-1">
            {Array.from({ length: 10 }, (_, i) => (
              <span
                key={i}
                className={
                  "flex-1 rounded " +
                  (i < 120 / capacity ? "bg-cyan-700" : "bg-cyan-100")
                }
              />
            ))}
          </div>
        </div>
      ))}
      <p className="text-sm leading-6">
        В обеих пробах железо составляет 12 мкмоль/л. Общая железосвязывающая
        способность сыворотки в первой пробе равна 40 мкмоль/л, во второй — 60
        мкмоль/л. Чем больше мест для того же количества железа, тем меньше
        занятая доля. Она выделена тёмным цветом.
      </p>
    </figure>
  );
}

const illustrations: Record<IronTest | "overview", string> = {
  overview: "Пробирка крови, эритроциты и условные частицы железа",
  ferrum: "Капля сыворотки над лабораторной чашкой для анализа на железо",
  ferritin:
    "Условная модель ферритина в разрезе с запасом железа внутри белковой оболочки",
  transferrin:
    "Модель трансферрина с двумя связанными ионами железа на фоне эритроцитов",
  tibc: "Свободные места для связывания железа на условных моделях транспортных белков",
  "transferrin-saturation":
    "Модель трансферрина с одним занятым и одним свободным участком связывания железа",
  ceruloplasmin: "Печень и условная модель церулоплазмина с ионами меди",
};

export function IronImage({
  test = "overview",
}: {
  test?: IronTest | "overview";
}) {
  const file = test === "transferrin-saturation" ? "saturation" : test;
  const path = "/images/iron/" + file;
  return (
    <img
      className="mx-auto block h-auto w-full max-w-xl rounded-xl bg-white"
      src={path + "-1200.webp"}
      srcSet={[480, 800, 1200]
        .map((w) => path + "-" + w + ".webp " + w + "w")
        .join(", ")}
      sizes="(min-width: 1024px) 280px, (max-width: 608px) calc(100vw - 32px), 576px"
      width={1200}
      height={800}
      alt={illustrations[test]}
      decoding="async"
    />
  );
}
