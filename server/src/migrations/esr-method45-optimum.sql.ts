/** Method45, printed page 14: adults and children, optimum 5–9 mm/hour. */
export const ESR_METHOD45_OPTIMUM_SQL = `
DO $$
DECLARE esr integer; unit_id integer;
BEGIN
  SELECT id INTO STRICT esr FROM "analysisPoint" WHERE name='esr';
  SELECT id INTO STRICT unit_id FROM "analysisPointUnits" WHERE name='mm/hour';
  LOCK TABLE "analysisPointIntervalValue" IN SHARE ROW EXCLUSIVE MODE;
  IF NOT EXISTS (SELECT 1 FROM "analysisPointIntervalValue"
    WHERE "pointId"=esr AND "sourceId" IS NULL AND "unitId"=unit_id
      AND status='NORMAL' AND "minValue"=2 AND "maxValue"=20) THEN
    RAISE EXCEPTION 'Missing method45 ESR reference contexts';
  END IF;
  IF EXISTS (SELECT 1 FROM "analysisPointIntervalValue"
    WHERE "pointId"=esr AND "sourceId" IS NULL AND status='OPTIMUM') THEN
    RAISE EXCEPTION 'Unexpected existing ESR optimum';
  END IF;
  INSERT INTO "analysisPointIntervalValue"
    ("sourceId","pointId","ageId","genderId","unitId","minValue","maxValue","minValueEqual","maxValueEqual",status)
  SELECT DISTINCT NULL::integer,esr,"ageId","genderId",unit_id,5,9,true,true,'OPTIMUM'
  FROM "analysisPointIntervalValue"
  WHERE "pointId"=esr AND "sourceId" IS NULL AND "unitId"=unit_id
    AND status='NORMAL' AND "minValue"=2 AND "maxValue"=20;
END $$;
`;
