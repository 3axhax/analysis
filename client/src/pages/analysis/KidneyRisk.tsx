import { CarbTable } from "../articles/CarbTable";
import { newTab } from "../articles/article-link-target";

const levels = [
  ["Низкий", "bg-green-100 text-green-950"],
  ["Умеренный", "bg-yellow-100 text-yellow-950"],
  ["Высокий", "bg-orange-200 text-orange-950"],
  ["Очень высокий", "bg-red-200 text-red-950"],
] as const;
const matrix = [
  ["G1", [0, 1, 2]],
  ["G2", [0, 1, 2]],
  ["G3a", [1, 2, 3]],
  ["G3b", [2, 3, 3]],
  ["G4", [3, 3, 3]],
  ["G5", [3, 3, 3]],
] as const;
const link = "bg-underline-hover text-cyan-800 dark:text-cyan-200";

export function KidneyRisk() {
  return (
    <>
      <h2 id="kidney-risk">Как оценить риск по рСКФ и альбумину в моче</h2>
      <p>
        На бланке мочи найдите отношение альбумина к креатинину (ACR). Для
        выбора категории нужна единица измерения. Если лаборатория указала
        только концентрацию альбумина в мг/л, напрямую сравнить её с этой
        таблицей нельзя.
      </p>
      <CarbTable
        caption="Категории альбуминурии у взрослых"
        headers={[
          "Категория",
          "ACR, мг/г",
          "ACR, мг/ммоль",
          "Выделение альбумина",
        ]}
        rows={[
          ["A1", "Менее 30", "Менее 3", "Обычное или слегка повышенное"],
          ["A2", "30–300", "3–30", "Умеренно повышенное"],
          ["A3", "Более 300", "Более 30", "Значительно повышенное"],
        ]}
      />
      <p className="text-sm">
        Границы в разных единицах округлены по{" "}
        <a
          {...newTab}
          className={link}
          href="https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf#page=22"
        >
          таблице 3 рекомендаций KDIGO
        </a>
        .
      </p>
      <p>
        Найдите строку с категорией фильтрации G и столбец с категорией
        альбуминурии A. На пересечении указан риск ухудшения работы почек и
        других осложнений при стойких изменениях. Это общая оценка для группы
        людей. По ней нельзя узнать личную вероятность осложнений в процентах.
      </p>
      <div className="overflow-hidden rounded-xl border border-cyan-900/20">
        <table className="w-full table-fixed text-center text-xs min-[400px]:text-sm sm:text-base">
          <caption className="bg-cyan-900 p-3 text-left text-base font-semibold text-white">
            Риск осложнений у взрослых
          </caption>
          <thead className="bg-cyan-800 text-white">
            <tr>
              {["рСКФ", "A1", "A2", "A3"].map((h, i) => (
                <th
                  key={h}
                  scope="col"
                  className={i === 0 ? "w-12 py-2 sm:w-24" : "py-2"}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map(([g, values]) => (
              <tr
                key={g}
                className="divide-x divide-white border-t border-white"
              >
                <th scope="row" className="bg-cyan-50 py-3 text-cyan-950">
                  {g}
                </th>
                {values.map((level, i) => (
                  <td
                    key={i}
                    lang="ru"
                    className={
                      levels[level][1] +
                      " px-0.5 py-2 font-medium hyphens-auto wrap-anywhere"
                    }
                  >
                    {levels[level][0]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        По{" "}
        <a
          {...newTab}
          className={link}
          href="https://www.nice.org.uk/guidance/ng203/chapter/Recommendations#classification-of-ckd-in-adults"
        >
          классификации NICE и KDIGO
        </a>
        . При G1 или G2 в сочетании с A1 и без других признаков повреждения
        почек оснований для диагноза хронической болезни почек нет.
      </p>
    </>
  );
}
