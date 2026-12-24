import { KidAdvantagesIcon } from "@shared/ui/Icons/KidAdvantagesIcon";
import { MoneyAdvantagesIcon } from "@shared/ui/Icons/MoneyAdvantagesIcon";
import { CountAdvantagesIcon } from "@shared/ui/Icons/CountAdvantagesIcon";
import { OpportunityList } from "@widgets/opportunityList";
import advantagesIcon from "@shared/assets/optimized/icons/service-advantages.webp";

export const AnalysisAdvantages = () => (
  <section
    className="relative isolate z-1 mb-6 w-[calc(100%+3rem)] bg-linear-to-b from-[#f0dbc1] to-[#fff8ef] px-6 py-6 dark:from-[#302720] dark:to-[#45372b]"
    aria-labelledby="advantages-title"
  >
    <span
      aria-hidden="true"
      className="pointer-events-none absolute hidden md:block right-3 top-3 -z-10 size-40 -rotate-12 bg-orange-600/10 lg:right-6 lg:top-6 lg:size-64"
      style={{ mask: `url("${advantagesIcon}") center / contain no-repeat` }}
    />
    <div className="mx-auto lg:w-8/12 w-full">
      <h2
        id="advantages-title"
        className="text-[24px] font-light font-sans text-gray-900 dark:text-white mb-4"
      >
        <img
          src={advantagesIcon}
          alt=""
          width={64}
          height={57}
          className="inline size-7 mr-1 mb-1 object-contain dark:invert"
        />
        Преимущества нашего сервиса
      </h2>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left text-gray-800 dark:text-white">
        <li className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-orange-800 via-orange-600 to-orange-800 bg-[length:300%_100%] px-4 py-3 text-white">
          <KidAdvantagesIcon className="inline size-7 shrink-0 text-white max-lg:self-start" />
          <div>
            <span className="text-xl lg:text-2xl">
              Есть референсы для малышей до 1 года
            </span>
          </div>
        </li>
        <li className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-orange-800 via-orange-600 to-orange-800 bg-[length:300%_100%] px-4 py-3 text-white">
          <MoneyAdvantagesIcon className="inline size-7 shrink-0 text-white max-lg:self-start" />
          <div>
            <span className="text-xl lg:text-2xl">Бесплатно</span>
          </div>
        </li>
        <li className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-orange-800 via-orange-600 to-orange-800 bg-[length:300%_100%] px-4 py-3 text-white">
          <CountAdvantagesIcon className="inline size-7 shrink-0 text-white max-lg:self-start" />
          <div>
            Для анализа используем алгоритмы, разработанные врачами и проверенные
            на практике с настоящими клиентами
          </div>
        </li>
      </ul>
      <div className="mt-6">
        <OpportunityList />
      </div>
    </div>
  </section>
);
