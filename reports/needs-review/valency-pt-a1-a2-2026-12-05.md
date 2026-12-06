# Portuguese A1-A2 valency — review items

Task: backfill `valency` for Portuguese A1 and A2 verbs and verb idioms.

Result: 160 entries changed, 0 added, 0 removed.

| Level | Entries changed | Entries with `valency` |
| --- | ---: | ---: |
| A1 | 77 | 77 |
| A2 | 83 | 83 |

The audit reports 0 invalid patterns or transitivity conflicts. Portuguese A1-A2 has
no remaining entry whose transitivity needs `valency`.

## Transitivity correction (1)

| Entry | Old | New | Reason |
| --- | --- | --- | --- |
| `pt:assistir:verb` | `transitive` | `prepositional` | `assistir a um filme` selects the preposition `a`. |

## Conventions used

- Portuguese has no morphological case in this dataset, so no `governs_case` is recorded.
- Direct objects use `sth`, `sb` or `sb/sth`.
- Ditransitive verbs use `sth to sb`; `apresentar` uses `sb sb` for two person objects.
- Copular verbs use `adj` or `sb/sth`; `estar` also uses `in a place`.
- Infinitive complements use `to-infinitive`; clauses use `that-clause` and
  `if-clause`.

## Judgement calls

| Entry | Decision | Note |
| --- | --- | --- |
| `pt:estar:verb` | `["adj", "in a place"]` | State or location. |
| `pt:ser:verb` | `["adj", "sb/sth"]` | Permanent identity or state. |
| `pt:apresentar:verb` | `["sb sb"]` | `apresentar uma pessoa a outra`; added `sb sb` to Portuguese. |
| `pt:agradecer:verb` | `["sth to sb"]` | `agradecer algo a alguém`. |
| `pt:dever:verb` | `["sth to sb", "to-infinitive"]` | `dever dinheiro a alguém` / `dever estudar`. |
| `pt:parecer:verb` | `["adj", "that-clause"]` | `parecer difícil` / `parece que`. |
| `pt:esperar:verb` | `["sb/sth", "to-infinitive"]` | `esperar alguém` / `esperar fazer`. |
| `pt:lembrar:verb` | `["sth"]` | The entry is the non-reflexive `lembrar`; the example uses `lembrar-se`. |
| `pt:verificar:verb` | `["sth", "if-clause"]` | `verificar algo` / `verificar se`. |
| `pt:dar-uma-m-o:idiom` | `["sb"]` | `dar uma mão a alguém`; the recipient is the object in this model. |

## Source

Entry definitions and examples in `vocabulary/pt/a1/` and `vocabulary/pt/a2/`.
Pattern names are in `shared/valency-patterns.json`. The audit is
`npm run audit:valency`.
