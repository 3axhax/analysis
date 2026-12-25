export const ironLink = "bg-underline-hover text-cyan-800 dark:text-cyan-200";
export const ironTests = {
  ferrum: [
    "Сывороточное железо",
    "Сколько железа циркулирует в сыворотке в момент забора крови.",
  ],
  ferritin: [
    "Ферритин",
    "Сколько железа осталось в запасе. При воспалении оценка может быть завышена.",
  ],
  transferrin: [
    "Трансферрин",
    "Сколько в крови белка, который доставляет железо к клеткам.",
  ],
  tibc: [
    "Общая железосвязывающая способность сыворотки",
    "Сколько железа могут связать все доступные участки белков сыворотки, прежде всего трансферрина.",
  ],
  "transferrin-saturation": [
    "Насыщение трансферрина железом",
    "Какая доля мест для связывания железа уже занята.",
  ],
  ceruloplasmin: [
    "Церулоплазмин",
    "Белок, переносящий медь. Врач исследует его при подозрении на нарушения обмена меди.",
  ],
};
export type IronTest = keyof typeof ironTests;
export function isIronTest(alias: string): alias is IronTest {
  return Object.prototype.hasOwnProperty.call(ironTests, alias);
}
