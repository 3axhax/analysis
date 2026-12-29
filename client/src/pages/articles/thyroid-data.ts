export const thyroidTests = {
  tsh: "ТТГ (тиреотропный гормон)",
  ft4: "Т4 свободный (тироксин)",
  ft3: "Т3 свободный (трийодтиронин)",
  "antibody-to-thyroid-peroxidase": "АТ-ТПО (антитела к тиреопероксидазе)",
  "antibodies-to-thyroglobulin": "АТ-ТГ (антитела к тиреоглобулину)",
  "urine-iodine-concentration": "Йод в моче",
};
export function isThyroidTest(
  alias: string,
): alias is keyof typeof thyroidTests {
  return Object.prototype.hasOwnProperty.call(thyroidTests, alias);
}
