# German A1-B1 valency — review items

Task: backfill `valency` and `governs_case` for German A1-B1 verbs and verb idioms.

Result: 277 entries changed, 0 added, 0 removed.

| Level | Entries changed | Entries with `valency` |
| --- | ---: | ---: |
| A1 | 145 | 145 |
| A2 | 108 | 108 |
| B1 | 24 | 24 |

The audit reports 0 invalid patterns or transitivity conflicts. German A1-B1 has no
remaining entry whose transitivity needs `valency`.

## Conventions used

- `governs_case: "accusative"` for a direct accusative object.
- `governs_case: "dative"` for a dative object. German dative-object verbs are recorded
  as `transitive` with `valency: ["sb"]`, because the dataset uses `transitive` for any
  verb that selects an object and records the case separately.
- `governs_case: ["accusative", "dative"]` for a ditransitive verb: the thing is
  accusative and the recipient is dative.
- `sb sth` for a thing plus a recipient; `sb sb` for two person objects (`vorstellen`).
- Prepositional verbs use the language-neutral role label, not the German preposition.
  For example, `warten auf` is `for sb/sth`, and `sich erinnern an` is `about sb/sth`.
  The surface preposition stays in the entry's `prepositions` field and example.
- Copular verbs take `adj` and, where useful, `sb/sth`; they have no `governs_case`.

## Transitivity corrections (32)

### A1 (18)

| Entry | Old | New | Reason |
| --- | --- | --- | --- |
| `de:missfallen:verb` | `intransitive` | `transitive` | Dative object `jdm missfallen`. |
| `de:helfen:verb` | `intransitive` | `transitive` | Dative object `jdm helfen`. |
| `de:antworten:verb` | `intransitive` | `transitive` | Dative object `jdm antworten`. |
| `de:zustimmen:verb` | `intransitive` | `transitive` | Dative object `jdm zustimmen`. |
| `de:danken:verb` | `intransitive` | `transitive` | Dative object `jdm danken`. |
| `de:folgen:verb` | `intransitive` | `transitive` | Dative object `jdm folgen`. |
| `de:gehoeren:verb` | `intransitive` | `transitive` | Dative object `jdm gehören`. |
| `de:zuschauen:verb` | `intransitive` | `transitive` | Dative object `jdm zuschauen`. |
| `de:zuhoren:verb` | `intransitive` | `transitive` | Dative object `jdm zuhören`. |
| `de:widersprechen:verb` | `intransitive` | `transitive` | Dative object `jdm widersprechen`. |
| `de:zusehen:verb` | `intransitive` | `transitive` | Dative object `jdm zusehen`. |
| `de:verkaufen:verb` | `transitive` | `ditransitive` | `jdm etw verkaufen`. |
| `de:lehren:verb` | `transitive` | `ditransitive` | `jdn etw lehren`. |
| `de:praesentieren:verb` | `transitive` | `ditransitive` | `jdm etw präsentieren`. |
| `de:berechnen:verb` | `transitive` | `ditransitive` | `jdm etw berechnen`. |
| `de:fragen:verb` | `transitive` | `complex_transitive` | `jdn nach etw fragen` / `jdn über etw fragen`. |
| `de:erinnern:verb` | `ambitransitive` | `prepositional` | The entry describes reflexive `sich an etw erinnern`. |
| `de:reden:verb` | `intransitive` | `prepositional` | `mit jdm über etw reden`. |

### A2 (13)

| Entry | Old | New | Reason |
| --- | --- | --- | --- |
| `de:passen:verb` | `intransitive` | `transitive` | Dative object `jdm passen`. |
| `de:weiterhelfen:verb` | `intransitive` | `transitive` | Dative object `jdm weiterhelfen`. |
| `de:telefonieren:verb` | `intransitive` | `prepositional` | `mit jdm telefonieren`. |
| `de:zusammenarbeiten:verb` | `intransitive` | `prepositional` | `mit jdm zusammenarbeiten`. |
| `de:teilnehmen:verb` | `intransitive` | `prepositional` | `an etw teilnehmen`. |
| `de:aufhoeren:verb` | `intransitive` | `prepositional` | `mit etw aufhören`. |
| `de:aussteigen:verb` | `intransitive` | `prepositional` | `aus etw aussteigen`. |
| `de:einsteigen:verb` | `intransitive` | `prepositional` | `in etw einsteigen`. |
| `de:nachfragen:verb` | `intransitive` | `prepositional` | `bei jdm nachfragen`. |
| `de:klopfen:verb` | `intransitive` | `prepositional` | `an etw klopfen`. |
| `de:lachen:verb` | `intransitive` | `prepositional` | `über jdn/etw lachen`. |
| `de:bewerben:verb` | `intransitive` | `prepositional` | `sich um etw bewerben`. |
| `de:nennen:verb` | `complex_transitive` | `ditransitive` | `jdn etw nennen` has two objects. |

### B1 (1)

| Entry | Old | New | Reason |
| --- | --- | --- | --- |
| `de:informieren:verb` | `transitive` | `complex_transitive` | `jdn über etw informieren` has a person object plus a prepositional object. |

## Judgement calls

| Entry | Decision | Note |
| --- | --- | --- |
| `de:auf-den-keks-gehen:idiom` | `["sb"]`, dative | `jdm auf den Keks gehen`. |
| `de:vorstellen:verb` | `["sb sb"]`, accusative + dative | `jdm jdn vorstellen`; added the `sb sb` pattern. |
| `de:scheinen:verb` | `["adj", "to-infinitive"]` | `scheint ruhig` and `scheint zu schlafen`. |
| `de:bleiben:verb` | `["adj"]` | Copular `ruhig bleiben`; place phrases are adjuncts. |
| `de:hoeren:verb` | `["sth"]` | The `auf jdn hören` sense is recorded in `prepositions`, not as the primary object. |
| `de:helfen:verb` | `["sb"]` | The `bei etw helfen` phrase is recorded in `prepositions`; the dative person is the selected object. |
| `de:erinnern:verb` | `["about sb/sth"]` | Reflexive `sich an etw erinnern`; no direct object in this sense. |
| `de:informieren:verb` | `["sb about sth"]` | Person plus topic in one complex pattern. |

## Remaining German work

B2, C1 and C2 still need the same pass. The audit currently reports 19 B2 verbs, 6 B2
idioms, 24 C1 verbs, 2 C1 idioms, 43 C2 verbs and 1 C2 prepositional verb without
`valency`.

## Source

Entry definitions and examples in `vocabulary/de/a1/`, `vocabulary/de/a2/` and
`vocabulary/de/b1/`. Case government follows standard German grammars: accusative for
the direct object, dative for verbs such as `helfen`, `danken`, `folgen`, `gehören`,
`passen`, `zustimmen` and `widersprechen`, and accusative + dative for ditransitive
verbs. Pattern names are in `shared/valency-patterns.json`. The audit is
`npm run audit:valency`.
