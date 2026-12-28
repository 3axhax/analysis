import { ArrowRightIcon } from "@heroicons/react/24/outline";

const stages = [
  [
    "glucose",
    "После еды",
    "Глюкоза из пищи поступает в кровь. Уровень сахара повышается.",
  ],
  [
    "insulin",
    "Ответ поджелудочной железы",
    "В ответ на рост глюкозы бета-клетки выделяют больше инсулина.",
  ],
  [
    "cell",
    "Действие инсулина",
    "Мышцы и жировая ткань забирают больше глюкозы из крови. Печень выделяет меньше глюкозы.",
  ],
] as const;

function Cell() {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 100" className="h-24 w-full">
      <ellipse
        cx="115"
        cy="50"
        rx="54"
        ry="40"
        fill="#cffafe"
        stroke="#0891b2"
        strokeWidth="3"
      />
      <ellipse cx="134" cy="51" rx="18" ry="15" fill="#0e7490" />
      {[
        [19, 27],
        [35, 70],
        [91, 35],
        [103, 68],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={`translate(${x} ${y})`}
          d="M-9 0 -4.5 -8H4.5L9 0 4.5 8H-4.5Z"
          fill="#fbbf24"
          stroke="#d97706"
          strokeWidth="1.5"
        />
      ))}
      <path
        d="M31 49H79M70 41L79 49 70 57"
        fill="none"
        stroke="#155e75"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
    </svg>
  );
}
export function GlucoseDiagram() {
  return (
    <figure className="rounded-2xl border border-cyan-800/20 bg-cyan-50 p-3 sm:p-5 dark:bg-cyan-950">
      <ol className="grid gap-8 md:grid-cols-3">
        {stages.map(([key, title, description], i) => (
          <li
            className="relative rounded-xl bg-white p-4 text-slate-900"
            key={key}
          >
            <div
              aria-hidden="true"
              className="flex items-center justify-center"
            >
              {key === "cell" ? (
                <Cell />
              ) : (
                <img
                  src={`/images/carbohydrates/${key}-480.webp`}
                  alt=""
                  loading="lazy"
                  width="144"
                  height="96"
                  className="h-24 w-36 object-contain"
                />
              )}
            </div>
            <strong className="my-2 block text-cyan-900">
              {i + 1}. {title}
            </strong>
            {description}
            {i < 2 && (
              <ArrowRightIcon
                aria-hidden="true"
                className="absolute -bottom-7 left-1/2 size-6 -translate-x-1/2 rotate-90 text-cyan-700 md:top-1/2 md:-right-7 md:left-auto md:translate-x-0 md:-translate-y-1/2 md:rotate-0 dark:text-cyan-300"
              />
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 rounded-xl bg-cyan-900 px-4 py-3 text-white">
        Когда уровень глюкозы в крови снижается, поджелудочная железа выделяет
        меньше инсулина.
      </figcaption>
    </figure>
  );
}
