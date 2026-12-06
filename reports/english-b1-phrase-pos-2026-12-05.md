# English B1 phrase part of speech, 2026-12-05

Added `pos` to all **169** English B1 entries with `form: phrase` that lacked it.

| Part of speech | Entries |
| --- | ---: |
| sentence | 56 |
| verb | 41 |
| adverb | 31 |
| preposition | 12 |
| adjective | 11 |
| noun | 10 |
| determiner | 3 |
| interjection | 3 |
| conjunction | 2 |

The validator's `pos missing` count fell from 1,461 to **1,292**.

## Decisions

- Full opinions, questions and clauses use `sentence`: `I completely disagree`,
  `As far as I'm concerned`, `It's up to you`, `That's a fair point`.
- Action and discussion phrases use `verb`: `address an issue`,
  `bear in mind`, `hit the books`, `narrow down`, `wing it`.
- Discourse and time adverbials use `adverb`: `above all`, `for instance`,
  `in conclusion`, `on average`, `to summarize`.
- Prepositional phrases use `preposition`: `according to`, `in favour of`,
  `in the event of`, `when it comes to`.
- Descriptive phrases use `adjective`: `comfortable with`, `on hold`,
  `torn between`, `subject to availability`.
- Noun phrases use `noun`: `a sharp increase`, `backup plan`,
  `cause and effect`, `plan B`.
- Quantity phrases use `determiner`: `less than a quarter`,
  `more than half`, `nearly half`.
- Formal sign-offs use `interjection`: `yours faithfully`,
  `yours sincerely`; `to whom it may concern` is also `interjection`.
- `due to the fact that` and `not only...but also` use `conjunction`.

## Remaining POS gaps

English has **607** entries left: B2 210, C1 200, C2 194, plus 3
non-phrase entries. The other languages have **685**.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
