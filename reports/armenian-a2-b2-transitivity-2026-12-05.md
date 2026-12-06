# Armenian A2-B2 verb transitivity, 2026-12-05

Added `transitivity` to the remaining **30** Armenian A2-B2 verbs and verb
idioms.

| Transitivity | Entries |
| --- | ---: |
| transitive | 23 |
| intransitive | 6 |
| ditransitive | 1 |

The validator's `transitivity missing` count fell from 391 to **361**.
All **177** Armenian A1-B2 verbs and verb idioms now carry the field.

## Decisions

- Most A2-B2 verbs are `transitive`: `փոխանցել`, `տարածել`,
  `փորձարկել`, `զարգացնել`, `իրականացնել`, `ուղղել`, `ընդլայնել`,
  `հրապարակել`, `փոխառել`, `պահպանել`, `ամրապնդել`, `վերլուծել`,
  `ուղեկցել`, `գնահատել`, `հայտնաբերել`, `պաշտպանել`, `հաստատել`,
  `արագացնել`, `միավորել`.
- `տեղեկացնել` is `ditransitive`.
- `քիթը կախել`, `գլխի ընկնել`, `համագործակցել`, `պայքարել`,
  `քիթը խոթել` and `գլուխ գովել` are `intransitive`.
- `ձեռք առնել`, `աչքով տալ` and `գլուխը սապնել` are `transitive`.

## Remaining

The validator count is now 361: Georgian 185 and Tatar 176.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
