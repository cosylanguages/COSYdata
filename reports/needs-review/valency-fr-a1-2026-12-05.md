# French A1 valency — review items

Task: backfill `valency` for French A1 verbs.

Result: 78 entries changed, 0 added, 0 removed.

| Level | Entries changed | Entries with `valency` |
| --- | ---: | ---: |
| A1 | 78 | 78 |

The audit reports 0 invalid patterns or transitivity conflicts. French A1 has no
remaining entry whose transitivity needs `valency`.

## Conventions used

- French has no morphological case in this dataset, so no `governs_case` is recorded.
- Direct objects use `sth`, `sb` or `sb/sth`.
- Ditransitive verbs use `sb sth` (`donner`, `dire`, `demander`, `enseigner`,
  `montrer`, `raconter`).
- Copular verbs use `adj` or `sb/sth`; `s'appeler` uses `sb` for the name predicate.
- `apprécier` uses `gerund` for `apprécier de faire quelque chose`.
- Infinitive complements use `to-infinitive`; clauses use `that-clause` and
  `wh-clause`.

## Judgement calls

| Entry | Decision | Note |
| --- | --- | --- |
| `fr:etre:verb` | `["adj", "sb/sth"]` | Predicative adjective or noun. |
| `fr:s-appeler:verb` | `copular`, `["sb"]` | Name predicate: `elle s'appelle Julie`. |
| `fr:apprecier:verb` | `["sth", "gerund"]` | `apprécier de travailler à domicile`. |
| `fr:vouloir-dire:verb` | `["sth"]` | The subject is the thing that means something. |
| `fr:envoyer-un-sms:verb` | `["sb"]` | The SMS is part of the headword; `sb` is the recipient. |
| `fr:projeter:verb` | `["sth", "to-infinitive"]` | `projeter de partir`. |
| `fr:aimer-bien:verb` | `["sb/sth", "to-infinitive"]` | `aimer bien lire`. |
| `fr:inviter:verb` | `["sb"]` | `inviter quelqu'un`; the purpose clause is optional. |

## Source

Entry definitions and examples in `vocabulary/fr/a1/`. Pattern names are in
`shared/valency-patterns.json`. The audit is `npm run audit:valency`.
