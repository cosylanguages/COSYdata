# English B1 valency — review items

Task: backfill `valency` for English B1 lexical verbs and B1 verb idioms from the entry
definitions and examples.

Result: 402 entries changed, 0 added, 0 removed. 392 lexical verbs and 10 verb idioms
were updated. 390 lexical verbs and 10 verb idioms now carry `valency`. The 17 lexical
verbs without it are intransitive or ambitransitive and have no selected complement. All
26 B1 phrasal verbs already carried `valency`.

Source of truth: `shared/valency-patterns.json`. New patterns added for this batch:

| Pattern | Example |
| --- | --- |
| `of sth` | `accuse sb of sth`, `drop out of sth` |
| `over sth` | `get over sth` |
| `into sb/sth` | `run into sb/sth` |
| `after sb` | `take after sb` |
| `without sth` | `do without sth`, `go without sth` |
| `against sth` | `struggle against sth` |
| `between sth` | `fluctuate between sth` |
| `for sb` | `cover for sb` |
| `sb about sth` | `inform sb about sth` |
| `sb from gerund` | `prohibit sb from doing sth` |
| `sb that-clause` | `assure sb that ...` |
| `sb of sth` | `accuse sb of sth` |

## Transitivity corrections

These entries had a transitivity value that contradicted the definition or example:

| Entry | Old | New | Reason |
| --- | --- | --- | --- |
| `en:bond:verb` | `transitive` | `prepositional` | The recorded sense is `bond with sb`. |
| `en:communicate:verb` | `transitive` | `ambitransitive` | Both `communicate information` and `communicate with sb` are recorded. |
| `en:cooperate:verb` | `transitive` | `prepositional` | The recorded frame is `cooperate with sb`. |
| `en:diet:verb` | `transitive` | `intransitive` | The example is intransitive (`choose to diet`). |
| `en:elaborate:verb` | `transitive` | `prepositional` | The example is `elaborate on sth`. |
| `en:enroll:verb` | `transitive` | `intransitive` | The example is `enroll in a course`. |
| `en:glance:verb` | `transitive` | `prepositional` | The example is `glance at sth`. |
| `en:lead:verb` | `transitive` | `prepositional` | The recorded sense is `lead to sth`. |
| `en:qualify:verb` | `transitive` | `prepositional` | The example is `qualify for sth`. |
| `en:scream:verb` | `transitive` | `intransitive` | The example is intransitive (`made her scream`). |

## Judgement calls

| Entry | Valency | Note |
| --- | --- | --- |
| `en:accuse:verb` | `sb of sth` | Person plus prepositional complement; not a direct object alone. |
| `en:admit:verb` | `sth`, `that-clause`, `gerund` | `admit a mistake`, `admit that ...`, `admit doing sth`. |
| `en:advise:verb` | `sb`, `sb to do sth`, `that-clause` | Person, infinitival and finite complements. |
| `en:aim:verb` | `to-infinitive`, `at sth` | `aim to do sth` and `aim at sth`. |
| `en:announce:verb` | `sth`, `sth to sb`, `that-clause` | `announce sth`, `announce sth to sb`, `announce that ...`. |
| `en:assure:verb` | `sb`, `that-clause` | `assure sb`, `assure sb that ...`. |
| `en:authorize:verb` | `sth`, `sb to do sth` | `authorize sth`, `authorize sb to do sth`. |
| `en:call-name:verb` | `sb/sth`, `sb sth` | `call the dog Max` is an object plus a name. |
| `en:claim:verb` | `sth`, `that-clause`, `to-infinitive` | `claim sth`, `claim that ...`, `claim to do sth`. |
| `en:command:verb` | `sb`, `sb to do sth` | Person plus infinitival complement. |
| `en:consider:verb` | `sth`, `that-clause`, `gerund` | `consider sth`, `consider that ...`, `consider doing sth`. |
| `en:cover-takeover:verb` | `sb`, `for sb` | `cover sb` and `cover for sb` are both recorded. |
| `en:delegate:verb` | `sth`, `sth to sb` | `delegate tasks to team members`. |
| `en:deny:verb` | `sth`, `that-clause`, `gerund` | `deny sth`, `deny that ...`, `deny doing sth`. |
| `en:doubt:verb` | `sth`, `that-clause`, `wh-clause` | `doubt sth`, `doubt that ...`, `doubt whether ...`. |
| `en:enable:verb` | `sb/sth`, `sb to do sth` | `enable sth` and `enable sb to do sth`. |
| `en:get-used-to:verb` | `sth`, `gerund` | `get used to sth` and `get used to doing sth`. |
| `en:insist:verb` | `on sth`, `that-clause` | `insist on sth` and `insist that ...`. |
| `en:mean-intend:verb` | `sth`, `to-infinitive`, `that-clause` | `mean sth`, `mean to do sth`, `mean that ...`. |
| `en:prohibit:verb` | `sth`, `sb from gerund` | `prohibit sth` and `prohibit sb from doing sth`. |
| `en:recommend:verb` | `sth`, `sb sth`, `that-clause`, `gerund` | All four frames are recorded. |
| `en:refuse:verb` | `sth`, `to-infinitive` | `refuse sth` and `refuse to do sth`. |
| `en:remain:verb` | `adj`, `in a place` | `remain calm` and `remain in a place`. |
| `en:respond:verb` | `to sb/sth`, `that-clause` | `respond to sth` and `respond that ...`. |
| `en:struggle:verb` | `with sth`, `against sth` | Both prepositional frames are recorded. |
| `en:turn-into:verb` | `sth`, `sth into sth` | `turn sth into sth`; the example is passive. |
| `en:wear-out:verb` | `sb/sth` | `wear out shoes` and `wear sb out`. |

## Remaining B1 gaps

None for entries whose transitivity needs `valency`. The 102 intransitive B1 verb idioms
have no selected complement and no `valency` field. B1 phrasal verbs were already
complete.

## Source

Entry definitions and examples in `vocabulary/en/b1/`. Pattern names and allowed sets
are in `shared/valency-patterns.json`. The audit is `npm run audit:valency`.
