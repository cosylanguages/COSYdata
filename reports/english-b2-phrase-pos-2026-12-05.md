# English B2 phrase part of speech, 2026-12-05

Added `pos` to all **210** English B2 entries with `form: phrase` that lacked it.

| Part of speech | Entries |
| --- | ---: |
| sentence | 55 |
| verb | 53 |
| adverb | 52 |
| preposition | 20 |
| noun | 13 |
| adjective | 11 |
| conjunction | 4 |
| interjection | 2 |

The validator's `pos missing` count fell from 1,292 to **1,082**.

## Decisions

- Full opinions, clauses and discourse formulas use `sentence`:
  `I'm inclined to think`, `It goes without saying`,
  `The bottom line is`, `With all due respect` is an `interjection`.
- Action and discussion phrases use `verb`: `break a deadlock`,
  `diffuse tension`, `pose a challenge`, `rock the boat`,
  `strike a balance`.
- Discourse and time adverbials use `adverb`: `all the same`,
  `as a rule`, `in hindsight`, `on the whole`, `to a large extent`.
- Prepositional phrases use `preposition`: `as opposed to`,
  `in accordance with`, `in the wake of`, `on behalf of`,
  `with respect to`.
- Descriptive phrases use `adjective`: `against the clock`,
  `black and white`, `out of your depth`, `poles apart`, `up to speed`.
- Noun phrases use `noun`: `a case in point`, `a paradigm shift`,
  `flawed logic`, `sound reasoning`, `work-life integration`.
- `considering that`, `given that`, `granted that` and
  `on the grounds that` use `conjunction`.

## Remaining POS gaps

English has **397** entries left: C1 200, C2 194, plus 3 non-phrase
entries. The other languages have **685**.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
