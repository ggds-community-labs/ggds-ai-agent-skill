# Performance standard — community application target

These are GGDS Community Labs' proposed product budgets, **not official GGDS requirements**:

- Landing/public page: ≤100 KiB transferred on a cold visit.
- Core interactive first view: ≤150 KiB transferred before usable content.
- Entry JavaScript: ≤40 KiB compressed; no JS preferred for primarily text/form journeys.
- First useful content and basic controls: target ≤3 seconds in a documented simulated 3G profile.
- Mobile field (once traffic exists): p75 LCP ≤2.5s, INP ≤200ms, CLS ≤0.1.

### Architecture

- First meaningful screen should render as HTML/static content; progressively enhance.
- Use GGDS component CSS/icon subsets and cache hashed assets immutably.
- No hosted font dependency for essential content.
- Don't preload maps, heavy charts, video, complex dashboards or complete CSV datasets.
- Provide useful timeout/offline/retry states, keyboard navigation and reduced-motion options.

### Verification

1. Record exact device/CPU, bandwidth/latency, browser, location and build revision.
2. Measure *actual transferred wire bytes* for CSS, JS, fonts, images and initial API data (not repository size).
3. Run a cold-cache network trace and a warmed-cache repeat.
4. Attach screenshot/HAR and compare against budgets; document any exception.
5. Run `@ggds/check` and additional accessibility/security tests as applicable. Check output must state which tests were skipped.
