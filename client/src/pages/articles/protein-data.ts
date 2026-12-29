export const proteinTests = {
  "total-protein": "Общий белок",
  "albumin-fraction": "Альбуминовая фракция",
  "alpha-1-globulin-fraction": "Альфа-1-глобулины",
  "alpha-2-globulins": "Альфа-2-глобулины",
  "beta-globulins": "Бета-глобулины",
  "beta-1-globulins": "Бета-1-глобулины",
  "beta-2-globulins": "Бета-2-глобулины",
  "gamma-globulins": "Гамма-глобулины",
};
export type ProteinTest = keyof typeof proteinTests;
export function isProteinTest(alias: string): alias is ProteinTest {
  return Object.prototype.hasOwnProperty.call(proteinTests, alias);
}
