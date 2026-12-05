# English conjunction reclassification, 2026-12-05

Nine English entries typed `form: conjunction` were not conjunctions. They were
given the correct form, POS and ID; the old IDs are in `shared/id-aliases.json`.

## Adverbs

| New ID | Word |
| --- | --- |
| `en:hypothetically:adverb` | hypothetically |
| `en:realistically:adverb` | realistically |
| `en:ideally:adverb` | ideally |
| `en:theoretically:adverb` | theoretically |
| `en:instead:adverb` | instead |

## Prepositions

| New ID | Word |
| --- | --- |
| `en:because-of:preposition` | because of |
| `en:due-to:preposition` | due to |
| `en:such-as:preposition` | such as |
| `en:in-lieu-of:preposition` | in lieu of |

The existing `en:due-to:phrase` alias was flattened to point directly at
`en:due-to:preposition`.

## Multiword prepositions

All 22 multiword `form: preposition` entries now carry `unit_type: compound`.
This includes the four reclassified entries and 18 existing entries that were
missing a unit type.

## Audit movement

| Field | Before | After |
| --- | ---: | ---: |
| `pos` missing | 2,927 | **2,923** |
| `unit_type` missing | 6,675 | **6,653** |

The remaining 50 English entries still typed `form: conjunction` without a
`pos` are listed in `reports/needs-review/en-conjunction-forms-2026-12-05.md`.
They are nouns, adverbs, prepositions or formulas and need individual review.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`
- all 14 test suites pass
