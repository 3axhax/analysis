import type { Electrolyte } from "./electrolyte-data";
const descriptions: Record<Electrolyte | "elektrolity", string> = {
  elektrolity:
    "Пробирка крови, эритроциты и капля воды с ионами натрия, калия и кальция",
  na: "Стакан воды и кристаллы соли рядом с пробиркой для анализа на натрий",
  k: "Модель сердца и пробирка для анализа крови на калий",
  cl: "Ион хлорида, кристаллы соли и эритроцит рядом с пробиркой крови",
  ca: "Кость в разрезе и пробирка для анализа на общий кальций",
  "ionized-calcium": "Свободный ион кальция Ca²⁺ в воде рядом с эритроцитами",
  mg: "Пучок мышечных волокон и пробирка для анализа на магний",
  p: "Фрагмент губчатой костной ткани и пробирка для анализа на фосфор",
};
export function ElectrolyteImage({
  test,
}: {
  test: keyof typeof descriptions;
}) {
  const path = "/images/electrolytes/" + test;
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
