import { Link } from "react-router-dom";
import {
  groupPath,
  guidePath,
  pointPath,
} from "@shared/catalog/article-routes.mjs";

const linkClass =
  "text-cyan-800 underline underline-offset-4 dark:text-cyan-200";
const heading = "text-xl font-medium";

export function CholesterolIntroduction() {
  return (
    <>
      <p>
        В биохимическом анализе крови найдите строку{" "}
        <strong>CHOL (общий холестерин)</strong>. Она показывает, сколько
        холестерина содержится во всех липопротеинах крови вместе. Если
        результат повышен, посмотрите, какая часть приходится на липопротеины
        низкой и высокой плотности.
      </p>
      <p>
        Холестерин входит в состав клеточных мембран. Организм использует его
        для образования гормонов, витамина D и желчных кислот. В крови
        холестерин перемещается в составе частиц, которые называют
        липопротеинами.
      </p>
      <figure className="space-y-2">
        <img
          src="/images/lipids/cholesterol-1200.webp"
          srcSet="/images/lipids/cholesterol-600.webp 600w, /images/lipids/cholesterol-1200.webp 1200w"
          sizes="(min-width: 1280px) 872px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
          alt="Липопротеин в разрезе. Под оболочкой видно ядро из липидов."
          width="1200"
          height="800"
          fetchPriority="high"
          itemProp="image"
          className="w-full rounded-2xl"
        />
        <figcaption className="text-sm text-gray-600 dark:text-gray-300">
          Условная модель липопротеина. Такие частицы переносят холестерин и
          другие липиды в крови.
        </figcaption>
      </figure>
      <h3 className={heading}>Что значит «плохой» и «хороший» холестерин?</h3>
      <p>
        В обоих случаях речь идёт об одном веществе. Разница в том, какие
        частицы его переносят. В{" "}
        <Link className={linkClass} to={groupPath("lipidnyy-obmen")}>
          липидограмме
        </Link>{" "}
        эти показатели идут отдельными строками.
      </p>
      <figure className="overflow-hidden rounded-2xl bg-cyan-950 text-white">
        <img
          src="/images/lipids/ldl-hdl-1200.webp"
          srcSet="/images/lipids/ldl-hdl-600.webp 600w, /images/lipids/ldl-hdl-1200.webp 1200w"
          sizes="(min-width: 1280px) 872px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
          alt="Слева — артерия с отложениями холестерина в стенке. Справа — частицы, переносящие холестерин к печени."
          width="1200"
          height="600"
          loading="lazy"
          className="w-full"
        />
        <figcaption className="grid grid-cols-2 gap-2 p-3 text-center text-sm sm:text-base">
          <span>ЛПНП (липопротеины низкой плотности)</span>
          <span>ЛПВП (липопротеины высокой плотности)</span>
        </figcaption>
      </figure>
      <ul className="list-disc pl-5">
        <li>
          <Link className={linkClass} to={pointPath("ldl-cholesterol")}>
            ЛПНП
          </Link>{" "}
          (липопротеины низкой плотности, LDL). Если холестерина в этих частицах
          много, он может накапливаться в стенках артерий и участвовать в
          образовании бляшек.
        </li>
        <li>
          <Link className={linkClass} to={pointPath("hdl-cholesterol")}>
            ЛПВП
          </Link>{" "}
          (липопротеины высокой плотности, HDL). Эти частицы помогают переносить
          холестерин обратно в печень.
        </li>
        <li>
          <Link className={linkClass} to={pointPath("triglycerides")}>
            Триглицериды
          </Link>{" "}
          — другой вид жиров. Их оценивают вместе с холестерином, но к общему
          холестерину не прибавляют.
        </li>
      </ul>
      <h3 className={heading}>
        Общий холестерин 5,6 ммоль/л — что ещё посмотреть?
      </h3>
      <p>
        Допустим, у двух человек одинаковый результат. Вычтем из него холестерин
        ЛПВП. Получим{" "}
        <a
          className={linkClass}
          href="https://www.nhs.uk/conditions/high-cholesterol/cholesterol-levels/"
        >
          холестерин не-ЛПВП
        </a>
        . Он включает холестерин ЛПНП и других частиц, способных участвовать в
        образовании бляшек.
      </p>
      <div className="rounded-xl bg-cyan-50 p-4 dark:bg-gray-800">
        <table className="w-full text-left text-sm sm:text-base">
          <caption className="pb-3 text-left font-medium">
            Два примера липидограммы, ммоль/л
          </caption>
          <thead>
            <tr>
              <th scope="col">Показатель</th>
              <th scope="col">Пример 1</th>
              <th scope="col">Пример 2</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Общий холестерин", "5,6", "5,6"],
              ["Холестерин ЛПВП", "1,2", "1,8"],
              ["Холестерин не-ЛПВП", "4,4", "3,8"],
            ].map(([label, first, second]) => (
              <tr
                key={label}
                className="border-t border-cyan-800/20 last:font-semibold"
              >
                <th scope="row" className="w-1/2 py-2 pr-2 font-normal">
                  {label}
                </th>
                <td>{first}</td>
                <td>{second}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        В первом примере холестерин не-ЛПВП выше на 0,6 ммоль/л. По одной строке
        общего холестерина эту разницу не видно. Для оценки риска врачу
        понадобятся и другие данные. Если в бланке есть все показатели, внесите
        их в{" "}
        <a className={linkClass} href="#article-analysis">
          форму расшифровки
        </a>
        .
      </p>
    </>
  );
}

export function CholesterolAdultGuide() {
  return (
    <>
      <h3 className={heading}>
        Какая норма холестерина у женщин и мужчин после 50 лет?
      </h3>
      <p>
        Для здоровых взрослых женщин и мужчин{" "}
        <a
          className={linkClass}
          href="https://www.nhs.uk/conditions/high-cholesterol/cholesterol-levels/"
        >
          Национальная служба здравоохранения Великобритании
        </a>{" "}
        приводит общий ориентир — <strong>ниже 5 ммоль/л</strong>. Отдельной
        верхней границы для тех, кому исполнилось 50 лет, в этих рекомендациях
        нет.
      </p>
      <p>
        После менопаузы уровень холестерина у женщин может вырасти. У женщин и
        мужчин с возрастом меняется и риск сердечно-сосудистых заболеваний.
        Чтобы определить индивидуальную цель для холестерина ЛПНП, врач
        учитывает давление, курение, диабет, перенесённые инфаркты и инсульты.
      </p>
      <h3 className={heading}>Почему в таблице другие границы?</h3>
      <p>
        Референсный интервал описывает значения в определённой группе людей.
        Например, если вы смотрите анализ ребёнка, выберите строку для его
        возраста и пола. Переносить на ребёнка ориентир для взрослых нельзя.
        Подробнее о том,{" "}
        <Link
          className={linkClass}
          to={guidePath("referensnye-znacheniya-i-optimumy")}
        >
          чем референс отличается от оптимума
        </Link>
        .
      </p>
    </>
  );
}

export function CholesterolComparison() {
  return (
    <>
      <h3 className={heading}>Нужно ли сдавать кровь на холестерин натощак?</h3>
      <p>
        Проверьте направление. Для некоторых исследований липидов врач может
        попросить прийти натощак. Уточните в лаборатории, сколько времени должно
        пройти после еды, особенно если вместе с холестерином вы сдаёте
        триглицериды.
      </p>
      <h3 className={heading}>Что делать, если общий холестерин повышен?</h3>
      <p>
        Если вы сдавали только общий холестерин, обсудите с врачом полную
        липидограмму. Расскажите, были ли у близких родственников ранние
        инфаркты или инсульты. Если вы уже принимаете препараты для снижения
        холестерина, не меняйте дозу самостоятельно.
      </p>
    </>
  );
}
