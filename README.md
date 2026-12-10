# Build with GGDS, not around it

**An installable, unofficial agent skill for the Ghana Government Design System.** It teaches an agent to verify official APIs, build real HTML-first workflows, and provide evidence instead of assuming that a checker pass means a site is ready.

[Quick start](docs/quickstart.md) · [Skill instructions](ggds/SKILL.md) · [Runnable GGDS example](examples/search/README.md) · [Contribute](CONTRIBUTING.md)

| What you can do | Where to start |
| --- | --- |
| Install a skill with a known entrypoint | [Installation and host compatibility](docs/quickstart.md#install) |
| See a functional, zero-JavaScript GGDS pattern | [Practice directory](examples/search/README.md) |
| Choose a verified upstream package | [Package and release references](ggds/references/packages.md) |
| Set budgets and test first-view performance | [Performance guide](ggds/references/performance.md) |
| Report a sensitive security finding | [Security policy](SECURITY.md) |

## Evidence and boundaries

The runnable example pins the official CSS and tokens to **0.5.0**. Tests build an official four-component CSS subset and exercise actual HTTP search, no matches, invalid input and method handling. The suite validates the install layout against the skill specification. It does **not** prove that every agent host can load or reliably follow the skill, or that all ggds package APIs work.

GGDS Community Labs is independent, not a Government of Ghana service or a NITA-endorsed product. No official identity assets are bundled. The original documentation and example in this repository are MIT-licensed; installed GGDS packages remain under their own upstream licences.
