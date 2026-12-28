import type { CarbohydrateAlias } from "./carbohydrate-data";

const descriptions = {
  overview:
    "Поджелудочная железа, пробирка крови и условные обозначения глюкозы",
  glucose:
    "Капля крови над золотистыми шестиугольниками, обозначающими глюкозу",
  insulin: "Поджелудочная железа и условная модель инсулина",
  "glycated-hemoglobin":
    "Эритроцит и модель гемоглобина с присоединённой глюкозой",
  fructosamine:
    "Сыворотка крови и условная модель белка с присоединённой глюкозой",
  "c-peptide": "Поджелудочная железа и условное изображение цепочки С-пептида",
  "homa-ir":
    "Калькулятор и условные модели глюкозы и инсулина для расчёта индекса ХОМА",
};

export function CarbohydrateImage({
  test = "overview",
}: {
  test?: CarbohydrateAlias | "overview";
}) {
  const path = "/images/carbohydrates/" + test;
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
