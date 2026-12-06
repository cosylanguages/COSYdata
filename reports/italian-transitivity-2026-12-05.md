# Italian core verb transitivity, 2026-12-05

Added `transitivity` to all **434** Italian verbs at A1-B2.

| Level | Entries |
| --- | ---: |
| A1 | 178 |
| A2 | 167 |
| B1 | 87 |
| B2 | 2 |
| **Total** | **434** |

## Values

| Value | Entries |
| --- | ---: |
| `transitive` | 209 |
| `intransitive` | 143 |
| `ambitransitive` | 49 |
| `ditransitive` | 29 |
| `copular` | 4 |

The Italian batch removed 251 missing values in A2-B2. The validator total
fell from 3,572 to **3,321**.

## Decisions

- `essere`, `sembrare`, `diventare` and `chiamarsi` are `copular`.
- Verbs with both direct-object and objectless uses are `ambitransitive`,
  for example `aprire`, `chiudere`, `mangiare`, `bere`, `cambiare`,
  `passare`, `suonare`, `giocare`, `migliorare`, `aumentare`.
- Verbs with direct and indirect objects are `ditransitive`, for example
  `dare`, `dire`, `chiedere`, `insegnare`, `mostrare`, `consigliare`,
  `domandare`, `raccontare`, `mandare`, `offrire`, `spiegare`,
  `presentare`, `inviare`, `prestare`.
- Reflexive/pronominal verbs such as `svegliarsi`, `alzarsi`, `fermarsi`,
  `perdersi`, `orientarsi`, `pettinarsi`, `incontrarsi`, `sedersi`,
  `sdraiarsi`, `spogliarsi`, `arrampicarsi`, `annoiarsi`, `preoccuparsi`,
  `lamentarsi`, `scusarsi`, `adattarsi`, `decidersi` are `intransitive`.
- Fixed-object expressions such as `fare le valigie`, `fare il pendolare`,
  `far male`, `aver bisogno`, `avere bisogno`, `lavarsi i denti`,
  `farsi la doccia`, `tirare lo scarico`, `passare l'aspirapolvere` are
  `intransitive`.

## Remaining Italian units

Italian verb idioms still need `transitivity`. They are the next Italian
batch.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
