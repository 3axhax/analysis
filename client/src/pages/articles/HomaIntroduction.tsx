const linkClass = "text-cyan-800 bg-underline-hover dark:text-cyan-200";

export function HomaIntroduction() {
  return (
    <>
      <h3 className="text-xl font-medium">Как рассчитать индекс HOMA-IR</h3>
      <p className="rounded-xl bg-cyan-50 p-4 font-medium dark:bg-gray-800">
        HOMA-IR = глюкоза (ммоль/л) × инсулин (мкЕд/мл) ÷ 22,5
      </p>
      <p>
        Глюкоза указана в мг/дл? Посмотрите,{" "}
        <a className={linkClass} href="#homa-units">
          как меняется расчёт в зависимости от единиц
        </a>.
      </p>
      <p>
        В <a className={linkClass} href="#article-analysis">форме расшифровки</a>{" "}
        укажите оба показателя и проверьте единицы. При указанных в формуле единицах сервис рассчитает индекс
        по <a className={linkClass} href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12104043/" target="_blank" rel="noopener noreferrer">классической формуле HOMA-IR</a>.
        Для HOMA2-IR используют другую модель.
      </p>
    </>
  );
}
