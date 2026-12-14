import { Injectable } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';
import { QueryTypes } from 'sequelize';
import { UnitConversionService } from '../unitConversion/unit-conversion.service';
import { sourceDetails } from '../medicalSource/source-details';

interface ReferenceRow {
  sourceId: number | null;
  ageId: number;
  age: string;
  ageStartDays: number;
  ageEndDays: number;
  gender: string;
  unit: string;
  minValue: string | null;
  maxValue: string | null;
  minValueEqual: boolean;
  maxValueEqual: boolean;
  requiredNormalPoint: string | null;
}

/** Public dictionary only: never reads measurements, uploads or saved results. */
@Injectable()
export class ArticleReferencesService {
  constructor(
    private readonly db: Sequelize,
    private readonly conversions: UnitConversionService,
  ) {}

  async getForPoint(pointId: number) {
    const [rows, sources] = await Promise.all([
      this.db.query<ReferenceRow>(
        `
        SELECT DISTINCT i."sourceId", i."ageId", a.name AS age,
          a."intervalDayStart" AS "ageStartDays", a."intervalDayEnd" AS "ageEndDays",
          g.name AS gender, u.name AS unit,
          i."minValue"::text AS "minValue", i."maxValue"::text AS "maxValue",
          i."minValueEqual", i."maxValueEqual", required."translationRu" AS "requiredNormalPoint"
        FROM "analysisPointIntervalValue" i
        JOIN "analysisPoint" p ON p.id=i."pointId" AND p."urlAlias" IS NOT NULL
        JOIN ages a ON a.id=i."ageId"
        JOIN gender g ON g.id=i."genderId"
        JOIN "analysisPointUnits" u ON u.id=i."unitId"
        LEFT JOIN "analysisPoint" required ON required.id=i."requiredNormalPointId"
        WHERE i."pointId"=:pointId AND i.status='NORMAL'
        ORDER BY i."sourceId" NULLS FIRST, a."intervalDayStart", a."intervalDayEnd", g.name, u.name
      `,
        { replacements: { pointId }, type: QueryTypes.SELECT },
      ),
      this.conversions.sourceCatalog(),
    ]);
    return rows.flatMap((row) => {
      const source =
        row.sourceId === null ? null : sourceDetails(row.sourceId, sources);
      if (row.sourceId !== null && !source) return [];
      const scope = sources.find((s) => s.id === row.sourceId)?.ageIds;
      if (scope && !scope.includes(row.ageId)) return [];
      return [
        {
          ...row,
          source: source && {
            id: source.id,
            name: source.name,
            rootName: source.rootName,
            url: source.url,
            year: source.year,
          },
        },
      ];
    });
  }
}
