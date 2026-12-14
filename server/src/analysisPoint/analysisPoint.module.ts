import { Module } from '@nestjs/common';
import { AnalysisPointController } from './analysisPoint.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { AnalysisPoint } from './analysisPoint.model';
import { AnalysisPointService } from './analysisPoint.service';
import { AnalysisPointUnits } from '../analysisPointUnits/analysisPointUnits.model';
import { AnalysisPointsUnits } from './analysisPoint-Units.model';
import { AgesModule } from '../ages/ages.module';
import { GenderModule } from '../gender/gender.module';
import { AnalysisPointUnitsModule } from '../analysisPointUnits/analysisPointUnits.module';

import { ArticleInterpretationsService } from './article-interpretations.service';
import { UnitConversionModule } from '../unitConversion/unit-conversion.module';
import { ArticleReferencesService } from './article-references.service';

@Module({
  providers: [
    AnalysisPointService,
    ArticleInterpretationsService,
    ArticleReferencesService,
  ],
  controllers: [AnalysisPointController],
  imports: [
    SequelizeModule.forFeature([
      AnalysisPoint,
      AnalysisPointUnits,
      AnalysisPointsUnits,
    ]),
    UnitConversionModule,
    AgesModule,
    GenderModule,
    AnalysisPointUnitsModule,
  ],
  exports: [AnalysisPointService],
})
export class AnalysisPointModule {}
