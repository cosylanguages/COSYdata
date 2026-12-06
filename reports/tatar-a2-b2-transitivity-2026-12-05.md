# Tatar A2-B2 verb transitivity, 2026-12-05

Added `transitivity` to the remaining **25** Tatar A2-B2 verbs and verb
idioms.

| Transitivity | Entries |
| --- | ---: |
| transitive | 20 |
| intransitive | 3 |
| ditransitive | 2 |

The validator's `transitivity missing` count fell from 25 to **0**.
All **176** Tatar A1-B2 verbs and verb idioms now carry the field.

## Decisions

- Most A2-B2 verbs are `transitive`: `тапшыру`, `тарату`, `сынау`,
  `үстерү`, `тормышка ашыру`, `киңәйтү`, `бастыру`, `бурычка алу`,
  `саклап калу`, `ныгыту`, `анализлау`, `озата бару`, `бәяләү`,
  `яклау`, `раслау`, `тизләтү`, `бикләү`, `берләштерү`.
- `хәбәр итү` and `кәңәш итү` are `ditransitive`.
- `хезмәттәшлек итү`, `көрәшү` and `баш вату` are `intransitive`.
- `чебеннән фил ясау` is `transitive`.

## Result

`transitivity missing` is now **0** across all 14 languages and all
A1-B2 verb and verb-idiom units.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
