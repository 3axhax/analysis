import { Link } from "react-router-dom";
import { pointPath, groupPath } from "@shared/catalog/article-routes.mjs";
import { newTab } from "./article-link-target";

export function NitrogenPath({ ammonia }: { ammonia: boolean }) {
  const steps = ammonia
    ? [
        [
          "Кишечник и ткани",
          "При распаде аминокислот и работе кишечных бактерий образуется аммиак.",
        ],
        ["Кровь", "Кровь из кишечника несёт аммиак в печень."],
        [
          "Печень",
          "Ферменты цикла мочевины помогают превратить токсичный аммиак в мочевину.",
        ],
        ["Почки", "Мочевина поступает с кровью в почки и выводится с мочой."],
      ]
    : [
        [
          "Белки",
          "Организм расщепляет белки пищи и собственных тканей до аминокислот.",
        ],
        ["Аммиак", "При переработке аминокислот образуется аммиак."],
        [
          "Мочевина",
          "Печень превращает аммиак в мочевину. Она поступает в кровь.",
        ],
        [
          "Выведение",
          "Почки фильтруют кровь. Часть мочевины возвращается в кровь, остальная выводится с мочой.",
        ],
      ];
  const link = "bg-underline-hover text-cyan-800 dark:text-cyan-200";
  return (
    <figure className="space-y-4">
      <ol className="grid list-none gap-8 p-0 md:grid-cols-2 md:gap-x-10">
        {steps.map(([title, text], i) => (
          <li
            key={title}
            className={`relative rounded-xl border border-cyan-800/20 p-4 ${i === 2 ? "bg-cyan-800 text-white md:col-start-2 md:row-start-2" : "bg-cyan-50 text-cyan-950"}`}
          >
            <strong className="mb-1 flex items-center gap-2">
              <span
                data-markdown-ignore=""
                aria-hidden="true"
                className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-cyan-900"
              >
                {i + 1}
              </span>
              {title}
            </strong>{" "}
            {text}
            {i < 3 && (
              <span
                aria-hidden="true"
                data-markdown-ignore=""
                className="absolute inset-x-0 top-full grid h-8 place-items-center text-2xl text-cyan-900 dark:text-cyan-100"
              >
                <span className={i === 1 ? "" : "md:hidden"}>↓</span>
              </span>
            )}
            {i !== 1 && i !== 3 && (
              <span
                data-markdown-ignore=""
                aria-hidden="true"
                className={`absolute top-1/2 hidden w-10 -translate-y-1/2 text-center text-2xl text-cyan-900 md:block dark:text-cyan-100 ${i === 0 ? "left-full" : "right-full"}`}
              >
                {i === 0 ? "→" : "←"}
              </span>
            )}
          </li>
        ))}
      </ol>
      <figcaption>
        {ammonia ? (
          <>
            Когда печень не справляется с переработкой аммиака, он может
            накапливаться в крови. Подробнее о том, что показывают{" "}
            <Link className={link} {...newTab} to={groupPath("pechen")}>
              печёночные пробы
            </Link>
            .
          </>
        ) : (
          <>
            Поэтому при оценке мочевины важны два вопроса. Сколько её образуется
            в печени и как быстро её выводят почки? Про первый этап подробнее
            рассказываем в статье об{" "}
            <Link className={link} {...newTab} to={pointPath("ammonia")}>
              аммиаке в крови
            </Link>
            .
          </>
        )}
      </figcaption>
      <p className="text-sm">
        По{" "}
        <a
          className={link}
          {...newTab}
          href="https://medlineplus.gov/lab-tests/ammonia-levels/"
        >
          материалам MedlinePlus об обмене аммиака
        </a>
        .
      </p>
    </figure>
  );
}
