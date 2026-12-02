import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AnalysisTypeService } from '../analysisType/analysisType.service';
import { CatalogMcpController } from './catalog-mcp.controller';

const catalog = { groups: [], points: [
  { id: 1, alias: 'synthetic-marker', name: 'Synthetic marker', hint: 'Educational hint', description: 'Public article text' },
] };
describe('Public catalog MCP HTTP', () => {
  let app: INestApplication;
  const getArticleCatalog = jest.fn().mockResolvedValue(catalog);
  const rpc = (body: unknown) => request(app.getHttpServer()).post('/mcp')
    .set('Accept', 'application/json, text/event-stream').send(body as object);
  const call = (name: string, args: unknown) => rpc({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } });
  beforeAll(async () => {
    const module = await Test.createTestingModule({ controllers: [CatalogMcpController], providers: [
      { provide: AnalysisTypeService, useValue: { getArticleCatalog } },
    ] }).compile();
    app = module.createNestApplication();
    await app.init();
  });
  afterAll(() => app.close());
  beforeEach(() => { getArticleCatalog.mockClear(); getArticleCatalog.mockResolvedValue(catalog); });
  it('initializes a real stateless server and acknowledges initialized', async () => {
    const res = await rpc({ jsonrpc: '2.0', id: 0, method: 'initialize', params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'test', version: '1' } } });
    expect(res.status).toBe(200);
    expect(res.body.result).toMatchObject({ protocolVersion: '2025-11-25', capabilities: { tools: { listChanged: false } } });
    expect((await rpc({ jsonrpc: '2.0', method: 'notifications/initialized' })).status).toBe(202);
    expect(getArticleCatalog).not.toHaveBeenCalled();
  });
  it('lists only two read-only public tools and rejects other methods', async () => {
    const res = await rpc({ jsonrpc: '2.0', id: 1, method: 'tools/list' });
    expect(res.body.result.tools.map((t: { name: string }) => t.name)).toEqual(['search_public_catalog', 'get_public_article']);
    expect(res.body.result.tools.every((t: { annotations: { readOnlyHint: boolean } }) => t.annotations.readOnlyHint)).toBe(true);
    expect((await rpc({ jsonrpc: '2.0', id: 1, method: 'result/get' })).body.error.code).toBe(-32601);
  });
  it('searches and returns only projected public content', async () => {
    const res = await call('search_public_catalog', { query: 'SYNTHETIC', limit: 1 });
    const data = JSON.parse(res.body.result.content[0].text);
    expect(data).toEqual({ total: 1, articles: [{ alias: 'synthetic-marker', name: 'Synthetic marker', hint: 'Educational hint', url: 'https://proanalize.ru/pokazateli/synthetic-marker/' }] });
    expect(JSON.parse((await call('get_public_article', { alias: 'synthetic-marker' })).body.result.content[0].text).description).toBe('Public article text');
    expect((await call('get_public_article', { alias: 'missing' })).body.result.isError).toBe(true);
  });
  it.each([
    ['search_public_catalog', { query: '' }], ['search_public_catalog', { query: 'x', limit: 21 }],
    ['search_public_catalog', { query: 'x', limit: 1.5 }], ['search_public_catalog', { query: 'x', resultId: 'synthetic-secret' }],
    ['get_public_article', { alias: '../result' }], ['get_public_article', { alias: 'synthetic-marker', token: 'synthetic-secret' }],
    ['get_result', {}],
  ])('rejects invalid/sensitive arguments before reading catalog: %s', async (name, args) => {
    const res = await call(name as string, args);
    expect(res.body.error.code).toBe(-32602);
    expect(JSON.stringify(res.body)).not.toContain('synthetic-secret');
    expect(getArticleCatalog).not.toHaveBeenCalled();
  });
  it('checks origins, methods, accept and protocol headers', async () => {
    expect((await rpc({}).set('Origin', 'https://untrusted.invalid')).status).toBe(403);
    expect((await request(app.getHttpServer()).get('/mcp')).status).toBe(405);
    expect((await request(app.getHttpServer()).post('/mcp').send({})).status).toBe(406);
    expect((await rpc({}).set('Accept', 'application/json, text/event-stream;q=0')).status).toBe(406);
    expect((await rpc({}).set('MCP-Protocol-Version', 'unsupported')).status).toBe(400);
    expect((await rpc([])).status).toBe(400);
    expect((await rpc({ jsonrpc: '2.0', id: null, method: 'ping' })).status).toBe(400);
    expect(getArticleCatalog).not.toHaveBeenCalled();
  });
  it('does not expose database exceptions', async () => {
    getArticleCatalog.mockRejectedValue(new Error('synthetic-secret'));
    const res = await call('get_public_article', { alias: 'synthetic-marker' });
    expect(res.body.result.isError).toBe(true);
    expect(JSON.stringify(res.body)).not.toContain('synthetic-secret');
  });
});
