import { BiochemistryPreparationLink } from "./BiochemistryPreparationLink";
import { NitrogenPath } from "./NitrogenPath";
import { renalPairDetails } from "./RenalPairDetails";
import { renalOtherDetails } from "./RenalOtherDetails";
import { AnalysisIntro } from "./AnalysisIntro";
import { KidneyImage } from "./KidneyImage";
import { Link } from "react-router-dom";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { groupPath, pointPath } from "@shared/catalog/article-routes.mjs";
import articleSeo from "@shared/config/article-seo.json" with { type: "json" };
import { ArticleReferences } from "./ArticleReferences";
import { CarbTable } from "./CarbTable";
import { isKidneyTest } from "./kidney-data";
import { newTab } from "./article-link-target";
import { renalPair } from "./renal-pair";
import { renalOther } from "./renal-other";

const entries = { ...renalPair, ...renalOther };
const link = "bg-underline-hover text-cyan-800 dark:text-cyan-200";

function context(alias: keyof typeof entries) {
  const test = (id: string, label: string) => (
    <Link {...newTab} to={pointPath(id)} className={link}>
      {label}
    </Link>
  );
  switch (alias) {
    case "creatinine":
      return (
        <>
          Если в бланке есть и {test("urea", "мочевина")}, посмотрите, как
          менялись оба показателя. В разделе о почках разобраны{" "}
          <Link
            {...newTab}
            className={link}
            to={groupPath("pochki") + "#comparison"}
          >
            примеры сочетаний результатов
          </Link>
          .
        </>
      );
    case "urea":
      return (
        <>
          При оценке работы почек врач сопоставляет мочевину с{" "}
          {test("creatinine", "креатинином")} и расчётной скоростью клубочковой
          фильтрации. Если вас беспокоит подагра, проверьте название строки на
          бланке. Для неё важен другой показатель —{" "}
          {test("uric-acid", "мочевая кислота")}.
        </>
      );
    case "uric-acid":
      return (
        <>
          Чтобы оценить, как почки фильтруют кровь, врач может проверить{" "}
          {test("creatinine", "креатинин")}. Похожая по названию{" "}
          {test("urea", "мочевина")} образуется при обмене белков. По ней нельзя
          судить об уровне мочевой кислоты.
        </>
      );
    case "ammonia":
      return (
        <>
          Печень превращает аммиак в {test("urea", "мочевину")}, которую выводят
          почки. Врач может назначить{" "}
          <Link {...newTab} className={link} to={groupPath("pechen")}>
            печёночные пробы
          </Link>
          . Если нужно оценить фильтрацию в почках, используют{" "}
          {test("creatinine", "креатинин")}.
        </>
      );
  }
}

export function kidneyPointContent(
  point: ArticlePoint,
  existingSources: string[],
) {
  const { alias } = point;
  if (!isKidneyTest(alias)) return;
  const entry = entries[alias];
  return {
    updatedDate: articleSeo[`/pokazateli/${alias}`].updated,
    lead:
      alias === "ammonia" ? (
        <div className="space-y-2 rounded-2xl border-2 border-orange-400 bg-orange-50 p-4 text-orange-950">
          <strong className="text-lg">Когда нужна срочная помощь</strong>
          <p>
            Если человек внезапно перестал узнавать близких, его трудно
            разбудить или начались судороги, вызовите скорую помощь. Не ждите
            результатов анализа на аммиак.
          </p>
        </div>
      ) : undefined,
    aboutContent: (
      <>
        <AnalysisIntro image={<KidneyImage test={alias} />}>
          <p>{entry.intro}</p>
        </AnalysisIntro>
        <p>
          <Link {...newTab} className={link} to={groupPath("pochki")}>
            Какие анализы помогают проверить почки
          </Link>
        </p>
      </>
    ),
    referenceContent: (
      <>
        <p>{entry.ref}</p>
        {alias === "ammonia" && (
          <p className="text-sm">
            Источник примера —{" "}
            <a
              {...newTab}
              className={link}
              href="https://www.mayocliniclabs.com/test-catalog/overview/35130"
            >
              Mayo Clinic Laboratories, аммиак в плазме
            </a>
            . Для своего результата проверьте границы на бланке.
          </p>
        )}
        <div className="iron-references">
          <ArticleReferences
            point={point}
            explainSource
            sourcesBelow
            emptyMessage={null}
          />
        </div>
      </>
    ),
    changesTitle: entry.heading,
    changesContent: (
      <>
        {entry.questions.map(([q, a]) => (
          <div key={q} className="space-y-2">
            <h3 className="text-xl font-medium">{q}</h3>
            <p>{a}</p>
          </div>
        ))}
      </>
    ),
    factorsTitle: "Как подготовиться к анализу",
    factorsContent: (
      <>
        <p>{entry.prep}</p>
        {alias === "creatinine" && (
          <p>
            <BiochemistryPreparationLink>
              Что учесть при выборе ужина перед анализом на креатинин
            </BiochemistryPreparationLink>
          </p>
        )}
      </>
    ),
    extraSections: [
      ...(alias === "ammonia" || alias === "urea"
        ? [
            {
              id: "nitrogen-path",
              title:
                alias === "ammonia"
                  ? "Как организм обезвреживает аммиак"
                  : "Как образуется и выводится мочевина",
              content: <NitrogenPath ammonia={alias === "ammonia"} />,
            },
          ]
        : []),
      {
        id: "comparison",
        title: "Как прочитать результат",
        content: (
          <>
            <CarbTable
              caption={entry.caption}
              headers={entry.headers}
              rows={entry.rows}
            />
            <h3 className="text-xl font-medium">Пример расшифровки</h3>
            <p className="rounded-xl bg-cyan-50 p-4 dark:bg-cyan-950">
              {entry.example}
            </p>
            <p>{context(alias)}</p>
          </>
        ),
      },
      ...renalPairDetails(alias),
      ...renalOtherDetails(alias),
    ],
    doctorContent: (
      <>
        <p>{entry.doctor}</p>
        <a className={link} href="#article-analysis">
          Перейти к расшифровке анализов
        </a>
      </>
    ),
    additionalSources: (
      <ul className="list-disc space-y-2 break-words pl-5">
        {entry.sources.map(([label, url]) =>
          existingSources.includes(url) ? null : (
            <li key={url}>
              <a {...newTab} className={link} href={url}>
                {label}
              </a>
            </li>
          ),
        )}
      </ul>
    ),
  };
}
