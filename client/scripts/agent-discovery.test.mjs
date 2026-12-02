import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { publicMarkdown } from './public-markdown.mjs';
const root = new URL('../public/', import.meta.url);
const json = path => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
test('discovery artifacts point to actual local public resources and skills verify', () => {
  const index = json('.well-known/agent-skills/index.json');
  assert.equal(index.$schema, 'https://schemas.agentskills.io/discovery/0.2.0/schema.json');
  for (const skill of index.skills) {
    const bytes = readFileSync(new URL(skill.url.slice(1), root));
    assert.equal(skill.digest, 'sha256:' + createHash('sha256').update(bytes).digest('hex'));
    assert.ok(bytes.toString().startsWith(`---\nname: ${skill.name}\n`));
  }
  const ai = json('.well-known/ai-catalog.json');
  assert.equal(ai.specVersion, '0.9');
  assert.ok(ai.host.displayName);
  for (const entry of ai.entries) {
    assert.ok(entry.identifier.startsWith('urn:air:proanalize.ru:'));
    assert.ok(entry.url && !entry.data);
    assert.ok(entry.representativeQueries.length >= 2);
    assert.ok(readFileSync(new URL(new URL(entry.url).pathname.slice(1), root)).length);
  }
  const card = json('.well-known/mcp/server-card.json');
  assert.equal(card.remotes[0].url, 'https://proanalize.ru/api/mcp');
  assert.ok(card.remotes[0].supportedProtocolVersions.includes('2025-11-25'));
  const api = json('.well-known/api-catalog');
  assert.equal(api.linkset[0].anchor, 'https://proanalize.ru/api/analysisType?view=articles');
  for (const rel of ['service-doc', 'service-desc']) assert.ok(readFileSync(new URL(new URL(api.linkset[0][rel][0].href).pathname.slice(1), root)).length);
  const spec = json('docs/openapi.json');
  assert.deepEqual(Object.keys(spec.paths), ['/analysisType']);
});
test('Markdown preserves public article semantics, links, lists and tables without forms or scripts', () => {
  const markdown = publicMarkdown(`<div id="root"><nav>Navigation</nav><main><h1>Показатель</h1><p>Описание <strong>текста</strong> <a href="/about">источник</a>.</p><ul><li>Первый</li><li>Второй</li></ul><table><tr><th>Источник</th><th>Единица</th></tr><tr><td>Документ</td><td>мг/л</td></tr></table><form>Private form<input value="synthetic-secret"></form><script>synthetic-secret</script></main></div>`, 'https://proanalize.ru/pokazateli/synthetic/');
  assert.match(markdown, /# Показатель/);
  assert.match(markdown, /\*\*текста\*\*/);
  assert.match(markdown, /\[источник\]\(https:\/\/proanalize.ru\/about\)/);
  assert.match(markdown, /- Первый\n- Второй/);
  assert.match(markdown, /\| Источник \| Единица \|\n\| --- \| --- \|\n\| Документ \| мг\/л \|/);
  assert.doesNotMatch(markdown, /synthetic-secret|Private form|Navigation/);
});
