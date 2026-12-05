# Infinitive-initial verb idiom POS, 2026-12-05

Added `pos: verb` to **1,209 idioms and phrases** whose headword and definition
are built around an infinitive.

| Language | Entries |
| --- | ---: |
| Italian | 402 |
| French | 396 |
| Russian | 378 |
| Portuguese | 15 |
| Spanish | 12 |
| German | 6 |
| **Total** | **1,209** |

By form: 1,099 idioms and 110 phrases.

## Rule

For Italian, French, Spanish, Portuguese and Russian:

- the first content token of the headword is an infinitive, after skipping
  negation and clitic particles;
- the first token of the first definition is also an infinitive;
- neither token is a known single-token noun in that language.

Infinitive endings used: Italian `-are/-ere/-ire/-rre`, French
`-er/-ir/-re/-oir`, Spanish `-ar/-er/-ir`, Portuguese `-ar/-er/-ir/-or`,
Russian `-ть/-ться/-ти/-тись/-чь/-чься`.

For German, the last headword token and the first definition token are both
infinitives (`-en/-eln/-ern`), and neither is a known noun.

Examples:

- `it:gettare benzina sul fuoco` — “Esacerbare una lite già accesa…”
- `fr:donner carte blanche` — “Accorder les pleins pouvoirs…”
- `ru:валять ваньку на работе` — “Дурачиться и симулировать неведение.”
- `de:ins Gras beißen` — “Sterben, umgangssprachlich gesagt.”

## Effect

`pos` missing: **4,145 → 2,936**.

`transitivity` missing: **5,575 → 6,230**. This is not a regression: 1,099
idioms are now correctly counted as verbs at A1–B2, so they enter the
transitivity backlog.

## Remaining POS gaps

2,936 entries:

- 1,197 idioms
- 1,690 phrases
- 49 English entries typed as `conjunction`

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`: 0 `pos`/`form` mismatches
- quality audit: 5,178 findings, 0 new
- all 14 test suites pass
