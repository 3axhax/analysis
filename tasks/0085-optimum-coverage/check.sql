-- Run only against the migrated local catalog. No result or patient data.
BEGIN;
DO $$
DECLARE
 h "analysisPointIntervalValue"%ROWTYPE;
 n "analysisPointIntervalValue"%ROWTYPE;
BEGIN
 SELECT i.* INTO STRICT h FROM "analysisPointIntervalValue" i
 JOIN "analysisPoint" p ON p.id=i."pointId" JOIN gender g ON g.id=i."genderId"
 WHERE p."urlAlias"='hemoglobin' AND i.status='OPTIMUM' AND i."sourceId" IS NULL AND g.name='m';
 IF NOT optimum_covered(h) OR h."minValue"<>132 THEN RAISE EXCEPTION 'adult coverage'; END IF;
 SELECT i.* INTO STRICT n FROM "analysisPointIntervalValue" i JOIN ages a ON a.id=i."ageId"
 WHERE i."pointId"=h."pointId" AND i."genderId"=h."genderId" AND i.status='NORMAL'
 AND i."sourceId" IS NULL AND a."intervalDayEnd"=72000;
 BEGIN
  UPDATE "analysisPointIntervalValue" SET "minValue"=130 WHERE id=h.id;
  RAISE EXCEPTION 'escaped lower bound';
 EXCEPTION WHEN check_violation THEN IF SQLERRM<>'optimum_outside_reference' THEN RAISE; END IF; END;
 BEGIN
  UPDATE "analysisPointIntervalValue" SET "minValueEqual"=false WHERE id=n.id;
  RAISE EXCEPTION 'escaped exclusive boundary';
 EXCEPTION WHEN check_violation THEN IF SQLERRM<>'optimum_outside_reference' THEN RAISE; END IF; END;
 BEGIN
  UPDATE "analysisPointIntervalValue" SET status=NULL WHERE id=n.id;
  RAISE EXCEPTION 'escaped missing ages';
 EXCEPTION WHEN check_violation THEN IF SQLERRM<>'optimum_outside_reference' THEN RAISE; END IF; END;
 h."unitId":=(SELECT id FROM "analysisPointUnits" WHERE name='g/dl');
 h."minValue":=13.2; h."maxValue":=17;
 IF NOT optimum_covered(h) THEN RAISE EXCEPTION 'unit conversion'; END IF;
 h."minValue":=13.1;
 IF optimum_covered(h) THEN RAISE EXCEPTION 'conversion below normal'; END IF;
 h."minValue":=13.2;
 h."genderId":=(SELECT id FROM gender WHERE name='f');
 IF optimum_covered(h) THEN RAISE EXCEPTION 'mixed genders'; END IF;
 h."sourceId":=-1;
 h."maxValue":=14;
 IF optimum_covered(h) THEN RAISE EXCEPTION 'mixed sources'; END IF;
END $$;
ROLLBACK;
