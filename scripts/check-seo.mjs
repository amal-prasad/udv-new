import assert from 'node:assert/strict';
import http from 'node:http';

const base = process.argv[2] || 'http://localhost:3107';
const canonicalOrigin = 'https://untouchdestination.com';
const sitemap = await fetch(`${base}/sitemap.xml`);
assert.equal(sitemap.status, 200);
const xml = await sitemap.text();
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.equal(urls.length, 20, 'Expected all 20 public pages in sitemap');
const titles = new Set();
const descriptions = new Set();
for (const url of urls) {
  assert.equal(new URL(url).origin, canonicalOrigin);
  const response = await fetch(`${base}${new URL(url).pathname}`, {redirect: 'manual'});
  assert.equal(response.status, 200, url);
  assert.ok(!/noindex/i.test(response.headers.get('x-robots-tag') || ''), url);
  const html = await response.text();
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(title && description, `Missing metadata: ${url}`);
  assert.ok(!titles.has(title), `Duplicate title: ${url}`);
  assert.ok(!descriptions.has(description), `Duplicate description: ${url}`);
  titles.add(title);
  descriptions.add(description);
  assert.equal(canonical?.replace(/\/$/, ''), url.replace(/\/$/, ''));
  assert.ok(!/<meta[^>]+name="(?:robots|googlebot)"[^>]+content="[^"]*noindex/i.test(html), url);
  assert.ok(!html.includes('https://udv-new.vercel.app'), `Old domain: ${url}`);
}
const robots = await (await fetch(`${base}/robots.txt`)).text();
assert.ok(robots.includes('Allow: /'));
assert.ok(robots.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`));
for (const path of ['/llms.txt', '/llm.txt']) {
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 200);
  assert.ok(response.headers.get('content-type')?.includes('text/plain'));
  const text = await response.text();
  assert.ok(text.startsWith('# Untouch Destination'));
  for (const url of urls) assert.ok(text.includes(url), `${path} missing ${url}`);
}
if (new URL(base).hostname === 'localhost') {
  // Node fetch overwrites Host; use http to exercise host-based redirects.
  const response = await new Promise((resolve, reject) => {
    http.get(`${base}/trips?source=seo-check`, {headers: {host: 'udv-new.vercel.app'}}, res => {
      res.resume();
      resolve(res);
    }).on('error', reject);
  });
  assert.equal(response.statusCode, 308);
  assert.equal(response.headers.location, `${canonicalOrigin}/trips?source=seo-check`);
}
console.log('PASS: 20 public pages, unique titles/descriptions, canonicals, indexability, sitemap, robots and both LLM files.');
