# English C1/C2 valency — review items

Task: backfill `valency` for English C1 and C2 lexical verbs and verb idioms from the
entry definitions and examples.

Result: 390 entries changed, 0 added, 0 removed. 204 C1 lexical verbs, 8 C1 verb idioms,
173 C2 lexical verbs and 5 C2 verb idioms were updated. 204 C1 lexical verbs and 173 C2
lexical verbs now carry `valency`. The 15 lexical verbs without it are intransitive and
have no selected complement. English valency is now complete for every entry whose
transitivity needs it.

Source of truth: `shared/valency-patterns.json`. New patterns added for this batch:

| Pattern | Example |
| --- | --- |
| `onto sb/sth` | `latch onto sb/sth` |
| `around sb/sth` | `tread carefully around sb/sth` |
| `towards sb/sth` | `gravitate towards sb/sth` |
| `sth in sb` | `inculcate sth in sb` |
| `sth towards sth` | `gear sth towards sth` |
| `sth onto sb` | `project sth onto sb` |

## Transitivity corrections

These entries had a transitivity value that contradicted the definition or example:

| Entry | Old | New | Reason |
| --- | --- | --- | --- |
| `en:ascribe-to:verb` | `transitive` | `complex_transitive` | `ascribe sth to sth` has a direct object plus a prepositional target. |
| `en:attribute-to:verb` | `transitive` | `complex_transitive` | `attribute sth to sth` has a direct object plus a prepositional target. |
| `en:bequeath:verb` | `transitive` | `complex_transitive` | `bequeath sth to sb` has a direct object plus a recipient. |
| `en:bring-to-bear:verb` | `transitive` | `complex_transitive` | `bring sth to bear on sb/sth` has a direct object plus a target. |
| `en:chalk-up-to:verb` | `transitive` | `complex_transitive` | `chalk sth up to sth` has a direct object plus a cause. |
| `en:conflate:verb` | `transitive` | `complex_transitive` | `conflate sth with sth` has a direct object plus a second item. |
| `en:devote:verb` | `transitive` | `complex_transitive` | `devote sth to sth` has a direct object plus a target. |
| `en:displace:verb` | `transitive` | `complex_transitive` | `displace sth onto sb` has a direct object plus a target. |
| `en:embed:verb` | `transitive` | `complex_transitive` | `embed sth in sth` has a direct object plus a location. |
| `en:factor-into:verb` | `transitive` | `complex_transitive` | `factor sth into sth` has a direct object plus a calculation. |
| `en:gear-towards:verb` | `transitive` | `complex_transitive` | `gear sth towards sth` has a direct object plus a goal. |
| `en:incentivize:verb` | `transitive` | `complex_transitive` | `incentivize sb to do sth` has a person plus an infinitival complement. |
| `en:incentivise:verb` | `transitive` | `complex_transitive` | `incentivise sb to do sth` has a person plus an infinitival complement. |
| `en:inculcate:verb` | `transitive` | `complex_transitive` | `inculcate sth in sb` has a direct object plus a person. |
| `en:infuse:verb` | `transitive` | `complex_transitive` | `infuse sth with sth` has a direct object plus a second item. |
| `en:juxtapose:verb` | `transitive` | `complex_transitive` | `juxtapose sth with sth` has a direct object plus a second item. |
| `en:predicate:verb` | `transitive` | `complex_transitive` | `predicate sth on sth` has a direct object plus a basis. |
| `en:project:verb` | `transitive` | `complex_transitive` | `project sth onto sb` has a direct object plus a target. |
| `en:sublimate:verb` | `transitive` | `complex_transitive` | `sublimate sth into sth` has a direct object plus a result. |

## Judgement calls

| Entry | Valency | Note |
| --- | --- | --- |
| `en:accede:verb` | `to sth` | `accede to a request`; not a direct object. |
| `en:acquiesce:verb` | `to sth`, `in sth` | Both prepositional frames are recorded. |
| `en:bequeath:verb` | `sth`, `sth to sb` | Thing plus recipient. |
| `en:deign:verb` | `to-infinitive` | `deign to do sth`. |
| `en:elicit:verb` | `sth`, `sth from sb` | Thing plus source. |
| `en:expostulate:verb` | `with sb`, `about sth` | Person plus topic. |
| `en:gravitate:verb` | `towards sb/sth` | Natural inclination toward a target. |
| `en:imprecate:verb` | `sth`, `sb` | `imprecate a curse` and `imprecate sb`. |
| `en:infuse:verb` | `sth`, `sth with sth` | Thing plus quality or liquid. |
| `en:ingratiate:verb` | `with sb` | `ingratiate oneself with sb`. |
| `en:inveigh:verb` | `against sb/sth` | `inveigh against sth`. |
| `en:latch-onto:verb` | `onto sb/sth` | Target of attachment. |
| `en:predicate:verb` | `sth`, `sth on sth` | Thing plus basis. |
| `en:recuse:verb` | `sb` | Reflexive `recuse oneself`. |
| `en:tread-carefully-around:verb` | `around sb/sth` | Topic or person handled with caution. |

## Remaining English gaps

None. The audit reports zero English entries whose transitivity needs `valency` but has
none. Intransitive English verbs and verb idioms carry no `valency` field.

## Source

Entry definitions and examples in `vocabulary/en/c1/` and `vocabulary/en/c2/`. Pattern
names and allowed sets are in `shared/valency-patterns.json`. The audit is
`npm run audit:valency`.
