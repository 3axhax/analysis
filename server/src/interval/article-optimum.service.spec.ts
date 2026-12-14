import { ArticleOptimumService } from './article-optimum.service';
const reference={id:1,sourceId:null,pointId:21,ageId:1,genderId:1,unitId:1,minValue:'5',maxValue:'9',minValueEqual:true,maxValueEqual:true,status:'OPTIMUM'};
describe('article optimum check without saving results',()=>{
 it.each([[19,'NORMAL','СОЭ входит в референс, но выше оптимума.'],[1,'LOW','СОЭ — ниже оптимума.'],[7,'OPTIMUM','СОЭ — отлично, входит в оптимум.']])('reports %s',async(value,status,message)=>{
  const values=[[{name:'esr',title:'СОЭ'}],[{unitId:1,genderId:1}],[{id:1}]];
  const db={query:jest.fn().mockImplementation(()=>Promise.resolve(values.shift()))};
  const reader={evaluate:jest.fn().mockResolvedValue({displayReferences:[reference],intervals:[{...reference,status}],descriptions:[]})};
  const service=new ArticleOptimumService(db as never,reader as never,{sourceCatalog:async()=>[]} as never);
  expect(await service.check(21,{value:Number(value),gender:'m',unit:'mm/hour',ageInDays:14400})).toEqual({messages:[message],interpretations:[]});
  expect(db.query.mock.calls.every(([sql])=>String(sql).startsWith('SELECT'))).toBe(true);
 });
});

describe('article reference explanations', () => {
  it.each([[true, 'hemoglobin'], [false, 'hemoglobin'], [true, 'esr'], [false, 'esr']])('returns only reference-matched descriptions (optimum available: %s, point: %s)', async (hasOptimum, name) => {
    const values = [
      [{name,title:'Показатель'}],
      [{unitId:1,genderId:1}], [{id:1}],
      [{id:10,description:'Текст из базы',sourceId:null}],
    ];
    const db = {query:jest.fn().mockImplementation(() => Promise.resolve(values.shift()))};
    const reader = {evaluate:jest.fn().mockResolvedValue({
      displayReferences: hasOptimum ? [reference] : [],
      intervals:[{...reference,id:2,pointId:1,status:'LOW'}, {...reference,pointId:1}],
      descriptions:[
        {id:10,conditions:[{pointId:1,intervalIds:[2]}]},
        {id:11,conditions:[{pointId:1,intervalIds:[1]}]},
        {id:12,conditions:[{pointId:1,intervalIds:[2]},{pointId:24,intervalIds:[3]}]},
      ],
    })};
    const service = new ArticleOptimumService(db as never,reader as never,{sourceCatalog:async()=>[]} as never);
    const result = await service.check(1,{value:90,gender:'m',unit:'g/L',ageInDays:14400});
    expect(result).toHaveProperty('interpretations',[{id:10,description:'Текст из базы',source:null}]);
    expect(db.query.mock.calls[3][1].replacements.ids).toEqual([10]);
    expect(db.query.mock.calls.every(([sql])=>String(sql).startsWith('SELECT'))).toBe(true);
  });
});
