/** Explicit optima from method45; page-by-page audit in tasks/0060-method45-optimum. */
export const METHOD45_OPTIMUM_SQL = `
ALTER TABLE "analysisPointIntervalValue"
  ADD COLUMN "requiredNormalPointId" integer REFERENCES "analysisPoint"(id) ON DELETE RESTRICT;
LOCK TABLE ages, "analysisPointIntervalValue" IN SHARE ROW EXCLUSIVE MODE;
CREATE TEMP TABLE method45_optimum_specs (
 page integer, point text, unit text, lo numeric, hi numeric,
 lo_equal boolean, hi_equal boolean, scope text, gender_name text
) ON COMMIT DROP;
INSERT INTO method45_optimum_specs VALUES
  (6,'hemoglobin','g/l',130,170,true,true,'adult','m'),
  (6,'hemoglobin','g/l',120,150,true,true,'adult','f'),
  (7,'erythrocyte','10^12/l',4.5,5.5,true,true,'adult','m'),
  (7,'erythrocyte','10^12/l',4.3,4.9,true,true,'adult','f'),
  (7,'hematocrit','%',40,42,true,true,'adult','both'),
  (8,'mcv','fl',88,90,true,true,'adult','both'),
  (8,'mch','pg',30,30,true,true,'adult','both'),
  (9,'mchc','g/l',320,320,true,true,'adult19','both'),
  (10,'platelets','10^9/l',200,300,true,true,'adult','both'),
  (12,'neutrophil-count','10^9/l',2,6,true,true,'adult','both'),
  (13,'eosinophil-percentage','%',2,2,true,true,'adult','both'),
  (16,'nlr','без ед.',0.8,2.22,true,true,'from5','both'),
  (18,'ferrum','µmol/l',15,30,true,true,'all','both'),
  (18,'transferrin','g/l',2.6,3,true,true,'all','both'),
  (19,'ferritin','mkg/l',140,200,true,true,'adult','m'),
  (19,'ferritin','mkg/l',50,80,true,true,'adult','f'),
  (19,'tibc','µmol/l',45,55,true,true,'all','both'),
  (22,'total_protein','g/l',75,80,true,true,'adult','both'),
  (27,'urea','mmole/l',4,5,true,true,'adult','both'),
  (32,'uric_acid','µmol/l',150,290,true,true,'child','both'),
  (32,'uric_acid','µmol/l',160,320,true,true,'adult','f'),
  (32,'uric_acid','µmol/l',220,400,true,true,'adult','m'),
  (37,'alkaline_phosphatase','unit/l',70,100,true,true,'adult19','f'),
  (37,'alkaline_phosphatase','unit/l',90,120,true,true,'adult19','m'),
  (39,'ggtp','unit/l',20,27,true,true,'adult','both'),
  (40,'ldh','unit/l',150,200,true,true,'adult','both'),
  (41,'bilirubin','µmol/l',5.1,15.4,true,true,'from7days','both'),
  (43,'ldl-cholesterol','mmole/l',NULL,3,NULL,true,'adult','both'),
  (43,'triglycerides','mmole/l',NULL,1.3,NULL,true,'adult','both'),
  (48,'glucose','mmole/l',4.6,5,true,true,'adult','both'),
  (49,'insulin','mUnit/l',5,7,true,true,'all','both'),
  (50,'glycated_hemoglobin','%',4.6,5.5,true,true,'all','both'),
  (51,'c-peptide','ng/ml',2.5,3,true,true,'all','both'),
  (52,'tsh','mUnit/l',0.4,1.5,true,true,'adult','both'),
  (54,'na','mmole/l',141,142,true,true,'adult','both'),
  (55,'k','mmole/l',4.2,4.5,true,true,'adult','both'),
  (57,'urine-calcium-24h','ммоль/24 ч',NULL,6.25,NULL,true,'all','both'),
  (57,'mg','mmole/l',0.8,NULL,true,NULL,'adult','both'),
  (58,'p','mmole/l',1,NULL,false,NULL,'adult','both');
CREATE TEMP TABLE method45_optimum_scopes (name text, start_day integer, end_day integer) ON COMMIT DROP;
INSERT INTO method45_optimum_scopes VALUES
 ('all',0,72000), ('adult',6480,72000), ('adult19',6840,72000),
 ('child',0,6479), ('from5',1800,72000), ('from7days',7,72000);
INSERT INTO ages(name,"intervalDayStart","intervalDayEnd")
SELECT 'days-'||s.start_day||'-'||s.end_day,s.start_day,s.end_day
FROM method45_optimum_scopes s
WHERE NOT EXISTS (SELECT 1 FROM ages a WHERE a."intervalDayStart"=s.start_day AND a."intervalDayEnd"=s.end_day);
DO $$ BEGIN
 IF EXISTS (SELECT 1 FROM method45_optimum_specs s
   LEFT JOIN "analysisPoint" p ON p.name=s.point
   LEFT JOIN "analysisPointUnits" u ON u.name=s.unit
   LEFT JOIN analysis_point_units pu ON pu."pointId"=p.id AND pu."unitsId"=u.id
   WHERE p.id IS NULL OR u.id IS NULL OR pu."pointId" IS NULL)
 THEN RAISE EXCEPTION 'Missing method45 optimum point/unit'; END IF;
 IF (SELECT count(*) FROM "analysisPoint" WHERE name='hemoglobin')<>1
 THEN RAISE EXCEPTION 'Missing prerequisite hemoglobin'; END IF;
 IF EXISTS (SELECT 1 FROM "analysisPointIntervalValue" i JOIN "analysisPoint" p ON p.id=i."pointId"
   WHERE i."sourceId" IS NULL AND i.status='OPTIMUM' AND p.name IN (SELECT point FROM method45_optimum_specs))
 THEN RAISE EXCEPTION 'Unexpected existing method45 optimum'; END IF;
END $$;
INSERT INTO "analysisPointIntervalValue"
 ("sourceId","pointId","ageId","genderId","unitId","minValue","maxValue","minValueEqual","maxValueEqual",status,"requiredNormalPointId")
SELECT NULL,p.id,a.id,g.id,u.id,s.lo,s.hi,s.lo_equal,s.hi_equal,'OPTIMUM',
 CASE WHEN s.point='glycated_hemoglobin' THEN (SELECT id FROM "analysisPoint" WHERE name='hemoglobin') END
FROM method45_optimum_specs s
JOIN method45_optimum_scopes scope ON scope.name=s.scope
JOIN ages a ON a."intervalDayStart"=scope.start_day AND a."intervalDayEnd"=scope.end_day
JOIN "analysisPoint" p ON p.name=s.point
JOIN "analysisPointUnits" u ON u.name=s.unit
JOIN gender g ON g.name IN ('m','f') AND (s.gender_name='both' OR g.name=s.gender_name);
`;
