# French core verb transitivity, 2026-12-05

Added `transitivity` to all **410** French verbs at A1-B2.

| Level | Entries |
| --- | ---: |
| A1 | 158 |
| A2 | 191 |
| B1 | 40 |
| B2 | 21 |
| **Total** | **410** |

## Values

| Value | Entries |
| --- | ---: |
| `transitive` | 208 |
| `intransitive` | 111 |
| `ambitransitive` | 65 |
| `ditransitive` | 22 |
| `copular` | 4 |

The French batch removed 410 missing values. After the concurrent English
Oxford batch, the repository total is **4,210**.

## Decisions

- `être`, `sembler`, `devenir` and `s'appeler` are `copular`.
- Verbs with both direct-object and objectless uses are `ambitransitive`,
  for example `ouvrir`, `fermer`, `manger`, `boire`, `sortir`, `changer`,
  `passer`, `manquer`, `monter`, `tourner`, `brûler`, `fondre`.
- Verbs with direct and indirect objects are `ditransitive`, for example
  `donner`, `dire`, `demander`, `enseigner`, `montrer`, `raconter`,
  `offrir`, `envoyer`, `expliquer`, `promettre`, `présenter`,
  `recommander`.
- Reflexive/pronominal verbs such as `se battre`, `s'arrêter`, `se lever`,
  `s'asseoir`, `se souvenir`, `s'inquiéter`, `se dépêcher`, `se détendre`,
  `s'habituer`, `s'intéresser`, `s'adapter` are `intransitive`.
- Fixed-object expressions such as `faire le trajet`, `faire sa valise`,
  `donner un coup de pied`, `avoir les moyens`, `tirer la chasse`,
  `passer l'aspirateur` are `intransitive` because the object is already
  part of the unit.
- `gagner` is `ambitransitive`: it takes a direct object in `gagner un
  match` and is used without one in `gagner` "to win".

## Remaining French units

French verb idioms still need `transitivity`. They are the next French
batch.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
