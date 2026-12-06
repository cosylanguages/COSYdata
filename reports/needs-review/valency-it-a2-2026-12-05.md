# Italian A2 valency — review items

Task: backfill `valency` for Italian A2 verbs and verb idioms.

Result: 111 entries changed, 0 added, 0 removed.

| Level | Entries changed | Entries with `valency` |
| --- | ---: | ---: |
| A2 | 111 | 111 |

Italian now has 196 entries with `valency` across A1-A2. The audit reports 0 invalid
patterns or transitivity conflicts.

## Transitivity corrections (2)

| Entry | Old | New | Reason |
| --- | --- | --- | --- |
| `it:essere-al-verde:idiom` | `copular` | `prepositional` | Fixed phrase `essere al verde`. |
| `it:essere-al-settimo-cielo:idiom` | `copular` | `prepositional` | Fixed phrase `essere al settimo cielo`. |

## Conventions used

- Italian has no morphological case in this dataset, so no `governs_case` is recorded.
- Direct objects use `sth`, `sb` or `sb/sth`.
- Ditransitive verbs use `sth to sb` for the natural Italian order (`offrire qualcosa
  a qualcuno`); `presentare` uses `sb sb` for two person objects.
- Copular verbs use `adj` or `sb/sth`; `sembrare` uses `adj`.
- Infinitive complements use `to-infinitive`; clauses use `that-clause` and
  `wh-clause`.

## Judgement calls

| Entry | Decision | Note |
| --- | --- | --- |
| `it:riferire:verb` | `["sth to sb"]` | `riferire qualcosa al capo`. |
| `it:delegare:verb` | `["sth to sb"]` | `delegare un compito a qualcuno`. |
| `it:addebitare:verb` | `["sth to sb"]` | `addebitare una commissione a qualcuno`. |
| `it:dovere:verb` | `["sth to sb"]` | `dovere soldi alla banca`. |
| `it:fornire:verb` | `["sth to sb"]` | `fornire i libri agli studenti`. |
| `it:spiegare:verb` | `["sth to sb"]` | `spiegare la regola alla classe`. |
| `it:permettere:verb` | `["sth to sb"]` | `permettere qualcosa a qualcuno`. |
| `it:proibire:verb` | `["sth to sb"]` | `proibire qualcosa a qualcuno`. |
| `it:promettere:verb` | `["sth to sb", "that-clause"]` | `promettere qualcosa a qualcuno` / `promettere che`. |
| `it:presentare:verb` | `["sb sb"]` | `presentare una persona a un'altra`; added `sb sb` to Italian. |
| `it:prestare:verb` | `["sth to sb"]` | `prestare qualcosa a qualcuno`. |
| `it:proporre:verb` | `["sth to sb", "to-infinitive"]` | `proporre qualcosa a qualcuno` / `proporre di uscire`. |
| `it:inviare:verb` | `["sth to sb"]` | `inviare un documento a qualcuno`. |
| `it:essere-vestito-di-tutto-punto:idiom` | `copular`, `["adj"]` | Adjectival state of being dressed up. |
| `it:essere-alla-mano:idiom` | `copular`, `["adj"]` | Adjectival state: approachable. |
| `it:essere-una-buona-forchetta:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:essere-acqua-e-sapone:idiom` | `copular`, `["adj"]` | Adjectival state: natural, unaffected. |
| `it:essere-un-pezzo-di-pane:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:essere-un-libro-aperto:idiom` | `copular`, `["sb/sth"]` | Noun predicate. |
| `it:dare-per-scontato:idiom` | `["sth", "that-clause"]` | `dare per scontato qualcosa` / `che`. |

## Source

Entry definitions and examples in `vocabulary/it/a2/`. Pattern names are in
`shared/valency-patterns.json`. The audit is `npm run audit:valency`.
