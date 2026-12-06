# Unit-type backfill, 2026-12-05

Added `unit_type` to all **6,624** multiword entries that lacked it.

## New assignments

| Form | POS | `unit_type` | Entries |
| --- | --- | --- | ---: |
| noun | noun | compound | 3,504 |
| phrase | verb | collocation | 839 |
| verb | verb | collocation | 672 |
| phrase | sentence | sentence | 419 |
| phrase | adverb | collocation | 358 |
| phrase | noun | collocation | 288 |
| adjective | adjective | compound | 145 |
| phrase | interjection | formula | 121 |
| adverb | adverb | collocation | 87 |
| phrase | adjective | collocation | 70 |
| phrase | preposition | collocation | 57 |
| noun | noun | collocation | 20 |
| phrase | conjunction | connector | 17 |
| pronoun | pronoun | compound | 11 |
| phrase | determiner | collocation | 8 |
| conjunction | conjunction | connector | 7 |
| phrase | pronoun | collocation | 1 |

A refinement pass changed 33 more assignments:

- 4 English modal clauses (`You must`, `You mustn't`, `You should`,
  `You shouldn't`) from `collocation` to `sentence`.
- 29 adjective phrases with an intensifier (`très calme`,
  `poco profondo`, `бик яҡшы`) from `compound` to `collocation`.

## Result

| Measure | Before | After |
| --- | ---: | ---: |
| `unit_type missing` | 6,624 | **0** |
| Entries with `unit_type` | 4,605 | **11,229** |
| `pos missing` | 0 | **0** |
| `pos/form mismatches` | 0 | **0** |

Final `unit_type` distribution:

| `unit_type` | Entries |
| --- | ---: |
| compound | 4,341 |
| idiom | 3,400 |
| collocation | 2,492 |
| sentence | 423 |
| word | 226 |
| formula | 141 |
| proverb | 69 |
| connector | 52 |
| phrasal_verb | 41 |
| prepositional_verb | 33 |
| simile | 10 |
| expression | 1 |

## Effect on `register`

`register missing` rose from 3,346 to **3,467**. The 121 phrase
interjections now carry `unit_type: formula`, and the audit requires
`register` for formulas. This is the next backfill.

## Known follow-ups

- 20 English A1 action phrases are stored as `form: noun`, `pos: noun`
  but are verb-object phrases: `brush teeth`, `take a shower`,
  `go to work`. They received `unit_type: collocation`; the form and POS
  need a separate correction with ID migration. The list is in
  `reports/needs-review/english-a1-action-nouns-2026-12-05.md`.
- 282 English phrasal and prepositional verbs are still stored as
  `form: verb` with `unit_type: collocation`. The unit model prefers
  `form: phrasal_verb` with `unit_type: phrasal_verb` or
  `prepositional_verb`.
- Some of the 3,504 noun `compound` assignments are transparent
  article/determiner phrases (`a natural`, `the case against`). A later
  pass can separate them as `collocation`.

## Verification

- `npm run build`
- `npm run validate`
- `node scripts/audit-unit-model.cjs` reports `unit_type missing: 0`
- all 14 test suites pass
