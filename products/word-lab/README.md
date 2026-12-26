# Word Lab

Practice what this repository knows. Vocabulary recognition and recall run for A1–A2 in all 14
languages. Number and plural run for every language; gender runs for French, Italian, Spanish,
Portuguese, German, Russian, Greek and Breton. French also has definite/indefinite/partitive articles
and adjective agreement. Each question uses a word from `vocabulary/<lang>/`, a short answer, and an
explanation taken from the entry itself. Gender answers come from the entry's `gender` field; number
and plural answers come from `countability` and `plural_form`; article answers come from `gender` and
the article rules; agreement answers come from the entry's four adjective forms; vocabulary
recognition answers come from the entry's definition; recall answers are the entry's headword. None
is a guess.

## Files

| File | Role |
| --- | --- |
| `index.html` | Markup only. Empty containers, no questions. |
| `word-lab.css` | Layout and accents. Colour, spacing and type come from tokens. |
| `word-lab.js` | Loads the selected facet's item feed, runs a set and grades answers. |

## What it needs

Everything below is read at runtime. Nothing else in the repository is touched.

```
products/word-lab/                         this folder, self-contained
products/word-lab/favicon.png              favicon
shared/cosy-theme.js                       theme toggle
shared/vendor/css/fonts.css                self-hosted fonts
shared/vendor/tokens.css                   design tokens
shared/vendor/practice-kit/scheduler.js    canonical SRS scheduler from COSYpractice
shared/vendor/practice-kit/store.js        canonical study store (cosy_study_v1)
practice/manifest.json                     what COSYdictionary publishes
practice/items/<lang>/gender/index.json        gender levels and counts
practice/items/<lang>/gender/<level>.json      gender shards (a1..c2)
practice/items/<lang>/number/index.json        number levels and counts
practice/items/<lang>/number/<level>.json      number shards (a1..c2)
practice/items/<lang>/plural/index.json        plural levels and counts
practice/items/<lang>/plural/<level>.json      plural shards (a1..c2)
practice/items/fr/agreement/index.json     agreement levels and counts
practice/items/fr/agreement/<level>.json   agreement shards (a1..c2)
practice/items/fr/article.definite/index.json      definite article levels and counts
practice/items/fr/article.definite/<level>.json    definite article shards (a1..c2)
practice/items/fr/article.indefinite/index.json    indefinite article levels and counts
practice/items/fr/article.indefinite/<level>.json  indefinite article shards (a1..c2)
practice/items/fr/article.partitive/index.json     partitive article levels and counts
practice/items/fr/article.partitive/<level>.json   partitive article shards (a1..c2)
practice/items/<lang>/vocab.recognize/index.json   vocabulary levels and counts
practice/items/<lang>/vocab.recognize/<level>.json vocabulary shards (a1..a2)
practice/items/<lang>/vocab.recall/index.json      recall levels and counts
practice/items/<lang>/vocab.recall/<level>.json    recall shards (a1..a2)
```

Paths are relative, so the folder works at this depth. To move it deeper, move the `../../`
prefix of the shared and practice paths with it. Open `?lang=<code>` to preselect a language and
`&facet=<facet>` to preselect a deck; unavailable facets are hidden for that language.

## How it works

1. Read `practice/manifest.json` to find the selected facet (`word.gender`, `word.number`,
   `word.plural`, `word.agreement`, `word.article.definite`, `word.article.indefinite`,
   `word.article.partitive`, `word.vocab.recognize` or `word.vocab.recall`) for the selected
   language.
2. Read that deck's `index.json` to populate the level selector.
3. Fetch one level shard. Every item carries the entry id, the prompt, the answer, the explanation
   and the source path. Choice items also carry their options; recall items carry a definition and
   a `type` answer.
4. Ask up to ten questions. Due items come first, then new ones; when neither is left, the set is
   filled from the level at random.
5. Grade each answer `good` or `again` into COSYpractice's study store. The store key is
   `cosy_study_v1` and the item id is the vocabulary entry id plus `#gender`, `#number`, `#plural`,
   `#agreement:fs`/`#agreement:ms`, `#article:<kind>`, `#vocab:recognize` or `#vocab:recall`, so
   Practice Studio and Study Sets schedule the same word the same way.

## Editing

Change the feed through its generator, never here:

```
npm run build:practice
```

The page renders whatever the feed says. If a level is missing, the selector does not offer it.

## Checking

```
npm run check:practice     # registry, schema, ids and feeds are consistent
npm run test:practice      # the generator and the feed contract
npm run test:products      # this folder still honours the product contract
```

## Ownership

`word.gender`, `word.number`, `word.plural`, `word.article.*`, `word.agreement`,
`word.vocab.recognize` and `word.vocab.recall` belong to COSYdictionary. Conjugation, verb +
preposition, phrasal verbs,
declension and collocations belong to COSYtools; speaking, writing and mixed review belong to
COSYpractice. The full contract is in [`docs/practice.md`](../../docs/practice.md).
