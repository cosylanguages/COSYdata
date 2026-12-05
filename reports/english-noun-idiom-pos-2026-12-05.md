# English noun, adjective and adverb idiom POS, 2026-12-05

Added `pos` to **160 English phrases and idioms** whose definitions describe a
noun, adjective or adverb rather than a verb.

| POS | Entries |
| --- | ---: |
| noun | 152 |
| adverb | 6 |
| adjective | 2 |
| **Total** | **160** |

By form: 101 idioms and 59 phrases.

## Method

The first pass selected English `phrase`/`idiom` entries where:

- the first definition starts with an article or determiner
  (`a`, `an`, `the`, `something`, `someone`, `somebody`, `anyone`, `anything`);
- the headword contains no finite auxiliary, modal, known verb lemma or known
  past form;
- the entry is not a formula, greeting, proverb, sentence or adverbial phrase.

That pass tagged 123 entries (59 phrases, 64 idioms) as `noun`.

A second review covered English idioms whose definitions clearly describe a
noun but whose headwords contain a verb homograph (`clean slate`, `close call`,
`face value`, `safe bet`, …). It added 29 nouns, 6 adverbs and 2 adjectives.

The following were deliberately left out because they are formulas, sentences
or adverbial phrases, not nouns:

`good morning`, `good afternoon`, `good evening`, `good night`,
`you're welcome`, `what's up?`, `not much`, `if that's alright`,
`weather's nice today`, `to each their own`, `the jury's still out on`,
`when in Rome`, `time will tell`, `when pigs fly`,
`from the sublime to the ridiculous`, `to a large extent`, `in absentia`,
`on a related note`, `at odds with`, `going Dutch`, `service included`,
`ladies and gentlemen`, `yours faithfully`, `yours sincerely`,
`more than half`, `less than a quarter`, `too many`.

## Effect

`pos` missing: **4,305 → 4,145**.

The remaining 4,145 gaps are:

- 2,296 idioms
- 1,800 phrases
- 49 English entries typed as `conjunction`

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`: 0 `pos`/`form` mismatches
- quality audit: 5,178 findings, 0 new
- all 14 test suites pass
