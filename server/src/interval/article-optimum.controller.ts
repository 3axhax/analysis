import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { IsIn, IsInt, IsNumber, IsString, Max, MaxLength, Min } from 'class-validator';
import { ArticleOptimumService } from './article-optimum.service';
export class ArticleOptimumInput {
  @IsNumber({ allowNaN: false, allowInfinity: false }) @Min(0) @Max(1e12) value: number;
  @IsString() @MaxLength(80) unit: string;
  @IsIn(['m','f']) gender: string;
  @IsInt() @Min(1) @Max(72000) ageInDays: number;
}
@Controller('analysisPoint')
export class ArticleOptimumController {
  constructor(private readonly service: ArticleOptimumService) {}
  @Get(':pointId/optimum')
  metadata(@Param('pointId',ParseIntPipe) pointId: number) { return this.service.metadata(pointId); }
  @Post(':pointId/optimum')
  check(@Param('pointId',ParseIntPipe) pointId: number, @Body() input: ArticleOptimumInput) {
    return this.service.check(pointId,input);
  }
}
