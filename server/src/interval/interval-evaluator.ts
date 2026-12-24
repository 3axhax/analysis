import {
  UnitConversionRule,
  UnitNormalizationError,
} from '../unitConversion/reference-normalization';
import {
  Interval,
  IntervalCondition,
  IntervalMeasurement,
  matchesConditions,
} from './interval-matcher';
import { matchConvertedIntervals } from './interval-conversion';

export type IntervalStatus = 'LOW' | 'NORMAL' | 'HIGH' | 'OPTIMUM';
export interface SourcedInterval extends Interval {
  sourceId: number | null;
  status: IntervalStatus | null;
  requiredNormalPointId?: number | null;
}

/** Conditional optima require an observed common normal and no common abnormal. */
export function intervalPrerequisitesMet(
  interval: SourcedInterval,
  matched: readonly SourcedInterval[],
): boolean {
  if (interval.requiredNormalPointId == null) return true;
  const required = matched.filter((item) =>
    item.pointId === interval.requiredNormalPointId && item.sourceId === null &&
    item.genderId === interval.genderId,
  );
  return required.some((item) => item.status === 'NORMAL') &&
    !required.some((item) => item.status === 'LOW' || item.status === 'HIGH');
}
export interface IntervalDescription {
  id: number;
  sourceId: number | null;
  conditions: IntervalCondition[];
}
export interface IntervalInput {
  measurement: IntervalMeasurement;
  allowedUnitIds: number[];
  rules: UnitConversionRule[];
}

/** Source selection is intentionally absent: it filters descriptions after evaluation. */
export function evaluateIntervals(
  inputs: readonly IntervalInput[],
  intervals: readonly SourcedInterval[],
  descriptions: readonly IntervalDescription[],
) {
  const matched = new Map<number, SourcedInterval>();
  const warnings: { pointId: number; intervalId: number; code: string }[] = [];
  for (const input of inputs) {
    const local: SourcedInterval[] = [];
    for (const interval of intervals) {
      if (
        interval.pointId !== input.measurement.pointId ||
        !input.measurement.ageIds.includes(interval.ageId) ||
        interval.genderId !== input.measurement.genderId
      )
        continue;
      try {
        if (
          matchConvertedIntervals(
            input.measurement,
            [interval],
            input.allowedUnitIds,
            input.rules,
          ).length
        )
          local.push(interval);
      } catch (error) {
        if (!(error instanceof UnitNormalizationError)) throw error;
        warnings.push({
          pointId: interval.pointId,
          intervalId: interval.id,
          code: error.code,
        });
      }
    }
    // A normal result from another measurement or document cannot qualify this optimum.
    for (const interval of local) {
      if (interval.status === 'OPTIMUM') {
        const own = local.filter((row) => row.sourceId === interval.sourceId);
        if (!own.some((row) => row.status === 'NORMAL') ||
            own.some((row) => row.status === 'LOW' || row.status === 'HIGH')) continue;
      }
      matched.set(interval.id, interval);
    }
  }
  const allMatches = [...matched.values()];
  const matchingIntervals = allMatches.filter((interval) =>
    intervalPrerequisitesMet(interval, allMatches),
  );
  return {
    intervals: matchingIntervals,
    descriptions: descriptions.filter((description) =>
      matchesConditions(description.conditions, matchingIntervals),
    ),
    warnings,
  };
}
