# Single-token `form: idiom` entries — implemented 2026-12-05

Status: implemented. All 28 entries were reclassified, their old IDs were added to
`shared/id-aliases.json`, and the generated indexes, exports and daily calendars were
rebuilt. The audit now reports 0 single-token `idiom` entries.

Two Italian entries were duplicates of existing verbs: `it:sbrigarsi:idiom` and
`it:riposarsi:idiom` were removed from `communication.json`; the existing
`it:sbrigarsi:verb` and `it:riposarsi:verb` in `activities.json` received the missing
grammar fields. The old idiom IDs alias to those verb IDs.

## English hyphenated units

| Old ID | New ID | `form` | `pos` | `unit_type` |
| --- | --- | --- | --- | --- |
| `en:so-so:idiom` | `en:so-so:adjective` | `adjective` | `adjective` | `compound` |
| `en:dog-eat-dog:idiom` | `en:dog-eat-dog:adjective` | `adjective` | `adjective` | `idiom` |
| `en:run-of-the-mill:idiom` | `en:run-of-the-mill:adjective` | `adjective` | `adjective` | `idiom` |
| `en:volte-face:idiom` | `en:volte-face:noun` | `noun` | `noun` | `compound` |
| `en:catch-22:idiom` | `en:catch-22:noun` | `noun` | `noun` | `idiom` |
| `en:ham-fisted:idiom` | `en:ham-fisted:adjective` | `adjective` | `adjective` | `compound` |
| `en:janus-faced:idiom` | `en:janus-faced:adjective` | `adjective` | `adjective` | `compound` |
| `en:mouth-watering:idiom` | `en:mouth-watering:adjective` | `adjective` | `adjective` | `compound` |

`volte-face` and `catch-22` also got `countability: countable` and a plural form. The
three entries with unrelated `synonyms` (`ham-fisted`, `janus-faced`, `mouth-watering`) had
those values removed.

## Russian

| Old ID | New ID | `form` | `pos` | `unit_type` |
| --- | --- | --- | --- | --- |
| `ru:shito-kryto:idiom` | `ru:shito-kryto:adverb` | `adverb` | `adverb` | `idiom` |

## Italian ordinary words

| Old ID | New ID | `form` | `pos` | `unit_type` |
| --- | --- | --- | --- | --- |
| `it:sbrigarsi:idiom` | `it:sbrigarsi:verb` | `verb` | `verb` | `word` |
| `it:sbagliarsi:idiom` | `it:sbagliarsi:verb` | `verb` | `verb` | `word` |
| `it:cavarsela:idiom` | `it:cavarsela:verb` | `verb` | `verb` | `word` |
| `it:riposarsi:idiom` | `it:riposarsi:verb` | `verb` | `verb` | `word` |
| `it:daccordo:idiom` | `it:daccordo:phrase` | `phrase` | `interjection` | `formula` |
| `it:figurati:idiom` | `it:figurati:interjection` | `interjection` | `interjection` | `word` |
| `it:invece:idiom` | `it:invece:adverb` | `adverb` | `adverb` | `word` |
| `it:inoltre:idiom` | `it:inoltre:adverb` | `adverb` | `adverb` | `word` |
| `it:comunque:idiom` | `it:comunque:adverb` | `adverb` | `adverb` | `word` |
| `it:purtroppo:idiom` | `it:purtroppo:adverb` | `adverb` | `adverb` | `word` |
| `it:subito:idiom` | `it:subito:adverb` | `adverb` | `adverb` | `word` |
| `it:allinizio:idiom` | `it:allinizio:phrase` | `phrase` | `adverb` | `collocation` |
| `it:allimprovviso:idiom` | `it:allimprovviso:phrase` | `phrase` | `adverb` | `collocation` |
| `it:contemporaneamente:idiom` | `it:contemporaneamente:adverb` | `adverb` | `adverb` | `word` |
| `it:talvolta:idiom` | `it:talvolta:adverb` | `adverb` | `adverb` | `word` |
| `it:raramente:idiom` | `it:raramente:adverb` | `adverb` | `adverb` | `word` |
| `it:cantando:idiom` | `it:cantando:verb` | `verb` | `verb` | `word` |
| `it:allaperto:idiom` | `it:allaperto:phrase` | `phrase` | `adverb` | `collocation` |
| `it:voltagabbana:idiom` | `it:voltagabbana:noun` | `noun` | `noun` | `word` |

`cantando` keeps `status: needs_review` and carries a `usage_note` that it is the gerund of
`cantare`. `sbrigarsi`, `sbagliarsi` and `riposarsi` carry `reflexive: true`; `cavarsela`
carries `reflexive: false` because it is pronominal, not reflexive.

## Tokenizer note

`tokenCount()` splits on whitespace only, so apostrophe and hyphen forms looked like one
token. The audit's `singleWordIdiom` rule is now satisfied by data rather than by a
tokenizer change. A language-aware tokenizer that treats apostrophes and hyphens as word
boundaries would still be more accurate for future audits.
