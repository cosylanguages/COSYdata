# Breton A1 verb transitivity, 2026-12-05

Added `transitivity` to all **161** Breton A1 verbs.

| Transitivity | Entries |
| --- | ---: |
| transitive | 78 |
| intransitive | 40 |
| prepositional | 16 |
| ditransitive | 11 |
| complex_transitive | 7 |
| copular | 4 |
| ambitransitive | 3 |
| impersonal | 2 |

The validator's `transitivity missing` count fell from 892 to **731**.

## Decisions

- Direct-object verbs are `transitive`: `skrivañ`, `lenn`, `prenañ`,
  `gwerzhañ`, `kemer`, `implijout`, `digeriñ`, `serriñ`.
- Motion and state verbs are `intransitive`: `kouezhañ`, `mont`, `dont`,
  `bale`, `nijout`, `kousket`, `azezañ`, `sevel`.
- Verbs that govern a preposition are `prepositional`: `selaou`,
  `arvestiñ`, `sellet`, `sellout`, `komz`, `kaozeal`, `respont`,
  `kregiñ`, `echuiñ`.
- Giving, telling, showing, teaching, asking, sending and recommending
  verbs are `ditransitive`: `reiñ`, `lavarout`, `kontañ`, `diskouez`,
  `kelenn`, `goulenn`, `kas`, `displegañ`, `dleout`, `erbediñ`.
- `bezañ`, `hañvalout`, `dont da vezañ` and `bezañ da` are `copular`.
- Modal and catenative verbs are `complex_transitive`: `klask`,
  `kenderc'hel`, `divizout`, `gellet paeañ`, `gallout`, `rankout`,
  `gellout`.
- `fellout` and `ezhomm` are `impersonal`.
- `c'hoari`, `gortoz` and `kanañ` are `ambitransitive`.

## Remaining

Breton still has 32 A2-B2 verb or idiom gaps. The rest of the validator
count is Chuvash, Armenian, Georgian and Tatar.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
