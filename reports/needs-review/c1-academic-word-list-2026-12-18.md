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

## Remaining batch

3. Remaining nouns and phrases in the appropriate C1/B2 files — 142 per
   language, 994 entries.

Until these batches are written, the seven non-English dictionaries do not
cover the full list. Synonyms and family words must be checked before adding
so that an existing entry is reused instead of duplicated.
