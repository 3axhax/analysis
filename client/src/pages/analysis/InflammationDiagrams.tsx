const steps = [
  [
    "Повреждение тканей",
    "При травме или инфекции иммунные клетки распознают угрозу.",
  ],
  ["Сигнал", "Клетки выделяют сигнальные вещества, в том числе интерлейкин-6."],
  [
    "Ответ печени",
    "Печень усиливает выработку С-реактивного белка. Его уровень в крови растёт.",
  ],
];
export function InflammationResponse() {
  return (
    <figure className="rounded-2xl bg-cyan-50 p-4 dark:bg-cyan-950">
      <figcaption className="mb-4 font-medium">
        Как воспаление приводит к росту СРБ
      </figcaption>
      <ol className="grid gap-8 md:grid-cols-3">
        {steps.map(([name, detail], i) => (
          <li
            key={name}
            className={
              "relative rounded-xl p-4 " +
              (i === 1 ? "bg-cyan-800 text-white" : "bg-white text-cyan-950")
            }
          >
            <span
              aria-hidden="true"
              className="mb-2 flex size-8 items-center justify-center rounded-full bg-cyan-100 font-bold text-cyan-900"
            >
              {i + 1}
            </span>
            <strong>{name}</strong>
            <p>{detail}</p>
            {i < 2 && (
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-full flex size-8 -translate-x-1/2 rotate-90 items-center justify-center text-2xl text-orange-700 md:left-full md:top-1/2 md:translate-x-0 md:-translate-y-1/2 md:rotate-0 dark:text-orange-300"
              >
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
const curves = [
  [
    "Прокальцитонин",
    "#c2410c",
    "M10 118 C32 118 30 18 86 18 S145 118 330 118",
    "",
  ],
  ["СРБ", "#0e7490", "M10 118 C86 118 80 18 150 18 S223 118 330 118", "10 5"],
  ["СОЭ", "#6d28d9", "M10 118 C118 118 124 18 218 18 Q296 18 330 70", "2 6"],
];
export function MarkerTrends() {
  return (
    <figure className="space-y-3 rounded-xl border border-cyan-800/20 bg-white p-4 text-slate-900">
      <figcaption className="font-medium">
        Возможная динамика при тяжёлой бактериальной инфекции и последующем
        улучшении
      </figcaption>
      <p className="text-sm">
        Изменение каждого показателя относительно его исходного уровня
      </p>
      <svg
        className="mx-auto block w-full max-w-2xl"
        viewBox="0 0 340 135"
        role="img"
        aria-label="В этом примере первым растёт прокальцитонин, затем СРБ. СОЭ меняется медленнее и остаётся повышенной дольше."
      >
        <path
          d="M10 10V120H333 M6 16L10 10L14 16 M327 116L333 120L327 124"
          stroke="#64748b"
          fill="none"
        />
        {curves.map(([name, color, path, dash]) => (
          <path
            key={name}
            d={path}
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={dash}
          />
        ))}
      </svg>
      <div className="mx-auto flex w-full max-w-2xl justify-between gap-2 text-sm">
        <span>Начало реакции</span>
        <span>Время →</span>
      </div>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {curves.map(([name, color, , dash]) => (
          <li className="flex items-center gap-2" key={name}>
            <svg width="40" height="8" aria-hidden="true">
              <path
                d="M2 4H38"
                stroke={color}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={dash}
              />
            </svg>
            {name}
          </li>
        ))}
      </ul>
      <p className="text-sm">
        На графике можно сравнить, какой показатель начинает расти или снижаться
        раньше. Линии условные, у каждой своя шкала. По высоте пиков нельзя
        оценить тяжесть болезни, а по расстоянию между ними — выбрать день
        повторного анализа.
      </p>
    </figure>
  );
}
