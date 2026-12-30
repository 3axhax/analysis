const descriptions: Record<string, string> = {
  "vitaminy-i-mikroelementy": "Пробирка крови, апельсин, шпинат и миндаль",
  "vitamin-b12-plasma": "Источники витамина B12 — рыба и яйцо",
  "vitamin-c-plasma": "Киви, сладкий перец и апельсин как источники витамина C",
  "serum-retinol": "Морковь и тыква — источники бета-каротина",
  "vitamin-d-25oh-total": "Капли и капсулы витамина D",
  "alpha-tocopherol":
    "Растительное масло, семена и миндаль — источники витамина E",
  "alpha-tocopherol-total-lipids-ratio": "Витамин E и липидные частицы",
  "thiamine-diphosphate-whole-blood":
    "Образец крови и пшеница — источник тиамина",
  "thiamine-diphosphate-erythrocytes": "Эритроциты, зёрна пшеницы и орехи",
  "erythrocyte-transketolase-activity": "Фермент транскетолаза и эритроциты",
  "erythrocyte-glutathione-reductase-activation":
    "Модель фермента с кофактором и эритроцит",
  "urine-n1-methylnicotinamide-creatinine":
    "Образец мочи и арахис — источник ниацина",
  "urine-2-pyridone-creatinine": "Анализ мочи на продукты обмена витамина B3",
  "urine-2-pyridone-n1-mna-ratio": "Сравнение двух образцов мочи",
  "serum-folate": "Сыворотка крови, шпинат и брокколи — источники фолатов",
  "erythrocyte-folate": "Эритроциты и лист шпината",
  "plasma-total-homocysteine":
    "Условная модель серосодержащей аминокислоты и пробирка",
  "serum-copper": "Медь, кешью и образец сыворотки",
  "serum-zinc": "Цинк, семена тыквы и образец сыворотки",
  "urine-iodine-concentration": "Проба мочи и йодированная соль",
  "serum-selenium": "Бразильские орехи и пробирка для исследования селена",
  "selenoprotein-p": "Условная модель селенопротеина и бразильский орех",
  "erythrocyte-glutathione-peroxidase-activity":
    "Эритроцит и модель антиоксидантного фермента",
  "alpha-tocopherol-cholesterol-ratio": "Липидная частица и капля масла",
};
export function VitaminImage({ alias }: { alias: string }) {
  const path = "/images/vitamins/" + alias;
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
