import { AnalysisIntro } from "./AnalysisIntro";
import { Comparison, Preparation, Questions } from "./TransferrinSections";
import { Link } from "react-router-dom";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { groupPath, pointPath } from "@shared/catalog/article-routes.mjs";
import articleSeo from "@shared/config/article-seo.json";
import { ArticleReferences } from "./ArticleReferences";
import { IronImage, IronSources } from "./IronGuide";
import { ironLink } from "./iron-data";

const labs = [
  [
    "Oxford University Hospitals",
    "1,7–3,6",
    "https://www.ouh.nhs.uk/biochemistry/tests/tests-catalogue/transferrin/",
  ],
  [
    "North West London Pathology",
    "1,7–3,4",
    "https://www.nwlpathology.nhs.uk/test/transferrin/",
  ],
];
const subheading = "text-xl font-medium";
export function transferrinContent(point: ArticlePoint) {
  return {
    updatedDate: articleSeo["/pokazateli/transferrin"].updated,
    lead: (
      <p className="rounded-xl bg-cyan-50 p-4 leading-7 text-cyan-950 dark:bg-cyan-950 dark:text-cyan-50">
        <strong>Трансферрин переносит железо в крови.</strong> При нехватке
        железа уровень этого белка часто растёт, а при воспалении может
        снижаться. Чтобы разобраться в результате, посмотрите ещё на два
        показателя — ферритин и насыщение трансферрина железом.
      </p>
    ),
    aboutContent: (
      <>
        <AnalysisIntro image={<IronImage test="transferrin" />} imageFirst>
          <p>
            Трансферрин образуется в печени. У каждой молекулы есть два места
            для связывания железа. Белок доставляет его в том числе в костный
            мозг, где железо нужно для образования{" "}
            <Link className={ironLink} to={pointPath("hemoglobin")}>
              гемоглобина
            </Link>
            .
          </p>
        </AnalysisIntro>
        <h3 className={subheading}>Зачем назначают анализ</h3>
        <p>
          Если в{" "}
          <Link className={ironLink} to={groupPath("obshchiy-analiz-krovi")}>
            общем анализе крови
          </Link>{" "}
          снижен гемоглобин, врач выясняет причину анемии. Обычно для оценки
          запасов железа сначала проверяют ферритин. Трансферрин и его насыщение
          помогают уточнить картину, особенно если недавно была инфекция или
          есть хроническое воспаление.
        </p>
        <p>
          При подозрении на избыток железа врачу также важно знать, какая доля
          трансферрина занята. Высокая концентрация самого белка ещё не говорит
          о перегрузке железом.
        </p>
        <Link className={ironLink} to={groupPath("anemiya-i-zhelezo")}>
          Как сопоставить анализы на анемию и избыток железа
        </Link>
      </>
    ),
    referenceContent: (
      <>
        <h3 className={subheading}>Норма трансферрина у женщин и мужчин</h3>
        <p>
          Сначала проверьте единицы. В строке «Трансферрин» обычно стоят г/л, а
          в строке «Насыщение трансферрина» — проценты. Для мужчин и женщин
          лаборатория может указывать одинаковые границы. Например, так делает
          лаборатория Оксфордских университетских больниц.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {labs.map(([name, range, url]) => (
            <div
              key={name}
              className="rounded-xl border border-cyan-700/25 bg-cyan-50 p-4 dark:bg-cyan-950"
            >
              <p className="mb-1 text-xl font-medium">{range} г/л</p>
              <a
                className={ironLink}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {name}
              </a>
            </div>
          ))}
        </div>
        <p>
          <strong>Условный пример.</strong> Результат 3,5 г/л входит в интервал
          первой лаборатории и на 0,1 г/л превышает верхнюю границу второй. Для
          своего результата берите диапазон с бланка той лаборатории, где
          сдавали кровь.
        </p>
        <h3 className={subheading}>Как проверить результат ребёнка</h3>
        <p>
          Выберите строку для возраста на день сдачи крови. У младенца
          учитывайте возраст в днях или месяцах. Если подходящей строки нет,
          ориентируйтесь на детский интервал в вашем бланке.
        </p>
        <div className="iron-references">
          <ArticleReferences point={point} sourcesBelow />
        </div>
      </>
    ),
    changesTitle: "Трансферрин повышен или понижен — что это значит",
    changesContent: (
      <>
        <h3 className={subheading}>Высокий трансферрин при низком железе</h3>
        <p>
          При истощении запасов железа печень часто вырабатывает больше
          транспортного белка. Мест для связывания становится больше, но многие
          остаются свободными. Поэтому трансферрин может быть повышен, а его
          насыщение снижено.
        </p>
        <p>
          Если одновременно снижен ферритин, врач уточнит возможные причины
          потерь железа, например обильные менструации или кровопотерю из
          пищеварительного тракта. Также важны питание и заболевания, при
          которых нарушается всасывание железа.
        </p>
        <h3 className={subheading}>
          Низкий трансферрин при нормальном или высоком ферритине
        </h3>
        <p>
          При воспалении печень может вырабатывать меньше трансферрина. Железо
          хуже поступает из запасов в кровь, а ферритин как белок острой фазы
          может расти. В этой ситуации врач учитывает{" "}
          <Link className={ironLink} to={pointPath("c-reactive-protein")}>
            С-реактивный белок
          </Link>{" "}
          и симптомы заболевания.
        </p>
        <p>
          Другие возможные причины снижения трансферрина — недостаточное питание
          и нарушение синтеза белков в печени. По показаниям врач назначает{" "}
          <Link className={ironLink} to={groupPath("pechen")}>
            печёночные пробы
          </Link>
          .
        </p>
      </>
    ),
    factorsTitle: "Чем различаются трансферрин, ферритин и насыщение железом",
    factorsContent: (
      <>
        <Comparison />
        <div className="space-y-2 rounded-xl bg-cyan-50 p-4 dark:bg-cyan-950">
          <h3 className={subheading}>Условный пример расшифровки</h3>
          <p>
            У взрослого трансферрин выше интервала лаборатории, ферритин и
            насыщение трансферрина снижены. Гемоглобин пока в норме.
          </p>
          <p>
            Такое сочетание характерно для дефицита железа без анемии. Запасы
            уже истощены, но уровень гемоглобина ещё не снизился. Важно выяснить
            причину потери железа, даже если в общем анализе крови нет
            отклонений.
          </p>
        </div>
      </>
    ),
    extraSections: [
      {
        id: "transferrin-preparation",
        title: "Как подготовиться к сдаче крови на трансферрин",
        content: <Preparation />,
      },
      {
        id: "transferrin-faq",
        title: "Частые вопросы",
        content: <Questions />,
      },
    ],
    doctorContent: (
      <>
        <p>
          Если утомляемость, одышка при привычной нагрузке или сердцебиение
          сохраняются, запишитесь к врачу. Возьмите бланки с единицами и
          интервалами, укажите, когда болели и какие препараты принимаете. По
          одному трансферрину нельзя определить, нужны ли препараты железа.
        </p>
        <p className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 text-slate-950">
          <strong>Срочно вызовите скорую помощь,</strong> если из-за одышки
          трудно произнести несколько слов или появилась тяжесть либо сдавление
          в груди. Не ждите повторного анализа.
        </p>
      </>
    ),
    additionalSources: (
      <>
        <IronSources items={["adult", "iron", "capacity", "prep"]} />
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <a
              className={ironLink}
              href="https://www.leedsth.nhs.uk/services/pathology/tests/transferrin/"
            >
              Университетские больницы Лидса — причины изменения трансферрина и
              условия сдачи
            </a>
          </li>
          <li>
            <a
              className={ironLink}
              href="https://www.nhs.uk/conditions/iron-deficiency-anaemia/"
            >
              Национальная служба здравоохранения Великобритании — симптомы и
              причины железодефицитной анемии
            </a>
          </li>
          <li>
            <a
              className={ironLink}
              href="https://www.nhs.uk/symptoms/shortness-of-breath/"
            >
              Когда нужна срочная помощь при одышке
            </a>
          </li>
        </ul>
      </>
    ),
  };
}
