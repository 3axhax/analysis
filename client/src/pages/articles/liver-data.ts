export const liverTests = {
  "alanine-aminotransferase": [
    "АЛТ (аланинаминотрансфераза)",
    "alt",
    "Модель клетки печени в разрезе",
    "Чувствительна к повреждению клеток печени.",
  ],
  "aspartate-aminotransferase": [
    "АСТ (аспартатаминотрансфераза)",
    "ast",
    "Печень и волокна скелетной мышцы",
    "Может повышаться при повреждении печени или мышц.",
  ],
  "alkaline-phosphatase": [
    "ЩФ (щелочная фосфатаза)",
    "alp",
    "Печень и кость — два основных источника щелочной фосфатазы",
    "Помогает оценить отток желчи. У детей учитывают рост костей.",
  ],
  ggtp: [
    "ГГТ (гамма-глутамилтрансфераза)",
    "ggt",
    "Условная модель желчного протока в поперечном разрезе",
    "Помогает уточнить, связано ли повышение щелочной фосфатазы с печенью.",
  ],
  bilirubin: [
    "Общий билирубин",
    "total",
    "Две пробирки с сывороткой крови разных оттенков",
    "Суммарная концентрация двух фракций пигмента в крови.",
  ],
  "direct-bilirubin": [
    "Прямой билирубин",
    "direct",
    "Модель желчного пузыря и желчных протоков под печенью",
    "Показывает, сколько обработанного печенью пигмента остаётся в крови.",
  ],
  "indirect-bilirubin": [
    "Непрямой билирубин",
    "indirect",
    "Эритроциты, пигмент и белок альбумин, переносящий его в крови",
    "Помогает оценить образование билирубина и его связывание в печени.",
  ],
  ldh: [
    "ЛДГ (лактатдегидрогеназа)",
    "ldh",
    "Образцы крови и условная модель разрушения эритроцита",
    "Меняется при повреждении разных тканей и разрушении эритроцитов.",
  ],
  "de-ritis-ratio": [
    "Коэффициент де Ритиса",
    "ratio",
    "Пробирки и калькулятор для расчёта отношения АСТ к АЛТ",
    "Отношение активности АСТ к АЛТ в одной пробе крови.",
  ],
} as const;

export type LiverTest = keyof typeof liverTests;
export function isLiverTest(alias: string): alias is LiverTest {
  return Object.prototype.hasOwnProperty.call(liverTests, alias);
}
export const liverLink = "text-cyan-800 bg-underline-hover dark:text-cyan-200";
export const liverSources = {
  alt: ["Cleveland Clinic — причины изменений АЛТ", "https://my.clevelandclinic.org/health/diagnostics/22028-alanine-transaminase-alt"],
  newborn: [
    "NICE — оценка желтухи у новорождённых",
    "https://www.nice.org.uk/guidance/cg98",
  ],
  sample: [
    "Mayo Clinic Laboratories — влияние гемолиза образца на ЛДГ",
    "https://www.mayocliniclabs.com/test-catalog/overview/8344",
  ],
  overview: [
    "MedlinePlus — печёночные пробы",
    "https://medlineplus.gov/lab-tests/liver-function-tests/",
  ],
  enzymes: [
    "Американская ассоциация по изучению заболеваний печени — оценка повышенных ферментов",
    "https://www.aasld.org/liver-fellow-network/core-series/back-basics/how-approach-elevated-liver-enzymes",
  ],
  gilbert: [
    "NHS — синдром Жильбера",
    "https://www.nhs.uk/conditions/gilberts-syndrome/",
  ],
  jaundice: [
    "NHS — что делать при появлении желтухи",
    "https://www.nhs.uk/conditions/jaundice/",
  ],
  hemolysis: [
    "ARUP Consult — лабораторные признаки гемолиза",
    "https://arupconsult.com/content/hemolytic-anemias",
  ],
  iron: [
    "MedlinePlus — причины повышения ферритина",
    "https://medlineplus.gov/ency/article/003490.htm",
  ],
  ratio: [
    "Botros и Sikaris — диагностические возможности отношения АСТ к АЛТ",
    "https://pubmed.ncbi.nlm.nih.gov/24353357/",
  ],
};
