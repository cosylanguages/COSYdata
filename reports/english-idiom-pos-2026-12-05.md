# English idiom POS, 2026-12-05

> Correction, 2026-12-05: 23 of these entries were literal fixed phrases,
> not idioms. They are now `form: phrase` with `unit_type: collocation`. See
> `reports/english-idiom-classification-2026-12-05.md`.

Added `pos` to 118 English idioms whose function is unambiguous from their
definition and normal use.

| POS | Count |
| --- | ---: |
| adverb | 49 |
| adjective | 44 |
| noun | 25 |

The adverbs are time, place, manner and frequency phrases such as `all day
long`, `by heart`, `in a nutshell`, `step by step` and `word for word`. The
adjectives are predicative phrases such as `as good as new`, `at loggerheads`,
`down to earth`, `in charge`, `on the fence` and `up to date`. The nouns are
nominal idioms such as `baker's dozen`, `crocodile tears`, `elbow room`,
`peace of mind`, `pros and cons` and `zero tolerance`.

Deliberately excluded:

- sentence-like sayings and proverbs (`every cloud has a silver lining`,
  `curiosity killed the cat`, `when pigs fly`);
- verb idioms, which need a separate check of transitivity and argument
  structure;
- phrases that function equally as adverb and adjective (`hand in hand`,
  `under lock and key`, `on holiday`).

## Audit movement

| Field | Before | After |
| --- | ---: | ---: |
| `pos` missing | 2,890 | **2,772** |

219 English idioms still lack `pos`: 40 at A2, 61 at B1, 30 at B2, 48 at C1 and
40 at C2.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`
- all 14 test suites pass
