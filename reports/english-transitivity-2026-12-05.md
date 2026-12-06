# English A1 verb transitivity, 2026-12-05

Added `transitivity` to all **225** English A1 verbs that lacked it.

| Value | Entries |
| --- | ---: |
| `transitive` | 90 |
| `ambitransitive` | 79 |
| `intransitive` | 40 |
| `ditransitive` | 10 |
| `complex_transitive` | 9 |
| `copular` | 7 |
| `prepositional` | 6 |
| `impersonal` | 2 |

After the batch, English A1 has **243** verbs with the field.

The validator's `transitivity missing` count fell from 2,829 to **2,604**.

## Decisions

- `be`, `is`, `are`, `was`, `were`, `am`, `been` are `copular`.
- `rain` and `snow` are `impersonal`.
- Modal auxiliaries `can`, `could`, `will`, `would`, `should`, `must` and
  the negative auxiliary `don't` are `complex_transitive`: they take a
  bare-infinitive complement rather than a noun object.
- `do`, `does`, `did` are `ambitransitive`; `have`, `has`, `had` are
  `transitive` for possession.
- Verbs with both direct-object and objectless uses are
  `ambitransitive`, for example `open`, `eat`, `run`, `drive`, `read`,
  `write`, `change`, `break`.
- Verbs with direct and indirect objects are `ditransitive`, for example
  `give`, `send`, `tell`, `ask`, `teach`, `show`, `lend`, `promise`,
  `forgive`, `share`.
- Phrasal/prepositional units such as `point at`, `agree with`,
  `disagree with`, `look at`, `care about`, `take care of` are
  `prepositional`.

## Remaining English units

English A2-B2 verbs and all English verb idioms still need the field.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
