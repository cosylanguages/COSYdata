# Spanish core verb transitivity, 2026-12-05

Added `transitivity` to all **339** Spanish verbs at A1-B2.

| Level | Entries |
| --- | ---: |
| A1 | 155 |
| A2 | 126 |
| B1 | 29 |
| B2 | 29 |
| **Total** | **339** |

## Values

| Value | Entries |
| --- | ---: |
| `transitive` | 181 |
| `intransitive` | 74 |
| `ambitransitive` | 57 |
| `ditransitive` | 23 |
| `copular` | 4 |

The validator's `transitivity missing` count fell from 5,921 to **5,582**.

## Decisions

- `ser`, `estar`, `parecer` and `hacerse` are `copular`.
- Verbs with both direct-object and objectless uses are `ambitransitive`,
  for example `abrir`, `comer`, `cambiar`, `jugar`, `escribir`, `subir`,
  `bajar`, `mejorar`, `aumentar`.
- Verbs with direct and indirect objects are `ditransitive`, for example
  `dar`, `decir`, `enviar`, `explicar`, `mostrar`, `pedir`, `preguntar`,
  `devolver`, `entregar`, `ofrecer`, `prestar`, `prometer`, `comunicar`.
- Experiencer verbs such as `gustar`, `doler`, `disgustar` and `gustaría`
  are `intransitive`.
- Reflexive/pronominal verbs such as `acostarse`, `despertarse`,
  `levantarse`, `sentarse`, `quedarse`, `recuperarse`, `graduarse`,
  `matricularse`, `inscribirse` are `intransitive`.
- Fixed-object expressions such as `hacer la maleta` are `transitive`
  because the object is still a direct object.

## Remaining Spanish verbs

Spanish C1 and C2 verbs still have no `transitivity` (81 entries). The
validator requires the field only at A1-B2, so this is outside the current
gate.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
