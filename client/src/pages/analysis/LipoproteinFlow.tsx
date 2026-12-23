const stages = [
  {
    name: "ЛПОНП",
    density: "Очень низкая плотность",
    detail: "Переносят триглицериды из печени к тканям.",
    size: 108,
    gold: 13,
  },
  {
    name: "ЛППП",
    density: "Промежуточная плотность",
    detail: "Образуются, когда частицы отдают часть триглицеридов.",
    size: 86,
    gold: 7,
  },
  {
    name: "ЛПНП",
    density: "Низкая плотность",
    detail: "Переносят преимущественно холестерин.",
    size: 68,
    gold: 2,
  },
];

function Particle({ size, gold }: { size: number; gold: number }) {
  const beads = Array.from({ length: 19 }, (_, i) => {
    const radius = i === 0 ? 0 : i < 7 ? 15 : 30;
    const angle = (i * Math.PI) / (i < 7 ? 3 : 6);
    return [50 + radius * Math.cos(angle), 50 + radius * Math.sin(angle)];
  });
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="drop-shadow-md"
    >
      <circle
        cx="50"
        cy="50"
        r="44"
        fill="#ecfeff"
        stroke="#0e7490"
        strokeWidth="6"
      />
      <circle
        cx="50"
        cy="50"
        r="44"
        fill="none"
        stroke="#67e8f9"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="0.1 8.54"
      />
      {beads.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="6.8" fill={(i * 7) % 19 < gold ? "#f59e0b" : "#0891b2"} />
          <circle cx="-2" cy="-2" r="2.4" fill="white" opacity=".45" />
        </g>
      ))}
    </svg>
  );
}

export function LipoproteinFlow() {
  return (
    <figure className="overflow-hidden rounded-2xl bg-linear-to-br from-cyan-950 via-cyan-900 to-cyan-800 p-4 text-white sm:p-6">
      <figcaption className="text-xl font-medium leading-tight sm:text-2xl">
        Как образуются липопротеины низкой плотности
      </figcaption>
      <div className="my-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-amber-400" />
          Триглицериды
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-cyan-400" />
          Холестерин
        </span>
      </div>
      <ol className="grid gap-6 text-center leading-snug sm:grid-cols-3">
        {stages.map((stage, i) => (
          <li
            key={stage.name}
            className="relative rounded-xl bg-linear-to-b from-cyan-100 to-white p-3 text-slate-800"
          >
            {i > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 z-10 grid size-9 -translate-x-1/2 -translate-y-1/2 rotate-90 place-items-center rounded-full bg-amber-400 text-cyan-950 shadow-sm sm:top-1/2 sm:-left-3 sm:rotate-0"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 12h16m-7-7 7 7-7 7" />
                </svg>
              </span>
            )}
            <div className="grid h-28 place-items-center">
              <Particle size={stage.size} gold={stage.gold} />
            </div>
            <strong className="block text-2xl text-cyan-900">
              {stage.name}
            </strong>
            <p className="text-sm font-medium text-cyan-800 sm:min-h-10">
              {stage.density}
            </p>
            <p className="mt-2 border-t border-cyan-200 pt-2">{stage.detail}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-sm leading-snug text-cyan-50">
        Часть промежуточных частиц захватывает печень, остальные могут
        превратиться в ЛПНП. Размеры частиц и доли липидов показаны условно.
      </p>
    </figure>
  );
}
