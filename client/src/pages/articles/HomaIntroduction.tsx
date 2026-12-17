const linkClass = "text-cyan-800 underline underline-offset-2 dark:text-cyan-200";

export function HomaIntroduction() {
  return (
    <>
      <p>
        HOMA-IR (индекс ХОМА) помогает косвенно оценить, насколько хорошо организм
        реагирует на инсулин. Для расчёта нужны результаты анализов на глюкозу и инсулин.
        Кровь на оба анализа сдают одновременно натощак. По одной глюкозе вычислить индекс нельзя.
      </p>
      <h3 className="text-xl font-medium">Как рассчитать индекс HOMA-IR</h3>
      <p className="rounded-xl bg-cyan-50 p-4 font-medium dark:bg-gray-800">
        HOMA-IR = глюкоза (ммоль/л) × инсулин (мкЕд/мл) ÷ 22,5
      </p>
      <p>
        Например, при глюкозе 5 ммоль/л и инсулине 9 мкЕд/мл индекс равен 2
        (5 × 9 ÷ 22,5). Если на бланке глюкоза указана в мг/дл, подставлять
        это число в формулу без пересчёта нельзя.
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
