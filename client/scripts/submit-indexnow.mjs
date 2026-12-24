// Only public canonical sitemap URLs are eligible; saved results are never sent.
import { readFileSync } from 'node:fs';

const origin = 'https://proanalize.ru';
const key = readFileSync(new URL('../public/744b81cf46cfc994954cfff5af560a3b.txt', import.meta.url), 'utf8').trim();
if (!/^[a-f0-9]{32}$/.test(key)) throw new Error('Invalid public IndexNow key');
const get = url => fetch(url, { signal: AbortSignal.timeout(20000), redirect: 'error' });
const sitemap = await get(`${origin}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`Sitemap HTTP ${sitemap.status}`);
const xml = await sitemap.text();
const urlList = [...new Set([...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(match => match[1].trim()))];
if (!urlList.length || urlList.length > 10000) throw new Error('Invalid sitemap size');
for (const value of urlList) {
  const url = new URL(value);
  if (url.origin !== origin || url.username || url.password || url.search || url.hash ||
      !/^(?:\/|\/(?:articles|about|contacts|privacy-policy|consent-personal-data|consent-statistics)|\/(?:analizy|pokazateli)\/[a-z0-9-]+\/)$/.test(url.pathname)) {
    throw new Error('Sitemap contains a non-public or non-canonical URL');
  }
}
if (!process.argv.includes('--submit')) {
  console.log(`Dry run: ${urlList.length} public URLs eligible. Use --submit after verifying the deployed release.`);
} else {
  const keyLocation = `${origin}/${key}.txt`;
  const proof = await get(keyLocation);
  if (!proof.ok || (await proof.text()).trim() !== key) throw new Error('Deployed ownership proof is unavailable');
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(30000),
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList }),
  });
  if (![200, 202].includes(response.status)) throw new Error(`IndexNow HTTP ${response.status}`);
  console.log(`IndexNow HTTP ${response.status}: ${urlList.length} public URLs received${response.status === 202 ? '; ownership validation pending' : ''}. Index inclusion is not guaranteed.`);
}
