# English B1 literal meanings, 2026-12-05

Added `literal_meaning` to all **179** English B1 idioms that lacked it.

| Measure | Before | After |
| --- | ---: | ---: |
| English B1 idioms missing `literal_meaning` | 179 | **0** |
| All idioms/proverbs missing `literal_meaning` | 3,216 | **3,037** |

## Approach

Each value gives the literal, word-by-word reading. Examples:

| Idiom | Literal meaning |
| --- | --- |
| `add fuel to the fire` | put more material on burning flames |
| `bite the hand that feeds you` | sink teeth into the hand giving food |
| `burn the candle at both ends` | set fire to a candle at its two ends |
| `catch someone red-handed` | grab a person with red hands |
| `kick the bucket` | strike a pail with the foot |
| `spill one's guts` | let one's internal organs fall out |
| `throw in the towel` | cast a cloth into the ring |
| `walking on eggshells` | stepping on the hard outer coverings of eggs |

Two values were adjusted to avoid repeating the definition exactly:
`as well as` and `pros and cons`.

## Classification note

A large share of the B1 list is compositional rather than figurative:
`all the time`, `at home`, `at work`, `go home`, `go shopping`,
`go to sleep`, `have fun`, `keep clean`, `keep quiet`, `make a decision`,
`make a mistake`, `make friends`, `make noise`, `pay attention`,
`take a break`, `take a seat`. They carry `form: idiom` today, so they
needed a literal paraphrase. A later classification pass should move them
to `form: phrase` or `form: verb`.

## Daily calendars

`npm run build:daily -- --from 2026-09-01 --months 20` was run.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `node scripts/audit-unit-model.cjs` reports `literal_meaning missing: 3037`
- all 14 test suites pass
