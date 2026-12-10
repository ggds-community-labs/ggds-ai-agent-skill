# GGDS package reference — verification required

Upstream repository: https://github.com/ghana-gds/ggds

## Public packages (GGDS 0.5.0)

| Package | Role | Verification location |
|---|---|---|
| `@ggds/css` | Component CSS, subsetting | `packages/css/package.json`, `packages/css/README.md` |
| `@ggds/icons` | SVG icons and sprite/subsetting | `packages/icons/package.json` |
| `@ggds/tokens` | Approved design tokens | `packages/tokens` |
| `@ggds/themes` | Institution identities | `packages/themes/README.md` |
| `@ggds/js` | Optional component behaviour | `packages/js` |
| `@ggds/react` | React components | `packages/react` |
| `@ggds/astro` | Astro components | `packages/astro/README.md` |
| `@ggds/create` | Configured website generation | `packages/create/README.md` |
| `@ggds/check` | Readiness and security/accessibility checks | `packages/check/README.md` |

The public GGDS 0.5.0 release is https://github.com/ghana-gds/ggds/releases/tag/v0.5.0 .

## CSS subsetting

```bash
npm install @ggds/css@0.5.0
npx ggds-css-subset header footer button field --out static/ggds.min.css
```

Prefer generating a site-specific subset after the actual markup is known. If code creates GGDS class names dynamically, give the names to the subset command explicitly: scanning may miss them. `@ggds/icons` has a similar `ggds-icons-subset` command.

## Checking a built application

```bash
npx @ggds/check ./dist
# or a live government site, only if you are authorised to operate it
npx @ggds/check https://www.example.gov.gh
```

A check may require browser test dependencies for axe/Playwright; always report if those checks did not run. For independent non-government applications, don't fake an official banner just to pass government-site rules.
