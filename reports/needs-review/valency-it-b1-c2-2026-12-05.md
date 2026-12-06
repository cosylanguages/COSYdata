# Italian B1-C2 valency — review items

Task: complete the Italian valency backfill for B1, B2, C1 and C2 verbs and
verb idioms.

Result: 167 entries changed, 0 added, 0 removed.

| Level | Entries changed | Entries with `valency` |
| --- | ---: | ---: |
| B1 | 76 | 76 |
| B2 | 22 | 22 |
| C1 | 15 | 15 |
| C2 | 54 | 54 |

Italian now has 363 entries with `valency` across A1-C2. The audit reports 0 invalid
patterns or transitivity conflicts and no Italian entry whose transitivity needs
`valency`.

## Transitivity corrections (20)

### B1 (4)

- `lasciare a desiderare` became `intransitive`: fixed expression with no external
  object.
- Three copular idioms with a fixed prepositional phrase became `prepositional`:
  `essere in una botte di ferro`, `essere in anticipo`, `essere in forma`.

### B2 (11)

- Seven fixed idioms with no external object became `intransitive`: `spaccare il
  capello in quattro`, `trovare un ago nel pagliaio`, `mettere i punti sulle i`,
  `dare pane al pane e vino al vino`, `avere il coltello dalla parte del manico`,
  `mettere a nudo la verità`, `tirare acqua al proprio mulino`.
- Four copular idioms with a fixed prepositional phrase became `prepositional`:
  `essere una spada in qualcosa`, `essere nel pallone`, `essere a un bivio`,
  `essere in alto mare`.

### C1 (3)

Three copular idioms with a fixed prepositional phrase became `prepositional`:
`essere sul filo del rasoio`, `essere in balia delle onde`, `essere in rotta di
collisione`.

### C2 (2)

Two copular idioms with a fixed prepositional phrase became `prepositional`:
`essere in balia del fato avverso`, `essere in rotta di collisione ideologica`.

## Conventions used

- Italian has no morphological case in this dataset, so no `governs_case` is recorded.
- Direct objects use `sth`, `sb` or `sb/sth`.
- Ditransitive verbs use `sth to sb`; `presentare` uses `sb sb` for two person objects.
- Copular verbs use `adj` or `sb/sth`; noun predicates use `sb/sth`.
- Infinitive complements use `to-infinitive`; clauses use `that-clause` and
  `wh-clause`.

## Judgement calls

| Entry | Decision | Note |
| --- | ---: | --- |
| `it:suggerire:verb` | `["sth to sb", "to-infinitive"]` | `suggerire qualcosa a qualcuno` / `suggerire di fare`. |
| `it:impedire:verb` | `["sth to sb"]` | `impedire qualcosa a qualcuno`. |
| `it:avvertire:verb` | `["sth to sb"]` | `avvertire qualcuno di qualcosa` is treated as a `to` complement in this model. |
| `it:perdonare:verb` | `["sth to sb"]` | `perdonare qualcosa a qualcuno`. |
| `it:donare:verb` | `["sth to sb"]` | `donare qualcosa a qualcuno`. |
| `it:obbligare:verb` | `["sb", "to-infinitive"]` | `obbligare qualcuno a fare`. |
| `it:ruotare-attorno-a:verb` | `["around sb/sth"]` | Added `around sb/sth` to Italian. |
| `it:sorvolare-su:verb` | `["on sth"]` | `sorvolare su qualcosa`. |
| `it:essere-una-mosca-bianca:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:essere-un-gigante-dai-piedi-dargilla:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:essere-un-cavallo-di-battaglia:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:essere-una-spada-di-damocle-incombente:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:essere-un-libro-stampato:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:essere-una-goccia-nel-mare:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:essere-un-fumo-negli-occhi:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:essere-un-libro-aperto-per-tutti:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:essere-un-ago-della-bilancia:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:essere-una-spada-di-damocle-sulla-democrazia:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:essere-il-cavallo-di-battaglia-dellesegesi:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:rendere-pan-per-focaccia:idiom` | `["sb"]` | The person repaid is the object. |
| `it:sostenere-che:verb` | `["that-clause"]` | Stored in `vocabulary/it/b2/actions.json` with `level: B1`; treated as B1. |

## Source

Entry definitions and examples in `vocabulary/it/b1/`, `vocabulary/it/b2/`,
`vocabulary/it/c1/` and `vocabulary/it/c2/`. Pattern names are in
`shared/valency-patterns.json`. The audit is `npm run audit:valency`.
