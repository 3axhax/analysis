import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';
import { QueryTypes } from 'sequelize';
import Decimal from 'decimal.js';
import { IntervalReaderService } from './interval-reader.service';
import { UnitConversionService } from '../unitConversion/unit-conversion.service';
import type { ArticleOptimumInput } from './article-optimum.controller';
@Injectable()
export class ArticleOptimumService {
  constructor(private readonly db: Sequelize, private readonly reader: IntervalReaderService, private readonly conversions: UnitConversionService) {}
  async metadata(pointId: number) {
    const [row] = await this.db.query<{hasOptimum:boolean}>(
      'SELECT EXISTS(SELECT 1 FROM "analysisPointIntervalValue" oi WHERE "pointId"=:pointId AND optimum_covered(oi) AND status=\'OPTIMUM\') AS "hasOptimum"',
      {replacements:{pointId},type:QueryTypes.SELECT});
    return {hasOptimum:row?.hasOptimum ?? false};
  }
  async check(pointId: number, input: ArticleOptimumInput) {
    const [point] = await this.db.query<{name:string;title:string}>(
      'SELECT name,"translationRu" AS title FROM "analysisPoint" WHERE id=:pointId',
      {replacements:{pointId},type:QueryTypes.SELECT});
    if(!point) throw new NotFoundException();
    const [context] = await this.db.query<{unitId:number;genderId:number}>(
      'SELECT u.id AS "unitId",g.id AS "genderId" FROM "analysisPointUnits" u JOIN analysis_point_units pu ON pu."unitsId"=u.id CROSS JOIN gender g WHERE pu."pointId"=:pointId AND u.name=:unit AND g.name=:gender',
      {replacements:{pointId,unit:input.unit,gender:input.gender},type:QueryTypes.SELECT});
    if(!context) throw new BadRequestException('Недопустимая единица или пол');
    const ages=await this.db.query<{id:number}>('SELECT id FROM ages WHERE :days BETWEEN "intervalDayStart" AND "intervalDayEnd"',
      {replacements:{days:input.ageInDays},type:QueryTypes.SELECT});
    const sources=await this.conversions.sourceCatalog();
    const result=await this.reader.evaluate([{pointId,ageIds:ages.map(a=>a.id),...context,value:input.value}],sources);
    // Reuse evaluated conditions for every article:
    // combinations requiring unsubmitted measurements must never be shown.
    const referenceIds = new Set(result.intervals.filter(i => i.status !== 'OPTIMUM' && i.status !== null).map(i => i.id));
    const ids = result.descriptions.filter(d => d.conditions.length > 0 && d.conditions.every(c =>
      c.pointId === pointId && c.intervalIds.some(id => referenceIds.has(id)),
    )).map(d => d.id);
    const descriptions = ids.length ? await this.db.query<{ id: number; description: string; sourceId: number | null }>(
      'SELECT id,description_ru AS description,"sourceId" FROM "analysisResultDescription" WHERE id IN (:ids) ORDER BY id',
      { replacements: { ids }, type: QueryTypes.SELECT },
    ) : [];
    const interpretations = descriptions.map(d => ({ id: d.id, description: d.description,
      source: d.sourceId === null ? null : sources.find(s => s.id === d.sourceId)?.name ?? null }));
    const explanation = { interpretations };
    const optima=result.displayReferences.filter(i=>i.status==='OPTIMUM');
    const title=point.title.replace(/\s*\([^)]*\)\s*$/,'');
    if(!optima.length) return {...explanation,messages:['Для указанного пола, возраста и единицы измерения нет применимого оптимума либо не выполнены условия его оценки.']};
    const sourceIds=[...new Set(optima.map(i=>i.sourceId))];
    const messages=sourceIds.map(sourceId=>{
      const own=optima.filter(i=>i.sourceId===sourceId);
      const matches=result.intervals.filter(i=>i.sourceId===sourceId);
      const prefix=sourceIds.length>1 ? `${sources.find(s=>s.id===sourceId)?.name ?? 'Без указанного источника'}: ` : '';
      if(matches.some(i=>i.status==='OPTIMUM')) return prefix+title+' — отлично, входит в оптимум.';
      const value=new Decimal(input.value);
      const above=own.every(i=>i.maxValue!==null && (value.gt(i.maxValue)||(!i.maxValueEqual&&value.eq(i.maxValue))));
      const below=own.every(i=>i.minValue!==null && (value.lt(i.minValue)||(!i.minValueEqual&&value.eq(i.minValue))));
      const relation=above?'выше оптимума':below?'ниже оптимума':'не входит в оптимум';
      return prefix+title+(matches.some(i=>i.status==='NORMAL')?' входит в референс, но ': ' — ')+relation+'.';
    });
    return {...explanation,messages};
  }
}
