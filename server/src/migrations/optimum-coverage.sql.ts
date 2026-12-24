export const OPTIMUM_COVERAGE_SQL = `
-- Only touch the original common method45 rows, not independent sources.
LOCK TABLE "analysisPointIntervalValue" IN SHARE ROW EXCLUSIVE MODE;
CREATE TEMP TABLE optimum_patch ON COMMIT DROP AS
SELECT i.id, v.alias, v.lo, v.hi
FROM (VALUES
 ('hemoglobin','g/l',6480,130,170,132,170),
 ('ferrum','µmol/l',0,15,30,15,28),
 ('tibc','µmol/l',0,45,55,45.3,55),
 ('ldl-cholesterol','mmole/l',6480,NULL,3,2.6,3),
 ('triglycerides','mmole/l',6480,NULL,1.3,0.4,1.3),
 ('mg','mmole/l',6480,0.8,NULL,0.8,1.2),
 ('p','mmole/l',6480,1,NULL,1,1.45),
 ('uric-acid','µmol/l',0,150,290,202.3,290)
) v(alias,unit,start_day,old_lo,old_hi,lo,hi)
JOIN "analysisPoint" p ON p."urlAlias"=v.alias
JOIN "analysisPointIntervalValue" i ON i."pointId"=p.id
JOIN "analysisPointUnits" u ON u.id=i."unitId" AND u.name=v.unit
JOIN gender g ON g.id=i."genderId"
JOIN ages a ON a.id=i."ageId" AND a."intervalDayStart"=v.start_day
 AND a."intervalDayEnd"=CASE WHEN v.alias='uric-acid' THEN 6479 ELSE 72000 END
WHERE i.status='OPTIMUM' AND i."sourceId" IS NULL
 AND (g.name='m' OR (g.name='f' AND v.alias NOT IN ('hemoglobin','uric-acid')))
 AND i."minValue" IS NOT DISTINCT FROM v.old_lo AND i."maxValue" IS NOT DISTINCT FROM v.old_hi
 AND (v.old_lo IS NULL OR i."minValueEqual"=(v.alias<>'p'))
 AND (v.old_hi IS NULL OR i."maxValueEqual");

DO $$ BEGIN
 IF (SELECT count(*) FROM optimum_patch)<>14 OR (SELECT count(DISTINCT alias) FROM optimum_patch)<>8
 THEN RAISE EXCEPTION 'Unexpected method45 optimum set'; END IF;
END $$;

INSERT INTO ages(name,"intervalDayStart","intervalDayEnd")
SELECT 'days-0-5039',0,5039 WHERE NOT EXISTS (
 SELECT 1 FROM ages WHERE "intervalDayStart"=0 AND "intervalDayEnd"=5039);
UPDATE "analysisPointIntervalValue" i SET "ageId"=(
 SELECT id FROM ages WHERE "intervalDayStart"=0 AND "intervalDayEnd"=5039)
FROM optimum_patch p WHERE p.id=i.id AND p.alias='uric-acid';

INSERT INTO "analysisPointIntervalValue"
 ("pointId","ageId","genderId","unitId","minValue","maxValue","minValueEqual","maxValueEqual",status)
SELECT i."pointId",(SELECT id FROM ages WHERE "intervalDayStart"=5040 AND "intervalDayEnd"=6479),
 i."genderId",i."unitId",p.lo,p.hi,true,true,'OPTIMUM'
FROM optimum_patch p JOIN "analysisPointIntervalValue" i ON i.id=p.id WHERE p.alias='uric-acid';

UPDATE "analysisPointIntervalValue" i SET "minValue"=p.lo,"maxValue"=p.hi,
 "minValueEqual"=p.alias<>'p',"maxValueEqual"=true
FROM optimum_patch p WHERE p.id=i.id AND p.alias<>'uric-acid';

-- Each overlapping NORMAL must contain the whole optimum. Adjacent age bands
-- may jointly cover it. Never fill gaps using a different document or sex.
CREATE FUNCTION optimum_covered(o "analysisPointIntervalValue") RETURNS boolean
LANGUAGE sql STABLE AS $$
 WITH target AS (
  SELECT int8range(a."intervalDayStart",a."intervalDayEnd",'[]') days
  FROM ages a WHERE a.id=o."ageId"
 ), refs AS (
  SELECT n.*,int8range(b."intervalDayStart",b."intervalDayEnd",'[]') days,
   CASE WHEN n."unitId"=o."unitId" THEN 1 ELSE (
    SELECT CASE WHEN count(*)=1 THEN min(r.coefficient) END
    FROM "unitConversionRule" r WHERE r.active
     AND r."fromUnitId"=o."unitId" AND r."toUnitId"=n."unitId"
     AND (r."pointId" IS NULL OR r."pointId"=o."pointId")
   ) END k
  FROM "analysisPointIntervalValue" n JOIN ages b ON b.id=n."ageId"
  JOIN analysis_point_units pu ON pu."pointId"=n."pointId" AND pu."unitsId"=n."unitId"
  WHERE n.status='NORMAL' AND n."pointId"=o."pointId" AND n."genderId"=o."genderId"
    AND n."sourceId" IS NOT DISTINCT FROM o."sourceId"
    AND int8range(b."intervalDayStart",b."intervalDayEnd",'[]') && (SELECT days FROM target)
    AND (NOT EXISTS (SELECT FROM "medicalSourceAge" s WHERE s."sourceId"=o."sourceId")
      OR EXISTS (SELECT FROM "medicalSourceAge" s WHERE s."sourceId"=o."sourceId" AND s."ageId"=n."ageId"))
 )
 SELECT coalesce(
  EXISTS (SELECT FROM analysis_point_units WHERE "pointId"=o."pointId" AND "unitsId"=o."unitId")
  AND (NOT EXISTS (SELECT FROM "medicalSourceAge" WHERE "sourceId"=o."sourceId")
    OR EXISTS (SELECT FROM "medicalSourceAge" WHERE "sourceId"=o."sourceId" AND "ageId"=o."ageId"))
  AND range_agg(days) @> (SELECT days FROM target)
  AND bool_and(k IS NOT NULL AND k>0 AND
    numrange(o."minValue"*k,o."maxValue"*k,
      (CASE WHEN o."minValueEqual" THEN '[' ELSE '(' END)||(CASE WHEN o."maxValueEqual" THEN ']' ELSE ')' END))
    <@ numrange("minValue","maxValue",
      (CASE WHEN "minValueEqual" THEN '[' ELSE '(' END)||(CASE WHEN "maxValueEqual" THEN ']' ELSE ')' END)))
 ,false) FROM refs
$$;

DO $$ BEGIN
 IF EXISTS (SELECT FROM "analysisPointIntervalValue" i JOIN "analysisPoint" p ON p.id=i."pointId"
   WHERE i.status='OPTIMUM' AND i."sourceId" IS NULL AND p."urlAlias" IN (SELECT alias FROM optimum_patch)
   AND NOT optimum_covered(i))
 THEN RAISE EXCEPTION 'Uncovered patched optimum'; END IF;
END $$;

-- Protect both sides of the relationship, including moving or deleting a norm.
CREATE FUNCTION check_optimum_coverage() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
 IF NEW.status='OPTIMUM' OR NEW.status='NORMAL' OR OLD.status='NORMAL' THEN
  PERFORM id FROM "analysisPoint" WHERE id IN (OLD."pointId",NEW."pointId") ORDER BY id FOR UPDATE;
  IF EXISTS (
    SELECT FROM "analysisPointIntervalValue" o
    WHERE o.status='OPTIMUM' AND (
       (NEW.status='OPTIMUM' AND o.id=NEW.id)
       OR (NEW.status='NORMAL' AND o."pointId"=NEW."pointId" AND o."genderId"=NEW."genderId"
         AND o."sourceId" IS NOT DISTINCT FROM NEW."sourceId")
       OR (OLD.status='NORMAL' AND o."pointId"=OLD."pointId" AND o."genderId"=OLD."genderId"
         AND o."sourceId" IS NOT DISTINCT FROM OLD."sourceId")
    ) AND NOT optimum_covered(o)
  ) THEN
    RAISE EXCEPTION 'optimum_outside_reference' USING ERRCODE='23514',CONSTRAINT='optimum_inside_reference';
  END IF;
 END IF;
 RETURN NULL;
END $$;
CREATE CONSTRAINT TRIGGER optimum_inside_reference
 AFTER INSERT OR UPDATE OR DELETE ON "analysisPointIntervalValue"
 DEFERRABLE INITIALLY IMMEDIATE FOR EACH ROW EXECUTE FUNCTION check_optimum_coverage();
`;
