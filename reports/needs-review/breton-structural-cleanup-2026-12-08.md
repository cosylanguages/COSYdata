# Breton structural cleanup, 2026-12-08

Follow-up to the content pass over all 733 Breton entries.

## Completed

### Duplicates merged (7)

| Removed | Kept |
| --- | --- |
| `br:monet-1:verb` | `br:mont-1:verb` |
| `br:comprenan-1:verb` | `br:kompren-1:verb` |
| `br:gellout-1:verb` | `br:gallout-1:verb` |
| `br:diskouizhan-1:verb` | `br:diskuizhan-1:verb` |
| `br:kellenner-1:noun` | `br:kelenner:noun` |
| `br:lavaret-1:verb` | `br:lavarout-1:verb` |
| `br:hizio-1:noun` | `br:hiziv:adverb` |

The surviving entries kept their verified IPA. `concept`, `translation_of` and `levels` were transferred where the survivor lacked them (`kompren`, `diskuizhan`, `lavarout`).

### IDs renamed (4)

- `br:treset-1:verb` → `br:tresan-1:verb`
- `br:adzlavarout-1:verb` → `br:adlavarout-1:verb`
- `br:disantet-1:adjective` → `br:dipitet-1:adjective`
- `br:wan-1:adjective` → `br:gwan-1:adjective`

### Reclassified as nouns (5)

- `br:konnar-1:adjective` → `br:kounnar:noun` (feminine, uncountable, `emotions/negative_feelings`)
- `br:fazi-1:adjective` → `br:fazi:noun` (masculine, countable, plural `fazioù`, `general/abstract_concepts`)
- `br:fizians-1:adjective` → `br:fizians:noun` (feminine, uncountable, `emotions/positive_feelings`)
- `br:leue-1:adjective` → `br:leue:noun` (masculine, countable, plural `leueoù`, `animals/farm_animals`)
- `br:ezhomm-1:verb` → `br:ezhomm:noun` (masculine, uncountable, `general/abstract_concepts`)

Genders and plurals were checked against the Breton Wiktionary (`{{g}}` = masculine, `{{b}}` = feminine; `fazi` plural `fazioù`, `leue` plural `leueoù`, `ezhomm` rare plural `ezhommoù`).

### Files corrected (6)

- `br:kounnar:noun`, `br:fizians:noun` → `a1/emotions.json`
- `br:fazi:noun` → `a1/general.json`
- `br:leue:noun` → `a1/animals.json`
- `br:skol:noun` → `a1/education.json`
- `br:stal:noun` → new `a1/shopping.json`

All 16 old IDs are aliased in `shared/id-aliases.json`.

## Remaining

- `hizio` is recorded as `usage_note: "Variant spelling: hizio."` on `br:hiziv:adverb`; the old ID remains an alias.
- `br:strollat-1:adjective` was resolved as verified `br:sammet-1:adjective` (`/ˈsãmːet/`).
- 8 of the 20 B2 multiword phrases now carry a transcription composed from verified component IPA; 12 remain without one because their component words are not yet dictionary entries.
- 150 entries carry `status: needs_review` (136 best-effort IPA, 2 single-letter entries, 12 untranscribed phrases).

## Sources

- Breton Wiktionary (`br.wiktionary.org`) for genders, plurals and `{{dist|…}}` IPA.
- French Wiktionary and English Wiktionary (`kaikki.org` Breton extract) for IPA.
