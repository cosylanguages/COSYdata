# Form-to-POS backfill, 2026-12-05

Filled `pos` on **5,113 entries** whose `form` maps directly to one POS value.
The batch covers only entries that the unit-model audit already counts as
missing `pos`: forms that require an explicit POS, or multiword units.

## Mapping

| `form` | `pos` |
| --- | --- |
| noun | noun |
| verb, phrasal_verb | verb |
| adjective | adjective |
| adverb | adverb |
| pronoun | pronoun |
| preposition | preposition |
| conjunction | conjunction |
| number | numeral |

`phrase`, `idiom`, `proverb`, `expression` and entries with no `form` were
skipped because their POS is not implied by the form.

## Counts

| `form` | Entries |
| --- | ---: |
| noun | 3,507 |
| verb | 686 |
| number | 668 |
| adjective | 142 |
| adverb | 76 |
| preposition | 18 |
| pronoun | 11 |
| conjunction | 5 |
| **Total** | **5,113** |

By language: en 2,797; fr 501; ru 349; it 273; el 271; ba 151; tt 144; cv 131;
hy 125; es 113; pt 106; br 89; ka 50; de 13.

## Idiom `unit_type`

Also set `unit_type: idiom` on **164 idioms** that had no `unit_type`:
ba 3, br 7, de 42, es 48, hy 11, ka 8, pt 42, tt 3.

## Effect

- `pos` missing: **9,728 → 4,615**
- `unit_type` missing: **7,523 → 7,359**
- `pos`/`form` mismatches: **0**

The remaining 4,615 `pos` gaps are now only:

- 2,397 idioms
- 2,169 phrases
- 49 English entries typed as `conjunction`

The 49 English entries were skipped because several are visibly not
conjunctions. They are listed in
`reports/needs-review/en-conjunction-forms-2026-12-05.md`.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`: 0 `pos`/`form` mismatches
- quality audit: 5,178 findings, 0 new
- all 14 test suites pass
