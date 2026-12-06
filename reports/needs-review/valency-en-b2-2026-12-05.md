# English B2 valency — review items

Task: backfill `valency` for English B2 lexical verbs and B2 verb idioms from the entry
definitions and examples.

Result: 271 entries changed, 0 added, 0 removed. 255 lexical verbs and 16 verb idioms
were updated. 257 lexical verbs and 16 verb idioms now carry `valency`. The 27 lexical
verbs without it are intransitive or ambitransitive and have no selected complement. All
B2 phrasal verbs already carried `valency`.

Source of truth: `shared/valency-patterns.json`. New patterns added for this batch:

| Pattern | Example |
| --- | --- |
| `about sth` | `inquire about sth`, `theorize about sth` |
| `on sb` | `dawn on sb` |
| `upon sb/sth` | `stumble upon sb/sth` |
| `against sb/sth` | `discriminate against sb/sth` |
| `sth to sth` | `ascribe sth to sth`, `attribute sth to sth` |
| `sth from sth` | `derive sth from sth` |
| `sth on sb` | `impose sth on sb` |
| `sth against sth` | `lean sth against sth` |

## Transitivity corrections

These entries had a transitivity value that contradicted the definition or example:

| Entry | Old | New | Reason |
| --- | --- | --- | --- |
| `en:assist:verb` | `ditransitive` | `transitive` | `assist sb` and `assist sb with sth` are not two objects. |
| `en:start-sudden:verb` | `transitive` | `intransitive` | The recorded sense is `start` in surprise; there is no object. |
| `en:derive:verb` | `ditransitive` | `complex_transitive` | `derive sth from sth` has a direct object plus a prepositional source. |
| `en:ascribe:verb` | `ditransitive` | `complex_transitive` | `ascribe sth to sth` has a direct object plus a prepositional target. |
| `en:attribute:verb` | `ditransitive` | `complex_transitive` | `attribute sth to sth` has a direct object plus a prepositional target. |

## Judgement calls

| Entry | Valency | Note |
| --- | --- | --- |
| `en:account-for:verb` | `for sth` | `account for sth`; not a direct object. |
| `en:align:verb` | `sth`, `with sth` | `align sth` and `align with sth`. |
| `en:appeal:verb` | `to sb` | The recorded sense is an appeal to a higher court. |
| `en:assist:verb` | `sb`, `sb with sth` | Person plus optional prepositional complement. |
| `en:attribute:verb` | `sth`, `sth to sth` | Thing plus prepositional target. |
| `en:consult:verb` | `sb`, `sth` | `consult an expert` and `consult a book`. |
| `en:derive:verb` | `sth`, `sth from sth` | Thing plus prepositional source. |
| `en:dictate:verb` | `sth`, `sb sth`, `that-clause` | `dictate sth`, `dictate sb sth`, `dictate that ...`. |
| `en:discriminate:verb` | `against sb/sth`, `between sth` | `discriminate against` and `discriminate between`. |
| `en:ensure:verb` | `sth`, `that-clause` | `ensure sth` and `ensure that ...`. |
| `en:impose:verb` | `sth`, `sth on sb` | Thing plus affected person. |
| `en:lean:verb` | `sth`, `sth against sth` | `lean sth against sth`; the intransitive use has no object. |
| `en:presume:verb` | `sth`, `that-clause`, `to-infinitive` | `presume sth`, `presume that ...`, `presume to do sth`. |
| `en:prompt:verb` | `sb`, `sb to do sth` | Person plus infinitival complement. |
| `en:propose:verb` | `sth`, `sth to sb`, `that-clause`, `gerund` | All four frames are recorded. |
| `en:redistribute:verb` | `sth`, `sth to sb` | Thing plus recipient. |
| `en:speculate:verb` | `about sth`, `that-clause` | `speculate about sth` and `speculate that ...`. |
| `en:sublet:verb` | `sth`, `sth to sb` | Thing plus recipient. |

## Remaining B2 gaps

None for entries whose transitivity needs `valency`. The intransitive B2 verb idioms
have no selected complement and no `valency` field. B2 phrasal verbs were already
complete.

## Source

Entry definitions and examples in `vocabulary/en/b2/`. Pattern names and allowed sets
are in `shared/valency-patterns.json`. The audit is `npm run audit:valency`.
