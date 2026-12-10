# GGDS AI Agent Skill

Installable, unofficial AI coding agent guidance for projects built with the **Ghana Government Design System**.

**Independent open-source project. Not the official GGDS skill and not endorsed by the Government of Ghana or NITA.** Built from public documentation, not Nana's private code.

## Install

For Claude Code, copy the `ggds/` directory to `.claude/skills/ghana-government-design-system/`, or use a user-level skills folder. Other agents that accept Markdown skills can use `ggds/SKILL.md` as their entrypoint.

## Use

Ask the agent to build a GGDS-powered application and specify whether the project is an independent open-source service or an authorised government deployment. It will reference upstream package exports and verify that the chosen GGDS release is still current.

## Verify

```bash
node scripts/check-skill.mjs
```

## Sources and restrictions

- Upstream: https://github.com/ghana-gds/ggds
- Initially verified against published GGDS `0.5.0` source, not against unreleased private platform code.
- No official branding assets are bundled.
- `@ggds/check` is the canonical validator; this skill's script checks only its own documentation.

See [the instructions](ggds/SKILL.md) and [package references](ggds/references/packages.md).
