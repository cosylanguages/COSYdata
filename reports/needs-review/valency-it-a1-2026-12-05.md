# Italian A1 valency — review items

Task: backfill `valency` for Italian A1 verbs.

Result: 85 entries changed, 0 added, 0 removed.

| Level | Entries changed | Entries with `valency` |
| --- | ---: | ---: |
| A1 | 85 | 85 |

The audit reports 0 invalid patterns or transitivity conflicts. Italian A1 has no
remaining entry whose transitivity needs `valency`.

## Conventions used

- Italian has no morphological case in this dataset, so no `governs_case` is recorded.
- Direct objects use `sth`, `sb` or `sb/sth`.
- Ditransitive verbs use `sth to sb` (`dire`, `dare`, `chiedere`, `insegnare`,
  `mostrare`, `consigliare`, `domandare`, `raccontare`, `mandare`).
- Copular verbs use `adj` or `sb/sth`; `chiamarsi` uses `sb` for the name predicate.
- Infinitive complements use `to-infinitive`; clauses use `that-clause` and
  `wh-clause`.

## Judgement calls

| Entry | Decision | Note |
| --- | --- | --- |
| `it:essere:verb` | `["adj", "sb/sth"]` | Predicative adjective or noun. |
| `it:chiamarsi:verb` | `copular`, `["sb"]` | Name predicate: `il bambino vuole chiamarsi Marco`. |
| `it:ascolta:verb` | `["sb/sth"]` | Imperative form of `ascoltare`; the entry is transitive. |
| `it:mandare-un-sms:verb` | `["sb"]` | The SMS is part of the headword; `sb` is the recipient. |
| `it:aiutare:verb` | `["sb"]` | `aiutare qualcuno`; the purpose clause is optional. |
| `it:chiedere:verb` | `["sth to sb"]` | `chiedere un'informazione a qualcuno`. |
| `it:domandare:verb` | `["sth to sb"]` | `domandare un'informazione a qualcuno`. |
| `it:consigliare:verb` | `["sth to sb"]` | `consigliare qualcosa a qualcuno`. |
| `it:significare:verb` | `["sth", "that-clause"]` | `significare qualcosa` / `significare che`. |

## Source

Entry definitions and examples in `vocabulary/it/a1/`. Pattern names are in
`shared/valency-patterns.json`. The audit is `npm run audit:valency`.
