# English idiom POS, second batch, 2026-12-05

Tagged 54 more English idioms whose primary part of speech is clear.

## Breakdown

| POS | Count | Examples |
| --- | ---: | --- |
| adverb | 23 | `on a shoestring`, `hand in hand`, `at work`, `behind the scenes`, `by the book` |
| adjective | 26 | `at a crossroads`, `last-minute`, `off the hook`, `all ears`, `tongue-in-cheek` |
| noun | 3 | `fine-tooth comb`, `devil in the detail`, `fish out of water` |
| interjection | 2 | `never mind`, `what on earth` |

No IDs changed.

## Audit movement

| Check | Before | After |
| --- | ---: | ---: |
| `pos` missing | 2,654 | **2,600** |
| English idiom `pos` missing | 101 | **47** |

## Remaining English idiom POS

47 entries remain. They are mostly:

- sentence-like sayings and proverbs still typed `form: idiom`
- participial phrases such as `walking on air`, `facing the music`
- a few adjective/adverb hybrids such as `off the cuff`, `under the radar`

They need a form decision, not just a POS guess.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`
- all 14 test suites pass
