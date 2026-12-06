# Bashkir A2-B2 verb transitivity, 2026-12-05

Added `transitivity` to the remaining **26** Bashkir A2-B2 verbs.

| Transitivity | Entries |
| --- | ---: |
| transitive | 22 |
| ditransitive | 2 |
| intransitive | 2 |

The validator's `transitivity missing` count fell from 918 to **892**.
All **181** Bashkir A1-B2 verbs and verb idioms now carry the field.

## Decisions

- Most A2-B2 verbs are `transitive`: `тапшырыу`, `таратыу`, `һынау`,
  `үҫтереү`, `тормошҡа ашырыу`, `төҙәтеү`, `киңәйтеү`, `тәмәмләү`,
  `баҫтырыу`, `бурысҡа алыу`, `һаҡлап ҡалыу`, `нығытыу`, `анализлау`,
  `оҙата барыу`, `бәһәләү`, `яҡлау`, `үҙгәртеү`, `раҫлау`, `тиҙләтеү`,
  `бәйләү`, `берләштереү`.
- `хәбәр итеү` and `кәңәш итеү` are `ditransitive`.
- `хезмәттәшлек итеү` and `көрәшеү` are `intransitive`.

## Remaining

The validator count is now 892: Breton 193, Chuvash 161, Armenian 177,
Georgian 185 and Tatar 176.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
