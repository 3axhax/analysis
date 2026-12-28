export const carbohydrateNames = {
  glucose: "Глюкоза в крови",
  insulin: "Инсулин",
  "glycated-hemoglobin": "HbA1c (гликированный гемоглобин)",
  fructosamine: "Фруктозамин",
  "c-peptide": "С-пептид",
  "homa-ir": "HOMA-IR (индекс инсулинорезистентности)",
};
export type CarbohydrateAlias = keyof typeof carbohydrateNames;
export function isCarbohydrateTest(alias: string): alias is CarbohydrateAlias {
  return Object.prototype.hasOwnProperty.call(carbohydrateNames, alias);
}
