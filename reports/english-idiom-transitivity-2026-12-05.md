# English verb idiom transitivity, 2026-12-05

Added `transitivity` to **383** English verb idioms.

| Value | Entries |
| --- | ---: |
| `intransitive` | 338 |
| `transitive` | 35 |
| `ditransitive` | 3 |
| `prepositional` | 3 |
| `copular` | 3 |
| `impersonal` | 1 |
| **Total** | **383** |

The validator's `transitivity missing` count fell from 1,531 to **1,280**.
All **251** English A2-B2 verb idioms now carry the field. The remaining 132
tagged idioms are C1-C2 and are outside the core gate.

## Method

The head verb of each idiom was matched against the transitivity values
already recorded for the English verbs, with a fallback list for verbs not
yet in the dictionary.

1. Idioms headed by `be` are `copular`.
2. A direct object after the head verb normally fills the object slot, so
   the unit is `intransitive`.
3. If a preposition follows that object, the unit still takes an external
   complement and is `transitive`.
4. Otherwise the head verb's transitivity is used. `ambitransitive` heads
   with no object were resolved to `intransitive`.

Manual overrides cover idioms whose unit behaviour differs from the
mechanical result:

- `keep at bay`, `make head or tail of`, `put a damper on`,
  `throw under the bus`, `draw a line under`, `put the brakes on`,
  `sweep under the rug`, `take the edge off`,
  `throw a spanner in the works`, `keep an eye on`,
  `take with a grain of salt`, `shed light on`, `take for granted` ->
  `transitive`
- `draw a line in the sand`, `open a can of worms`, `follow suit`,
  `have fun`, `cut corners`, `pull strings`, `kill time`,
  `make ends meet`, `make sense`, `touch wood` -> `intransitive`
- `give a run for one's money`, `throw a curveball`,
  `give the benefit of the doubt` -> `ditransitive`
- `steer clear of`, `fly in the face of` -> `prepositional`

## Remaining English units

English core transitivity is complete except for the 107 non-verbal
entries already listed in the A2, B1 and B2 needs-review files.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
