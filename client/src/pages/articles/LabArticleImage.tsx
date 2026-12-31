const labTests = {
  "drugie-gormony":
    "Щитовидная железа и образец крови для исследования гормонов",
  prolactin: "Модель белкового гормона и пробирка крови",
  "mineralnyy-obmen": "Почка, кость и минералы",
  "urine-calcium-24h": "Ёмкость для сбора суточной мочи и часы",
};
const descriptions = {
  ...labTests,
  vospalenie: "Лейкоцит среди эритроцитов рядом с пробиркой крови",
  "c-reactive-protein":
    "Печень, эритроцит и модель С-реактивного белка из пяти частей",
  procalcitonin:
    "Образец крови для анализа на прокальцитонин и условные модели бактерий",
};
export function LabArticleImage({
  alias,
}: {
  alias: keyof typeof descriptions;
}) {
  const path =
    (alias in labTests ? "/images/lab-tests/" : "/images/inflammation/") +
    alias;
  return (
    <img
      className="mx-auto block h-auto w-full max-w-sm rounded-xl bg-white lg:float-right lg:mb-4 lg:ml-6 lg:w-[32%] lg:max-w-[280px]"
      src={path + "-1200.webp"}
      srcSet={[480, 800, 1200]
        .map((w) => path + "-" + w + ".webp " + w + "w")
        .join(", ")}
      sizes="(min-width:1024px) 280px, (max-width:416px) 92vw, 384px"
      width={1200}
      height={800}
      alt={descriptions[alias]}
      decoding="async"
    />
  );
}
