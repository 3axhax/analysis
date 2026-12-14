import { Link } from "react-router-dom";
import { useState } from "react";
import { Provider } from "react-redux";
import { createAppStore } from "@shared/store";
import { AnalysisForm } from "@pages/analysis/AnalysisForm";

const linkClass = "underline text-cyan-700 dark:text-cyan-200";

function AboutAnalysisForm() {
  const [store] = useState(createAppStore);
  return <Provider store={store}><AnalysisForm /></Provider>;
}

export const AboutPage = () => (
  <main className="app">
    <article className="max-w-4xl text-left space-y-8 text-gray-700 dark:text-gray-200">
      <header className="space-y-4">
        <h1 className="text-4xl font-light text-gray-900 dark:text-white">О проекте</h1>
        <p className="text-lg">Меня зовут Татьяна Захарова. Я фронтенд-разработчица с двадцатилетним опытом, много лет интересуюсь интегративной медициной. Сначала помогала близким разбираться с анализами, теперь сделала сервис, чтобы это было доступно другим.</p>
        <p>Я не врач, а разработчик: сервис аккуратно считает показатели по опубликованным материалам и не заменяет врача.</p>
      </header>
      <section className="space-y-3">
        <h2 className="text-2xl font-medium">Как работает «Проанализируй»</h2>
        <p>Загрузите PDF или введите показатели вручную. После распознавания проверьте названия, значения и единицы.</p>
        <p><strong>Укажите пол и возраст на момент сдачи анализа.</strong> От них зависит выбор подходящих диапазонов и расшифровка результата.</p>
        <p>Сервис сравнивает значения с нормами и оптимумами из справочника и подбирает пояснения. Алгоритм учитывает как отдельные показатели, так и их сочетания — когда для объяснения важны несколько результатов одновременно.</p>
        <p>Результат помогает разобраться в бланке и подготовиться к разговору с врачом. Это справочная информация, а не диагноз.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-medium">На чём основан сервис</h2>
        <p>В основу легли знания, которые я собирала на курсах и лекциях врачей, в методических материалах и медицинских публикациях. Источники указаны рядом с соответствующими референсами и пояснениями, если они есть в справочнике.</p>
        <p>У разных лабораторий диапазоны могут отличаться. При сравнении учитывайте референсы и единицы на своём бланке.</p>
        <p>Подробнее о показателях и источниках — в <Link className={linkClass} to="/articles">статьях об анализах</Link>.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-medium">Ваши данные</h2>
        <p>Сервис не хранит исходный PDF как документ. Для расшифровки используются медицинские показатели. Важно правильно указать пол и возраст на момент сдачи анализа: от них зависит выбор подходящих диапазонов и результат расшифровки.</p>
        <p>После отправки на расшифровку показатели, единицы, пол и возраст сохраняются на сервере. Результат доступен по полной ссылке — делитесь ею только с теми, кому хотите показать свои данные.</p>
        <p><Link className="bg-underline-hover no-underline text-cyan-700 dark:text-cyan-200" to="/privacy-policy">Политика обработки данных</Link> · <Link className="bg-underline-hover no-underline text-cyan-700 dark:text-cyan-200" to="/consent-personal-data">Согласие на обработку данных</Link></p>
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-medium">Обратная связь</h2>
        <p>Автор и владелец сервиса — Захарова Татьяна Владимировна. Если заметили ошибку или хотите предложить улучшение, <Link className={linkClass} to="/contacts">напишите мне</Link>.</p>
      </section>
      <section id="about-analysis" aria-labelledby="about-analysis-title" className="space-y-3 scroll-mt-28 pb-6">
        <h2 id="about-analysis-title" className="text-2xl font-medium">Расшифруйте свои анализы</h2>
        <p>Загрузите PDF или введите показатели вручную.</p>
        <AboutAnalysisForm />
      </section>
    </article>
  </main>
);
