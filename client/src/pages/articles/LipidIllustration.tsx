const descriptions = {
  food: "Яйцо, авокадо, грецкие орехи, оливковое и сливочное масло",
  swaps:
    "Слева колбаса и сливочное масло, справа лосось, фасоль и оливковое масло",
  profile:
    "Пробирка с кровью и увеличенные модели липопротеинов разного размера",
  hdl: "Модель липопротеина высокой плотности в разрезе с белками на поверхности",
  ldl: "Модель липопротеина низкой плотности в разрезе с крупным липидным ядром",
  tg: "Золотистые капли жира в жидкости — условное изображение триглицеридов",
};

export function LipidIllustration({
  kind,
}: {
  kind: keyof typeof descriptions;
}) {
  const path = `/images/lipids/${kind}`;
  return (
    <img
      className="mx-auto block h-auto w-full max-w-3xl rounded-xl"
      src={`${path}-1200.webp`}
      srcSet={`${path}-480.webp 480w, ${path}-800.webp 800w, ${path}-1200.webp 1200w`}
      sizes={
        kind === "swaps" || kind === "food"
          ? "(max-width: 816px) calc(100vw - 48px), 768px"
          : "(min-width: 1024px) 280px, (max-width: 816px) calc(100vw - 48px), 768px"
      }
      width={1200}
      height={675}
      alt={descriptions[kind]}
      decoding="async"
      loading={kind === "profile" ? "eager" : "lazy"}
    />
  );
}
