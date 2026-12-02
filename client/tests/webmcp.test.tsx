import { afterEach, describe, expect, it, vi } from "vitest";
import { registerCatalogTools } from "../src/shared/lib/agents/webmcp";

const catalog = { groups: [], points: [{ id: 1, alias: "synthetic-marker", name: "Synthetic marker", hint: "Public hint", description: "Public description" }] };
const setup = () => {
  const registerTool = vi.fn().mockResolvedValue(undefined);
  const waitForToolsUntil = vi.fn();
  Object.defineProperty(document, "modelContext", { value: { registerTool, waitForToolsUntil }, configurable: true });
  return { registerTool, waitForToolsUntil };
};
afterEach(() => { Reflect.deleteProperty(document, "modelContext"); vi.unstubAllGlobals(); });
describe("public WebMCP", () => {
  it("works without browser support", () => {
    expect(() => registerCatalogTools("/")()).not.toThrow();
  });
  it("registers working read-only tools and unregisters them on cleanup", async () => {
    const { registerTool, waitForToolsUntil } = setup();
    const cleanup = registerCatalogTools("/", catalog);
    expect(registerTool).toHaveBeenCalledTimes(2);
    expect(waitForToolsUntil).toHaveBeenCalledOnce();
    const [search, article] = registerTool.mock.calls.map(call => call[0]);
    expect(JSON.parse(await search.execute({ query: "SYNTHETIC", limit: 1 })).articles[0].url).toBe("https://proanalize.ru/pokazateli/synthetic-marker/");
    expect(JSON.parse(await article.execute({ alias: "synthetic-marker" })).description).toBe("Public description");
    await expect(search.execute({ query: "x", resultId: "synthetic" })).rejects.toThrow("Invalid search arguments");
    await expect(article.execute({ alias: "../result" })).rejects.toThrow("Invalid article arguments");
    const signal = registerTool.mock.calls[0][1].signal;
    expect(signal.aborted).toBe(false);
    cleanup();
    expect(signal.aborted).toBe(true);
  });
  it.each(["/result/synthetic", "/admin/units", "/test", "/missing", "/pokazateli/missing/"])("does not expose tools on %s", path => {
    const { registerTool } = setup();
    registerCatalogTools(path, catalog);
    expect(registerTool).not.toHaveBeenCalled();
  });
  it("registers for a known public article", () => {
    const { registerTool } = setup();
    registerCatalogTools("/pokazateli/synthetic-marker/", catalog)();
    expect(registerTool).toHaveBeenCalledTimes(2);
  });
  it("aborts registration if the browser rejects a tool", async () => {
    const { registerTool } = setup();
    registerTool.mockRejectedValue(new Error("unsupported"));
    registerCatalogTools("/", catalog);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(registerTool.mock.calls[0][1].signal.aborted).toBe(true);
  });
});
