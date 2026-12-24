import { OPTIMUM_COVERAGE_SQL } from './optimum-coverage.sql';
import { METHOD45_OPTIMUM_SQL } from './method45-optimum.sql';
import { ESR_METHOD45_OPTIMUM_SQL } from './esr-method45-optimum.sql';
import { POINT_TITLE_CAPITALIZATION_SQL } from './point-title-capitalization.sql';
import { POINT_DESCRIPTIONS_LONG_FORM_SQL } from './point-descriptions-long-form.sql';
import { PROLACTIN_DESCRIPTION_SQL } from './prolactin-description.sql';
import { REMAINING_POINT_TEXTS_SQL } from './remaining-point-texts.sql';
import { CBC_POINT_DESCRIPTIONS_EXPANDED_SQL } from './cbc-point-descriptions-expanded.sql';
import { CBC_POINT_TEXTS_SQL } from './cbc-point-texts.sql';
import { ARTICLES_CATALOG_SQL } from './articles-catalog.sql';
import { MEDICAL_SOURCE_ANALYSIS_LOG_SQL } from './medical-source-analysis-log.sql';
import { MEDICAL_SOURCE_PARENT_ANALYSIS_STATUS_SQL } from './medical-source-parent-analysis-status.sql';
import { MEDICAL_SOURCE_REFERENCE_SET_STATUS_SQL } from './medical-source-reference-set-status.sql';
import { OXFORD_ACADEMIC_SOURCES_SQL } from './oxford-academic-sources.sql';
import { RUSSIAN_LANGUAGE_SOURCES_SQL } from './russian-language-sources.sql';
import { RUSSIAN_JOURNAL_CANDIDATES_SQL } from './russian-journal-candidates.sql';
import { PARTIAL_CATALOG_REVIEW_SQL } from './partial-catalog-review.sql';
import { THREE_JOURNALS_REVIEW_SQL } from './three-journals-review.sql';
import { KUZBASS_OPEN_ARTICLES_SQL } from './kuzbass-open-articles.sql';
import { KUZBASS_REVIEW_COMPLETION_SQL } from './kuzbass-review-completion.sql';
import { PAVLOV_REVIEW_COMPLETION_SQL } from './pavlov-review-completion.sql';
import { MOLECULAR_MEDICINE_REVIEW_COMPLETION_SQL } from './molecular-medicine-review-completion.sql';
import { CALIPER_PEDIATRIC_REFERENCES_SQL } from './caliper-pediatric-references.sql';
import { CALIPER_REVIEW_COMPLETION_SQL } from './caliper-review-completion.sql';
import { IOWA_HANDBOOK_REVIEW_COMPLETION_SQL } from './iowa-handbook-review-completion.sql';
import { POMPH_REVIEW_COMPLETION_SQL } from './pomph-review-completion.sql';
import { OXFORD_REFERENCE_REVIEW_SQL } from './oxford-reference-review.sql';
import { OXFORD_CHILD_REVIEW_SQL } from './oxford-child-review.sql';
import { OXFORD_OPEN_REVIEW_COMPLETION_SQL } from './oxford-open-review-completion.sql';
import { PMC_LIVER_REVIEW_COMPLETION_SQL } from './pmc-liver-review-completion.sql';
import { EXTERNAL_REVIEW_PREREQUISITES_SQL } from './external-review-prerequisites.sql';
import { FISEHA_FEMALE_ALT_SQL } from './fiseha-female-alt.sql';
import { PMC_ADDITIONAL_REFERENCE_INTERVALS_SQL } from './pmc-additional-reference-intervals.sql';
import { PMC_REVIEWED_REFERENCE_INTERVALS_SQL } from './pmc-reviewed-reference-intervals.sql';
import { REMOVE_REFERENCE_ONLY_DESCRIPTIONS_SQL } from './remove-reference-only-descriptions.sql';
import { NUTRITIONAL_ASSESSMENT_SOURCES_SQL } from './nutritional-assessment-sources.sql';
import { NUTRITIONAL_ASSESSMENT_MICRONUTRIENTS_SQL } from './nutritional-assessment-micronutrients.sql';
import { NUTRITIONAL_BIOMARKER_CATALOG_SQL } from './nutritional-biomarker-catalog.sql';
import { NUTRITIONAL_ADULT_THRESHOLDS_SQL } from './nutritional-adult-thresholds.sql';
import { NUTRITIONAL_THRESHOLD_EXTENSIONS_SQL } from './nutritional-threshold-extensions.sql';
import { OVERLAPPING_AGE_RANGES_SQL } from './overlapping-age-ranges.sql';
import { PMC_POPULATION_REFERENCE_INTERVALS_SQL } from './pmc-population-reference-intervals.sql';
import { PMC_REFERENCE_INTERVALS_SQL } from './pmc-reference-intervals.sql';
import { PERCENTAGE_INTERPRETATIONS_SQL } from './percentage-interpretations.sql';
import { NEUTROPHIL_PERCENTAGE_LABEL_SQL } from './neutrophil-percentage-label.sql';
import { REMOVE_NORMAL_UREA_CREATININE_DESCRIPTION_SQL } from './remove-normal-urea-creatinine-description.sql';
import { REMOVE_LEGACY_INHERITANCE_SQL } from './remove-legacy-inheritance.sql';
import { REMOVE_LEGACY_RULE_TRIGGER_SQL } from './remove-legacy-rule-trigger.sql';
import { REMOVE_LEGACY_RESULT_TRIGGER_SQL } from './remove-legacy-result-trigger.sql';
import { REMOVE_LEGACY_INTERVAL_DATA_SQL } from './remove-legacy-interval-data.sql';
import { PMC_ADDITIONAL_DESCRIPTIONS_SQL } from './pmc-additional-descriptions.sql';
import { SODIUM_GRADATIONS_SQL } from './sodium-gradations.sql';
import { PMC_BLOOD_DESCRIPTIONS_SQL } from './pmc-blood-descriptions.sql';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { MedicalSource } from '../medicalSource/medical-source.model';
import { Sequelize } from 'sequelize-typescript';
import { MigrationsAnalysisPoint } from './migrations.analysisPoint';
import { MigrationsAges } from './migrations.ages';
import { MigrationsAnalysisResult } from './migrations.analysisResult';
import { runRecordedMigration } from './run-recorded-migration';
import { MEDICAL_SOURCE_SQL } from './medical-source-migration.sql';
import { MEDICAL_SOURCE_PARENT_SQL } from './medical-source-parent-migration.sql';
import { SOPPI_IRON_SOURCE_SQL } from './soppi-iron-source.sql';
import { NUTRITIONAL_IRON_SOURCE_SQL } from './nutritional-iron-source.sql';
import { IRON_SOURCE_THRESHOLDS_SQL } from './iron-source-thresholds.sql';
import { PMC_CLINICAL_DESCRIPTIONS_SQL } from './pmc-clinical-descriptions.sql';
import { METHOD45_UNIT_CORRECTION_SQL } from './method45-unit-correction.sql';
import { METHOD45_REFERENCE_CORRECTION_SQL } from './method45-reference-correction.sql';
import { CBC_MISSING_REFERENCE_SQL } from './cbc-missing-reference.sql';
import { CBC_REFERENCE_DESCRIPTION_CORRECTION_SQL } from './cbc-reference-description-correction.sql';
import { CBC_BOUNDARY_CORRECTION_SQL } from './cbc-boundary-correction.sql';
import { CBC_AGE_GROUPS_SQL } from './cbc-age-groups.sql';
import { CBC_AGE_18_19_SQL } from './cbc-age-18-19.sql';
import { CBC_ERYTHROCYTE_MCV_DESCRIPTION_SQL } from './cbc-erythrocyte-mcv-description.sql';
import { BILIRUBIN_DESCRIPTION_CORRECTION_SQL } from './bilirubin-description-correction.sql';
import { CBC_REFERENCE_AND_TEXT_CLEANUP_SQL } from './cbc-reference-and-text-cleanup.sql';
import { IRON_PREGNANCY_DESCRIPTION_SQL } from './iron-pregnancy-description.sql';
import { IRON_TIBC_DESCRIPTION_HTML_SQL } from './iron-tibc-description-html.sql';
import { TOTAL_PROTEIN_CORRECTION_SQL } from './total-protein-correction.sql';
import { PROTEIN_FRACTIONS_CORRECTION_SQL } from './protein-fractions-correction.sql';
import { PROTEIN_FRACTIONS_COMBINATIONS_SQL } from './protein-fractions-combinations.sql';
import { NITROGEN_METABOLISM_CORRECTION_SQL } from './nitrogen-metabolism-correction.sql';
import { LIVER_DESCRIPTION_CLEANUP_SQL } from './liver-description-cleanup.sql';
import { LIVER_AGE_CORRECTION_SQL } from './liver-age-correction.sql';
import { NEONATAL_BILIRUBIN_LDH_SQL } from './neonatal-bilirubin-ldh.sql';
import { GGTP_POINT_CONSOLIDATION_SQL } from './ggtp-point-consolidation.sql';
import { NEONATAL_BILIRUBIN_RUH_SQL } from './neonatal-bilirubin-ruh.sql';
import { LIVER_ENZYME_COMBINATIONS_SQL } from './liver-enzyme-combinations.sql';
import { DE_RITIS_REFERENCE_SQL } from './de-ritis-reference.sql';
import { SOURCE_DESCRIPTION_REVISION_SQL } from './source-description-revision.sql';
import { SOURCE_DESCRIPTION_TYPOS_SQL } from './source-description-typos.sql';
import { SOURCE_DESCRIPTION_CONCISION_SQL } from './source-description-concision.sql';
import { DE_RITIS_GRADATIONS_SQL } from './de-ritis-gradations.sql';
import { DESCRIPTION_WORDING_0024_SQL } from './description-wording-0024.sql';
import { DESCRIPTION_WORDING_REMAINING_SQL } from './description-wording-remaining.sql';
import { LIPID_GLUCOSE_TYPOS_SQL } from './lipid-glucose-typos.sql';
import { INSULIN_REFERENCE_UNIT_SQL } from './insulin-reference-unit.sql';
import { HOMA_AND_METABOLIC_COMBINATIONS_SQL } from './homa-and-metabolic-combinations.sql';
import { INSULIN_UNIT_DISPLAY_SQL } from './insulin-unit-display.sql';
import { LIPID_INSULIN_DESCRIPTION_CORRECTION_SQL } from './lipid-insulin-description-correction.sql';
import { THYROID_ELECTROLYTE_TYPOS_SQL } from './thyroid-electrolyte-typos.sql';
import { THYROID_ELECTROLYTE_CORRECTIONS_SQL } from './thyroid-electrolyte-corrections.sql';
import { IONIZED_CALCIUM_SQL } from './ionized-calcium.sql';
import { MigrationsAnalysisPointUnits } from './migrations.analysisPointUnits';
import { prepareIntervalTransition, finishIntervalTransition } from './interval-transition';

@Injectable()
export class MigrationsService implements OnModuleInit {
  constructor(
    private readonly sequelize: Sequelize,
    private migrationsAnalysisPoint: MigrationsAnalysisPoint,
    private migrationsAges: MigrationsAges,
    private migrationsAnalysisResult: MigrationsAnalysisResult,
    private migrationsAnalysisPointUnits: MigrationsAnalysisPointUnits,
  ) {}

  async onModuleInit() {
    await this.runMigrations();
    // Register after DDL so Sequelize sync cannot create these tables before migration.
    this.sequelize.addModels([MedicalSource]);
  }

  private async runMigrations() {
    await this.sequelize.query(`
      CREATE TABLE IF NOT EXISTS migrations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    await Promise.all(
      ['analysisPoint', 'ages', 'analysisResult'].map(async (model) => {
        switch (model) {
          case 'analysisPoint':
            await this.migrationsAnalysisPoint.addTranslationRuENParsingColumn();
            await this.migrationsAnalysisPoint.addPointHintRuENColumn();
            await this.migrationsAnalysisPoint.addParsingOrderColumn();
            break;
          case 'ages':
            await this.migrationsAges.addIntervalsColumn();
            break;
          case 'analysisResult':
            await this.migrationsAnalysisResult.addAgeInDaysColumn();
            break;
        }
      }),
    );
    // These depend on each other and must never be part of the parallel legacy batch.
    await this.migrationsAnalysisPointUnits.addUnitNormalization();
    await this.migrationsAnalysisPointUnits.addFerritinSourceUnit();
    await this.migrationsAnalysisResult.allowSourceOnlyMeasurements();
    await runRecordedMigration(
      this.sequelize,
      '0010-medical-sources',
      20010,
      MEDICAL_SOURCE_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0011-medical-source-parent-id',
      20011,
      MEDICAL_SOURCE_PARENT_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0012-soppi-iron-source',
      20012,
      SOPPI_IRON_SOURCE_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0013-nutritional-iron-source',
      20013,
      NUTRITIONAL_IRON_SOURCE_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0014-iron-source-thresholds',
      20014,
      IRON_SOURCE_THRESHOLDS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0015-pmc-clinical-descriptions',
      20015,
      PMC_CLINICAL_DESCRIPTIONS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0016-method45-reference-units',
      20016,
      METHOD45_UNIT_CORRECTION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0017-method45-reference-correction',
      20017,
      METHOD45_REFERENCE_CORRECTION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0018-cbc-missing-references',
      20018,
      CBC_MISSING_REFERENCE_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0019-cbc-reference-description-correction',
      20019,
      CBC_REFERENCE_DESCRIPTION_CORRECTION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0020-cbc-boundary-correction',
      20020,
      CBC_BOUNDARY_CORRECTION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0021-cbc-age-groups',
      20021,
      CBC_AGE_GROUPS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0022-cbc-age-18-19',
      20022,
      CBC_AGE_18_19_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0023-cbc-erythrocyte-mcv-description',
      20023,
      CBC_ERYTHROCYTE_MCV_DESCRIPTION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0024-bilirubin-description-correction',
      20024,
      BILIRUBIN_DESCRIPTION_CORRECTION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0025-cbc-reference-and-text-cleanup',
      20025,
      CBC_REFERENCE_AND_TEXT_CLEANUP_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0026-iron-pregnancy-description',
      20026,
      IRON_PREGNANCY_DESCRIPTION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0027-iron-tibc-description-html',
      20027,
      IRON_TIBC_DESCRIPTION_HTML_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0028-total-protein-correction',
      20028,
      TOTAL_PROTEIN_CORRECTION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0029-protein-fractions-correction',
      20029,
      PROTEIN_FRACTIONS_CORRECTION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0030-protein-fractions-combinations',
      20030,
      PROTEIN_FRACTIONS_COMBINATIONS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0031-nitrogen-metabolism-correction',
      20031,
      NITROGEN_METABOLISM_CORRECTION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0032-liver-description-cleanup',
      20032,
      LIVER_DESCRIPTION_CLEANUP_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0033-liver-age-correction',
      20033,
      LIVER_AGE_CORRECTION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0034-neonatal-bilirubin-ldh',
      20034,
      NEONATAL_BILIRUBIN_LDH_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0035-ggtp-point-consolidation',
      20035,
      GGTP_POINT_CONSOLIDATION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0036-neonatal-bilirubin-ruh',
      20036,
      NEONATAL_BILIRUBIN_RUH_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0037-liver-enzyme-combinations',
      20037,
      LIVER_ENZYME_COMBINATIONS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0038-de-ritis-reference',
      20038,
      DE_RITIS_REFERENCE_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0039-source-description-revision',
      20039,
      SOURCE_DESCRIPTION_REVISION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0040-source-description-typos',
      20040,
      SOURCE_DESCRIPTION_TYPOS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0041-source-description-concision',
      20041,
      SOURCE_DESCRIPTION_CONCISION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0042-de-ritis-gradations',
      20042,
      DE_RITIS_GRADATIONS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0043-description-wording',
      20043,
      DESCRIPTION_WORDING_0024_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0044-description-wording-remaining',
      20044,
      DESCRIPTION_WORDING_REMAINING_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0045-lipid-glucose-typos',
      20045,
      LIPID_GLUCOSE_TYPOS_SQL,
    );
    await runRecordedMigration(this.sequelize, '0046-insulin-reference-unit', 20046, INSULIN_REFERENCE_UNIT_SQL);
    await runRecordedMigration(this.sequelize, '0047-homa-metabolic-combinations', 20047, HOMA_AND_METABOLIC_COMBINATIONS_SQL);
    await runRecordedMigration(this.sequelize, '0048-insulin-unit-display', 20048, INSULIN_UNIT_DISPLAY_SQL);
    await runRecordedMigration(this.sequelize, '0049-lipid-insulin-description-correction', 20049, LIPID_INSULIN_DESCRIPTION_CORRECTION_SQL);
    await runRecordedMigration(this.sequelize, '0050-thyroid-electrolyte-typos', 20050, THYROID_ELECTROLYTE_TYPOS_SQL);
    await runRecordedMigration(this.sequelize, '0051-thyroid-electrolyte-corrections', 20051, THYROID_ELECTROLYTE_CORRECTIONS_SQL);
    await runRecordedMigration(this.sequelize, '0052-ionized-calcium', 20052, IONIZED_CALCIUM_SQL);
    await runRecordedMigration(this.sequelize, '0053-pmc-blood-descriptions', 20053, PMC_BLOOD_DESCRIPTIONS_SQL);
    await runRecordedMigration(this.sequelize, '0054-pmc-additional-descriptions', 20054, PMC_ADDITIONAL_DESCRIPTIONS_SQL);
    await prepareIntervalTransition(this.sequelize);
    await finishIntervalTransition(this.sequelize);
    await runRecordedMigration(this.sequelize, '0057-sodium-gradations', 20057, SODIUM_GRADATIONS_SQL);
    await runRecordedMigration(this.sequelize, '0058-remove-legacy-interval-data', 20058, REMOVE_LEGACY_INTERVAL_DATA_SQL);
    await runRecordedMigration(this.sequelize, '0059-remove-legacy-result-trigger', 20059, REMOVE_LEGACY_RESULT_TRIGGER_SQL);
    await runRecordedMigration(this.sequelize, '0060-remove-legacy-rule-trigger', 20060, REMOVE_LEGACY_RULE_TRIGGER_SQL);
    await runRecordedMigration(this.sequelize, '0061-remove-legacy-inheritance', 20061, REMOVE_LEGACY_INHERITANCE_SQL);
    await runRecordedMigration(
      this.sequelize,
      '0062-remove-common-normal-urea-creatinine-description',
      20062,
      REMOVE_NORMAL_UREA_CREATININE_DESCRIPTION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0063-neutrophil-percentage-label',
      20063,
      NEUTROPHIL_PERCENTAGE_LABEL_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0064-percentage-interpretations',
      20064,
      PERCENTAGE_INTERPRETATIONS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0065-pmc-reference-intervals',
      20065,
      PMC_REFERENCE_INTERVALS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0066-pmc-population-reference-intervals',
      20066,
      PMC_POPULATION_REFERENCE_INTERVALS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0067-overlapping-age-ranges',
      20067,
      OVERLAPPING_AGE_RANGES_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0068-fiseha-female-alt',
      20068,
      FISEHA_FEMALE_ALT_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0069-pmc-additional-reference-intervals',
      20069,
      PMC_ADDITIONAL_REFERENCE_INTERVALS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0070-pmc-reviewed-reference-intervals',
      20070,
      PMC_REVIEWED_REFERENCE_INTERVALS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0071-remove-reference-only-descriptions',
      20071,
      REMOVE_REFERENCE_ONLY_DESCRIPTIONS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0072-nutritional-assessment-sources',
      20072,
      NUTRITIONAL_ASSESSMENT_SOURCES_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0073-nutritional-assessment-micronutrients',
      20073,
      NUTRITIONAL_ASSESSMENT_MICRONUTRIENTS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0074-nutritional-biomarker-catalog',
      20074,
      NUTRITIONAL_BIOMARKER_CATALOG_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0075-nutritional-adult-thresholds',
      20075,
      NUTRITIONAL_ADULT_THRESHOLDS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0076-nutritional-threshold-extensions',
      20076,
      NUTRITIONAL_THRESHOLD_EXTENSIONS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0077-medical-source-analysis-log',
      20077,
      MEDICAL_SOURCE_ANALYSIS_LOG_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0078-medical-source-parent-analysis-status',
      20078,
      MEDICAL_SOURCE_PARENT_ANALYSIS_STATUS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0079-medical-source-reference-set-status',
      20079,
      MEDICAL_SOURCE_REFERENCE_SET_STATUS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0080-oxford-academic-sources',
      20080,
      OXFORD_ACADEMIC_SOURCES_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0081-russian-language-sources',
      20081,
      RUSSIAN_LANGUAGE_SOURCES_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0082-russian-journal-candidates',
      20082,
      RUSSIAN_JOURNAL_CANDIDATES_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0083-external-review-prerequisites',
      20830,
      EXTERNAL_REVIEW_PREREQUISITES_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0083-partial-catalog-review',
      20083,
      PARTIAL_CATALOG_REVIEW_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0084-three-journals-review',
      20084,
      THREE_JOURNALS_REVIEW_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0085-kuzbass-open-articles',
      20085,
      KUZBASS_OPEN_ARTICLES_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0086-kuzbass-review-completion',
      20086,
      KUZBASS_REVIEW_COMPLETION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0087-pavlov-review-completion',
      20087,
      PAVLOV_REVIEW_COMPLETION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0088-molecular-medicine-review-completion',
      20088,
      MOLECULAR_MEDICINE_REVIEW_COMPLETION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0089-caliper-pediatric-references',
      20089,
      CALIPER_PEDIATRIC_REFERENCES_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0090-caliper-review-completion',
      20090,
      CALIPER_REVIEW_COMPLETION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0091-iowa-handbook-review-completion',
      20091,
      IOWA_HANDBOOK_REVIEW_COMPLETION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0092-pomph-review-completion',
      20092,
      POMPH_REVIEW_COMPLETION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0093-oxford-reference-review',
      20093,
      OXFORD_REFERENCE_REVIEW_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0094-oxford-child-review',
      20094,
      OXFORD_CHILD_REVIEW_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0095-oxford-open-review-completion',
      20095,
      OXFORD_OPEN_REVIEW_COMPLETION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0096-pmc-liver-review-completion',
      20096,
      PMC_LIVER_REVIEW_COMPLETION_SQL,
    );
    await runRecordedMigration(this.sequelize, '0097-articles-catalog', 20097, ARTICLES_CATALOG_SQL);
    await runRecordedMigration(
      this.sequelize,
      '0098-cbc-point-texts',
      20098,
      CBC_POINT_TEXTS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0099-cbc-point-descriptions-expanded',
      20099,
      CBC_POINT_DESCRIPTIONS_EXPANDED_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0100-remaining-point-texts',
      20100,
      REMAINING_POINT_TEXTS_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0101-prolactin-description',
      20101,
      PROLACTIN_DESCRIPTION_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0102-point-descriptions-long-form',
      20102,
      POINT_DESCRIPTIONS_LONG_FORM_SQL,
    );
    await runRecordedMigration(
      this.sequelize,
      '0103-point-title-capitalization',
      20103,
      POINT_TITLE_CAPITALIZATION_SQL,
    );
    await runRecordedMigration(this.sequelize, '0104-esr-method45-optimum', 20104, ESR_METHOD45_OPTIMUM_SQL);
    await runRecordedMigration(this.sequelize, '0105-method45-optimum', 20105, METHOD45_OPTIMUM_SQL);
    await runRecordedMigration(this.sequelize, '0106-optimum-coverage', 20106, OPTIMUM_COVERAGE_SQL);
  }
}
