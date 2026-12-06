# French phrase part of speech, 2026-12-05

Added `pos` to all **180** French entries with `form: phrase` that lacked it.

| Part of speech | Entries |
| --- | ---: |
| adverb | 61 |
| verb | 42 |
| interjection | 20 |
| sentence | 19 |
| noun | 16 |
| preposition | 9 |
| adjective | 8 |
| determiner | 3 |
| conjunction | 1 |
| pronoun | 1 |

The validator's `pos missing` count fell from 688 to **508**.

## Decisions

- Time, place and manner adverbials use `adverb`: `à la maison`,
  `au marché`, `en ville`, `de temps en temps`, `tout de suite`.
- Action phrases use `verb`: `aller à l'école`, `faire du ski`,
  `prendre une douche`, `tournez à droite`.
- Greetings, wishes and polite formulas use `interjection`: `à bientôt`,
  `bon voyage`, `bonne nuit`, `s'il vous plaît`, `de rien`.
- Questions and full clauses use `sentence`: `comment ça va`,
  `je ne comprends pas`, `c'est combien`, `ça dépend`.
- Noun phrases use `noun`: `camarade de classe`, `lettre de motivation`,
  `salle de bain`, `qualité de l'air`.
- Prepositional phrases use `preposition`: `à cause de`,
  `au-dessus de`, `en face de`, `grâce à`, `sur le point de`.
- State phrases use `adjective`: `en danger`, `en panne`,
  `en sécurité`, `en voie de disparition`.
- Quantity phrases use `determiner`: `assez de`, `trop de`,
  `un peu de`; `quelque chose` is a `pronoun`; `pendant que` is a
  `conjunction`.

## Remaining POS gaps

| Language | Entries |
| --- | ---: |
| Russian | 177 |
| Italian | 97 |
| Armenian | 47 |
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
