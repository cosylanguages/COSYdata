# English C2 phrase part of speech, 2026-12-05

Added `pos` to all **194** English C2 entries with `form: phrase` that lacked it.

| Part of speech | Entries |
| --- | ---: |
| verb | 76 |
| sentence | 56 |
| adverb | 29 |
| noun | 21 |
| adjective | 8 |
| preposition | 3 |
| interjection | 1 |

The validator's `pos missing` count fell from 882 to **688**.

## Decisions

- Infinitive and action idioms use `verb`: `to hold the line`,
  `to set the tone`, `to speak truth to power`, `to gild the lily`.
- Proverbs and complete clauses use `sentence`: `still waters run deep`,
  `the proof is in the pudding`, `I rest my case`,
  `you can't have your cake and eat it too`.
- Discourse and Latin adverbials use `adverb`: `ad infinitum`,
  `in the final analysis`, `ipso facto`, `per se`,
  `without equivocation`.
- Noun phrases use `noun`: `calculated ambiguity`,
  `the wisdom of hindsight`, `unfinished business`,
  `strategic vagueness`.
- Descriptive phrases use `adjective`: `bona fide`, `de facto`,
  `prima facie`, `pro bono`, `sui generis`.
- `in light of evidence` and `on a par with` use `preposition`.
- `Ladies and gentlemen` uses `interjection`.

## Result

English phrase POS coverage is complete: **1,006 / 1,006** phrases across
A1-C2 now carry `pos`.

The remaining `pos missing` count is **688**: 685 phrase or multiword
entries in the other thirteen languages, plus 3 English non-phrase entries.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
