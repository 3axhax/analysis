import Decimal from 'decimal.js';

const D = Decimal.clone({ precision: 80 });
const total = 'bilirubin';
const direct = 'direct-bilirubin';
const indirect = 'indirect_bilirubin';

interface BilirubinMeasurement {
  name?: string;
  unitId: number;
  value: string | number;
}

export function calculateMissingBilirubin(rows: BilirubinMeasurement[]) {
  const totals = rows.filter((row) => row.name === total);
  const directs = rows.filter((row) => row.name === direct);
  const indirects = rows.filter((row) => row.name === indirect);

  for (const [name, missing, left, right] of [
    [total, totals, directs, indirects],
    [direct, directs, totals, indirects],
    [indirect, indirects, totals, directs],
  ] as const) {
    if (missing.length || left.length !== 1 || right.length !== 1) continue;
    if (left[0].unitId !== right[0].unitId) return null;

    const a = new D(left[0].value);
    const b = new D(right[0].value);
    if (!a.isFinite() || !b.isFinite() || a.lt(0) || b.lt(0)) return null;
    const value = name === total ? a.plus(b) : a.minus(b);
    if (value.lt(0)) return null;

    return { name, unitId: left[0].unitId, value };
  }
  return null;
}
