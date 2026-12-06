# English A2 valency — review items

Task: backfill `valency` for English A2 lexical verbs and A2 verb idioms from the entry
definitions and examples.

Result: 382 entries changed, 0 added, 0 removed. 379 lexical verbs and 9 verb idioms
now carry `valency`. The 10 lexical verbs without it are intransitive and have no
selected complement.

Source of truth: `shared/valency-patterns.json`. New patterns added for this batch:

| Pattern | Example |
| --- | --- |
| `on sth` | `carry on`, `depend on`, `exist on`, `procrastinate on` |
| `from sth` | `escape from`, `recover from`, `resign from`, `suffer from` |
| `through sth` | `exhale through`, `inhale through` |
| `after sb/sth` | `look after` |
| `sb on sth` | `congratulate sb on sth` |
| `sb to sb` | `introduce sb to sb` |
| `sb/sth as sth` | `regard sb/sth as sth` |
| `sb with sth` | `provide sb with sth` |

## Transitivity corrections

These entries had a transitivity value that contradicted the definition or example:

| Entry | Old | New | Reason |
| --- | --- | --- | --- |
| `en:attend:verb` | `prepositional` | `transitive` | `attend a meeting` takes a direct object. |
| `en:brush-teeth:verb` | `intransitive` | `transitive` | `brush your teeth` takes a direct object. |
| `en:escape:verb` | `intransitive` | `ambitransitive` | Both `escape the fire` and `escape from prison` are recorded. |
| `en:perform:verb` | `intransitive` | `ambitransitive` | `perform a play` and `perform on stage` are both possible. |
| `en:rehearse:verb` | `intransitive` | `ambitransitive` | `rehearse a play` and `rehearse for a concert` are both possible. |
| `en:rush:verb` | `intransitive` | `ambitransitive` | `rush your meal` is transitive; `rush` alone is intransitive. |
| `en:survive:verb` | `intransitive` | `ambitransitive` | `survive an accident` is transitive. |
| `en:congratulate:verb` | `ditransitive` | `transitive` | `congratulate sb on sth` is a person plus a prepositional complement, not two objects. |
| `en:introduce:verb` | `ditransitive` | `transitive` | `introduce sb to sb` is a person plus a prepositional complement. |
| `en:explain:verb` | `ditransitive` | `transitive` | `explain sth to sb`, not `explain sb sth`. |
| `en:provide:verb` | `ditransitive` | `transitive` | `provide sth` and `provide sb with sth`. |
| `en:assign:verb` | `complex_transitive` | `ditransitive` | `assign sb sth` and `assign sth to sb` are two-object frames. |

## Judgement calls

| Entry | Valency | Note |
| --- | --- | --- |
| `en:advance:verb` | `sth` | The example is intransitive; the transitive `advance technology` use is recorded. |
| `en:appear:verb` | `in a place`, `adj` | The example is a place; `appear tired` is the predicative use. |
| `en:blow:verb` | `sth` | The example is intransitive; `blow the candle` is the transitive use. |
| `en:budget:verb` | `sth` | The example is intransitive; `budget money` is the transitive use. |
| `en:burn:verb` | `sth` | The entry is ambitransitive; the transitive `burn paper` use is recorded. |
| `en:carry-on:verb` | `gerund` | `carry on working`; no direct object. |
| `en:cheat:verb` | `sb`, `on sth` | `cheat sb` and `cheat on an exam` are different frames. |
| `en:contract:verb` | `sb/sth` | `contract a company` and `contract a disease` are different senses. |
| `en:dream:verb` | `sth` | `dream a dream`; the usual intransitive `dream about` use is not recorded. |
| `en:expand:verb` | `sth` | The example is intransitive; `expand the business` is the transitive use. |
| `en:fail:verb` | `sth`, `to-infinitive` | `fail an exam` and `fail to do sth`. |
| `en:fight:verb` | `sb` | The definition is an argument with a person; the physical `fight a battle` sense is not recorded. |
| `en:gather:verb` | `sth` | `gather people` would be `sb`; the entry covers things. |
| `en:gossip:verb` | `about sb/sth` | The example is intransitive; `gossip about sb` is the recorded frame. |
| `en:keep-continue:verb` | `sth`, `gerund` | `keep sth` and `keep doing sth` are different frames. |
| `en:mind:verb` | `sth`, `gerund` | `mind the gap` and `mind doing sth`. |
| `en:pack-up:verb` | `sth` | `pack up your things`; the entry is ambitransitive. |
| `en:pass:verb` | `sb/sth` | `pass an exam` and `pass a person` are different senses. |
| `en:present:verb` | `sth`, `sth to sb` | The entry is ditransitive but the recipient frame is prepositional. |
| `en:serve:verb` | `sb`, `sth`, `sb sth` | `serve guests`, `serve breakfast`, `serve guests breakfast`. |
| `en:slow-down:verb` | `sth` | The example is intransitive; `slow down the car` is the transitive use. |
| `en:swell:verb` | `sth` | The example is intransitive; the transitive use is rare. |
| `en:turn-up:verb` | `sth` | `turn up the radio`; the `arrive` sense has no object. |
| `en:wave:verb` | `sth`, `to sb` | `wave goodbye` and `wave to sb`. |

## Source

Entry definitions and examples in `vocabulary/en/a2/`. Pattern names and allowed sets
are in `shared/valency-patterns.json`. The audit is `npm run audit:valency`.
