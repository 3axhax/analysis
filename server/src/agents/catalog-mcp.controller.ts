import { All, Body, Controller, Headers, Res } from '@nestjs/common';
import type { Response } from 'express';
import { AnalysisTypeService } from '../analysisType/analysisType.service';

const versions = ['2025-11-25', '2025-06-18', '2025-03-26'];
const serverInfo = { name: 'ru.proanalize/public-catalog', version: '1.0.0' };
const tools = [
  {
    name: 'search_public_catalog',
    description: 'Find public educational laboratory biomarker articles. No patient results.',
    inputSchema: { type: 'object', additionalProperties: false, required: ['query'], properties: {
      query: { type: 'string', minLength: 1, maxLength: 100 },
      limit: { type: 'integer', minimum: 1, maximum: 20, default: 10 },
    } },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'get_public_article',
    description: 'Read a public biomarker description by catalog alias. Educational content, not a diagnosis.',
    inputSchema: { type: 'object', additionalProperties: false, required: ['alias'], properties: {
      alias: { type: 'string', minLength: 1, maxLength: 100, pattern: '^[a-z0-9]+(-[a-z0-9]+)*$' },
    } },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
];
const object = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const only = (value: Record<string, unknown>, keys: string[]) => Object.keys(value).every(key => keys.includes(key));
interface PublicPoint { alias: string; name: string; hint: string | null; description: string | null }

// This adapter can only call the existing public catalog projection. It has no
// result/user/session repositories and never reflects request arguments in errors.
@Controller('mcp')
export class CatalogMcpController {
  constructor(private readonly catalog: AnalysisTypeService) {}

  @All()
  async handle(
    @Body() body: unknown,
    @Headers() headers: Record<string, string | undefined>,
    @Res() res: Response,
  ) {
    res.setHeader('Cache-Control', 'no-store');
    const origin = headers.origin;
    if (origin && !['https://proanalize.ru', 'https://www.proanalize.ru', 'http://localhost:5173', 'http://127.0.0.1:5173'].includes(origin)) {
      return res.status(403).json({ error: 'Origin not allowed' });
    }
    if (res.req.method !== 'POST') return res.setHeader('Allow', 'POST').status(405).end();
    if (!headers['content-type']?.split(';')[0].trim().match(/^application\/json$/i)) {
      return res.status(415).json({ error: 'Content-Type must be application/json' });
    }
    const accepts = (headers.accept ?? '').split(',').map(s => s.trim().toLowerCase());
    const acceptsType = (type: string) => accepts.some(s => s.split(';')[0].trim() === type && !/;\s*q=0(?:\.0*)?(?:;|$)/.test(s));
    if (!acceptsType('application/json') || !acceptsType('text/event-stream')) {
      return res.status(406).json({ error: 'Accept must include application/json and text/event-stream' });
    }
    if (headers['mcp-protocol-version'] && !versions.includes(headers['mcp-protocol-version'])) {
      return res.status(400).json({ error: 'Unsupported protocol version' });
    }
    const id = object(body) && (typeof body.id === 'string' || (typeof body.id === 'number' && Number.isFinite(body.id))) ? body.id : null;
    const error = (code: number, message: string, httpStatus = 200) => res.status(httpStatus).json({ jsonrpc: '2.0', id, error: { code, message } });
    if (!object(body) || body.jsonrpc !== '2.0' || typeof body.method !== 'string' ||
        !only(body, ['jsonrpc', 'id', 'method', 'params']) ||
        ('id' in body && id === null) || (body.params !== undefined && !object(body.params))) {
      return error(-32600, 'Invalid request', 400);
    }
    if (Buffer.byteLength(JSON.stringify(body)) > 8192) return error(-32600, 'Request too large', 413);
    if (!('id' in body)) {
      if (['notifications/initialized', 'notifications/cancelled'].includes(body.method)) return res.status(202).end();
      return res.status(400).end();
    }
    const result = (value: unknown) => res.status(200).json({ jsonrpc: '2.0', id, result: value });
    const params = body.params ?? {};
    if (body.method === 'initialize') {
      if (typeof params.protocolVersion !== 'string' || !object(params.capabilities) || !object(params.clientInfo)) return error(-32602, 'Invalid initialize parameters');
      return result({ protocolVersion: versions.includes(params.protocolVersion) ? params.protocolVersion : versions[0], capabilities: { tools: { listChanged: false } }, serverInfo,
        instructions: 'Read-only public educational catalog. No patient results, PDFs, personal data or diagnostic actions.' });
    }
    if (body.method === 'ping') return result({});
    if (body.method === 'tools/list') {
      if (Object.keys(params).some(k => k !== '_meta')) return error(-32602, 'Pagination not supported');
      return result({ tools });
    }
    if (body.method !== 'tools/call') return error(-32601, 'Method not found');
    if (!only(params, ['name', 'arguments', '_meta']) || typeof params.name !== 'string' || !object(params.arguments)) return error(-32602, 'Invalid tool parameters');
    const args = params.arguments;
    if (params.name === 'search_public_catalog') {
      if (!only(args, ['query', 'limit']) || typeof args.query !== 'string' || !args.query.trim() || args.query.length > 100 ||
          (args.limit !== undefined && (!Number.isInteger(args.limit) || Number(args.limit) < 1 || Number(args.limit) > 20))) return error(-32602, 'Invalid search arguments');
    } else if (params.name === 'get_public_article') {
      if (!only(args, ['alias']) || typeof args.alias !== 'string' || args.alias.length > 100 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(args.alias)) return error(-32602, 'Invalid article arguments');
    } else return error(-32602, 'Unknown tool');
    try {
      const catalog = await this.catalog.getArticleCatalog();
      const points = catalog.points as PublicPoint[];
      const publicPoint = (p: PublicPoint, full = false) => ({ name: p.name, alias: p.alias, hint: p.hint,
        ...(full ? { description: p.description } : {}), url: `https://proanalize.ru/pokazateli/${p.alias}/` });
      if (params.name === 'search_public_catalog') {
        const query = (args.query as string).trim().toLocaleLowerCase('ru');
        const matches = points.filter(p => `${p.name} ${p.hint ?? ''} ${p.alias}`.toLocaleLowerCase('ru').includes(query));
        return result({ content: [{ type: 'text', text: JSON.stringify({ total: matches.length, articles: matches.slice(0, Number(args.limit ?? 10)).map(p => publicPoint(p)) }) }] });
      }
      const point = points.find(p => p.alias === args.alias);
      return result(point ? { content: [{ type: 'text', text: JSON.stringify(publicPoint(point, true)) }] }
        : { isError: true, content: [{ type: 'text', text: 'Public article not found' }] });
    } catch {
      return result({ isError: true, content: [{ type: 'text', text: 'Public catalog temporarily unavailable' }] });
    }
  }
}
