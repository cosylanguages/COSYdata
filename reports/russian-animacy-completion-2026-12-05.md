# Russian animacy completion, 2026-12-05

Completed `animacy` for every Russian noun at A1–B2.

## Result

| Value | Entries |
| --- | ---: |
| `inanimate` | 1,269 |
| `animate` | 131 |
| **Total** | **1,400** |

Audit gap: **265 → 0**.

## How the 265 gaps were filled

1. **162 entries** from the unique nominative head noun. A field was written
   only when exactly one token had a nominative `NOUN` parse and every such
   parse agreed on animacy. This covered multiword nouns such as
   `искусственный интеллект` and `персонаж`.
2. **102 entries** by manual review of the head noun and the definition. Five
   are animate (`клиент`, `менеджер`, `агент по недвижимости`,
   `управляющий недвижимостью`, `разработчик ПО`); the rest are inanimate.
3. **1 entry** (`русский`) was classified animate from its person sense and
   example.

`pymorphy3` was used only for the mechanical first pass. Ambiguous parses were
left for manual review.

## Corrections

Two values written by the earlier automated batch were wrong and are now fixed:

| Entry | Old | New | Reason |
| --- | --- | --- | --- |
| `ru:riad:noun` | `animate` | `inanimate` | A Moroccan house, not a person. |
| `ru:kuritsa:noun` | `animate` | `inanimate` | The meat sense; the bird is `ru:kuritsa-anim:noun`. |

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`: `animacy missing: 0`
- all 14 test suites pass
