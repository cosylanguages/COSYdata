# Study Sets

Build a set out of the dictionary's own words, then study it.

The dictionary already knows every word: its level, theme, part of speech, a
definition in its own language and an example. This page lets a learner choose a
slice of that — "German, A1, numbers, zero to nine" — and work on exactly those
words.

## What it does

- **Sets by category.** A category is a group of vocabulary — `numbers` today —
  and a category holds several sets: `0–9`, `10–99`, `Large numbers`, `Mathematics`,
  `Ordinal numbers`, `Quantities` (listed in `shared/audit/quantity-set.json`) and
  `all numbers`. One click loads a set; the counts are the real entry counts.
- **Catalogue.** Language, level (multi-select), theme, sub-theme, part of speech
  and a text search over words and definitions. The count updates as you narrow.
- **Your set.** Tick words in the list, add everything the current filter shows,
  or paste a list of words. A set is a list of entry ids, so it survives
  dictionary edits. Loading a published set fills the same working set, so you
  can then add or remove words.
- **List.** The set as a register: word, transcription, definition, example,
  grammar. Printable.
- **Flashcards.** Word on the front, definition and example on the back. Grade
  yourself; the grade goes to the shared spaced-repetition store.
- **Match.** Six word/meaning pairs against the clock. Records a session and the
  fastest run for that language.
- **Practise a deck.** Language, level, theme, deck, then a mode. Themes with
  published sets (numbers) offer those; others are split by sub-theme.
- **Learn.** Read the definition and choose the word. Grades the shared store.
- **Write.** Read the definition and type the word, with on-screen buttons for
  special letters or the whole alphabet. Missed words return until answered.
  It records a session but does not grade the store.
- **Saved sets.** Kept in `localStorage` under `cosy_sets_v1`, on this device
  only. A link (`?lang=&words=`) carries up to 60 words for sharing.

There is no server and no account. Nothing is graded by a model: the answers are
the entry's own fields.

## Files

| File | Role |
| --- | --- |
| `index.html` | Markup only. Empty containers, no words. |
| `study-sets.css` | Layout and accents. Colour, spacing and type come from tokens. |
| `study-sets.js` | Loads the catalogue, runs the builder and the study modes. |
| `README.md` | This file. |

## What it needs

Everything below is read at runtime. Nothing else in the repository is touched.

```
products/study-sets/index.html             this page
products/study-sets/study-sets.css         this page's stylesheet
products/study-sets/study-sets.js          this page's script
products/study-sets/README.md              this file
products/study-sets/favicon.png             favicon
shared/cosy-theme.js                       pins the light theme
shared/vendor/css/fonts.css                self-hosted fonts
shared/vendor/tokens.css                   design tokens
shared/vendor/css/ecosystem-strip.css      ecosystem strip styling
shared/vendor/js/ecosystem-strip.js        ecosystem strip
shared/vendor/practice-kit/scheduler.js    canonical SRS scheduler from COSYpractice
shared/vendor/practice-kit/store.js        canonical study store (cosy_study_v1)
stats.json                                 the language list and entry counts
vocabulary/<lang>/search-index.json        the words, definitions, examples and grammar
shared/data/study-sets/index.json          the categories and which languages publish them
shared/data/study-sets/<lang>.json         the published sets and their entry ids
```

`vocabulary/<lang>/search-index.json` is the same file the dictionary page
searches, so the browser already has it warm for a reader who searched first.
German is 1.8 MB raw and 232 KB gzipped; only one language is fetched at a time.

## Where the sets come from

`scripts/build-study-sets.cjs` reads the entries themselves and takes the numeric
value of a numeral from its own definition ("Die Kardinalzahl gleich 8." → 8,
"66 саны." → 66). A definition that yields anything other than exactly one
integer is not guessed at: the entry stays out of the ranged sets and is named in
`reports/study-sets.md`. Two correct spellings of one number both stay in the
set — Portuguese `dezenove` and `dezanove` are both 19, so `10–19` has 11 words
in Portuguese.

Do not hand-edit the generated files:

```
npm run build:study-sets            # regenerate the catalog and the report
node scripts/build-study-sets.cjs --check   # part of npm run validate
```

The gate also fails when a language with numerals loses a basic set (0–9,
10–99), so a data regression cannot quietly empty the catalogue.

## Progress

Flashcard grades are written to COSYpractice's study store under
`<entry id>#vocab:recognize` — the item id Word Lab uses for vocabulary
recognition — so a word that is hard here is scheduled the same way there. A
matching game records a session and a best time; it does not touch the
scheduler, because speed is not recall.

## Checking

```
npm run test:products            # this folder honours the product contract
npm run build:study-sets         # regenerate the catalog this page reads
npm run validate                 # repository gates, including the catalog check
```

## Ownership

`word.*` facets belong to COSYdictionary. This page presents the entries and
grades recognition; it does not conjugate, decline or test speaking. Those live
in [COSYtools Form Lab](https://cosylanguages.github.io/COSYtools/practice/) and
[COSYpractice](https://cosylanguages.github.io/COSYpractice/). The contract is in
[`docs/practice.md`](../../docs/practice.md).

## Not in this version

Typed production (`Write`), spelling from audio (`Spell`), the adaptive `Learn`
round and the generated `Test` are the next phases; they need the
`word.vocab.produce` facet added to the ownership table first. Until then this
page only presents and grades recognition.
