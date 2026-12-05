# Proper-name audit, 2026-12-05

Policy applied: a specific named entity stays only when it is a useful
vocabulary unit. Examples must not depend on real people, brands or fictional
characters.

## Removed

| Entry | Reason |
| --- | --- |
| `ru:peterburg-xix-veka:noun` | A specific place plus era, not a lexical unit. The id is now mapped to `null` in `shared/id-aliases.json`. |

Entry count: **37,663 → 37,662**.

## Examples rewritten

Twenty examples that named real people or brands were replaced with generic
sentences while keeping the headword:

`deduction`, `quotation`, `theory`, `evolution`, `witch`, `anaphora`,
`asyndeton`, `chiasmus`, `teleological`, `soft power in business`, `mimesis`,
`philosopher`, `genius`, `timeless`, `paradigm shift`, `engine`, `Brazil`,
`rainforest`, `urban isolation`, and the Italian idiom
`avere l'impronta dell'assoluto`.

The remaining examples name no real person or brand. The only two brand words
left are inside the headwords `IKEA effect` and `google effect`.

## Retained as useful vocabulary

- Countries, cities, regions, continents, rivers and islands at A1–B2.
- Days, months, nationalities and languages.
- Lexicalised eponymous idioms such as `Achilles' heel`, `Gordian knot`,
  `Pyrrhic victory`, `Sisyphean task`, `Pandora's box`, `Midas touch`,
  `Hobson's choice`, `Damocles' sword` and `Davy Jones' locker`.
- Standard eponymous concepts: `Barnum effect`, `Benjamin Franklin effect`,
  `Dunning-Kruger effect`, `Overton window` and `Byzantine fault tolerance`.
- `IKEA effect` and `google effect`: standard psychology terms, but derived
  from brand names. They are listed in
  `reports/needs-review/proper-names-2026-12-05.md` for confirmation.

## Effect

- `unit_type` missing: 6,691 → 6,690
- Russian `animacy` missing: 266 → 265
- `pos`, `transitivity`, `number_type` and quality findings unchanged

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`
- all 14 test suites pass
