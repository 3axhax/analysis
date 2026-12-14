import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { AnalysisPointService } from './analysisPoint.service';

import { ArticleInterpretationsService } from './article-interpretations.service';
import { ArticleReferencesService } from './article-references.service';

@Controller('analysisPoint')
export class AnalysisPointController {
  constructor(
    private readonly points: AnalysisPointService,
    private readonly interpretations: ArticleInterpretationsService,
    private readonly references: ArticleReferencesService,
  ) {}
  @Get()
  getAll() {
    return this.points.getAll();
  }

  @Get(':pointId/references')
  getReferences(@Param('pointId', ParseIntPipe) pointId: number) {
    return this.references.getForPoint(pointId);
  }

  @Get(':pointId/interpretations')
  getInterpretations(@Param('pointId', ParseIntPipe) pointId: number) {
    return this.interpretations.getForPoint(pointId);
  }
}
