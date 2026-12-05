# German core verb transitivity, 2026-12-05

Added `transitivity` to all **355** German verbs at A1-B2.

| Level | Entries |
| --- | ---: |
| A1 | 179 |
| A2 | 124 |
| B1 | 26 |
| B2 | 26 |
| **Total** | **355** |

## Values

| Value | Entries |
| --- | ---: |
| `transitive` | 157 |
| `ambitransitive` | 85 |
| `intransitive` | 76 |
| `ditransitive` | 23 |
| `prepositional` | 9 |
| `copular` | 4 |
| `complex_transitive` | 1 |

The validator's `transitivity missing` count is now **5,921** (6,124 before
this sequence).

## Decisions

- `sein`, `werden`, `bleiben` and `scheinen` are `copular`.
- Verbs with both accusative-object and objectless uses are `ambitransitive`,
  for example `essen`, `öffnen`, `fahren`, `spielen`, `ändern`.
- Verbs with two objects are `ditransitive`, for example `geben`, `zeigen`,
  `bringen`, `sagen`, `erzählen`, `mitteilen`, `verbieten`.
- Fixed-preposition verbs are `prepositional`: `denken`, `hoffen`, `warten`,
  `nachdenken`, `aufpassen`, `reagieren`, `berichten`, `beitragen`,
  `verhandeln`.
- Dative-only verbs are `intransitive`: `helfen`, `danken`, `folgen`,
  `gehören`, `zustimmen`, `widersprechen`, `antworten`, `missfallen`.
- `nennen` is `complex_transitive` because it takes an object and an object
  complement (`jemanden einen Freund nennen`).

## Not covered

German C1 and C2 verbs still have no `transitivity` (82 entries). The validator
requires the field only at A1-B2, so this is outside the current gate.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
