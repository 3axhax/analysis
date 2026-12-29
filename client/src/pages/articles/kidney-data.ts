export const kidneyNames = {
  creatinine: "Креатинин",
  urea: "Мочевина",
  "uric-acid": "Мочевая кислота",
  ammonia: "Аммиак",
} as const;

export function isKidneyTest(alias: string): alias is keyof typeof kidneyNames {
  return Object.prototype.hasOwnProperty.call(kidneyNames, alias);
}
