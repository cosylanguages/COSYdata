# English conjunction reclassification, second pass, 2026-12-05

Reclassified 26 more English entries that were typed `form: conjunction`.

## Adverbs (11)

`after that`, `all the less so`, `all the more so`, `as a result`,
`by contrast`, `by the same token`, `for example`, `in addition`,
`in practice`, `in theory`, `on the other hand`.

## Prepositions (5)

`at the expense of`, `at the risk of`, `barring`, `save for`, `short of`.
All five now carry `unit_type: compound`.

## Adjectives (3)

`diametrically opposed`, `mutually exclusive`, `mutually reinforcing`.

## True conjunction phrases given POS (7)

`if only to`, `let alone`, `much less`, `not least because`,
`not to mention`, `still less`, `to the extent that`.
All seven now carry `unit_type: connector`.

## Audit movement

| Field | Before | After |
| --- | ---: | ---: |
| `pos` missing | 2,923 | **2,898** |
| `unit_type` missing | 6,653 | **6,642** |

Old IDs are in `shared/id-aliases.json`; existing aliases that pointed at those
IDs were flattened to the new targets.

## Still open

24 English entries still carry `form: conjunction` without `pos`. They are
listed in `reports/needs-review/en-conjunction-forms-2026-12-05.md`. The
remaining cases are:

- nouns that collide with an existing noun entry (`assumption`, `case`,
  `chance`, `odds`, `probability`, `scenario`);
- adverbs that collide with an existing adverb entry (`however`, `only`,
  `otherwise`, `secondly`);
- `as...as`, which collides with an existing adverb entry;
- `were`, `what`, which collide with existing verb and pronoun entries;
- sentence-like formulas that need a form decision.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`
- all 14 test suites pass

## Post-merge note

After merging `4b832a0` (seven new English adjectives and repaired headwords),
the current audit is `pos missing: 2,903` and `unit_type missing: 6,647` over
37,657 entries. The figures in the table above are the values at this batch's
own commit.
