import { ArticleReferencesService } from './article-references.service';

const row = {
  sourceId: null,
  ageId: 1,
  age: 'adult',
  ageStartDays: 6480,
  ageEndDays: 36000,
  gender: 'm',
  unit: 'U/L',
  minValue: '0.00000000001',
  maxValue: '20',
  minValueEqual: false,
  maxValueEqual: true,
  requiredNormalPoint: null,
};

describe('public article references', () => {
  it('keeps exact boundaries and prerequisites and reads only dictionary data', async () => {
    const db = {
      query: jest
        .fn()
        .mockResolvedValue([{ ...row, requiredNormalPoint: 'Гемоглобин' }]),
    };
    const service = new ArticleReferencesService(
      db as never,
      { sourceCatalog: () => Promise.resolve([]) } as never,
    );
    expect(await service.getForPoint(1)).toEqual([
      { ...row, requiredNormalPoint: 'Гемоглобин', source: null },
    ]);
    const [sql, options] = db.query.mock.calls[0] as [
      string,
      { replacements: { pointId: number } },
    ];
    expect(sql).toContain("i.status='NORMAL'");
    expect(sql).toContain('p."urlAlias" IS NOT NULL');
    expect(sql).not.toContain('analysisResult');
    expect(options.replacements).toEqual({ pointId: 1 });
  });
  it('excludes unpublished sources and contexts outside a source age scope', async () => {
    const sources = [
      {
        id: 2,
        parentId: null,
        name: 'Published',
        url: 'https://example.org/study',
        year: 2024,
        metadata: {},
        ageIds: [1],
      },
    ];
    const db = {
      query: jest.fn().mockResolvedValue([
        { ...row, sourceId: 99 },
        { ...row, sourceId: 2, ageId: 3 },
        { ...row, sourceId: 2 },
      ]),
    };
    const service = new ArticleReferencesService(
      db as never,
      { sourceCatalog: () => Promise.resolve(sources) } as never,
    );
    const result = await service.getForPoint(1);
    expect(result).toHaveLength(1);
    expect(result[0].source).toEqual({
      id: 2,
      name: 'Published',
      rootName: 'Published',
      url: 'https://example.org/study',
      year: 2024,
    });
  });
});
