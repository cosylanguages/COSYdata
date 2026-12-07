# Proper-name audit, 2026-12-05

Policy applied: a specific named entity stays only when it is a useful
vocabulary unit. Examples must not depend on real people, brands or fictional
characters.

## Removed

| Entry | Reason |
| --- | --- |
| `ru:peterburg-xix-veka:noun` | A specific place plus era, not a lexical unit. |
| `en:barnum-effect:noun` | Eponymous effect term. |
| `en:benjamin-franklin-effect:noun` | Eponymous effect term. |
| `en:dunning-kruger-effect:noun` | Eponymous effect term. |
| `en:ikea-effect:noun` | Brand-derived effect term. |
| `en:google-effect:noun` | Brand-derived effect term. |
| `en:pygmalion-effect:noun` | Mythological eponymous effect term. |

All seven ids are mapped to `null` in `shared/id-aliases.json`.

Entry count: **37,663 → 37,656**.

## Examples rewritten

Twenty examples that named real people or brands were replaced with generic
sentences while keeping the headword:

`deduction`, `quotation`, `theory`, `evolution`, `witch`, `anaphora`,
`asyndeton`, `chiasmus`, `teleological`, `soft power in business`, `mimesis`,
`philosopher`, `genius`, `timeless`, `paradigm shift`, `engine`, `Brazil`,
`rainforest`, `urban isolation`, and the Italian idiom
`avere l'impronta dell'assoluto`.

No example now names a real person or brand.

## Retained as useful vocabulary

- Countries, cities, regions, continents, rivers and islands at A1–B2.
- Days, months, nationalities and languages.
- Lexicalised eponymous idioms such as `Achilles' heel`, `Gordian knot`,
  `Pyrrhic victory`, `Sisyphean task`, `Pandora's box`, `Midas touch`,
  `Hobson's choice`, `Damocles' sword` and `Davy Jones' locker`.
- Ordinary effect vocabulary: `effect`, `side effect`, `cause and effect`,
  `have an effect`, `greenhouse effect`, `second-order effect`,
  `understatement for comic effect` and `hyperbole for effect`.
- Generic psychological effect terms such as `placebo effect`, `halo effect`,
  `bystander effect`, `framing effect` and `recency effect`.

## Effect

- Entry count: 37,663 → 37,656
- `unit_type` missing: 6,691 → 6,684
- Russian `animacy` missing: 266 → 265
- `pos`, `transitivity`, `number_type` and quality findings unchanged

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`
- all 14 test suites pass

## Later changes (2026-12-06)

- City names were removed from the dictionary; countries, regions, continents, rivers and islands remain.
- `fr:jeanne-d-arc:noun`, a real named person missed by P34, was removed and is now a null alias.
