# Conjunction POS backfill, 2026-12-05

Added `pos: conjunction` to 84 entries whose `form` is `conjunction` and whose
word is a genuine conjunction. Nine multiword conjunctions also received
`unit_type: connector`.

## Counts

| Language | Entries |
| --- | ---: |
| English | 34 |
| Italian | 13 |
| Greek | 7 |
| French | 5 |
| Breton | 4 |
| German | 4 |
| Tatar | 4 |
| Armenian | 4 |
| Chuvash | 3 |
| Georgian | 3 |
| Spanish | 2 |
| Russian | 1 |
| **Total** | **84** |

`pos missing`: 2,936 → 2,927.
`unit_type missing`: 6,684 → 6,675.

## Deliberate exclusions

The following entries keep their current form but were not given
`pos: conjunction`, because they are not conjunctions:

- English nouns: `chance`, `assumption`, `odds`, `case`, `probability`, `scenario`.
- English adverbs and connectors: `however`, `otherwise`, `instead`, `secondly`, `after that`, `on the other hand`, `in addition`, `for example`, `as a result`, `in theory`, `in practice`, `hypothetically`, `realistically`, `ideally`, `theoretically`.
- English prepositions: `because of`, `due to`, `such as`, `in lieu of`, `save for`, `barring`, `short of`, `at the expense of`, `at the risk of`.
- English formulas and sentences: `If I were you`, `If I had the chance`, `What if`, `Suppose that`, `Imagine if`, `I wish I could`, `I would rather`, `It would be better if`, `Had I known`.
- Greek `λοιπόν` (particle/adverb), Italian `dunque` and `pertanto` (conjunctive adverbs), Georgian `არ` (negative particle), French `c'est-à-dire` (formula).

These need a form change and a new ID, not just a `pos` value.
