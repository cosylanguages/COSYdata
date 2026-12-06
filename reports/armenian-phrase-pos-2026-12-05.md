# Armenian phrase part of speech, 2026-12-05

Added `pos` to all **47** Armenian entries with `form: phrase` that lacked it.

| Part of speech | Entries |
| --- | ---: |
| noun | 35 |
| verb | 10 |
| interjection | 1 |
| adjective | 1 |

The validator's `pos missing` count fell from 234 to **187**.

## Decisions

- Most B2-C1 units are noun phrases and use `noun`: `բաց կրթություն`,
  `մամուլի ազատություն`, `կլիմայի փոփոխություն`,
  `շրջանաձեւ տնտեսություն`.
- A1 verb phrases use `verb`: `անկողին գնալ`, `բաց թողնել`,
  `կարիք ունենալ`, `պետք է`, `վեր կենալ`.
- `բարի լույս` uses `interjection`.
- `սթրեսի մեջ` uses `adjective`.

## Remaining POS gaps

| Language | Entries |
| --- | ---: |
| Greek | 42 |
| Georgian | 36 |
| Bashkir | 22 |
| Breton | 21 |
| Tatar | 20 |
| German | 18 |
| Portuguese | 13 |
| Spanish | 11 |
| Chuvash | 1 |

English has 3 non-phrase entries left.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
