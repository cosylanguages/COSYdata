# A1 core list — full 14-language check

Date: 2026-12-17

Scope: the full A1 core list (family, home, school/work, shop, phone, devices,
core verbs, food, money, time, transport, directions, adjectives, question
words and connectors) in all 14 languages.

## Result

All 14 languages now have an A1 entry for every audited concept. No audited
concept is left only at A2 or above.

## Changes

### Verbs moved into `a1/verbs.json`

Every A1 verb now lives in `vocabulary/<lang>/a1/verbs.json` instead of the
theme files. 2,725 verbs were moved across the 14 languages:

| Language | Verbs moved |
| --- | ---: |
| Bashkir | 157 |
| Breton | 148 |
| Chuvash | 175 |
| German | 195 |
| Greek | 204 |
| English | 277 |
| Spanish | 154 |
| French | 338 |
| Armenian | 155 |
| Italian | 212 |
| Georgian | 153 |
| Portuguese | 151 |
| Russian | 255 |
| Tatar | 151 |

### Entries moved from A2/B1 to A1

- German: `Laptop`, `welcher`
- Greek: `μπαλκόνι`
- Spanish: `portátil`, `balcón`
- French: `balcon`, `armoire`
- Italian: `balcone`, `armadio`
- Portuguese: `portátil`, `varanda`, `roupeiro`, `tablet`
- Russian: `балкон`
- Georgian: `აივანი`
- Armenian: `պատշգամբ`
- English: `balcony`
- Bashkir: `планшет`, `ноутбук`
- Tatar: `планшет`, `ноутбук`

### New A1 entries

- German: `Tablet`
- Greek: `ή`
- Spanish: `tableta`, `cuál`
- Portuguese: `o que`
- Russian: `который`
- Georgian: `ლეპტოპი`, `ტაბლეტი`
- Armenian: `նոութբուք`, `պլանշետ`, `զգեստապահարան`, `որը`
- Breton: `kerent`, `privezioù`, `urzhiataer`, `laptop`, `tabletenn`,
  `montr`, `sal-debriñ`, `abardaez`, `pehini`
- Tatar: `төштән соң`
- Chuvash: `упӑшка`, `арӑм`, `ватӑ`, `япӑх`, `кам`, `ӑҫта`, `хӑҫан`, `мӗнле`,
  `сулахай`, `сылтӑм`, `инҫе`, `ывӑл`, `хӗр`, `кил`, `телефон`,
  `ашшӗ-амӑшӗ`, `юлташ хӗр`, `юлташ арҫын`, `хваттер`, `ванна`,
  `ҫывӑрмалли пӳлӗм`, `кунак пӳлӗмӗ`, `кухня`, `аш пӳлӗмӗ`, `гараж`,
  `туалет`, `коридор`, `офис`, `планшет`, `компьютер`, `ноутбук`, `пул`,
  `тӑв`, `кай`, `кӑмӑлла`, `юрат`, `кураймас`, `ирхи апат`,
  `кӑнтӑрхи апат`, `каҫхи апат`, `хак`, `ил`, `тӳле`, `уҫ`, `такси`,
  `метро`, `вокзал`, `савӑнӑҫлӑ`, `хурлӑ`, `дәртлӗ`, `мӗншӗн`, `пӗрле`.

### Already covered

- Greek `κλειστός` is the A1 entry for “closed”.
- French `tablette tactile` covers “tablet”.
- French `plein d’énergie` covers “energised”.
- German `Balkon` was already A1.

## Sources

- `shared/audit/core-slots.json` and `reports/core-vocabulary.md` for the
  84-slot audit.
- `reports/needs-review/a1-core-list-2026-12-17.md` for the earlier
  ~90-word audit.
- English Wiktionary `Appendix:Chuvash_Swadesh_list` for the first Chuvash
  forms.
- Russian Wiktionary for `ывӑл`, `хӗр`, `кил`, `телефон`.
- English and French Wiktionary for Breton `kerent` and `privezioù`.

## Review note

New non-English entries in this batch carry `status: needs_review` where the
form came from a general dictionary rather than a native check. The Chuvash
batch in particular should be read by a native speaker before it is treated
as settled.

## Checks

- `npm run build` — pass
- `npm run build:pwa` — pass
- `npm run validate` — pass
- All 25 `test:*` suites — pass
