# Breton A2-B2 verb transitivity, 2026-12-05

Added `transitivity` to the remaining **32** Breton A2-B2 verbs.

| Transitivity | Entries |
| --- | ---: |
| transitive | 24 |
| ditransitive | 3 |
| prepositional | 3 |
| intransitive | 2 |

The validator's `transitivity missing` count fell from 731 to **699**.
All **193** Breton A1-B2 verbs and verb idioms now carry the field.

## Decisions

- Most A2-B2 verbs are `transitive`: `skignañ`, `amprouiñ`, `frammañ`,
  `diorren`, `lakaat e pleustr`, `reizhañ`, `astenn`, `peurechuiñ`,
  `embann`, `amprestañ`, `gwareziñ`, `kreñvaat`, `dielfennañ`,
  `ambroug`, `barnañ`, `dizoleiñ`, `harpañ`, `kemmañ`, `kadarnaat`,
  `trec'hiñ`, `dizaleañ`, `prennañ`, `kenstrollañ`.
- `treuzkas`, `kemennet` and `kuzuliañ` are `ditransitive`.
- `ensellet`, `kemperzhiañ` and `stourm` are `prepositional`.
- `morañ` and `kenlabourat` are `intransitive`.

## Remaining

The validator count is now 699: Chuvash 161, Armenian 177, Georgian 185
and Tatar 176.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
