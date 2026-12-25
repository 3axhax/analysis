import { Link } from "react-router-dom";
import { pointPath } from "@shared/catalog/article-routes.mjs";
import { ironLink } from "./iron-data";

const tests = [
  [
    "transferrin",
    "Трансферрин",
    "Сколько в крови белка, который переносит железо?",
  ],
  [
    "ferritin",
    "Ферритин",
    "Сколько железа осталось в запасе? При воспалении ферритин может расти.",
  ],
  [
    "ferrum",
    "Сывороточное железо",
    "Сколько железа циркулирует в сыворотке в момент взятия крови?",
  ],
  [
    "tibc",
    "ОЖСС",
    "Сколько железа могут связать белки сыворотки, если заполнить все свободные места?",
  ],
  [
    "transferrin-saturation",
    "TSAT",
    "Какая доля мест на трансферрине уже занята железом?",
  ],
];
const subheading = "text-xl font-medium";
export function Comparison() {
  return (
    <div className="overflow-hidden rounded-xl border border-cyan-800/20">
      <table className="w-full table-fixed text-left text-sm leading-6 wrap-anywhere sm:text-base">
        <thead className="bg-cyan-900 text-white">
          <tr>
            <th scope="col" className="w-[38%] p-2 sm:p-4">
              Показатель
            </th>
            <th scope="col" className="p-2 sm:p-4">
              На какой вопрос отвечает
            </th>
          </tr>
        </thead>
        <tbody>
          {tests.map(([alias, label, question]) => (
            <tr
              key={alias}
              className="border-t border-cyan-800/15 even:bg-cyan-50 dark:even:bg-cyan-950"
            >
              <th scope="row" className="p-2 align-top font-medium sm:p-4">
                {alias === "transferrin" ? (
                  label
                ) : (
                  <Link className={ironLink} to={pointPath(alias)}>
                    {label}
                  </Link>
                )}
                {alias === "tibc" &&
                  " (общая железосвязывающая способность сыворотки)"}
                {alias === "transferrin-saturation" &&
                  " (насыщение трансферрина железом)"}
              </th>
              <td className="p-2 align-top sm:p-4">{question}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function Preparation() {
  return (
    <ol className="list-decimal space-y-3 pl-5">
      <li>
        Проверьте направление. Если назначен только трансферрин, уточните в
        лаборатории, нужно ли сдавать кровь натощак. Для самого белка некоторые
        лаборатории не устанавливают ограничений по еде.
      </li>
      <li>
        Если одновременно определяют сывороточное железо или насыщение
        трансферрина, лаборатория может попросить прийти утром натощак. Время
        последнего приёма пищи особенно важно для оценки железа.
      </li>
      <li>
        Сообщите врачу о препаратах железа и поливитаминах. Уточните, когда
        принять очередную дозу перед анализом. Самостоятельно отменять
        назначенное лечение не следует.
      </li>
    </ol>
  );
}
export function Questions() {
  return (
    <>
      <h3 className={subheading}>
        Может ли трансферрин быть нормальным при дефиците железа?
      </h3>
      <p>
        Да. Например, при сочетании дефицита железа и воспаления на концентрацию
        белка действуют два противоположных фактора. Врач сопоставит результат с
        ферритином, насыщением трансферрина и признаками воспаления.
      </p>
      <h3 className={subheading}>
        Почему при беременности трансферрин повышается?
      </h3>
      <p>
        Во время беременности печень может вырабатывать больше трансферрина.
        Само повышение не доказывает дефицит железа. Обсудите с врачом срок
        беременности, ферритин и{" "}
        <Link
          className={ironLink}
          to="/articles/obshchiy-analiz-krovi-pri-beremennosti/"
        >
          общий анализ крови при беременности
        </Link>
        .
      </p>
      <h3 className={subheading}>
        Можно ли рассчитать насыщение по одному трансферрину?
      </h3>
      <p>
        Нет. Понадобится и концентрация сывороточного железа. Если в бланке есть
        общая железосвязывающая способность сыворотки, воспользуйтесь{" "}
        <Link
          className={ironLink}
          to={pointPath("transferrin-saturation") + "#point-changes"}
        >
          формулой и примером расчёта насыщения
        </Link>
        .
      </p>
    </>
  );
}
