# German B2-C2 valency — review items

Task: complete the German valency backfill for B2, C1 and C2 verbs and verb idioms.

Result: 104 entries changed, 0 added, 0 removed.

| Level | Entries changed | Entries with `valency` |
| --- | ---: | ---: |
| B2 | 28 | 28 |
| C1 | 27 | 27 |
| C2 | 49 | 49 |

German now has 381 entries with `valency` across A1-C2. The audit reports 0 invalid
patterns or transitivity conflicts and no German entry whose transitivity needs
`valency`.

## Transitivity corrections (2)

| Entry | Old | New | Reason |
| --- | --- | --- | --- |
| `de:auf-dem-holzweg-sein:idiom` | `copular` | `prepositional` | Fixed phrase `auf dem Holzweg sein` selects `auf` + dative. |
| `de:aus-dem-haeuschen-sein:idiom` | `copular` | `prepositional` | Fixed phrase `aus dem Häuschen sein` selects `aus` + dative. |

## Conventions

The same conventions as the A1-B1 batch apply:

- accusative direct object: `governs_case: "accusative"`.
- dative object: `transitive` plus `governs_case: "dative"`.
- ditransitive: `sb sth` plus `governs_case: ["accusative", "dative"]`.
- fixed prepositional phrases: `prepositional` with the case after the preposition.
- idioms keep their idiomatic object pattern; for example
  `jemandem die Leviten lesen` is `["sb"]` with dative, and
  `jemandem einen Korb geben` is `["sb sth"]` with accusative + dative.

## Data-quality note

Five existing German C2 IDs are missing a German character in the slug while the
headword is correct:

| ID | Headword |
| --- | --- |
| `de:beeintraechtigen:verb` | `beeinträchtigen` |
| `de:ausschliessen:verb` | `ausschließen` |
| `de:bestaetigen:verb` | `bestätigen` |
| `de:abhaengen-von:verb` | `abhängen von` |
| `de:beschoenigen:verb` | `beschönigen` |

They were left unchanged because the task did not authorise ID renames. A separate
rename task should add aliases in `shared/id-aliases.json` and update every reference.

## Source

Entry definitions and examples in `vocabulary/de/b2/`, `vocabulary/de/c1/` and
`vocabulary/de/c2/`. Case government follows standard German grammars. Pattern names
are in `shared/valency-patterns.json`. The audit is `npm run audit:valency`.
