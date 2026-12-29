import type { kidneyNames } from "./kidney-data";

const descriptions = {
  pochki:
    "Две почки с кровеносными сосудами, справа видны почечные пирамиды и лоханка в разрезе",
  creatinine:
    "Мышечные волокна, где образуется креатинин, и почка, которая его выводит",
  urea: "Печень, модель молекулы мочевины и почка",
  ammonia: "Печень и модель молекулы аммиака",
  "uric-acid":
    "Игольчатые кристаллы уратов в суставе при подагре, увеличенный фрагмент",
};

export function KidneyImage({
  test,
}: {
  test: keyof typeof kidneyNames | "pochki";
}) {
  const path = "/images/kidneys/" + test;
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
