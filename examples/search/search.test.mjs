import assert from 'node:assert/strict';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import { gzipSync } from 'node:zlib';
import { createExample } from './server.mjs';

let server, url;
before(async () => {
  server = createExample().listen(0, '127.0.0.1');
  await once(server, 'listening');
  url = `http://127.0.0.1:${server.address().port}`;
});
after(() => new Promise(resolve => server.close(resolve)));

test('directory reads without JS and uses official GGDS styles', async () => {
  const response = await fetch(url);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /3 places found/);
  assert.match(html, /<label [^>]+for="q"/);
  assert.doesNotMatch(html, /<script/i);
  assert.match(response.headers.get('content-security-policy'), /default-src 'none'/);
  const stylesheet = await fetch(url+'/ggds.css');
  assert.equal(stylesheet.status, 200);
  const css = await stylesheet.text();
  for (const match of html.matchAll(/class="(ggds-[\w-]+)"/g)) assert.ok(css.includes('.'+match[1]), match[1]);
  const kib = (gzipSync(html).length + gzipSync(css).length)/1024;
  assert.ok(kib <= 25, `Fixture gzip is ${kib.toFixed(2)} KiB`);
  console.log(`Practice directory HTML + CSS gzip: ${kib.toFixed(2)} KiB; 0 entry JS. This is a generated-file measure, not observed HTTP transfer or 3G.`);
});

test('case-insensitive search and accessible empty state', async () => {
  const hit = await (await fetch(url+'/?q=LIBRARY')).text();
  assert.match(hit, /1 place found/);
  assert.match(hit, /Harbour library/);
  assert.doesNotMatch(hit, /North market/);
  const empty = await (await fetch(url+'/?q=school')).text();
  assert.match(empty, /No places matched/);
  assert.match(empty, /Clear search/);
});

test('bounded query gives useful feedback and retains valid labels', async () => {
  const response = await fetch(url+'/?q='+'a'.repeat(73));
  assert.equal(response.status, 422);
  const html = await response.text();
  assert.match(html, /aria-invalid="true" aria-describedby="query-error"/);
  assert.match(html, /id="query-error"/);
});

test('read-only methods and unknown paths have truthful status', async () => {
  assert.equal((await fetch(url,{method:'POST'})).status, 405);
  const head = await fetch(url,{method:'HEAD'});
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  assert.equal((await fetch(url+'/not-a-route')).status, 404);
});

test('search echoes text as text, not as markup', async () => {
  const response = await fetch(url+'/?'+new URLSearchParams({q:'Fish & chips <special> "today"'}));
  const html = await response.text();
  assert.match(html, /Fish &amp; chips &lt;special&gt; &quot;today&quot;/);
  assert.doesNotMatch(html, /<special>/);
});
