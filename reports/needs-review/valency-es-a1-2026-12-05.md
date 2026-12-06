# Spanish A1 valency — review items

Task: backfill `valency` and `governs_case` for Spanish A1 verbs and verb idioms.

Result: 82 entries changed, 0 added, 0 removed.

| Level | Entries changed | Entries with `valency` |
| --- | ---: | ---: |
| A1 | 82 | 82 |

The audit reports 0 invalid patterns or transitivity conflicts. Spanish A1 has no
remaining entry whose transitivity needs `valency`.

## Conventions used

- `governs_case: "accusative"` for a direct object, including the personal `a`
  (`ver a un amigo`, `llamar a alguien`).
- `governs_case: ["accusative", "dative"]` for a ditransitive verb: the thing is the
  direct object and the recipient is the indirect object.
- `sb sth` for a thing plus a recipient; `sb sb` for two person objects (`presentar`).
- Copular verbs have no `governs_case`. `estar` uses `["adj", "in a place"]`; `ser`
  uses `["adj", "sb/sth"]`; `parecer` and `hacerse` use `["adj"]`.
- No Spanish A1 entry needed a prepositional frame in this batch, so no `governs_case`
  is recorded for a preposition.

## Judgement calls

| Entry | Decision | Note |
| --- | --- | --- |
| `es:estar:verb` | `["adj", "in a place"]` | Locative complement is core for `estar`; `in a place` was added to the copular set in the audit. |
| `es:hacerse:verb` | `["adj"]` | `se hizo muy popular`. |
| `es:parecer:verb` | `["adj"]` | `parece preocupado`. |
| `es:ser:verb` | `["adj", "sb/sth"]` | Predicative adjective or noun. |
| `es:presentar:verb` | `["sb sb"]` | `presentar a una persona a otra`; added `sb sb` to the Spanish allowed set. |
| `es:agradecer:verb` | `["sb sth"]` | `agradecer algo a alguien`. |
| `es:deber:verb` | `["sb sth"]` | `deber dinero a alguien`. |
| `es:pagar:verb` | `["sb sth"]` | `pagar algo a alguien`. |
| `es:preguntar:verb` | `["sb sth"]` | `preguntar algo a alguien`. |
| `es:hacer-la-maleta:verb` | `["sth"]` | The headword incorporates the object; the pattern records the transitive frame. |
| `es:sentir:verb` | `["sth"]` | The entry is transitive; the example uses reflexive `sentirse`, which is a separate construction. |
| `es:esperar:verb` | `["sth", "sb", "to-infinitive", "that-clause"]` | `esperar algo`, `esperar a alguien`, `esperar hacer`, `esperar que`. |
| `es:saber:verb` | `["sth", "that-clause", "wh-clause", "to-infinitive"]` | `saber la respuesta`, `saber que`, `saber cómo`, `saber hacer`. |

## Source

Entry definitions and examples in `vocabulary/es/a1/`. Pattern names are in
`shared/valency-patterns.json`. The audit is `npm run audit:valency`.
