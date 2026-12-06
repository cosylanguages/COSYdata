# French A1 verb transitivity, 2026-12-05

Added `transitivity` to all **158** French A1 verbs.

| Value | Entries |
| --- | ---: |
| `transitive` | 70 |
| `intransitive` | 48 |
| `ambitransitive` | 32 |
| `ditransitive` | 6 |
| `copular` | 2 |

The French A1 batch removed 158 missing values. After the concurrent English Oxford batch added 71 English verbs, the repository total is **4,462**.

## Decisions

- `être` and `s'appeler` are `copular`.
- Verbs with both direct-object and objectless uses are `ambitransitive`,
  for example `ouvrir`, `fermer`, `manger`, `boire`, `sortir`, `changer`,
  `passer`, `manquer`.
- Verbs with direct and indirect objects are `ditransitive`, for example
  `donner`, `dire`, `demander`, `enseigner`, `montrer`, `raconter`.
- Reflexive/pronominal verbs such as `se battre`, `s'arrêter`, `se lever`,
  `s'asseoir`, `se souvenir`, `s'exercer`, `s'allonger`, `se sentir`,
  `se rétablir` are `intransitive`.
- Fixed-object expressions such as `faire le trajet`, `faire sa valise`,
  `donner un coup de pied` are `intransitive` because the object is already
  part of the unit.

## Remaining French verbs

French A2-B2 verbs still need `transitivity`:

| Level | Missing |
| --- | ---: |
| A2 | 191 |
| B1 | 40 |
| B2 | 21 |

French verb idioms also still need the field.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
