# Monolingual content and proper-noun cleanup

Date: 2026-12-09

## Monolingual learner-facing fields

The following non-English fields were still English and were translated into the entry language:

| Field | Entries changed |
| --- | ---: |
| `usage_note` | 43 |
| `sense_label` | 9 |
| `regional_notes` | 58 |
| **Total** | **110** |

Languages affected: German, Breton, Armenian, Bashkir, Chuvash, Italian and Portuguese. `definitions`, `examples` and the remaining `sense_label`/`regional_notes` fields were already in the entry language.

After the change, `npm run audit:content` reports **0 English-looking strings in non-English entries**, and the dedicated scan for Latin script in Cyrillic, Greek, Armenian and Georgian text finds only the intentional Latin legal phrases inside Russian and Greek examples (`in dubio pro reo`, `nulla poena sine lege`, `ne bis in idem`, `точки над i`).

## Proper nouns

Removed entries that are proper nouns but are not countries or continents. Each ID is now a `null` alias in `shared/id-aliases.json`; no entry referenced them.

| Removed ID | Word | Reason |
| --- | --- | --- |
| `el:peloponnisos:noun` | Πελοπόννησος | Greek region |
| `el:kriti:noun` | Κρήτη | Greek island |
| `el:rodos:noun` | Ρόδος | Greek island |
| `it:toscana:noun` | Toscana | Italian region |
| `fr:bretagne:noun` | Bretagne | French region |
| `ru:sibir:noun` | Сибирь | Russian region |
| `ru:ural:noun` | Урал | Russian mountain region |
| `cv:volga:noun` | Волга | River |
| `cv:chavash-en:noun` | Чӑваш Ен | Republic, not a country |

Re-themed 35 country entries that were still in `travel/general`, `geography/general` or `communication/general` to `geography/nationalities_languages`:

- Breton: 8
- Chuvash: 3
- German: 4
- Armenian: 15
- English: 5

Country and continent entries remain. No city entry exists; `scripts/validate.cjs` rejects city nouns and phrases.

## UI theme labels

`shared/dictionary-ui.js` now has complete `themes` and `subThemes` maps for the languages whose entries use them:

- German, Spanish, Italian, Portuguese, Greek, Armenian and Breton.

Each map covers every `theme` and `sub_theme` value present in that language's entries, so those dictionary pages no longer fall back to English labels. About 590 labels were added in total.

Still incomplete:

- Bashkir, Chuvash and Tatar.

Their entries use 80–88 sub-themes, and the labels need native-speaker terminology that I could not verify to the repository's standard. They were left untranslated rather than guessed. This is the main remaining monolingual UI gap.
