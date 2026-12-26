# Study Sets

Build a set out of the dictionary's own words, then study it.

The dictionary already knows every word: its level, theme, part of speech, a
definition in its own language and an example. This page lets a learner choose a
slice of that — "German, A1, numbers, zero to nine" — and work on exactly those
words.

## What it does

- **Theme browser.** Pick a language and level, then a theme on the left. The
  right panel lists the theme's words and its decks. Themes with published sets
  (`numbers` today) use the generated ranges; other themes split into sub-decks
  when at least two sub-themes hold two or more words. The selected deck feeds
  every mode below.
- **Custom set filters.** The collapsed builder keeps the full catalogue:
  multi-select level, theme, sub-theme, part of speech and a text search over
  words and definitions. The count updates as you narrow.
- **Your set.** Tick words in the list, add everything the current filter shows,
  or paste a list of words. A set is a list of entry ids, so it survives
  dictionary edits. A theme deck fills the same working set, so you can add or
  remove words before saving.
- **List.** The set as a register: word, transcription, definition, example,
  grammar. Printable.
- **Deck status.** For the selected deck, the panel shows how many words are new,
  due, learning and learned. **Study** starts the due words first, then up to five
  new words, with at most 20 words in the session. The counts come from the
  shared store and describe words, not a learner profile: there is no account and
  no recommendation layer.
- **Flashcards.** Word on the front, definition and example on the back. Turn
  the card over, then grade it Again / Hard / Good / Easy; each button shows the
  interval it will schedule. This is recognition practice and goes to the
  recognition card.
- **Learn.** Read the definition and choose the word. This is also recognition
  practice.
- **Write.** Read the definition and type the word, with on-screen buttons for
  special letters or the whole alphabet. Missed words return until answered.
  This is production practice and goes to the recall card.
- **In context.** Fill the blank in the word's own example sentence. The answer
  is typed with the same letter buttons as Write; after an attempt the card shows
  the word, transcription, definition, example and audio. This is also production
  practice. If the example does not contain the exact headword, the mode falls
  back to the definition clue rather than inventing a sentence.
- **Mixed review.** A session chooses the task per word: Learn a new word, Write
  it once recognition is in place, and use In context when both sides have been
  seen. The due-plus-new **Study** button uses this mode.
- **Review mistakes.** After Flashcards, Learn, Write, In context or Mixed
  review, the words that were missed stay together behind one button, so a weak
  set can be repeated immediately instead of replaying the whole deck.
- **Match.** A warm-up, not a graded test: six pairs at your own pace, in three
  flavours: word ↔ definition, word ↔ emoji (an emoji or a drawn image — the page
  treats both as one visual cue), and word ↔ opposite. Opposites use reciprocal
  antonym pairs from `shared/data/vocabulary-relations.json`, fetched only when
  that flavour is chosen; a word appears in at most one pair, and a set with too
  few pairs says so instead of inventing one. Records a session; it does not
  touch the scheduler or keep a speed score.
- **Practice modes.** Flashcards, Learn, Write, In context, Mixed review, Spell,
  Unscramble, Match and the printable word list all run on the selected deck.
- **Spell.** Hear the word and type it; the meaning can be revealed as a hint.
  Records a session but does not grade the store.
- **Unscramble.** The definition, emoji and pronunciation are shown and the
  word's letters are shuffled; put them in order, with a Listen hint. Records a
  session but does not grade the store.
- **Pronunciation.** A Listen button on flashcards and in Spell and Unscramble.
  The page ranks the browser's installed voices so a Natural/Neural/Enhanced
  voice is preferred over the default robotic one, and the learner can choose a
  voice per language. There are no audio files and no server; a cloud or neural
  engine can be swapped in behind the same `speak()` call later.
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
shared/vendor/practice-kit/scheduler.js    canonical SRS scheduler from COSYpractice
shared/vendor/practice-kit/store.js        canonical study store (cosy_study_v1)
stats.json                                 the language list and entry counts
vocabulary/<lang>/search-index.json        the words, definitions, examples and grammar
shared/data/study-sets/index.json          the categories and which languages publish them
shared/data/study-sets/<lang>.json         the published sets and their entry ids
shared/data/vocabulary-relations.json      reciprocal antonyms, fetched only for word ↔ opposite matching
shared/emoji/openmoji/map.json             grapheme → OpenMoji hexcode, so emoji are drawn as SVG
shared/emoji/openmoji/color/svg/*.svg      the pinned OpenMoji graphics (CC BY-SA 4.0)
images/words/<name>.png                    project-owned drawings, used when an entry has an image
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

The Numbers theme shows these generated ranges directly. The catalogue's
`all numbers` set is replaced by the theme-wide `All words` deck, so the theme
and its decks have one "all" entry.

## Progress

Flashcard and Learn grades are written to COSYpractice's study store under
`<entry id>#vocab:recognize`. Write and In context use `<entry id>#vocab:recall`,
the recall facet published by Word Lab. Keeping the two cards separate means a
word is not called learned just because its meaning was recognised once. The
deck counts **learned** only when the recognition and recall cards are both in a
mastered box.

Flashcards offer Again / Hard / Good / Easy with the next interval on each
button. The **Study** action takes due words first, then up to five new words,
and never more than 20 words. Match records a session but does not touch the
scheduler or keep a speed score, because speed is not recall.

The store lives in this browser. The deck status counts words by scheduler
state; it is not a learner profile, a login or a recommendation layer.

## Checking

```
npm run test:products            # this folder honours the product contract
npm run build:study-sets         # regenerate the catalog this page reads
npm run validate                 # repository gates, including the catalog check
```

## Ownership

`word.*` facets belong to COSYdictionary. This page presents the entries and
grades word knowledge; it does not conjugate, decline or test speaking. Those live
in [COSYtools Form Lab](https://cosylanguages.github.io/COSYtools/practice/) and
[COSYpractice](https://cosylanguages.github.io/COSYpractice/). The contract is in
[`docs/practice.md`](../../docs/practice.md).

## Not in this version

Audio uses the browser's speech voices; there are no audio files and no cloud or
neural engine. Speaking practice (`form.*`) stays in COSYtools and COSYpractice.
There is no account and no server: sets, progress and voice choices live in this
browser. Pronunciation scoring, account sync and a separate timed speed mode are
not included; the deck status and the due-plus-new Study session are the spaced
review layer.
