# Number type and verb-phrase POS, 2026-12-05

Three mechanical backfills on units whose classification is explicit in the
existing data.

## `number_type` — 1,456 entries

All `form: number` entries without `number_type` were classified from their
own definitions:

- **cardinal**: 1,326
- **ordinal**: 130

Every language has exactly 102 cardinal and 10 ordinal entries:
ba, br, cv, de, el, es, fr, hy, it, ka, pt, ru, tt.

The ordinal definitions explicitly place the number in a position or rank
(`στη θέση`, `au rang`, `an der Stelle`, `на месте`, `ადგილზე`, `տեղը`,
`posición`, `posição`, `posizione`, `lec'h`, `урын`, `вырӑн`). The cardinal
definitions explicitly describe the number itself (`igual a N`,
`количественное числительное`, `Kardinalzahl`, `niver ... kevatal da N`, and
similar).

`number_type` missing: **1,456 → 0**.

## Verb-phrase `pos` — 310 entries

Added `pos: verb` to phrases where the headword starts with a known
single-token verb lemma and the first definition also starts with a known verb
lemma (or `to` in English).

| Language | Entries |
| --- | ---: |
| en | 161 |
| fr | 79 |
| it | 26 |
| el | 15 |
| ru | 14 |
| br | 6 |
| pt | 5 |
| es | 3 |
| de | 1 |
| **Total** | **310** |

`pos` missing: **4,615 → 4,305**.

## `unit_type: compound` on multiword numbers — 668 entries

Multiword numerals are compound units. This covers ba 81, br 74, cv 81,
el 72, es 63, hy 72, pt 72, ru 72, tt 81.

`unit_type` missing: **7,359 → 6,691**.

## Remaining POS gaps

4,305 entries:

- 2,397 idioms
- 1,859 phrases
- 49 English entries typed as `conjunction`

The 49 English entries are listed in
`reports/needs-review/en-conjunction-forms-2026-12-05.md`.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`: 0 `pos`/`form` mismatches, `number_type` 0 missing
- quality audit: 5,178 findings, 0 new
- all 14 test suites pass
