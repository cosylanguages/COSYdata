# Russian verb transitivity follow-up, 2026-12-05

Filled the remaining Russian `form: verb` entries that have a clear
transitivity pattern.

## Counts

| Value | Entries |
| --- | ---: |
| `transitive` | 20 |
| `intransitive` | 14 |
| `ambitransitive` | 3 |
| `complex_transitive` | 1 |
| `prepositional` | 1 |
| **Total** | **39** |

`transitivity missing`: 5,892 → 5,853.

## Deliberate exclusions

Three entries were left unset because the form is modal or the object case is
not a clear accusative pattern:

- `ru:dolzhen:verb` — modal predicative, not a normal verb.
- `ru:stoit:verb` — cost verb with genitive government; transitivity label is
  disputed.
- `ru:byt-dolzhnym:verb` — modal/owe construction with dative government.

The remaining 221 gaps are verb idioms. Those need per-idiom review because the
object is often part of the fixed expression.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`: `transitivity missing: 5,853`
- all 14 test suites pass
