# English verb idiom POS, 2026-12-05

Added `pos: verb` to 100 English idioms that are unmistakably verb phrases.
Also moved the last four literal adverbial phrases out of `form: idiom`.

## Verb idioms (100)

Examples: `cook the books`, `hit the spot`, `come clean`, `burn bridges`,
`weather the storm`, `sit on the fence`, `turn the tide`, `foot the bill`,
`bite your tongue`, `play it by ear`, `toe the line`, `move the goalposts`.

These are base-form or imperative verb phrases, not noun, adjective or adverb
units. No IDs changed.

## Literal phrases moved to `phrase` (4)

`in person`, `in public`, `on holiday`, `out of town`.

Each now has `form: phrase`, `pos: adverb`, `unit_type: collocation`. Old
`:idiom` IDs are aliases to the new `:phrase` IDs. Their examples are all
adverbial, so `pos: adverb` is the right primary label.

## Audit movement

| Check | Before | After |
| --- | ---: | ---: |
| `pos` missing | 2,758 | **2,654** |
| English idiom `pos` missing | 205 | **101** |
| `literal_meaning` missing | 3,336 | **3,332** |
| `register` missing | 3,357 | **3,353** |
| `transitivity` missing | 5,853 | **5,908** |
| `form: idiom` | 3,417 | **3,413** |
| `form: phrase` | 2,263 | **2,267** |

`transitivity` missing rose by 55 because 100 entries are now counted as verb
idioms. Of those, 45 already carried `transitivity`; 55 now need it. This is a
report-only backlog, not a validation failure.

## Remaining English idiom POS

101 English idioms still had no `pos` after this batch. A second batch of 54
closed most of the clear adverb, adjective, noun and interjection cases; 47
remain. See `reports/english-idiom-pos-2-2026-12-05.md`.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`
- all 14 test suites pass
