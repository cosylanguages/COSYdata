# Remaining phrase POS and completion, 2026-12-05

Added `pos` to the last **109** multiword or POS-required entries.

| Group | Entries | Main POS |
| --- | ---: | --- |
| Bashkir | 22 | 18 noun, 2 interjection, 1 verb, 1 sentence |
| Breton | 21 | 15 noun, 5 verb, 1 interjection |
| Tatar | 20 | 18 noun, 1 verb, 1 sentence |
| German | 18 | 7 interjection, 5 adverb, 4 verb, 2 sentence |
| Portuguese | 13 | 4 adverb, 3 adjective, 2 verb, 2 interjection, 1 preposition, 1 sentence |
| Spanish | 11 | 4 adverb, 2 noun, 2 sentence, 2 interjection, 1 verb |
| Chuvash | 1 | 1 verb |
| English non-phrase | 3 | 2 conjunction, 1 verb |

Overall distribution: 53 noun, 16 verb, 14 interjection, 13 adverb,
7 sentence, 3 adjective, 2 conjunction, 1 preposition.

## Result

| Measure | Before | After |
| --- | ---: | ---: |
| `pos missing` | 109 | **0** |
| `pos/form mismatches` | 0 | **0** |
| `single-token phrase` | 0 | **0** |
| `single-token idiom` | 0 | **0** |

Every multiword unit and every POS-required form now carries `pos`.

## Audit refinement

`en:let-s:expression` is a single-token expression. Its grammatical POS is
`verb`, but `form: expression` is a unit type, not a grammatical category.
`expectedPos()` now returns `null` for `expression`, so a single-token
expression can carry a real POS without a false `posFormMismatch`. The
gated check still rejects a wrong POS on noun, verb, adjective and other
word forms.

## Verification

- `npm run build`
- `npm run validate`
- `node scripts/audit-unit-model.cjs` reports `pos missing: 0`
- all 14 test suites pass
