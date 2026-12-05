# Portuguese core verb transitivity, 2026-12-05

Added `transitivity` to all **329** Portuguese verbs at A1-B2.

| Level | Entries |
| --- | ---: |
| A1 | 146 |
| A2 | 131 |
| B1 | 26 |
| B2 | 26 |
| **Total** | **329** |

## Values

| Value | Entries |
| --- | ---: |
| `transitive` | 169 |
| `ambitransitive` | 68 |
| `intransitive` | 65 |
| `ditransitive` | 23 |
| `copular` | 4 |

The validator's `transitivity missing` count fell from 5,582 to **5,253**.

## Decisions

- `ser`, `estar`, `parecer` and `tornar-se` are `copular`.
- Verbs with both direct-object and objectless uses are `ambitransitive`,
  for example `abrir`, `comer`, `mudar`, `jogar`, `subir`, `descer`,
  `melhorar`, `aumentar`.
- Verbs with direct and indirect objects are `ditransitive`, for example
  `dar`, `dizer`, `enviar`, `explicar`, `mostrar`, `pedir`, `perguntar`,
  `devolver`, `entregar`, `oferecer`, `emprestar`, `prometer`, `comunicar`.
- Experiencer verbs such as `gostar`, `doer`, `desgostar` and `gostaria`
  are `intransitive`.
- Reflexive/pronominal verbs such as `deitar-se`, `levantar-se`,
  `hospedar-se`, `duchar-se`, `matricular-se`, `inscrever-se`,
  `candidatar-se`, `desculpar-se`, `calar-se` are `intransitive`.
- `ficar` is `intransitive` in its location sense; the copular use is
  covered separately by `tornar-se`.

## Remaining Portuguese verbs

Portuguese C1 and C2 verbs still have no `transitivity` (81 entries). The
validator requires the field only at A1-B2, so this is outside the current
gate.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
