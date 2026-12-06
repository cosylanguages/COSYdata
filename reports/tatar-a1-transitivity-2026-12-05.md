# Tatar A1 verb transitivity, 2026-12-05

Added `transitivity` to all **151** Tatar A1 verbs.

| Transitivity | Entries |
| --- | ---: |
| transitive | 89 |
| intransitive | 41 |
| ambitransitive | 8 |
| copular | 6 |
| ditransitive | 6 |
| complex_transitive | 1 |

The validator's `transitivity missing` count fell from 176 to **25**.

## Decisions

- Direct-object verbs are `transitive`: `басу`, `алу`, `салу`,
  `эшләү`, `куллану`, `ачу`, `ябу`, `табу`.
- Motion and state verbs are `intransitive`: `бару`, `килү`, `китү`,
  `кайту`, `очu`, `йоклау`, `утыру`, `тору`.
- Verbs that work with and without an object are `ambitransitive`:
  `ойнау`, `башлау`, `бору`, `уйнау`, `туктау`, `үтү`, `сыну`,
  `җырлау`.
- Giving, showing, saying, telling and teaching verbs are
  `ditransitive`: `бирү`, `күрсәтү`, `әйтү`, `сөйләү`, `укыту`,
  `таныштыру`.
- `булу`, `ия булу`, `кирәк булу`, `бурычлы булу`, `тиеш булу` and
  `кирәкү` are `copular`.
- `булдыру` is `complex_transitive`.

## Remaining

Tatar still has 25 A2-B2 verb or idiom gaps. They are the last
transitivity gaps in the dictionary.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
