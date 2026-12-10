# Practice directory

One real, local workflow from the skill: find a fictional place, recover from no matches, or fix a search query that is too long. Search uses a normal GET form. There is no artificial loading spinner; the browser navigates directly to the server-rendered response.

From the repository root:

```sh
npm ci --ignore-scripts
npm test
npm run example
```

Open http://127.0.0.1:4200. Try “harbour”, “market”, then “school”. Use Tab to test visible focus. The server binds only to loopback, uses fictional records and writes nothing. Keep queries synthetic; query strings may appear in browser history.

## Verified pattern

```html
<label class="ggds-label" for="q">Search places</label>
<input class="ggds-input" type="search" id="q" name="q" maxlength="72">
<button class="ggds-button" type="submit">Search</button>
```

Build the subset with the pinned package CLI:

```sh
npm run build:example
```

The app also uses the upstream skip-link and card styles. No component JavaScript is required. The test suite exercises the actual browser-facing HTTP response contract and measures gzip artifact size; it is not an on-device accessibility audit or simulated network result.
