# German, Greek, Spanish and Portuguese verb idiom transitivity, 2026-12-05

Added `transitivity` to the remaining A2-B2 verb idioms in four languages:
**100** entries in total.

| Language | Entries | Breakdown |
| --- | ---: | --- |
| German | 28 | 20 intransitive, 5 transitive, 2 ditransitive, 1 copular |
| Greek | 8 | 8 intransitive |
| Spanish | 39 | 25 intransitive, 8 copular, 5 transitive, 1 impersonal |
| Portuguese | 25 | 20 intransitive, 3 copular, 1 transitive, 1 impersonal |

The validator's `transitivity missing` count fell from 1,280 to **1,180**.

## Decisions

- Idioms whose fixed object is part of the expression are `intransitive`:
  `ins Gras beißen`, `die Katze im Sack kaufen`, `den Nagel auf den Kopf
  treffen`, `κοιμάμαι τον ύπνο του δικαίου`, `meter la pata`,
  `pagar o pato`.
- Idioms that still take a person or thing as an external object are
  `transitive`: `etwas unter den Tisch kehren`, `jemandem auf den Schlips
  treten`, `poner los pelos de punta`, `tomar el pelo`, `echar una mano`,
  `dar uma mão`.
- Idioms with two objects are `ditransitive`: `jemandem einen Bären
  aufbinden`, `jemandem einen Korb geben`.
- Idioms built with a copular verb and a predicate are `copular`:
  `auf dem Holzweg sein`, `estar hasta las narices`, `estar en las nubes`,
  `ser pan comido`, `estar com a pulga atrás da orelha`.
- Weather idioms are `impersonal`: `llover a cántaros`, `chover a
  cântaros`.

## Remaining

- 107 English non-verbal entries already listed in the A2, B1 and B2
  needs-review files.
- A1-B2 verb and idiom gaps in Bashkir, Breton, Chuvash, Armenian,
  Georgian and Tatar: 1,073 entries.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
