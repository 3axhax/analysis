import { Link } from "react-router-dom";
import { pointPath } from "@shared/catalog/article-routes.mjs";
import { newTab } from "../articles/article-link-target";
import {
  electrolyteTests,
  type Electrolyte,
} from "../articles/electrolyte-data";

const steps = [
  [
    "Потеря воды",
    "С потом организм теряет воду и соли. В поте натрия обычно меньше, чем в крови. Концентрация натрия в крови может вырасти.",
  ],
  [
    "Сигнал мозга",
    "Возникает жажда. Гипофиз выделяет больше вазопрессина — гормона, который помогает сохранять воду.",
  ],
  [
    "Ответ почек",
    "Почки возвращают больше воды в кровь. Мочи становится меньше, она более концентрированная.",
  ],
];
export function WaterBalance() {
  return (
    <figure className="rounded-2xl bg-cyan-50 p-4 text-cyan-950">
      <figcaption className="mb-4 text-center text-lg font-semibold">
        Что происходит, если в жару долго не пить
      </figcaption>
      <ol className="grid gap-8 md:grid-cols-3">
        {steps.map(([title, text], i) => (
          <li key={title} className="relative rounded-xl bg-white p-4">
            <div className="mb-3 flex items-center gap-2 font-semibold">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cyan-800 text-white">
                {i + 1}
              </span>
              {title}
            </div>
            {text}
            {i < steps.length - 1 && (
              <svg
                aria-hidden="true"
                className="absolute top-full left-1/2 size-8 -translate-x-1/2 rotate-90 text-cyan-800 md:top-1/2 md:left-full md:translate-x-0 md:-translate-y-1/2 md:rotate-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 32 32"
              >
                <path d="M4 16h23m-9-9 9 9-9 9" />
              </svg>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-4 rounded-xl bg-cyan-900 p-4 text-white">
        <strong>Когда потери воды восполнены,</strong> концентрация натрия
        возвращается к привычному уровню, жажда ослабевает и выделение
        вазопрессина уменьшается.
      </p>
    </figure>
  );
}

const pairs: [Electrolyte, Electrolyte, string, string][] = [
  [
    "na",
    "cl",
    "Баланс жидкости",
    "Натрий и хлориды — основные ионы жидкости вне клеток. При потере жидкости с рвотой организм теряет и соли. Уровень натрия при этом зависит ещё и от того, сколько воды человек выпил.",
  ],
  [
    "k",
    "mg",
    "Потери калия",
    "При нехватке магния почки могут выводить больше калия. Поэтому, если калий остаётся низким, врач может проверить магний.",
  ],
  [
    "ca",
    "p",
    "Действие паратгормона",
    "Когда свободного кальция в крови становится мало, паращитовидные железы выделяют больше паратгормона. Он помогает повысить уровень кальция и усиливает выведение фосфатов с мочой.",
  ],
];
export function ElectrolytePairs() {
  return (
    <figure className="space-y-3">
      <figcaption>
        Три пары показателей, которые полезно оценивать вместе. Нажмите на
        название, чтобы открыть подробную расшифровку.
      </figcaption>
      {pairs.map(([left, right, title, info]) => (
        <div
          key={left}
          className="grid items-center gap-4 rounded-xl border border-cyan-800/20 p-4 md:grid-cols-[16rem_1fr]"
        >
          <div className="flex items-start justify-center">
            {[left, right].map((id, i) => (
              <Link
                key={id}
                {...newTab}
                className="group relative flex flex-1 flex-col items-center text-center text-sm font-medium text-cyan-900 dark:text-cyan-100"
                to={pointPath(id)}
              >
                {i === 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-4 w-8 border-t-2 border-dotted border-cyan-600"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={
                    "mb-2 grid size-14 place-items-center rounded-full text-xl font-bold " +
                    (i
                      ? "bg-orange-100 text-orange-900"
                      : "bg-cyan-800 text-white")
                  }
                >
                  {electrolyteTests[id].split("(")[1].slice(0, -1)}
                </span>
                <span className="bg-underline-hover">
                  {electrolyteTests[id].split(" (")[0]}
                </span>
              </Link>
            ))}
          </div>
          <div>
            <strong className="block text-lg text-cyan-900 dark:text-cyan-200">
              {title}
            </strong>
            {info}
          </div>
        </div>
      ))}
    </figure>
  );
}

export function MineralBalance() {
  return (
    <figure className="space-y-3 rounded-2xl bg-cyan-50 p-4 text-center text-cyan-950">
      <figcaption className="font-semibold">
        Что происходит, когда в крови становится меньше свободного кальция
      </figcaption>
      <div aria-hidden="true" className="text-2xl">
        ↓
      </div>
      <p className="rounded-xl bg-cyan-900 p-4 text-white">
        Паращитовидные железы выделяют больше паратгормона. Он действует сразу
        несколькими путями.
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        {[
          [
            "Почки сохраняют кальций",
            "В кровь возвращается больше кальция, а с мочой выводится больше фосфатов.",
          ],
          [
            "Образуется кальцитриол",
            "Почки превращают больше витамина D в активную форму. Благодаря ей кишечник усваивает больше кальция и фосфатов из пищи.",
          ],
        ].map(([title, body]) => (
          <div key={title} className="flex flex-col gap-2">
            <span aria-hidden="true" className="text-2xl">
              ↓
            </span>
            <div className="grow rounded-xl bg-white p-4">
              <strong className="mb-1 block text-cyan-900">{title}</strong>
              {body}
            </div>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="text-2xl">
        ↓
      </div>
      <p className="rounded-xl border border-orange-300 bg-orange-50 p-3">
        Когда уровень свободного кальция восстанавливается, выделение
        паратгормона уменьшается.
      </p>
    </figure>
  );
}
