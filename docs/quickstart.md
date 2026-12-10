# GGDS Agent Skill quick start

Give your agent a reliable starting point for building practical, accessible services with the Ghana Government Design System. Keep the human acceptance criteria beside the agent instructions.

## Install

Clone or download a **reviewed revision** of this repository. Use a versioned checkout; do not configure a host to load changing draft code without review.

Install the skill by copying `ggds/` to your host’s skill directory with the name `ghana-government-design-system`. It must include the entrypoint and all referenced files. The provided installer requires one explicit local destination and refuses to overwrite an existing installation:

```sh
node scripts/install-skill.mjs "$PWD/.agents/skills"
```

The path is an example. Consult your host’s current documentation and use the exact project or user skill folder it recognises. OpenCode documents `.opencode/skills/` as a project-level option. For another host that supports the Agent Skills specification, use its documented directory and point it at `ghana-government-design-system/SKILL.md`. If your host has no installer, use that file as a manual reference and make its `references/` directory available. Inspect the content before enabling it. Installation writes only local files; it makes no network calls.

| Contract | Status |
| --- | --- |
| [Agent Skills directory format](https://agentskills.io/specification) | Frontmatter and installed layout validated by this repository |
| [OpenCode discovery path](https://opencode.ai/docs/skills/) | Documented candidate; runtime loading and generation not verified |
| Other agents that read Markdown skill files | Manual entrypoint available; discovery and behaviour unverified |
| Official GGDS packages | Pinned CSS and tokens checked by the runnable example; others must be verified for your project |

## Give it a useful task

> Build a searchable synthetic community directory. Use GGDS CSS 0.5.0 after verifying its installed exports. Keep the first page useful without JavaScript, use a visible label and recoverable empty state, and measure first-view assets. Do not use government marks or claim endorsement.

> Review the scholarship application journey for keyboard navigation, clear programmatic error associations and 320px reflow. Show evidence for each result. Record anything that requires mobile Safari, Android or a screen reader as manual verification, not an automated pass.

## Run the example

```sh
npm ci --ignore-scripts
npm test
npm run example
```

Open `http://127.0.0.1:4200`. Search for “library” then clear the query and search for “school.” Tab through the skip link, search input and button. This is a bounded, fictional directory with no data writes, external calls or client JavaScript. For source and CSS usage, see [the example guide](../examples/search/README.md).

## Common mistakes and fixes

- **Invented API names:** inspect the actual installed exports or CSS; lock versions and test the resulting markup.
- **Invisible labels or ghost buttons:** use a visible label and a named native control. Link guidance and errors with `aria-describedby`; verify visible focus.
- **Dynamic classes missing from the subset:** add the component explicitly rather than hoping a static scanner sees a dynamically generated class.
- **Unexpected government-banner warning:** document why the independent project is outside an official-site rule. Never add government marks just to make it pass.
- **Agent does not list the skill:** verify host discovery path, canonical directory name, readable `SKILL.md`, and supported feature/version; restart or reload per host documentation. Run the installed-structure test before blaming the host.
- **“It is only 5 KiB” without a network trace:** gzip artifacts are not network measurements. Log transferred bytes, FCP, usable controls, network settings and layout stability separately.

## Review before release

Run the appropriate GGDS checks and supplement them with keyboard, reflow, zoom, contrast, reduced-motion and screen-reader reviews. Check status codes, permission boundaries and synthetic-data handling. Use a reviewable change and never claim production readiness from a single automated test.
