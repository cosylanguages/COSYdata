# C1 academic and precision word list — coverage check

Date: 2026-12-18

## English

The supplied list has 238 unique headwords. All are present in the English
dictionary:

- 124 at C1
- 99 at B2
- 27 at B1
- 2 at A2
- 0 at C2

Some headwords have more than one sense, so the list maps to 252 English
entries. Of these, 248 already carried `replaces`. The four without it were
given one:

- `en:exploit:noun` → `deed`
- `en:attribute:noun` → `quality`
- `en:foster:adjective` → `adoptive`
- `en:reconcile:verb` → `make up`

No headword needs to move down from C2.

## Other seven languages

The list is not yet added to German, Greek, Spanish, French, Italian,
Portuguese and Russian. It is 238 headwords per language:

- 57 academic verbs
- 39 precision adjectives
- 142 other nouns and phrases

That is 1,666 entries in total. The seven dictionaries have almost no
`concept` links to the English entries, so every translation, definition,
example and `replaces` value has to be authored.

## Batch 1 — academic verbs (completed)

All 57 academic verbs are covered in the seven languages. Existing entries
were reused and given `replaces`; new entries live in
`vocabulary/<lang>/c1/academic-verbs.json`.

| Language | New entries | Existing entries reused |
| --- | --- | --- |
| de | 14 | 43 |
| el | 10 | 47 |
| es | 8 | 49 |
| fr | 5 | 52 |
| it | 9 | 48 |
| pt | 6 | 51 |
| ru | 13 | 44 |

## Batch 2 — precision adjectives (completed)

All 39 precision adjectives are covered in the seven languages. Existing
entries were reused and given `replaces`; new entries live in
`vocabulary/<lang>/c1/precision-adjectives.json`.

| Language | New entries | Existing entries reused |
| --- | --- | --- |
| de | 10 | 29 |
| el | 5 | 34 |
| es | 3 | 36 |
| fr | 0 | 39 |
| it | 2 | 37 |
| pt | 4 | 35 |
| ru | 9 | 30 |

French already had all 39, so no French precision-adjectives file is kept.

## Batch 3 — remaining nouns and phrases (in progress)

The 142 remaining headwords are covered in German and Greek. Existing entries
were reused and given `replaces`; new entries live in the language's C1
`general.json`, `verbs.json` and `adjectives.json` files.

| Language | Group | Items | New entries | Existing entries reused |
| --- | --- | --- | --- | --- |
| de | general | 15 | 1 | 14 |
| de | abstract nouns | 38 | 7 | 31 |
| de | business | 24 | 3 | 21 |
| de | argument | 20 | 4 | 16 |
| de | personality | 18 | 2 | 16 |
| de | research | 17 | 3 | 14 |
| de | politics | 13 | 0 | 13 |
| el | abstract nouns | 38 | 11 | 18 |
| el | business | 24 | 16 | 6 |
| el | argument | 20 | 8 | 9 |
| el | personality | 17 | 12 | 4 |
| el | research | 17 | 8 | 8 |
| el | politics | 13 | 4 | 8 |
| el | general | 15 | 7 | 6 |
| fr | abstract nouns | 38 | 5 | 32 |
| fr | business | 24 | 12 | 12 |
| fr | argument | 20 | 5 | 15 |
| fr | personality | 18 | 8 | 10 |
| fr | research | 17 | 5 | 12 |
| fr | politics | 13 | 2 | 11 |
| fr | general | 15 | 2 | 13 |
| ru | abstract nouns | 38 | 15 | 22 |
| ru | business | 24 | 13 | 6 |
| ru | argument | 20 | 9 | 7 |
| ru | personality | 18 | 11 | 3 |
| ru | research | 17 | 7 | 9 |
| ru | politics | 15 | 5 | 8 |
| ru | general | 15 | 12 | 2 |
| it | abstract nouns | 38 | 15 | 23 |
| it | business | 24 | 20 | 4 |
| it | argument | 20 | 13 | 7 |
| it | personality | 18 | 13 | 5 |
| it | research | 17 | 8 | 9 |
| it | politics | 13 | 3 | 10 |
| it | general | 15 | 12 | 3 |
| es | abstract nouns | 38 | 1 | 37 |
| es | business | 24 | 9 | 15 |
| es | argument | 20 | 3 | 17 |
| es | personality | 18 | 2 | 16 |
| es | research | 17 | 1 | 16 |
| es | politics | 13 | 2 | 11 |
| es | general | 15 | 6 | 9 |
| pt | all groups | 142 | 9 | 133 |

German, Greek, French, Russian, Italian, Spanish and Portuguese now cover the
full list. No entries remain.

Until those batches are written, those two dictionaries do not cover the
full list. Synonyms and family words must be checked before adding
so that an existing entry is reused instead of duplicated.
