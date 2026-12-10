# Skill performance

No browser app ships from this repository. Browser payload budgets do not apply.

To measure distributed documentation size, run `node scripts/check-skill.mjs`. The script reports source and gzip sizes of the entry skill and its references; it does not claim prompt-token equivalence or validate the installed GGDS package APIs. Future work: source freshness tests and generated-code integration tests against pinned GGDS package versions.
