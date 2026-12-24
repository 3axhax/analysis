import { IntervalReaderService } from './interval-reader.service';
import { evaluateIntervals, IntervalInput, SourcedInterval } from './interval-evaluator';
const optimum: SourcedInterval = {
  id: 1, pointId: 1, ageId: 1, genderId: 1, unitId: 1, sourceId: null,
  minValue: '4.6', maxValue: '5.5', minValueEqual: true, maxValueEqual: true,
  status: 'OPTIMUM', requiredNormalPointId: 2,
};
const ownNormal: SourcedInterval = { ...optimum, id: 4, status: 'NORMAL', requiredNormalPointId: null };
const normal: SourcedInterval = {
  ...optimum, id: 2, pointId: 2, unitId: 2, minValue: '120', maxValue: '150',
  status: 'NORMAL', requiredNormalPointId: null,
};
function input(pointId: number, unitId: number, value: string): IntervalInput {
  return { measurement: { pointId, unitId, value, ageIds: [1], genderId: 1 }, allowedUnitIds: [unitId], rules: [] };
}
describe('method45 HbA1c optimum prerequisite', () => {
  it.each(['4.6', '5', '5.5'])('accepts %s with normal hemoglobin', (value) => {
    expect(evaluateIntervals([input(1,1,value),input(2,2,'130')],[optimum,ownNormal,normal],[]).intervals).toContainEqual(optimum);
  });
  it.each(['4.599','5.501'])('rejects value outside optimum %s', (value) => {
    expect(evaluateIntervals([input(1,1,value),input(2,2,'130')],[optimum,ownNormal,normal],[]).intervals).not.toContainEqual(optimum);
  });
  it.each([null,'119.999','150.001'])('requires normal hemoglobin: %s', (hemoglobin) => {
    const inputs=[input(1,1,'5')]; if(hemoglobin!==null) inputs.push(input(2,2,hemoglobin));
    expect(evaluateIntervals(inputs,[optimum,ownNormal,normal],[]).intervals).not.toContainEqual(optimum);
  });
  it('does not use another source normal or contradictory common statuses', () => {
    const inputs=[input(1,1,'5'),input(2,2,'130')];
    expect(evaluateIntervals(inputs,[optimum,ownNormal,{...normal,sourceId:7}],[]).intervals).not.toContainEqual(optimum);
    expect(evaluateIntervals(inputs,[optimum,ownNormal,normal,{...normal,id:3,status:'HIGH'}],[]).intervals).not.toContainEqual(optimum);
  });
});

describe('conditional optimum reference display', () => {
  it.each([false,true])('shows HbA1c optimum only with normal Hb: %s', async (hasHemoglobin) => {
    const outputs = [[optimum,ownNormal,normal],[{pointId:1,unitId:1},{pointId:2,unitId:2}],[],[],[]];
    const db = { query: jest.fn().mockImplementation(() => Promise.resolve(outputs.shift())) };
    const service = new IntervalReaderService(db as never);
    const measurements=[input(1,1,'5').measurement];
    if(hasHemoglobin) measurements.push(input(2,2,'130').measurement);
    const result=await service.evaluate(measurements,[]);
    expect(result.displayReferences.some((i)=>i.id===1)).toBe(hasHemoglobin);
    expect(result.intervals.some((i)=>i.id===1)).toBe(hasHemoglobin);
  });
});

describe('same-source reference for an optimum', () => {
  const target = { ...optimum, requiredNormalPointId: null };
  const measure = input(1,1,'5');
  const matches = (refs: SourcedInterval[]) =>
    evaluateIntervals([measure], [target, ...refs], []).intervals.includes(target);
  it('requires a matching normal without contradictory statuses', () => {
    expect(matches([ownNormal])).toBe(true);
    expect(matches([])).toBe(false);
    expect(matches([ownNormal, { ...ownNormal, id: 8, status: 'HIGH' }])).toBe(false);
    expect(matches([ownNormal, { ...ownNormal, id: 8, sourceId: 7, status: 'LOW' }])).toBe(true);
  });
  it.each([{genderId:2}, {ageId:2}, {unitId:2}, {sourceId:7}, {pointId:2}])(
    'does not borrow a reference from %j', (other) => {
      expect(matches([{ ...ownNormal, ...other }])).toBe(false);
    },
  );
  it('keeps the normal tied to the same measurement', () => {
    const other = input(1,1,'7');
    expect(evaluateIntervals([measure,other],[target,{...ownNormal,minValue:'6',maxValue:'8'}],[]).intervals).not.toContainEqual(target);
  });
});
