# Needs review: unit-model pilot, 2026-12-05

The pilot adds `pos`, `unit_type`, `transitivity`, `valency`, `animacy`,
`semantic_class`, `sense_group`, `sense_index` and `number_type` to 53 entries.
The fields are grammatical judgments, so the uncertain ones are listed here.

## English verbs

Sources: Wiktionary entries for each verb, Cambridge Dictionary, and the verb's own
examples already in the entry.

- `en:build:verb` — transitive, `valency: ["sth"]`.
- `en:sleep:verb` — intransitive, `valency: []`.
- `en:seem:verb` — copular, `valency: ["adjective", "to-infinitive", "that-clause"]`.
- `en:depend:verb` — prepositional, `prepositions: [{"preposition": "on", ...}]`,
  `valency: ["on sb/sth"]`.
- `en:give:verb` — ditransitive, `valency: ["sb sth", "sth to sb"]`.
- `en:eat:verb` — ambitransitive, `valency: ["sth"]`.
- `en:go:verb` — intransitive, `valency: ["to a place"]`.
- `en:know:verb` — transitive, `valency: ["sth", "that-clause"]`.
- `en:want:verb` — transitive, `valency: ["sth", "to-infinitive"]`.
- `en:help:verb` — ambitransitive, `valency: ["sb", "sb to do sth", "sb do sth"]`.
- `en:open:verb` — ambitransitive, `valency: ["sth"]`.
- `en:make:verb` — `complex_transitive`, `valency: ["sth", "sb do sth", "sb adjective"]`.
  `make` is also simple transitive (`make a cake`); confirm whether the single enum value
  should be `complex_transitive` or `transitive`.

## Russian nouns

Sources: standard Russian grammatical animacy; the animal/food pair follows the existing
`ru:ryba-anim` / `ru:ryba` split.

- `ru:sobaka`, `ru:ptitsa`, `ru:ryba-anim` — animate, animal.
- `ru:ryba` — inanimate, substance (food sense).
- `ru:rebyonok`, `ru:muzhchina`, `ru:zhenshchina` — animate, person.
- `ru:dom`, `ru:gorod` — inanimate, place.
- `ru:stol`, `ru:kniga` — inanimate, object.
- `ru:voda` — inanimate, substance.
- `ru:yabloko` — inanimate, object. Confirm whether `substance` or `object` is the better
  teaching class for a whole fruit.

## English numbers

- `en:one`, `en:two`, `en:three`, `en:ten`, `en:hundred` — cardinal.
- `en:first`, `en:second`, `en:third` — ordinal.

## English idioms

- `en:piece-of-cake` — noun, informal.
- `en:hit-the-sack`, `en:beat-around-the-bush`, `en:spill-the-beans`,
  `en:cost-an-arm-and-a-leg`, `en:break-the-ice` — verb, intransitive.
  `spill the beans` and `cost an arm and a leg` contain a direct object inside the fixed
  expression; they are treated as intransitive units. Confirm if the project prefers to
  record the internal object in `valency`.
- `en:under-the-weather` — adjective, informal.
- `en:once-in-a-blue-moon` — adverb, informal.

## Russian polysemy pair

- `ru:ryba-anim:noun` (`animal`) — `sense_label: "fish (animal)"`, `sense_group: "ru:ryba"`,
  `sense_index: 1`.
- `ru:ryba:noun` (`food`) — `sense_label: "fish (food)"`, `sense_group: "ru:ryba"`,
  `sense_index: 2`.

The animal sense is treated as primary. Confirm if the food sense should be primary for
this A1 entry.

## English polysemy groups

- `en:break` — `separate` 1, `rule` 2.
- `en:keep` — `retain` 1, `continue` 2, `record` 3.
- `en:mouse` — `animal` 1, `computer-device` 2.
- `en:light` — `brightness` 1, `pale` 2, `not-heavy` 3.
- `en:open` — `not-closed` 1, `available` 2.

`sense_index` records display order, not frequency. Confirm the order if the dictionary
should show a different primary sense first.
