# English A1 phrase part of speech, 2026-12-05

Added `pos` to all **98** English A1 entries with `form: phrase` that lacked it.

| Part of speech | Entries |
| --- | ---: |
| sentence | 46 |
| interjection | 24 |
| verb | 19 |
| noun | 4 |
| adverb | 3 |
| adjective | 2 |

The validator's `pos missing` count fell from 1,694 to **1,596**.

## Decisions

- Full questions and statements use `sentence`: `How are you`,
  `What's your name`, `I don't understand`, `That's right`.
- Fixed social formulas use `interjection`: `Good morning`, `Thank you`,
  `Excuse me`, `Nice to meet you`, `You're welcome`.
- Imperatives and verb collocations use `verb`: `Turn left`, `Hurry up`,
  `Raise your hand`, `Agree with`.
- Noun phrases use `noun`: `no meat`, `quarter past`.
- Time and place adverbials use `adverb`: `over there`, `right here`,
  `straight ahead`.
- Evaluative phrases use `adjective`: `not bad`, `to go`.

## Remaining

English A2 phrases are the next batch: 135 entries. The other languages
have 1,463 phrase or multiword entries without `pos`.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
