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

Proposed batches:

1. Academic verbs in `c1/academic-verbs.json` — 57 entries per language,
   399 entries.
2. Precision adjectives in `c1/precision-adjectives.json` — 39 per language,
   273 entries.
3. Remaining nouns and phrases in the appropriate C1/B2 files — 142 per
   language, 994 entries.

Until these batches are written, the seven non-English dictionaries do not
cover the full list. Synonyms and family words must be checked before adding
so that an existing entry is reused instead of duplicated.
