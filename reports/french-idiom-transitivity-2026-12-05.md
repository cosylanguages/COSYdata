# French verb idiom transitivity, 2026-12-05

Added `transitivity` to **752** French verb idioms.

| Value | Entries |
| --- | ---: |
| `intransitive` | 695 |
| `transitive` | 34 |
| `copular` | 23 |
| **Total** | **752** |

The validator's `transitivity missing` count fell from 4,210 to **3,750**.
All **459** French A2-B2 verb idioms now carry the field. The remaining 293
tagged idioms are C1-C2 and are outside the core gate.

## Method

The head verb of each idiom was matched against the transitivity values
already recorded for the 410 French core verbs, with a fallback list for
verbs not yet in the dictionary.

1. A pronominal head (`se`, `s'`, `s'en`) is `intransitive`.
2. A copular head (`être`, `sembler`, `devenir`, `rester`) is `copular`.
3. A direct object immediately after the head verb fills the object slot,
   so the unit is `intransitive`.
4. Otherwise the head verb's transitivity is used. Ambiguous
   `ambitransitive` heads were resolved to `intransitive` unless the idiom
   clearly takes an external object.

Manual overrides cover idioms whose unit transitivity differs from the
head verb:

- `mener en bateau`, `passer au peigne fin`, `mettre sous clé`,
  `vouer aux gémonies`, `remettre en question`, `tenir en haleine`,
  `tailler en pièces` -> `transitive`
- `battre en retraite`, `frapper à la bonne porte`, `prendre sur soi`,
  `verser dans le travers de`, `attendre sous l'orme` -> `intransitive`

## Remaining French units

Four C2 verbs still lack the field: `se fonder sur`, `mettre en avant`,
`reposer sur`, `se débattre avec`. They are outside the A1-B2 gate.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
