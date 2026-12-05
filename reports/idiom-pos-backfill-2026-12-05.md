# Idiom POS backfill, 2026-12-05

Added `pos` to **980 idioms** in eight languages. The batch is deliberately
conservative: only units with structural evidence were tagged.

## Method

For each language, the script collected the single-token verb lemmas from
entries with `form: verb`. An idiom qualified as a verb idiom when:

1. its headword began with one of those verb lemmas, after skipping a leading
   negation or reflexive particle (`non`, `ne`, `n'`, `no`, `não`, `не`, `se`,
   `s'`, `si`, `sich`), and
2. its first definition began with a known verb lemma (or `to` in English).

English candidates were reviewed by hand because English noun and verb lemmas
overlap heavily. Eleven English imperative or proverb-like idioms were tagged
`sentence` instead of `verb`. A small set of English idioms with clear noun,
adjective or adverb meaning was tagged from the same review.

## Counts

| Language | Idioms tagged |
| --- | ---: |
| en | 322 |
| fr | 332 |
| it | 253 |
| ru | 29 |
| pt | 22 |
| es | 15 |
| el | 5 |
| br | 2 |
| **Total** | **980** |

### By POS

| POS | Count |
| --- | ---: |
| verb | 927 |
| adjective | 20 |
| sentence | 18 |
| noun | 13 |
| adverb | 2 |
| **Total** | **980** |

## Effect on the unit model

- `pos` missing: **10,708 → 9,728**
- `transitivity` missing: **4,969 → 5,575**

The transitivity count rises because 491 A1–B2 verb idioms are now correctly
classified as verbs and therefore counted in the transitivity backlog. That
backlog is the next unit-model task; no transitivity value was guessed in this
batch.

`unit_type` was already present on these idioms, so it did not change.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`: 0 `pos`/`form` mismatches
- quality audit: 5,178 findings, 0 new
- all 14 test suites pass

## Remaining

- 9,728 entries still need `pos` where required.
- 438 English idioms still lack `pos`; they were not classified because their
  headword or definition did not give a reliable structural signal.
- 5,575 A1–B2 verb and verb-idiom units still need `transitivity`.
