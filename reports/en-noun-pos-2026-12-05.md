# English noun POS and countability, 2026-12-05

## Multiword nouns given `pos: noun` and `unit_type: compound` (4)

`genetic diversity`, `developing nation`, `organized crime`,
`racial discrimination`.

`genetic diversity` was also corrected from `countable` to `uncountable`.

## Entries reclassified from conjunction to noun (2)

| New ID | Word | Countability |
| --- | --- | --- |
| `en:odds:noun` | odds | `pluralia_tantum` |
| `en:scenario:noun` | scenario | `countable`, plural `scenarios` |

Both changed theme from `grammar` to `general` / `abstract_concepts`.
Old IDs are in `shared/id-aliases.json`.

## Audit movement

| Field | Before | After |
| --- | ---: | ---: |
| `pos` missing | 2,894 | **2,890** |
| `unit_type` missing | 6,638 | **6,634** |

The two single-word reclassifications do not change the multiword audit
counters, but they remove incorrect `form: conjunction` values.

## Still open

13 English entries still carry `form: conjunction` without `pos`. They are
listed in `reports/needs-review/en-conjunction-forms-2026-12-05.md`. The
remaining cases are duplicate noun/adverb/pronoun/verb entries that collide
with an existing target ID, plus `in order to` and `in juxtaposition`, whose
form needs a decision.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`
- all 14 test suites pass
