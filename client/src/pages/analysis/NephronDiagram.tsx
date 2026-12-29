const steps = [
  [
    "Клубочек фильтрует кровь",
    "Вода и небольшие молекулы проходят из капилляров в капсулу клубочка. Так образуется первичная моча. Клетки крови и почти весь белок остаются в сосудах.",
  ],
  [
    "Каналец возвращает нужное",
    "Из канальца обратно в кровь поступают почти вся вода, глюкоза и часть солей. В обратном направлении, из крови в каналец, переходят некоторые вещества, например избыток ионов водорода.",
  ],
  [
    "Моча поступает в собирательную трубочку",
    "Здесь часть воды ещё может вернуться в кровь. Оставшаяся жидкость с продуктами обмена направляется к почечной лоханке, затем по мочеточнику в мочевой пузырь.",
  ],
];

export function NephronDiagram() {
  return (
    <>
      <h2 id="nephron">Как нефрон фильтрует кровь</h2>
      <p>
        Нефрон — это крошечная рабочая единица почки. В нём кровь и
        отфильтрованная жидкость движутся по разным путям.
      </p>
      <figure className="rounded-2xl border border-cyan-800/20 bg-cyan-50 p-4 text-cyan-950 sm:p-6">
        <div className="grid items-center gap-5 md:grid-cols-[minmax(0,2fr)_3fr]">
          <div className="mx-auto w-full max-w-sm rounded-xl bg-white p-2">
            <svg
              viewBox="0 0 300 340"
              className="w-full"
              role="img"
              aria-label="Схема нефрона. Кровь проходит через клубочек и сосуды вокруг канальца. Фильтрат из капсулы течёт по канальцу через петлю Генле в собирательную трубочку."
            >
              <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                <circle
                  cx="87"
                  cy="82"
                  r="52"
                  stroke="#0891b2"
                  strokeWidth="6"
                  fill="#cffafe"
                />
                <path
                  stroke="#be3444"
                  strokeWidth="10"
                  d="M10 62H65 C96 62 64 118 107 99 S102 31 79 65 S60 126 102 97 S64 33 60 81 S113 116 113 73 S82 59 92 87 Q96 106 60 106 H10"
                />
                <path
                  stroke="#db6970"
                  strokeWidth="5"
                  d="M37 106 Q16 154 67 161 T121 205 V272 Q121 321 162 321 T205 271 V179 Q205 146 248 146 H286"
                />
                <path
                  stroke="#0891b2"
                  strokeWidth="16"
                  d="M137 83 C173 83 145 33 179 40 S158 121 130 118 Q82 119 82 139 T143 156 V273 Q143 299 162 299 T182 273 V132 C182 94 231 127 231 91 S200 51 203 71 S248 117 264 100 M264 52 V304"
                />
                <path
                  stroke="#fff"
                  strokeWidth="3"
                  d="M18 57l6 5-6 5 M26 101l-6 5 6 5 M138 209l5 6 5-6 M177 217l5-6 5 6 M259 179l5 6 5-6 M259 275l5 6 5-6"
                />
                <path
                  stroke="#155e75"
                  strokeWidth="3"
                  d="M81 91l13 22m-9-3 9 3 2-9 M141 243h-19m6-5-6 5 6 5 M204 190h-21m6-5-6 5 6 5"
                />
                <path stroke="#0891b2" strokeWidth="5" d="M255 308l9 10 9-10" />
              </g>
              {[
                [38, 29],
                [94, 232],
                [231, 275],
              ].map(([x, y], i) => (
                <g key={x}>
                  <circle cx={x} cy={y} r="15" fill="#164e63" />
                  <text
                    x={x}
                    y={y + 6}
                    fontSize="18"
                    fontWeight="bold"
                    textAnchor="middle"
                    fill="white"
                  >
                    {i + 1}
                  </text>
                </g>
              ))}
            </svg>
            <div className="flex flex-wrap justify-center gap-4 pb-2 text-sm font-medium">
              <span className="text-rose-800">● Кровь</span>
              <span className="text-cyan-800">● Фильтрат и моча</span>
            </div>
          </div>
          <ol className="list-none space-y-4 p-0">
            {steps.map(([title, body], i) => (
              <li className="relative pl-10" key={title}>
                <span
                  aria-hidden="true"
                  data-markdown-ignore=""
                  className="absolute left-0 top-0 grid size-8 place-items-center rounded-full bg-cyan-900 font-bold text-white"
                >
                  {i + 1}
                </span>
                <strong className="block">{title}</strong> {body}
              </li>
            ))}
          </ol>
        </div>
        <figcaption className="mt-4 border-t border-cyan-800/20 pt-3 text-sm">
          Упрощённая схема по{" "}
          <a
            href="https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-underline-hover text-cyan-800"
          >
            материалам NIDDK о работе почек
          </a>
          . Стрелки показывают направление движения жидкости и растворённых
          веществ.
        </figcaption>
      </figure>
    </>
  );
}
