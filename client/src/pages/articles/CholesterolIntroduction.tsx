const linkClass = "text-cyan-800 underline underline-offset-2 dark:text-cyan-200";

export function CholesterolIntroduction() {
  return (
    <>
      <p>
        В строке «Общий холестерин» указано, сколько холестерина содержится
        во всех липопротеинах крови вместе. На бланке этот показатель может называться{" "}
        <a className={linkClass} href="https://www.mayocliniclabs.com/test-catalog/overview/8320" target="_blank" rel="noopener noreferrer">CHOL</a>{" "}
        или «Холестерин общий». Если рядом стоит стрелка вверх, посмотрите,
        есть ли в бланке ещё две строки — ЛПНП и ЛПВП.
      </p>
      <h3 className="text-xl font-medium">Как читать липидограмму</h3>
      <p>
        Липопротеины — это частицы, которые переносят холестерин по крови.
        Когда холестерина в{" "}
        <a className={linkClass} href="/pokazateli/ldl-cholesterol/">ЛПНП (LDL)</a>{" "}
        много, он может накапливаться в стенках артерий. Поэтому его часто
        называют «плохим». <a className={linkClass} href="/pokazateli/hdl-cholesterol/">ЛПВП (HDL)</a>{" "}
        переносят холестерин обратно в печень. Отсюда название «хороший» холестерин.
      </p>
      <p className="rounded-xl bg-cyan-50 p-4 dark:bg-gray-800">
        Например, у двух человек общий холестерин одинаковый — 5,6 ммоль/л.
        У первого на долю ЛПВП приходится 1,2 ммоль/л, у второго — 1,8 ммоль/л.
        Если вычесть ЛПВП из общего холестерина, получим{" "}
        <a className={linkClass} href="https://www.heartuk.org.uk/cholesterol/understanding-your-cholesterol-test-results-" target="_blank" rel="noopener noreferrer">холестерин не-ЛПВП</a> —
        4,4 и 3,8 ммоль/л соответственно. Сюда входит холестерин ЛПНП и других
        частиц, которые могут участвовать в образовании бляшек.
      </p>
      <p>
        Если в бланке есть только общий холестерин и он повышен, обсудите
        с врачом липидограмму. В неё обычно входят общий холестерин, ЛПНП,
        ЛПВП и <a className={linkClass} href="/pokazateli/triglycerides/">триглицериды</a>.
        Если эти результаты уже есть, внесите их в{" "}
        <a className={linkClass} href="#article-analysis">форму расшифровки</a>.
      </p>
    </>
  );
}

export function CholesterolAdultGuide() {
  return (
    <>
      <h3 className="text-xl font-medium">Какая норма холестерина у женщин и мужчин</h3>
      <p>
        Для здоровых взрослых женщин и мужчин{" "}
        <a className={linkClass} href="https://www.nhs.uk/conditions/high-cholesterol/cholesterol-levels/" target="_blank" rel="noopener noreferrer">Национальная служба здравоохранения Великобритании (NHS)</a>{" "}
        приводит общий ориентир — ниже 5 ммоль/л. Даже если результат укладывается
        в этот диапазон, по нему одному нельзя судить, достаточно ли низок уровень
        ЛПНП именно для вас. Врач учитывает возраст, давление, курение, наличие
        диабета и перенесённые инфаркты или инсульты.
      </p>
      <p>
        Для ребёнка ориентир для взрослых не подходит. В таблице ниже
        выберите возрастную группу ребёнка. Референсный интервал показывает,
        какие значения встречались в исследованной группе детей.
        По нему одному нельзя определить, нужно ли лечение.
      </p>
    </>
  );
}
