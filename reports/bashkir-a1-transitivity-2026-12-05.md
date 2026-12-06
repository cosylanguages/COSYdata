# Bashkir A1 verb transitivity, 2026-12-05

Added `transitivity` to all **155** Bashkir A1 verbs.

| Transitivity | Entries |
| --- | ---: |
| transitive | 91 |
| intransitive | 42 |
| ambitransitive | 8 |
| copular | 7 |
| ditransitive | 5 |
| complex_transitive | 2 |

The validator's `transitivity missing` count fell from 1,073 to **918**.

## Decisions

- Motion verbs are `intransitive`: `барыу`, `килеү`, `китеү`, `ҡайтыу`,
  `осоу`, `йөҙөү`, `йүгереү`, `төшөү`.
- Verbs with a direct object are `transitive`: `асыу`, `ябыу`, `алыу`,
  `һалыу`, `яҙыу`, `уҡыу`, `күреү`.
- Verbs that work with and without an object are `ambitransitive`:
  `башлау`, `уйнау`, `туҡтау`, `үтеү`, `һыныу`, `борou`, `йырлау`.
- `биреү`, `әйтеү`, `һөйләү`, `күрһәтеү` and `таныштырыу` are
  `ditransitive`.
- Stative predicates with `булыу` are `copular`: `булыу`, `тееш булыу`,
  `тиеш булыу`, `кәрәк булыу`, `бурыслы булыу`, `эйә булыу`,
  `ия булыу`.
- Modal ability constructions are `complex_transitive`: `ала алыу`,
  `булдырыу`.

## Remaining

Bashkir still has 26 A2-B2 verb or idiom gaps. The rest of the validator
count is Breton, Chuvash, Armenian, Georgian and Tatar.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
