export const AnalysisIntroduction = () => (
  <>
    <div className="mb-5 lg:mb-8 lg:w-8/12 sm:w-full" id={"main"}>
      <h1 className="text-2xl max-lg:leading-tight lg:text-4xl font-sans">
        <span className={"text-cyan-800 dark:text-cyan-200 text-shadow-sm"}>
          Мгновенная расшифровка анализа крови онлайн бесплатно
        </span>
      </h1>
      <p className="mt-4 text-base leading-relaxed text-gray-700 dark:text-gray-100">
        Загрузите PDF или введите показатели вручную. Сервис проанализирует
        каждый показатель с учётом пола и возраста, покажет оптимальное значение
        со ссылками на источники. Получите интерпретацию результата простым языком.
        {" "}<button type="button" aria-controls="examples"
          onClick={() => document.getElementById("examples")?.focus()}
          className="cursor-pointer text-cyan-800 bg-underline-hover dark:text-cyan-200">
          Посмотреть примеры расшифровок
        </button>
      </p>
    </div>
  </>
);
