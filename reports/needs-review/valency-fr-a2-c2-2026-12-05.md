# French A2-C2 valency — review items

Task: complete the French valency backfill for A2, B1, B2, C1 and C2 verbs and
verb idioms.

Result: 273 entries changed, 0 added, 0 removed.

| Level | Entries changed | Entries with `valency` |
| --- | ---: | ---: |
| A2 | 123 | 123 |
| B1 | 35 | 35 |
| B2 | 38 | 38 |
| C1 | 13 | 13 |
| C2 | 64 | 64 |

French now has 351 entries with `valency` across A1-C2. The audit reports 0 invalid
patterns or transitivity conflicts and no French entry whose transitivity needs
`valency`.

## Transitivity corrections (18)

### A2 (3)

| Entry | Old | New | Reason |
| --- | --- | --- | --- |
| `fr:rapporter:verb` | `transitive` | `complex_transitive` | `rapporter quelque chose à quelqu'un` has a direct object plus a `to` complement. |
| `fr:tre-dans-le-mme-bateau:idiom` | `copular` | `prepositional` | Fixed phrase `être dans le même bateau`. |
| `fr:tre-aux-anges:idiom` | `copular` | `prepositional` | Fixed phrase `être aux anges`. |

### B1 (4)

Four copular idioms with a fixed prepositional phrase became `prepositional`:
`être sur son petit nuage`, `être dans les vapes`, `être dans de beaux draps`,
`être dans le pétrin`.

### B2 (7)

- Four fixed idioms with no object became `intransitive`: `mettre la charrue avant
  les bœufs`, `tirer les marrons du feu`, `jeter le manche après la cognée`,
  `fumer le calumet de la paix`.
- Three copular idioms with a fixed prepositional phrase became `prepositional`:
  `être au pied du mur`, `être dans les petits papiers de`, `être de mèche`.

### C1 (2)

Two copular idioms with a fixed prepositional phrase became `prepositional`:
`être à cheval sur les principes`, `être au comble de la joie`.

### C2 (2)

Two copular idioms with a fixed prepositional phrase became `prepositional`:
`être au four et au moulin`, `être comme un poisson dans l'eau`.

## Conventions used

- French has no morphological case in this dataset, so no `governs_case` is recorded.
- Direct objects use `sth`, `sb` or `sb/sth`.
- Ditransitive verbs use `sth to sb` for the natural French order (`donner quelque
  chose à quelqu'un`); `présenter` uses `sb sb` for two person objects.
- Copular verbs use `adj` or `sb/sth`; `s'appeler` uses `sb`.
- Infinitive complements use `to-infinitive`; clauses use `that-clause` and
  `wh-clause`.
- `apprécier` uses `gerund`.

## Judgement calls

| Entry | Decision | Note |
| --- | --- | --- |
| `fr:rapporter:verb` | `["sth to sb"]` | Direct object plus recipient; changed to `complex_transitive`. |
| `fr:soutenir-que:verb` | `["that-clause"]` | The unit is a clause-taking verb. |
| `fr:mettre-la-charrue-avant-les-bufs:idiom` | `intransitive` | Fixed expression with no object. |
| `fr:tirer-les-marrons-du-feu:idiom` | `intransitive` | Fixed expression with no object. |
| `fr:jeter-le-manche-aprs-la-cogne:idiom` | `intransitive` | Fixed expression with no object. |
| `fr:fumer-le-calumet-de-la-paix:idiom` | `intransitive` | Fixed expression with no object. |
| `fr:tre-ct-de-la-plaque:idiom` | `copular`, `["adj"]` | Adjectival state: `être à côté de la plaque`. |
| `fr:tre-au-bout-du-rouleau:idiom` | `copular`, `["adj"]` | Adjectival state of exhaustion. |
| `fr:rester-de-marbre:idiom` | `copular`, `["adj"]` | Adjectival state of impassivity. |
| `fr:tre-le-dindon-de-la-farce:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `fr:rester-lettre-morte:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `fr:en-rester-comme-deux-ronds-de-flan:idiom` | `copular`, `["adj"]` | Adjectival state of astonishment. |
| `fr:devenir-la-lanterne-rouge:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `fr:tre-n-coiff:idiom` | `copular`, `["adj"]` | Adjectival state: `né coiffé`. |
| `fr:obliger:verb` | `["sb", "to-infinitive"]` | `obliger quelqu'un à faire quelque chose`. |

## Source

Entry definitions and examples in `vocabulary/fr/a2/`, `vocabulary/fr/b1/`,
`vocabulary/fr/b2/`, `vocabulary/fr/c1/` and `vocabulary/fr/c2/`. Pattern names are in
`shared/valency-patterns.json`. The audit is `npm run audit:valency`.
