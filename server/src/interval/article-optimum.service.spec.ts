import { ArticleOptimumService } from './article-optimum.service';
const reference={id:1,sourceId:null,pointId:21,ageId:1,genderId:1,unitId:1,minValue:'5',maxValue:'9',minValueEqual:true,maxValueEqual:true,status:'OPTIMUM'};
describe('article optimum check without saving results',()=>{
 it.each([[19,'NORMAL','СОЭ входит в референс, но выше оптимума.'],[1,'LOW','СОЭ — ниже оптимума.'],[7,'OPTIMUM','СОЭ — отлично, входит в оптимум.']])('reports %s',async(value,status,message)=>{
  const values=[[{name:'esr',title:'СОЭ'}],[{unitId:1,genderId:1}],[{id:1}]];
  const db={query:jest.fn().mockImplementation(()=>Promise.resolve(values.shift()))};
  const reader={evaluate:jest.fn().mockResolvedValue({displayReferences:[reference],intervals:[{...reference,status}]})};
  const service=new ArticleOptimumService(db as never,reader as never,{sourceCatalog:async()=>[]} as never);
  expect(await service.check(21,{value:Number(value),gender:'m',unit:'mm/hour',ageInDays:14400})).toEqual({messages:[message]});
  expect(db.query.mock.calls.every(([sql])=>String(sql).startsWith('SELECT'))).toBe(true);
 });
});
