const card = "rounded-xl bg-white p-3 shadow-sm";
function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className="mx-auto size-8 rotate-90 text-cyan-700 md:rotate-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3"
    >
      <path d="M3 16h26M19 6l10 10-10 10" />
    </svg>
  );
}

export function ProteinCycle() {
  return (
    <figure className="rounded-2xl bg-cyan-50 p-4 text-center text-cyan-950">
      <figcaption className="mb-4 text-lg font-semibold">
        От пищевого белка до белков организма
      </figcaption>
      <div className="grid items-center gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <div className={card}>
          <strong>Белки пищи</strong>
          <p>
            В желудке и тонкой кишке ферменты расщепляют их на более мелкие
            части.
          </p>
        </div>
        <Arrow />
        <div className="rounded-xl bg-cyan-800 p-3 text-white">
          <strong>Аминокислоты</strong>
          <p>
            Из кишечника они поступают в кровь и становятся доступны клеткам.
          </p>
        </div>
        <Arrow />
        <div className={card}>
          <strong>Новые белки</strong>
          <p>
            Например, клетки печени собирают из аминокислот альбумин, а
            плазматические клетки — антитела.
          </p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 text-left md:grid-cols-2">
        <div className="rounded-lg border-l-4 border-teal-600 bg-white p-3">
          <strong>Повторное использование</strong>
          <p>
            При распаде собственных белков высвобождаются аминокислоты. Из них
            клетки снова строят белки.
          </p>
        </div>
        <div className="rounded-lg border-l-4 border-orange-500 bg-white p-3">
          <strong>Выведение азота</strong>
          <p>
            При расщеплении аминокислот образуется аммиак. Печень превращает его
            в мочевину, которую почки выводят с мочой.
          </p>
        </div>
      </div>
    </figure>
  );
}

// Schematic peak positions, not patient measurements.
const patterns = [
  [
    "Типичная протеинограмма",
    "Самый высокий пик слева — альбумин. Справа виден невысокий широкий подъём гамма-фракции.",
    [93, 12, 23, 21, 15, 0],
  ],
  [
    "Рост альфа-фракций",
    "При остром воспалении пики альфа-1 и альфа-2 могут вырасти, а пик альбумина — уменьшиться.",
    [69, 24, 43, 21, 15, 0],
  ],
  [
    "Широкая гамма-зона",
    "При увеличении количества разных антител поднимается широкий участок кривой справа.",
    [78, 12, 23, 21, 45, 0],
  ],
  [
    "Узкий дополнительный пик",
    "В этом примере М-пик находится в гамма-зоне. Уточнить природу белка помогает иммунофиксация.",
    [80, 12, 23, 21, 12, 80],
  ],
] as const;
const peaks = [
  [43, 12],
  [99, 8],
  [142, 12],
  [191, 13],
  [267, 27],
  [269, 3],
] as const;
function curve(heights: readonly number[]) {
  return Array.from({ length: 321 }, (_, x) => {
    const y =
      108 -
      peaks.reduce(
        (sum, [center, width], i) =>
          sum + heights[i] * Math.exp(-0.5 * ((x - center) / width) ** 2),
        0,
      );
    return (x === 0 ? "M" : "L") + x + " " + y.toFixed(1);
  }).join(" ");
}
const reference = curve(patterns[0][2]);
export function ProteinGraphs() {
  return (
    <figure className="space-y-4">
      <figcaption>
        Учебные кривые в одном масштабе. Слева направо идут альбумин, альфа-1
        (α1), альфа-2 (α2), бета (β) и гамма (γ). Пунктир показывает типичную
        кривую для сравнения.
      </figcaption>
      <div className="grid gap-3 md:grid-cols-2">
        {patterns.map(([title, description, heights], index) => {
          const line = index ? curve(heights) : reference;
          return (
            <div
              key={title}
              className="rounded-xl border border-cyan-800/20 bg-white p-3 text-slate-800"
            >
              <strong className="text-lg text-cyan-900">{title}</strong>
              <svg
                role="img"
                aria-label={title}
                viewBox="0 0 320 138"
                className="my-2 w-full"
              >
                {index > 0 && (
                  <rect
                    x={index === 1 ? 77 : 220}
                    y="4"
                    width={index === 1 ? 90 : 99}
                    height="104"
                    rx="6"
                    fill="#ffedd5"
                  />
                )}
                <path d={line + " L320 108H0Z"} fill="#0891b2" opacity=".14" />
                <path
                  d={line}
                  fill="none"
                  stroke="#00647a"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                {index > 0 && (
                  <path
                    d={reference}
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="1.7"
                    strokeDasharray="4 4"
                  />
                )}
                <path d="M0 108h320" stroke="#94a3b8" />
                {["Альб.", "α1", "α2", "β", "γ"].map((label, i) => (
                  <text
                    key={label}
                    x={peaks[i][0]}
                    y="130"
                    textAnchor="middle"
                    fill="#164e63"
                    fontSize="17"
                  >
                    {label}
                  </text>
                ))}
              </svg>
              <p>{description}</p>
            </div>
          );
        })}
      </div>
      <p className="text-sm">
        Это условные примеры. Для оценки доли фракции важна площадь под кривой.
        По высоте одного пика нельзя определить концентрацию белка или поставить
        диагноз.
      </p>
    </figure>
  );
}
