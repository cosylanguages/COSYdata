# French idiom POS completion, 2026-12-05

Tagged all **96** remaining French idioms and proverbs without `pos`. French
idiom/proverb coverage is now **801 of 801**.

Overall `pos` missing fell from 2,439 to 2,343.

## Distribution

| POS | Entries |
| --- | ---: |
| `verb` | 761 |
| `sentence` | 27 |
| `adverb` | 7 |
| `noun` | 2 |
| `pronoun` | 2 |
| `adjective` | 1 |
| `determiner` | 1 |

## What was tagged

- `verb`: verbal idioms such as `s'en sortir`, `avoir la patate`,
  `mettre les voiles`, `se tenir à carreau`, `perdre patience`.
- `sentence`: full clauses and proverbs such as `la nuit tous les chats sont
  gris`, `pierre qui roule n'amasse pas mousse`, `les murs ont des oreilles`,
  `vouloir c'est pouvoir`, `après la pluie le beau temps`.
- `adverb`: fixed adverbial phrases such as `sans l'ombre d'un doute`,
  `au fur et à mesure`, `mot à mot`, `à peu près`, `du jour au lendemain`.
- `noun`: `coup de fil`, `coup de main`.
- `pronoun`: `n'importe quoi`, `n'importe qui`.
- `determiner`: `pas mal de`.
- `adjective`: the existing French adjective idiom remains unchanged.

## Judgement calls

- `pas mal de` is a quantifier, so `determiner` rather than `adverb`.
- `n'importe quoi` and `n'importe qui` are indefinite pronouns.
- `c'est le bouquet` and `l'exception qui confirme la règle` are `sentence`
  because they are used as complete comments.
- `être dans les vapes`, `être à côté de la plaque` and `être comme un poisson
  dans l'eau` are `verb` because the French unit is a verbal predicate with
  `être`.

## Remaining idiom POS

| Language | Missing | Total |
| --- | ---: | ---: |
| Italian (`it`) | 238 | 893 |
| Russian (`ru`) | 412 | 794 |
| **Total** | **650** | |

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
