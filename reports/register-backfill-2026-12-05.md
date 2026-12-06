# Register backfill, 2026-12-05

Added `register` to the last **3,467** entries that required it.

| Group | Entries | Register |
| --- | ---: | --- |
| Idioms | 3,346 | neutral |
| Formulas | 87 | neutral |
| Formulas | 25 | informal |
| Formulas | 9 | formal |

## Result

| Measure | Before | After |
| --- | ---: | ---: |
| `register missing` | 3,467 | **0** |
| Entries with `register` | 376 | **3,843** |

Final distribution:

| `register` | Entries |
| --- | ---: |
| neutral | 3,705 |
| informal | 119 |
| formal | 12 |
| literary | 6 |
| vulgar | 1 |

## Decisions

- Idioms default to `neutral`. Existing informal and vulgar tags were left
  untouched. A later native-speaker review can refine conversational,
  slang and vulgar idioms without changing the structural field.
- Formulas default to `neutral`. Formal letter formulas and formal address
  use `formal`: `yours faithfully`, `yours sincerely`,
  `to whom it may concern`, `with all due respect`, `kind regards`,
  `cordiali saluti`, `с уважением`, `με συγχωρείτε`.
- Conversational formulas use `informal`: `catch you later`,
  `have a good one`, `same here`, `no worries`, `fair enough`,
  `pas de problème`, `без проблем`, `geia sou`.

## Follow-up

The neutral baseline is a structural completion, not a claim that every
idiom is stylistically neutral. Idioms with strong colloquial or taboo
force should be reviewed language by language and retagged as `informal`,
`slang` or `vulgar`, with a `usage_note` where needed.

## Verification

- `npm run build`
- `npm run validate`
- `node scripts/audit-unit-model.cjs` reports `register missing: 0`
- all 14 test suites pass
