# Spanish A1 verb transitivity, 2026-12-05

Added `transitivity` to all **155** Spanish A1 verbs.

| Value | Entries |
| --- | ---: |
| `transitive` | 64 |
| `intransitive` | 39 |
| `ambitransitive` | 34 |
| `ditransitive` | 14 |
| `copular` | 4 |

The validator's `transitivity missing` count fell from 5,921 to **5,766**.

## Decisions

- `ser`, `estar`, `parecer` and `hacerse` are `copular`.
- Verbs with both direct-object and objectless uses are `ambitransitive`,
  for example `abrir`, `comer`, `cambiar`, `jugar`, `escribir`.
- Verbs with direct and indirect objects are `ditransitive`, for example
  `dar`, `decir`, `enviar`, `explicar`, `mostrar`, `pedir`, `preguntar`.
- Experiencer verbs such as `gustar`, `doler`, `disgustar` and `gustaría`
  are `intransitive`.
- Reflexive/pronominal verbs such as `acostarse`, `despertarse`,
  `levantarse`, `sentarse`, `quedarse`, `recuperarse` are `intransitive`.
- `hacer la maleta` is `transitive` because the fixed object is still a
  direct object.

## Remaining Spanish core verbs

Spanish A2-B2 verbs still need `transitivity`:

| Level | Missing |
| --- | ---: |
| A2 | 126 |
| B1 | 29 |
| B2 | 29 |

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
