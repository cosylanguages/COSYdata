# English A2 literal meanings, 2026-12-05

Added `literal_meaning` to all **109** English A2 idioms that lacked it.

| Measure | Before | After |
| --- | ---: | ---: |
| English A2 idioms missing `literal_meaning` | 109 | **0** |
| All idioms/proverbs missing `literal_meaning` | 3,325 | **3,216** |

## Approach

Each value gives the literal, word-by-word reading rather than the
figurative definition. Examples:

| Idiom | Literal meaning |
| --- | --- |
| `a drop in the ocean` | a single drop of water in the sea |
| `bite off more than one can chew` | tear off a piece larger than the mouth can grind |
| `break someone's heart` | fracture the heart of a person |
| `hit the roof` | strike the top of a building |
| `raining cats and dogs` | falling animals from the sky |
| `spill the tea` | let the tea fall out |
| `wear one's heart on one's sleeve` | have one's heart on the outside of one's sleeve |

Two values were adjusted to avoid repeating the definition exactly:
`hard to believe` and `run late`.

## Note on classification

Some of the 109 units are compositional rather than figurative:
`a piece of advice`, `be in charge of`, `change one's mind`, `give a ride`,
`keep a secret`, `make a living`, `make sense`, `run late`, `your turn`.
They received a literal paraphrase because they currently carry
`form: idiom`. A later classification pass may move them to `form: phrase`
or `form: verb`, which would remove the `literal_meaning` requirement.

## Daily calendars

`npm run build:daily -- --from 2026-09-01 --months 20` was run because
the daily cards embed the changed entries.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `node scripts/audit-unit-model.cjs` reports `literal_meaning missing: 3216`
- all 14 test suites pass
