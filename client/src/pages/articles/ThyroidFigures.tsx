import type { thyroidTests } from "./thyroid-data";

const descriptions = {
  gormony: "Две доли щитовидной железы соединены перешейком перед трахеей",
  tsh: "Гипофиз выделен коралловым цветом у основания головного мозга, рядом пробирка крови",
  ft4: "Щитовидная железа и четыре золотистые сферы, обозначающие атомы йода в тироксине",
  ft3: "Щитовидная железа, эритроцит и три золотистые сферы, обозначающие атомы йода в трийодтиронине",
  "antibodies-to-thyroglobulin":
    "Фолликул щитовидной железы в разрезе, условное изображение тиреоглобулина и антитела",
  "antibody-to-thyroid-peroxidase":
    "Два антитела и фермент тиреопероксидаза на поверхности клеток щитовидной железы",
  "urine-iodine-concentration":
    "Контейнер для пробы мочи и морские водоросли как пищевой источник йода",
};
export function ThyroidImage({
  test,
}: {
  test: keyof typeof thyroidTests | "gormony";
}) {
  const path = "/images/thyroid/" + test;
  return (
    <img
      className="mx-auto block h-auto w-full max-w-xl rounded-xl bg-white"
      src={path + "-1200.webp"}
      srcSet={[480, 800, 1200]
        .map((w) => path + "-" + w + ".webp " + w + "w")
        .join(", ")}
      sizes="(min-width: 1024px) 280px, (max-width: 608px) calc(100vw - 32px), 576px"
      width={1200}
      height={800}
      alt={descriptions[test]}
      decoding="async"
    />
  );
}

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 42 32"
      className="mx-auto h-9 w-10 rotate-90 text-cyan-700 md:rotate-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3"
    >
      <path d="M4 16h33M26 5l11 11-11 11" />
    </svg>
  );
}

const panel =
  "rounded-2xl border border-cyan-800/20 bg-cyan-50 p-4 text-center text-cyan-950";
const flow = "grid items-center gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr]";
const card = "rounded-xl bg-white p-3 shadow-sm";
export function ThyroidFeedback() {
  return (
    <figure className={panel}>
      <figcaption className="mb-4 text-lg font-semibold">
        Как гипофиз регулирует работу щитовидной железы
      </figcaption>
      <div className={flow}>
        <div className={card}>
          <strong>Гипофиз</strong>
          <p>Выделяет ТТГ в кровь</p>
        </div>
        <Arrow />
        <div className="rounded-xl bg-cyan-800 p-3 text-white">
          <strong>Щитовидная железа</strong>
          <p>В ответ на ТТГ вырабатывает гормоны</p>
        </div>
        <Arrow />
        <div className={card}>
          <strong>Т4 и Т3</strong>
          <p>Поступают в кровь</p>
        </div>
      </div>
      <div className="mx-auto mt-3 rounded-xl border border-dashed border-cyan-700 p-3">
        <strong>
          <span aria-hidden="true">↩ </span>Обратная связь
        </strong>
        <p>
          Когда уровень гормонов щитовидной железы растёт, гипофиз обычно
          выделяет меньше ТТГ. Когда он падает, гипофиз усиливает стимуляцию.
        </p>
      </div>
    </figure>
  );
}

function Hormone({ atoms }: { atoms: 3 | 4 }) {
  return (
    <div className={card}>
      <strong className="text-xl">
        {atoms === 4 ? "Т4 · тироксин" : "Т3 · трийодтиронин"}
      </strong>
      <div className="my-3 flex justify-center gap-1" aria-hidden="true">
        {Array.from({ length: atoms }, (_, i) => (
          <span
            key={i}
            className="size-6 rounded-full border border-amber-600 bg-linear-to-br from-amber-100 via-amber-400 to-orange-500 shadow-sm"
          />
        ))}
      </div>
      {atoms === 4 ? "4 атома йода" : "3 атома йода"}
    </div>
  );
}
export function ThyroidConversion() {
  return (
    <figure className={panel}>
      <figcaption className="mb-4 text-lg font-semibold">
        Как Т4 превращается в Т3
      </figcaption>
      <div className={flow}>
        <Hormone atoms={4} />
        <Arrow />
        <div className="rounded-xl bg-cyan-800 p-3 text-white">
          Фермент дейодиназа отщепляет один атом йода
        </div>
        <Arrow />
        <Hormone atoms={3} />
      </div>
      <p className="mt-3">
        Так в тканях из части тироксина образуется более активный гормон Т3.
        Золотистые кружки показывают число атомов йода в каждой молекуле.
      </p>
    </figure>
  );
}
