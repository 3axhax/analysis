import type { ProteinTest } from "./protein-data";
const descriptions: Record<ProteinTest | "belkovyy-obmen", string> = {
  "belkovyy-obmen": "Печень и условная модель цепочки аминокислот",
  "total-protein": "Пробирка с сывороткой крови и модели разных белков",
  "albumin-fraction": "Условная модель альбумина со связанной жирной кислотой",
  "alpha-1-globulin-fraction":
    "Лёгкие и модель защитного белка альфа-1-антитрипсина",
  "alpha-2-globulins":
    "Условная модель альфа-2-макроглобулина со связанным ферментом рядом с эритроцитом",
  "beta-globulins": "Образец сыворотки и модели двух белков бета-фракции",
  "beta-1-globulins": "Трансферрин с двумя ионами железа и эритроциты",
  "beta-2-globulins":
    "Условная модель компонента комплемента C3 над клеточной мембраной",
  "gamma-globulins": "Три Y-образные модели антител разных цветов",
};
export function ProteinImage({ test }: { test: keyof typeof descriptions }) {
  const path = "/images/protein/" + test;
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
