# Italian verb idiom transitivity, 2026-12-05

Added `transitivity` to **785** Italian verb idioms.

| Value | Entries |
| --- | ---: |
| `intransitive` | 720 |
| `transitive` | 29 |
| `copular` | 34 |
| `ambitransitive` | 2 |
| **Total** | **785** |

The validator's `transitivity missing` count fell from 3,321 to **2,829**.
All **492** Italian A2-B2 verb idioms now carry the field. The remaining 293
tagged idioms are C1-C2 and are outside the core gate.

## Method

The head verb of each idiom was matched against the transitivity values
already recorded for the 434 Italian core verbs, with a fallback list for
verbs not yet in the dictionary.

1. A pronominal head (`si`, `ci`, `mi`, `ti`, `vi`, or an infinitive in
   `-si` / `-rsi`) is `intransitive`.
2. A copular head (`essere`, `sembrare`, `diventare`, `parere`, `restare`)
   is `copular`.
3. A direct object immediately after the head verb, or a determiner not
   governed by a preposition, fills the object slot, so the unit is
   `intransitive`.
4. Otherwise the head verb's transitivity is used.

Manual overrides cover idioms whose unit transitivity differs from the
head verb:

- `mettere a ferro e fuoco`, `prendere con le pinze`, `tenere sulla corda`,
  `lasciare a bocca asciutta`, `mettere al corrente`, `mettere alle
  strette`, `tenere a freno`, `mettere a repentaglio`, `mettere in
  dubbio`, `mettere a tacere` -> `transitive`
- `fare da apripista`, `fare di testa propria`, `avere a che fare con`,
  `fare a meno di`, `fare di necessità virtù`, `non veder l'ora` ->
  `intransitive`

## Remaining Italian units

No Italian core unit is missing `transitivity`. Italian C1-C2 verbs may
still have gaps outside the A1-B2 gate.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
