import type { ArticleCatalog } from "@shared/catalog/article-catalog";
import { getArticleRoute } from "@shared/catalog/article-routes.mjs";
import { publicPaths } from "@shared/lib/seo/page-metadata.mjs";

type Tool = {
  name: string;
  description: string;
  inputSchema: object;
  annotations: { readOnlyHint: boolean };
  execute: (input: Record<string, unknown>) => Promise<string>;
};
type ModelContext = {
  registerTool: (tool: Tool, options: { signal: AbortSignal }) => Promise<void>;
  waitForToolsUntil?: (ready: Promise<unknown>) => void;
};

export function registerCatalogTools(pathname: string, initialCatalog?: ArticleCatalog): () => void {
  const context = (document as Document & { modelContext?: ModelContext }).modelContext;
  const path = pathname.replace(/\/+$/, "") || "/";
  if (!context || (!publicPaths.includes(path) && !getArticleRoute(path, initialCatalog))) return () => {};
  const controller = new AbortController();
  let pending: Promise<ArticleCatalog> | undefined;
  const catalog = () => {
    if (initialCatalog) return Promise.resolve(initialCatalog);
    pending ??= fetch(`${import.meta.env.VITE_BASE_API_URL ?? "/api"}/analysisType?view=articles`, { credentials: "omit", signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error("Public catalog unavailable");
        return await response.json() as ArticleCatalog;
      }).catch(() => {
        pending = undefined;
        throw new Error("Public catalog unavailable");
      });
    return pending;
  };
  const only = (input: Record<string, unknown>, keys: string[]) => input && !Array.isArray(input) && Object.keys(input).every(key => keys.includes(key));
  const pointData = (point: ArticleCatalog["points"][number], full = false) => ({
    alias: point.alias, name: point.name, hint: point.hint,
    ...(full ? { description: point.description } : {}),
    url: `https://proanalize.ru/pokazateli/${point.alias}/`,
  });
  const tools: Tool[] = [
    {
      name: "search_public_catalog",
      description: "Find public educational laboratory biomarker articles. No patient results.",
      inputSchema: { type: "object", additionalProperties: false, required: ["query"], properties: {
        query: { type: "string", minLength: 1, maxLength: 100 },
        limit: { type: "integer", minimum: 1, maximum: 20, default: 10 },
      } },
      annotations: { readOnlyHint: true },
      execute: async input => {
        if (!only(input, ["query", "limit"]) || typeof input.query !== "string" || !input.query.trim() || input.query.length > 100 ||
            (input.limit !== undefined && (!Number.isInteger(input.limit) || Number(input.limit) < 1 || Number(input.limit) > 20))) throw new Error("Invalid search arguments");
        const query = input.query.trim().toLocaleLowerCase("ru");
        const points = (await catalog()).points.filter(p => `${p.name} ${p.hint ?? ""} ${p.alias}`.toLocaleLowerCase("ru").includes(query));
        return JSON.stringify({ total: points.length, articles: points.slice(0, Number(input.limit ?? 10)).map(p => pointData(p)) });
      },
    },
    {
      name: "get_public_article",
      description: "Read a public biomarker description by catalog alias. Educational content, not a diagnosis.",
      inputSchema: { type: "object", additionalProperties: false, required: ["alias"], properties: {
        alias: { type: "string", maxLength: 100, pattern: "^[a-z0-9]+(-[a-z0-9]+)*$" },
      } },
      annotations: { readOnlyHint: true },
      execute: async input => {
        if (!only(input, ["alias"]) || typeof input.alias !== "string" || input.alias.length > 100 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(input.alias)) throw new Error("Invalid article arguments");
        const point = (await catalog()).points.find(p => p.alias === input.alias);
        if (!point) throw new Error("Public article not found");
        return JSON.stringify(pointData(point, true));
      },
    },
  ];
  const ready = Promise.all(tools.map(tool => context.registerTool(tool, { signal: controller.signal })))
    .catch(() => { controller.abort(); });
  context.waitForToolsUntil?.(ready);
  return () => controller.abort();
}
