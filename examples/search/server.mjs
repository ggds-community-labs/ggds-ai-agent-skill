import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const css = readFileSync(new URL('./ggds.min.css', import.meta.url));
const records = Object.freeze([
  ['Harbour library', 'Fictional reading room with step-free entry.'],
  ['North market', 'Fictional community market with a notice board.'],
  ['Civic garden', 'Fictional public garden with shaded seating.'],
]);
const escape = input => String(input).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
})[char]);
const page = (query, rows, error) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Practice directory | GGDS Community Labs</title><link rel="stylesheet" href="/ggds.css">
</head><body><a class="ggds-skip-link" href="#main">Skip to main content</a>
<main id="main"><p>Independent example · Not an official government service</p>
<h1>Practice directory</h1><p>Search these fictional places. This example stores nothing.</p>
<form method="get" action="/">
<label class="ggds-label" for="q">Search places</label>
<input class="ggds-input" type="search" id="q" name="q" maxlength="72" value="${escape(query)}"
 ${error ? 'aria-invalid="true" aria-describedby="query-error"' : ''}>
${error ? '<p id="query-error">Use 72 characters or fewer to search.</p>' : ''}
<button class="ggds-button" type="submit">Search</button>
</form>
<h2>Results</h2>
${rows.length ? `<p>${rows.length} ${rows.length === 1 ? 'place' : 'places'} found.</p>
<ul>${rows.map(([name, description]) => `<li><article class="ggds-card"><h3>${escape(name)}</h3><p>${escape(description)}</p></article></li>`).join('')}</ul>` :
 '<p>No places matched. Try library, market or garden.</p><p><a href="/">Clear search</a></p>'}
</main></body></html>`;

export function createExample() {
  return createServer({maxHeaderSize: 8192}, (req, res) => {
    const headers = {
      'Content-Security-Policy': "default-src 'none'; style-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
      'Referrer-Policy': 'strict-origin',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
    };
    const respond = (status, type, body) => {
      res.writeHead(status, {...headers, 'Content-Type': type});
      res.end(req.method === 'HEAD' ? undefined : body);
    };
    if (!['GET','HEAD'].includes(req.method)) {
      headers.Allow = 'GET, HEAD';
      return respond(405, 'text/plain; charset=utf-8', 'Method not allowed');
    }
    if (!req.url?.startsWith('/') || req.url.startsWith('//') || req.url.length > 2048) {
      return respond(400, 'text/plain; charset=utf-8', 'Invalid directory request');
    }
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/ggds.css') return respond(200, 'text/css; charset=utf-8', css);
    if (url.pathname !== '/') return respond(404, 'text/plain; charset=utf-8', 'Not found');
    const query = (url.searchParams.get('q') ?? '').trim();
    if (query.length > 72) return respond(422, 'text/html; charset=utf-8', page('', [], true));
    const rows = records.filter(record => record.join(' ').toLocaleLowerCase('en').includes(query.toLocaleLowerCase('en')));
    return respond(200, 'text/html; charset=utf-8', page(query, rows, false));
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  createExample().listen(4200, '127.0.0.1', () => console.log('Practice directory: http://127.0.0.1:4200'));
}
