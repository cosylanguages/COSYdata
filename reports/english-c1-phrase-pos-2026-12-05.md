# English C1 phrase part of speech, 2026-12-05

Added `pos` to all **200** English C1 entries with `form: phrase` that lacked it.

| Part of speech | Entries |
| --- | ---: |
| verb | 75 |
| sentence | 57 |
| adverb | 40 |
| noun | 15 |
| adjective | 9 |
| interjection | 2 |
| preposition | 2 |

The validator's `pos missing` count fell from 1,082 to **882**.

## Decisions

- Infinitive and action idioms use `verb`: `to call someone's bluff`,
  `to find common ground`, `to read the room`, `to soften the blow`.
- Full opinions, clauses and rhetorical formulas use `sentence`:
  `I stand corrected`, `It follows that`, `Therein lies the problem`,
  `When push comes to shove`.
- Discourse and stance adverbials use `adverb`: `by definition`,
  `in essence`, `in the grand scheme of things`, `technically speaking`.
- Noun phrases use `noun`: `a means to an end`, `carte blanche`,
  `crux of the matter`, `root cause`.
- Descriptive phrases use `adjective`: `at a loose end`,
  `conspicuously missing`, `null and void`, `on the back foot`.
- `fair point` and `no pun intended` use `interjection`.
- `far from being` and `in fairness to` use `preposition`.

## Remaining POS gaps

English has **197** entries left: C2 194 plus 3 non-phrase entries.
The other languages have **685**.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
