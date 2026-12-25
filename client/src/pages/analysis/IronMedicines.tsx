import { ironLink } from "../articles/iron-data";

function instruction(name: string, slug: string) {
  return (
    <a
      className={ironLink}
      href={"https://www.vidal.ru/drugs/" + slug}
      target="_blank"
      rel="noopener noreferrer"
    >
      {name}
    </a>
  );
}

const forms = [
  [
    "Трёхвалентное железо",
    <>
      {instruction("Мальтофер", "maltofer__11547")} и{" "}
      {instruction("Феррум Лек", "ferrum_lek__6936")} в жевательных таблетках
      содержат комплекс гидроксида железа с полимальтозой.
    </>,
  ],
  [
    "Двухвалентное железо в виде органических солей",
    <>
      {instruction("Тотема", "tothema__6928")} содержит глюконат железа, медь и
      марганец. Раствор из ампул принимают внутрь. В капсулах{" "}
      {instruction("Ферретаб комп.", "ferretab_comp___891")} фумарат железа
      сочетается с фолиевой кислотой.
    </>,
  ],
  [
    "Двухвалентное железо в виде сульфата",
    <>
      В таблетках {instruction("Сорбифер Дурулес", "sorbifer_durules__773")}{" "}
      есть также аскорбиновая кислота, в капсулах{" "}
      {instruction("Фенюльс", "fenules__1286")} — витамин C и витамины группы B.
    </>,
  ],
  [
    "Хелатное железо",
    "В бисглицинате железо связано с аминокислотой глицином. На упаковке проверьте, сколько железа содержится в одной капсуле. Масса всего соединения и количество железа в нём различаются.",
  ],
  [
    "Липосомальное железо",
    "Частицы железа заключены в липидную оболочку. Слово «липосомальное» описывает способ доставки железа. Количество железа и статус продукта смотрите на упаковке.",
  ],
  [
    "БАДы с железом",
    "Например, Feroglobin Capsules содержит железо, цинк и витамины группы B. Биологически активная добавка не заменяет назначенное лечение анемии.",
  ],
  [
    "Внутривенное железо",
    <>
      Врач может предложить{" "}
      <a
        className={ironLink}
        href="https://patient.gastro.org/iron-in-gi-conditions/"
        target="_blank"
        rel="noopener noreferrer"
      >
        внутривенное введение железа
      </a>
      , если препараты для приёма внутрь плохо переносятся или железо плохо
      всасывается. Инфузию проводят под медицинским наблюдением.
    </>,
  ],
] as const;

export function IronMedicines() {
  return (
    <>
      <h2 id="iron-medicines">Препараты железа при железодефицитной анемии</h2>
      <p className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 text-amber-950">
        <strong>Все назначения — только после консультации с врачом.</strong>{" "}
        Врач подтверждает дефицит железа, выясняет его причину и подбирает
        препарат, дозу, способ введения и длительность лечения.
      </p>
      <p>
        В таблице приведены примеры для справки. По ссылкам в названиях
        препаратов можно открыть инструкции. Перед приёмом сверьте название и
        форму выпуска с назначением врача.
      </p>
      <div className="overflow-hidden rounded-xl border border-cyan-800/20">
        <table
          aria-labelledby="iron-medicines"
          className="block w-full text-left text-sm leading-6 md:table md:table-fixed"
        >
          <thead className="sr-only bg-cyan-900 text-white md:not-sr-only md:table-header-group">
            <tr>
              <th scope="col" className="w-1/3 p-3">
                Форма железа или вид продукта
              </th>
              <th scope="col" className="p-3">
                Примеры и особенности применения
              </th>
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {forms.map(([title, details]) => (
              <tr
                key={title}
                className="block border-b border-cyan-800/20 last:border-0 even:bg-cyan-50 md:table-row dark:even:bg-cyan-950"
              >
                <th
                  scope="row"
                  className="block bg-cyan-900 p-3 align-top text-white md:table-cell md:bg-transparent md:text-cyan-900 md:dark:text-cyan-100"
                >
                  {title}
                </th>
                <td className="block p-3 align-top md:table-cell">{details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
