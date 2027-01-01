import { BiochemistryPreparationLink } from "./BiochemistryPreparationLink";
import { AnalysisIntro } from "./AnalysisIntro";
import { LipidFoodTable } from "./LipidFoodTable";
import { LipidIllustration } from "./LipidIllustration";
import { Link } from "react-router-dom";
import type { ArticlePoint } from "@shared/catalog/article-catalog";
import { groupPath, pointPath } from "@shared/catalog/article-routes.mjs";
import articleSeo from "@shared/config/article-seo.json";
import { ArticleReferences } from "./ArticleReferences";
import { ArticleMedicalSources } from "./ArticleMedicalContent";

const linkClass = "text-cyan-800 bg-underline-hover dark:text-cyan-200";
const heading = "text-xl font-medium";
const hdl = (
  <Link className={linkClass} to={pointPath("hdl-cholesterol")}>
    ЛПВП (липопротеинов высокой плотности)
  </Link>
);
const ldl = (
  <Link className={linkClass} to={pointPath("ldl-cholesterol")}>
    ЛПНП (липопротеинов низкой плотности)
  </Link>
);
const tg = (
  <Link className={linkClass} to={pointPath("triglycerides")}>
    триглицериды
  </Link>
);
const total = (
  <Link className={linkClass} to={pointPath("cholesterol")}>
    общий холестерин
  </Link>
);
const glucose = (
  <Link className={linkClass} to={pointPath("glucose")}>
    глюкозу крови
  </Link>
);
const guide = "https://academic.oup.com/eurheartj/article/41/1/111/5556353";
const aha =
  "https://www.heart.org/en/health-topics/cholesterol/hdl-good-ldl-bad-cholesterol-and-triglycerides";

const pointingHand = (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="absolute left-0 top-1 size-5 text-cyan-900 dark:text-cyan-200"
  >
    <path d="M9 14V3.5a1.5 1.5 0 0 1 3 0V10a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v3a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L3 13.5a1.7 1.7 0 0 1 2.5-2.3L9 14Z" />
  </svg>
);

function content(alias: string) {
  switch (alias) {
    case "hdl-cholesterol":
      return {
        updatedDate: articleSeo["/pokazateli/hdl-cholesterol"].updated,
        aboutContent: (
          <>
            <AnalysisIntro image={<LipidIllustration kind="hdl" />}>
              <p>
                HDL-C (холестерин липопротеинов высокой плотности) показывает,
                сколько холестерина переносят эти частицы. Они забирают часть
                холестерина из тканей и доставляют его в печень. Отсюда знакомое
                название «хороший» холестерин.
              </p>
            </AnalysisIntro>
            <p>
              Анализ измеряет количество холестерина внутри частиц. Узнать по
              этому числу, насколько эффективно частицы выполняют свою работу,
              нельзя.
            </p>
          </>
        ),
        reference: (
          <>
            <h3 className={heading}>
              Какой уровень ЛПВП считают нормальным у женщин и мужчин?
            </h3>
            <p>
              Для здоровых взрослых британская служба здравоохранения приводит
              ориентиры <strong>выше 1,2 ммоль/л у женщин</strong> и{" "}
              <strong>выше 1,0 ммоль/л у мужчин</strong>. Например, 1,1 ммоль/л
              ниже ориентира для женщины и выше ориентира для мужчины. Для детей
              нужны возрастные интервалы.
            </p>
          </>
        ),
        changesTitle:
          "Почему холестерин ЛПВП снижен и что значит высокий результат",
        changesContent: (
          <>
            <h3 className={heading}>
              Что означает низкий ЛПВП при нормальном ЛПНП?
            </h3>
            <p>
              У этих частиц разные функции. Даже если холестерин ЛПНП
              соответствует вашей цели, холестерин ЛПВП может быть снижен. Такое
              встречается при курении и недостатке движения.
            </p>
            <h3 className={heading}>
              Почему ЛПВП снижен, а триглицериды повышены?
            </h3>
            <p>
              Такое сочетание встречается при сниженной чувствительности тканей
              к инсулину и жировой болезни печени. Если у вас повышены {tg},
              врач может предложить проверить {glucose}.
            </p>
            <h3 className={heading}>Почему холестерин ЛПВП повышен?</h3>
            <p>
              Причиной могут быть наследственные особенности обмена липидов,
              некоторые лекарства или злоупотребление алкоголем. Если уровень
              неожиданно вырос, покажите врачу предыдущие результаты и список
              препаратов.
            </p>
            <h3 className={heading}>
              Защищает ли высокий ЛПВП от атеросклероза?
            </h3>
            <p>
              Частицы ЛПВП переносят в печень лишь часть холестерина. Даже при
              высоком результате важно проверить холестерин {ldl}. Если он выше
              индивидуальной цели, это стоит обсудить с врачом.
            </p>
            <h3 className={heading}>
              Как повысить уровень «хорошего» холестерина?
            </h3>
            <p>
              Регулярная физическая активность и отказ от курения могут повысить
              холестерин ЛПВП. При избытке веса помогает его постепенное
              снижение. Начать можно с прогулок быстрым шагом в удобном для вас
              темпе.
            </p>
            <p>
              В питании полезно заменить часть насыщенных жиров ненасыщенными.
              Например, для заправки овощей подойдёт оливковое масло. Оценивайте
              изменения по всей липидограмме. Само по себе увеличение цифры ЛПВП
              ещё не говорит о снижении риска инфаркта.
            </p>
          </>
        ),
        factorsContent: (
          <p>
            Найдите в бланке {total} и вычтите из него холестерин ЛПВП в тех же
            единицах. Допустим, значения равны 5,0 и 1,4 ммоль/л. Тогда на
            остальные частицы приходится 3,6 ммоль/л. На бланке эта строка может
            называться non-HDL-C (холестерин не-ЛПВП).
          </p>
        ),
        sources: [
          [
            "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/lipid-disorders/isolated-elevated-high-density-lipoprotein-cholesterol-hdl-c-levels",
            "MSD Manual — причины высокого уровня холестерина ЛПВП",
          ],
          [
            "https://medlineplus.gov/hdlthegoodcholesterol.html",
            "MedlinePlus — образ жизни и холестерин ЛПВП",
          ],
          [
            aha,
            "Американская кардиологическая ассоциация — функции липопротеинов",
          ],
          [
            "https://www.nhs.uk/conditions/high-cholesterol/cholesterol-levels/",
            "NHS — ориентиры для женщин и мужчин",
          ],
          [
            "https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash/symptoms-causes",
            "NIDDK — нарушения обмена веществ при жировой болезни печени",
          ],
        ],
      };
    case "ldl-cholesterol":
      return {
        updatedDate: articleSeo["/pokazateli/ldl-cholesterol"].updated,
        aboutContent: (
          <>
            <AnalysisIntro image={<LipidIllustration kind="ldl" />}>
              <p>
                LDL-C (холестерин липопротеинов низкой плотности) показывает,
                сколько холестерина переносят эти частицы. Когда они
                задерживаются в стенке артерии, там постепенно накапливается
                холестерин и формируется атеросклеротическая бляшка.
              </p>
            </AnalysisIntro>
            <p>
              Повышенный холестерин ЛПНП часто никак не ощущается. Для оценки
              риска важно, насколько высок показатель и как долго он остаётся
              повышенным.
            </p>
          </>
        ),
        reference: (
          <>
            <h3 className={heading}>Какой уровень ЛПНП считается нормой?</h3>
            <p>
              Врач определяет цель для взрослого по сердечно-сосудистому риску.
              В европейских рекомендациях для разных категорий риска указаны
              следующие ориентиры.
            </p>
            <dl className="divide-y divide-cyan-700/20">
              {[
                ["Низкий", "3,0"],
                ["Умеренный", "2,6"],
                ["Высокий", "1,8"],
                ["Очень высокий", "1,4"],
              ].map(([risk, value]) => (
                <div
                  key={risk}
                  className="flex flex-wrap justify-between gap-2 py-2"
                >
                  <dt>{risk} риск</dt>
                  <dd className="font-medium">ниже {value} ммоль/л</dd>
                </div>
              ))}
            </dl>
            <p>
              При высоком и очень высоком риске важны оба условия — достичь
              целевого значения и снизить уровень как минимум на 50% от
              исходного до лечения.
            </p>
            <h3 className={heading}>
              Отличается ли норма ЛПНП у женщин и мужчин?
            </h3>
            <p>
              Пол учитывают при оценке сердечно-сосудистого риска. В одной
              категории риска целевые уровни холестерина ЛПНП для взрослых
              женщин и мужчин одинаковы.
            </p>
            <h3 className={heading}>
              Почему общий холестерин в норме, а ЛПНП выше цели?
            </h3>
            <p>
              Для общего холестерина лаборатория указывает общий ориентир.
              Индивидуальная цель для ЛПНП зависит в том числе от перенесённых
              заболеваний.
            </p>
            <p>
              Например, 2,4 ммоль/л укладывается в цель при умеренном риске.
              После инфаркта тот же результат выше цели, даже если на бланке нет
              отметки о повышении.
            </p>
          </>
        ),
        changesTitle: "Почему холестерин ЛПНП повышен",
        changesContent: (
          <>
            <p>
              Уровень может расти при избытке насыщенных жиров в рационе,
              сниженной функции щитовидной железы, некоторых заболеваниях почек
              и приёме отдельных лекарств. Врач может назначить анализ на{" "}
              <Link className={linkClass} to={pointPath("tsh")}>
                ТТГ (тиреотропный гормон)
              </Link>
              .
            </p>
            <h3 className={heading}>
              Когда стоит проверить наследственную причину?
            </h3>
            <p>
              Если показатель был очень высоким уже в молодости, узнайте, у кого
              из близких родственников рано случился инфаркт или был сильно
              повышен холестерин. Возьмите на приём результаты до начала
              лечения. Они помогут врачу оценить вероятность семейной
              гиперхолестеринемии.
            </p>
            <h3 className={heading}>
              Если значение стало низким на фоне лечения
            </h3>
            <p>
              Сравните его с целью, которую вы обсуждали с врачом. Не меняйте
              дозу самостоятельно, даже если лаборатория отметила результат как
              низкий.
            </p>
            <h3 className={heading + " scroll-mt-28"} id="ldl-food">
              Как снизить холестерин ЛПНП с помощью питания?
            </h3>
            <p>
              Начните с продуктов, которые едите чаще всего. Если каждый день
              готовите на сливочном масле, попробуйте заменить его оливковым или
              рапсовым. Так вы уменьшите количество насыщенных жиров в привычных
              блюдах.
            </p>
            <LipidIllustration kind="swaps" />
            <LipidFoodTable
              columns={["Что ограничить", "Чем заменить"]}
              rows={[
                [
                  "Сливочное масло для готовки",
                  "Оливковым или рапсовым маслом",
                ],
                ["Жирную свинину", "Рыбой или птицей без кожи"],
                [
                  "Колбасу и сосиски",
                  "Запечённой индейкой, фасолью или чечевицей",
                ],
                [
                  "Сдобу со сливочным маслом",
                  "Цельнозерновым хлебом с хумусом",
                ],
                [
                  "Кокосовое и пальмовое масла",
                  "Подсолнечным или оливковым маслом",
                ],
              ]}
            />
            <p>
              Ещё один способ — добавить растворимую клетчатку. Она уменьшает
              всасывание холестерина в кишечнике. Например, на завтрак можно
              приготовить овсянку, а в суп добавить чечевицу.
            </p>
          </>
        ),
        factorsContent: (
          <>
            <h3 className={heading}>
              Чем прямой ЛПНП отличается от расчётного?
            </h3>
            <p>
              {" "}
              Лаборатория может измерить холестерин ЛПНП напрямую или рассчитать
              его по другим строкам. Для расчёта по формуле Фридвальда нужны{" "}
              {total}, холестерин {hdl} и {tg}. При триглицеридах от 4,5 ммоль/л
              эта формула ненадёжна. Если в строке стоит прочерк, уточните в
              лаборатории метод определения.
            </p>
          </>
        ),
        sources: [
          [
            "https://www.nhs.uk/conditions/high-cholesterol/how-to-lower-your-cholesterol/",
            "NHS — как уменьшить количество насыщенных жиров",
          ],
          [
            "https://medlineplus.gov/howtolowercholesterolwithdiet.html",
            "MedlinePlus — роль растворимой клетчатки",
          ],
          [
            guide,
            "Европейские рекомендации — цели лечения и расчёт холестерина ЛПНП",
          ],
          [
            aha,
            "Американская кардиологическая ассоциация — липопротеины и атеросклероз",
          ],
        ],
      };
    case "triglycerides":
      return {
        updatedDate: articleSeo["/pokazateli/triglycerides"].updated,
        aboutContent: (
          <>
            <AnalysisIntro image={<LipidIllustration kind="tg" />}>
              <p>
                ТГ (триглицериды) — жиры, в которых организм запасает энергию.
                На бланке их также обозначают TG (триглицериды). После еды часть
                жиров поступает в кровь из кишечника. Печень тоже образует
                триглицериды, в том числе из избытка углеводов.
              </p>
            </AnalysisIntro>
            <h3 className={heading}>
              Чем триглицериды отличаются от холестерина?
            </h3>
            <p>
              Организм расходует триглицериды для получения энергии. Холестерин
              нужен для построения клеточных мембран и синтеза гормонов. В
              бланке эти вещества измеряют отдельно, поэтому их уровни могут
              меняться независимо друг от друга.
            </p>
          </>
        ),
        reference: (
          <>
            <h3 className={heading}>Норма триглицеридов натощак и после еды</h3>
            <p>
              По европейскому консенсусу у взрослых лаборатории отмечают
              повышение <strong>от 1,7 ммоль/л натощак</strong> и{" "}
              <strong>от 2,0 ммоль/л после еды</strong>.
            </p>
            <p>
              Например, 1,9 ммоль/л после завтрака ниже порога для пробы после
              еды. Если вы сдавали кровь натощак, такое же значение уже
              считается повышенным.
            </p>
          </>
        ),
        changesTitle: "Почему триглицериды повышены или понижены",
        changesContent: (
          <>
            <h3 className={heading}>
              Почему триглицериды повышены при нормальном холестерине?
            </h3>
            <p>
              После еды триглицериды могут заметно вырасти, а {total} обычно
              меняется мало. При повторном повышении натощак врач уточнит, как
              часто вы употребляете алкоголь и сладкие напитки, какие лекарства
              принимаете, есть ли диабет или заболевания почек.
            </p>
            <h3 className={heading}>
              Когда особенно важно обратиться к врачу?
            </h3>
            <p>
              При результате от 500 мг/дл (примерно 5,6 ммоль/л) натощак
              свяжитесь с врачом как можно скорее. При таком уровне повышается
              риск острого панкреатита — воспаления поджелудочной железы.
            </p>
            <h3 className={heading}>
              Почему одновременно повышены ЛПОНП и триглицериды?
            </h3>
            <p>
              ЛПОНП (липопротеины очень низкой плотности) доставляют
              триглицериды из печени в ткани. В некоторых лабораториях
              холестерин ЛПОНП рассчитывают по уровню триглицеридов. Если на
              бланке указан расчётный метод, эти две строки напрямую связаны.
            </p>
            <h3 className={heading}>
              Как снизить триглицериды с помощью питания?
            </h3>
            <p>
              При избытке калорий печень может превращать часть поступивших
              углеводов в триглицериды. Если вы часто пьёте сладкую газировку
              или сок, попробуйте заменить их водой или несладким чаем. Алкоголь
              тоже может повышать триглицериды.
            </p>
            <h3 className={heading}>Почему триглицериды понижены?</h3>
            <p>
              Низкие значения встречаются при недостаточном питании, нарушении
              всасывания жиров в кишечнике или повышенной активности щитовидной
              железы. Если уровень остаётся низким и вы теряете вес без видимой
              причины, обсудите это с врачом.
            </p>
          </>
        ),
        factorsContent: (
          <>
            <p>
              Если врач назначил повторный анализ натощак, посмотрите,{" "}
              <BiochemistryPreparationLink>
                как рассчитать время ужина перед сдачей крови
              </BiochemistryPreparationLink>
              .
            </p>
            <p>
              Если триглицериды повторно повышены натощак, особенно при низком
              уровне холестерина {hdl}, врач может предложить проверить обмен
              углеводов. Для оценки риска атеросклероза важен и холестерин {ldl}
              .
            </p>
            <ul role="list" className="list-none space-y-3">
              <li className="relative pl-7">
                {pointingHand}
                Чтобы выявить предиабет или диабет, проверяют {glucose} натощак
                или{" "}
                <Link
                  className={linkClass}
                  to={pointPath("glycated-hemoglobin")}
                >
                  HbA1c (гликированный гемоглобин)
                </Link>
                . Второй показатель отражает средний уровень глюкозы примерно за
                три месяца.
              </li>
              <li className="relative pl-7">
                {pointingHand}
                При подозрении на жировую болезнь печени врач может назначить{" "}
                <Link
                  className={linkClass}
                  to={pointPath("alanine-aminotransferase")}
                >
                  АЛТ (аланинаминотрансферазу)
                </Link>{" "}
                и{" "}
                <Link
                  className={linkClass}
                  to={pointPath("aspartate-aminotransferase")}
                >
                  АСТ (аспартатаминотрансферазу)
                </Link>
                .
              </li>
              <li className="relative pl-7">
                {pointingHand}
                Для расчёта{" "}
                <Link className={linkClass} to={pointPath("homa-ir")}>
                  HOMA-IR (индекса инсулинорезистентности)
                </Link>{" "}
                нужны глюкоза и{" "}
                <Link className={linkClass} to={pointPath("insulin")}>
                  инсулин
                </Link>{" "}
                натощак. Для обычной проверки на диабет этот расчёт не
                требуется.
              </li>
            </ul>
            <p>
              Если врач назначил повторное исследование натощак, уточните
              продолжительность перерыва в еде у лаборатории. При сравнении
              бланков проверьте единицы — число в мг/дл нельзя напрямую
              сопоставлять с числом в ммоль/л.
            </p>
          </>
        ),
        sources: [
          [
            "https://medlineplus.gov/ency/article/003493.htm",
            "MedlinePlus — причины низких и высоких триглицеридов",
          ],
          [
            "https://www.nhlbi.nih.gov/health/high-blood-triglycerides",
            "NHLBI — питание при повышенных триглицеридах",
          ],
          [
            "https://medlineplus.gov/vldlcholesterol.html",
            "MedlinePlus — ЛПОНП и триглицериды",
          ],
          [
            "https://www.niddk.nih.gov/health-information/diabetes/overview/what-is-diabetes/prediabetes-insulin-resistance",
            "NIDDK — обследование при подозрении на предиабет",
          ],
          [
            "https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash/diagnosis",
            "NIDDK — обследование печени",
          ],
          [
            "https://pubmed.ncbi.nlm.nih.gov/27235445/",
            "Европейский консенсус — пороги натощак и после еды",
          ],
          [
            "https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2021/07/27/21/04/2021-ACC-ECDP-Hypertriglyceridemia",
            "Американская коллегия кардиологов — причины повышения и риск панкреатита",
          ],
        ],
      };
  }
}

export function lipidPointContent(point: ArticlePoint) {
  const entry = content(point.alias);
  if (!entry) return {};
  const { reference, sources, aboutContent, ...sections } = entry;
  return {
    ...sections,
    aboutContent: (
      <>
        {aboutContent}
        <p>
          <Link className={linkClass} to={groupPath("lipidnyy-obmen")}>
            Как прочитать всю липидограмму на примере
          </Link>
        </p>
      </>
    ),
    referenceContent: (
      <>
        {reference}
        <h3 className={heading}>Референсные интервалы лабораторий</h3>
        <ArticleReferences point={point} sourcesBelow />
      </>
    ),
    additionalSources: (
      <>
        <ArticleMedicalSources alias={point.alias} />
        <ul className="list-disc space-y-2 pl-5">
          {sources.map(([url, label]) => (
            <li key={url}>
              <a href={url} className={linkClass}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </>
    ),
  };
}
