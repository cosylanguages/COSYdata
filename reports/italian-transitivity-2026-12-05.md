# Italian A1 verb transitivity, 2026-12-05

Added `transitivity` to all **178** Italian A1 verbs.

| Value | Entries |
| --- | ---: |
| `transitive` | 74 |
| `intransitive` | 63 |
| `ambitransitive` | 30 |
| `ditransitive` | 9 |
| `copular` | 2 |

The validator's `transitivity missing` count fell from 3,750 to **3,572**.

## Decisions

- `essere` and `chiamarsi` are `copular`.
- Verbs with both direct-object and objectless uses are `ambitransitive`,
  for example `aprire`, `chiudere`, `mangiare`, `bere`, `cambiare`,
  `passare`, `suonare`, `giocare`.
- Verbs with direct and indirect objects are `ditransitive`, for example
  `dare`, `dire`, `chiedere`, `insegnare`, `mostrare`, `consigliare`,
  `domandare`, `raccontare`, `mandare`.
- Reflexive/pronominal verbs such as `svegliarsi`, `alzarsi`, `fermarsi`,
  `perdersi`, `orientarsi`, `pettinarsi`, `incontrarsi`, `sedersi`,
  `sdraiarsi`, `spogliarsi`, `arrampicarsi` are `intransitive`.
- Fixed-object expressions such as `fare le valigie`, `fare il pendolare`,
  `far male`, `aver bisogno`, `avere bisogno` are `intransitive`.

## Remaining Italian units

Italian A2-B2 verbs and all Italian verb idioms still need the field.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
