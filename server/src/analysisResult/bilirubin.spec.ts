import { calculateMissingBilirubin } from './bilirubin';

describe('calculateMissingBilirubin', () => {
  const total = { name: 'bilirubin', unitId: 1, value: '12.345' };
  const direct = { name: 'direct-bilirubin', unitId: 1, value: '6.57' };
  const indirect = { name: 'indirect_bilirubin', unitId: 1, value: '5.775' };

  it.each([
    [total, direct, indirect],
    [total, indirect, direct],
    [direct, indirect, total],
  ])('derives the missing fraction from %j and %j', (left, right, missing) => {
    const result = calculateMissingBilirubin([left, right]);
    expect(result?.name).toBe(missing.name);
    expect(result?.unitId).toBe(missing.unitId);
    expect(result?.value.toFixed()).toBe(missing.value);
  });

  it('allows an exact zero difference', () => {
    const result = calculateMissingBilirubin([
      total,
      { ...direct, value: total.value },
    ]);
    expect(result?.value.toFixed()).toBe('0');
  });

  it.each([
    [total],
    [total, direct, indirect],
    [total, direct, direct],
    [total, { ...direct, unitId: 2 }],
    [total, { ...direct, value: '12.346' }],
  ].map((rows) => ({ rows })))('skips an invalid or unnecessary calculation', ({ rows }) => {
    expect(calculateMissingBilirubin(rows)).toBeNull();
  });
});
