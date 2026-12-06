# Armenian A1 verb transitivity, 2026-12-05

Added `transitivity` to all **147** Armenian A1 verbs.

| Transitivity | Entries |
| --- | ---: |
| transitive | 87 |
| intransitive | 41 |
| ditransitive | 8 |
| complex_transitive | 4 |
| copular | 3 |
| prepositional | 2 |
| ambitransitive | 2 |

The validator's `transitivity missing` count fell from 538 to **391**.

## Decisions

- Direct-object verbs are `transitive`: `գնել`, `վերցնել`, `ստանալ`,
  `դնել`, `պատրաստել`, `անել`, `օգտագործել`, `բացել`, `փակել`.
- Motion and state verbs are `intransitive`: `գնալ`, `գալ`, `քայլել`,
  `թռչել`, `ժամանել`, `հեռանալ`, `նստել`, `կանգնել`.
- Giving, saying, telling, showing, sending, teaching, advising and
  explaining verbs are `ditransitive`: `տալ`, `ասել`, `պատմել`,
  `ցույց տալ`, `ուղարկել`, `դասավանդել`, `խորհուրդ տալ`,
  `բացատրել`.
- `լինել`, `թվալ` and `դառնալ` are `copular`.
- Modal and catenative verbs are `complex_transitive`: `կարողանալ`,
  `կուզենայի`, `փորձել`, `որոշել`.
- `նայել` and `մասնակցել` are `prepositional`.
- `խաղալ` and `երգել` are `ambitransitive`.

## Remaining

Armenian still has 30 A2-B2 verb or idiom gaps. The rest of the validator
count is Georgian 185 and Tatar 176.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
