# COSYdictionary Canonical Taxonomy Specification (`taxonomy/`)

This directory contains the canonical, single-source-of-truth unified CEFR taxonomy for the COSY ecosystem.

## Overview & Directory Structure

- `taxonomy/levels.json`: Definitions for CEFR proficiency levels (A1 through C2), human labels, canonical lowercase directory codes (`a1`, `a2`, `b1`, `b2`, `c1`, `c2`), and alias mappings (`a1` -> `["a1", "a1"]`).
- `taxonomy/tracks.json`: Definitions for core course tracks (`general`, `spoken`, `professional`, `travelling`, `relocation`, `exam`) and extra tracks (`cinema`, `karaoke`, `discussion`, `pronunciation`), including repository ownership, track aliases (`travel` -> `travelling`), and level availability rules.
- `taxonomy/themes.json`: Comprehensive domain taxonomy incorporating all CEFR classification axes:
  - **V**: Vocabulary themes
  - **LT**: Lexical types
  - **G**: Core grammar & optional language modules (G15–G20)
  - **S**: Speaking functions
  - **W**: Writing text types
  - **R**: Receptive skills (Listening & Reading)
  - **SIT**: Real-life situational scenarios
  - **C**: Culture & sociolinguistic themes
  - **M**: Mediation & learning strategies
- `taxonomy/languages.json`: Language profiles and feature matrices for all 14 repository languages (`en`, `fr`, `it`, `ru`, `el`, `de`, `pt`, `es`, `tt`, `ba`, `cv`, `br`, `hy`, `ka`).
- `taxonomy/crosswalk-themes.json`: Mapping table linking legacy 46 schema keys (`schemas/themes.json`) to taxonomy IDs with confidence ratings (`exact`, `partial`, `none`), alongside a report of active vocabulary themes unmapped to schema keys.
  `npm run check:crosswalk` verifies the table two ways: every target id must exist in `taxonomy/themes.json` in any
  domain, and the *name* of at least one vocabulary target must read like the slug it is meant to describe. The second
  check exists because the first is not enough: the table was written against an earlier numbering, and `housing`
  named `V03` (numbers) while its own note said "Home, rooms, furniture" - every id existed, so schema validation and
  referential integrity both passed on a table that pointed 22 of its 46 slugs at the wrong theme. Re-check the table
  after any theme is inserted into or removed from the vocabulary domain, because ids are positional.
  All 25 vocabulary themes are reached by a slug. Three of them were not until recently. `V23` functional and
  discourse vocabulary is where `communication` points, because that is what the slug holds: 5 634 entries across
  en/fr/it/ru, 96 % of them sub-theme `general`, and the sample reads *propaganda, narrative, connotation, irony,
  subtext, rhetoric, euphemism, framing* rather than *phone, message*. It used to point at `V16.01` phone and
  messaging, which sent every argumentation unit to the media theme. `V24` emergencies and administration and
  `V22` target-language community had no slug at all, so *appointment*, *please* and *regional accent* had no home
  in the dictionary; the 47th and 48th slugs are `administration` and `customs`, added with their sub-themes and
  no entries yet. Nothing was re-filed by adding them: a word moves only when an entry names the new slug.
- `taxonomy/CHANGES.md`: Changelog documenting specific `level_min` adjustments made to align the unified taxonomy with COSYdictionary A1 vocabulary content.

## Consumption via Raw GitHub URLs

External applications and consumer repositories (`COSYlanguages`, `COSYplatform`, `COSYtools`, `COSYgames`, `COSYmanuals`, `COSYevents`) consume these taxonomy definitions directly via GitHub Raw URLs:

```
https://raw.githubusercontent.com/COSYlanguages/COSYdictionary/main/taxonomy/levels.json
https://raw.githubusercontent.com/COSYlanguages/COSYdictionary/main/taxonomy/tracks.json
https://raw.githubusercontent.com/COSYlanguages/COSYdictionary/main/taxonomy/themes.json
https://raw.githubusercontent.com/COSYlanguages/COSYdictionary/main/taxonomy/languages.json
https://raw.githubusercontent.com/COSYlanguages/COSYdictionary/main/taxonomy/crosswalk-themes.json
```

## Proposing Changes & Governance

To propose additions, modifications, or reclassifications within the taxonomy:

1. **Submit a Pull Request**: Create a dedicated branch in `COSYdictionary` and update the relevant JSON files under `taxonomy/`.
2. **Schema Validation**: Ensure all modifications strictly validate against the corresponding JSON schemas in `schemas/taxonomy-*.schema.json` by running `node scripts/validate-taxonomy.cjs`.
3. **Record Shifts in `CHANGES.md`**: If adjusting a `level_min` or `level_max` bound due to real-world dataset alignment, record the rationale in `taxonomy/CHANGES.md`.
4. **Maintain Cross-Repository Compatibility**: Any breaking changes to stable theme or track IDs must preserve legacy aliases in `aliases` blocks.
