// Run after a full-catalog build against its isolated Nginx (no patient data).
import http from 'node:http';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
const base = process.argv[2] ?? 'http://127.0.0.1:18081';
const get = path => new Promise((resolve, reject) => {
  http.get(new URL(path, base), { headers: { 'Accept-Encoding': 'gzip' } }, response => {
    const chunks = [];
    response.on('data', chunk => chunks.push(chunk));
    response.on('end', () => {
      const raw = Buffer.concat(chunks);
      resolve({ status: response.statusCode, headers: response.headers, bytes: raw.length,
        body: response.headers['content-encoding'] === 'gzip' ? gunzipSync(raw) : raw });
    });
  }).on('error', reject);
});
const home = await get('/');
assert.equal(home.status, 200);
assert.equal(home.headers['content-encoding'], 'gzip');
assert.match(home.headers.vary, /Accept-Encoding/);
assert.ok(home.bytes < 100_000, 'Compressed public HTML exceeds 100 KB');
const html = home.body.toString();
assert.match(html, /data-public-styles/);
assert.doesNotMatch(html, /<link[^>]+rel="stylesheet"/);
assert.match(html, /Мы используем cookie и Яндекс Метрику/);
assert.match(home.headers.link, /rel="api-catalog"/);
const images = [...new Set([...html.matchAll(/src="([^"\s]+\.webp)"/g)].map(match => match[1]))];
assert.ok(images.length > 0);
for (const path of images) {
  const image = await get(path);
  assert.equal(image.status, 200, path);
  assert.match(image.headers['content-type'], /image\/webp/);
  assert.match(image.headers['cache-control'], /immutable/);
  assert.ok(image.bytes < 40_000, path + ' exceeds image budget');
}
const script = html.match(/<script[^>]+type="module"[^>]+src="([^"]+)"/);
assert.ok(script, 'Public entry module missing');
const js = await get(script[1]);
assert.equal(js.status, 200);
assert.equal(js.headers['content-encoding'], 'gzip');
assert.ok(js.bytes < 250_000, 'Compressed entry JS exceeds 250 KB');
console.log(`Performance HTTP checks passed: HTML ${home.bytes} B gzip; entry JS ${js.bytes} B gzip; ${images.length} cached WebP images, SSR consent and inline styles.`);
