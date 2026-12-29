export const electrolyteTests = {
  na: "Натрий (Na)",
  k: "Калий (K)",
  cl: "Хлориды (Cl)",
  ca: "Общий кальций (Ca)",
  "ionized-calcium": "Ионизированный кальций (Ca²⁺)",
  mg: "Магний (Mg)",
  p: "Фосфор (P)",
};
export type Electrolyte = keyof typeof electrolyteTests;
export function isElectrolyte(alias: string): alias is Electrolyte {
  return Object.prototype.hasOwnProperty.call(electrolyteTests, alias);
}
