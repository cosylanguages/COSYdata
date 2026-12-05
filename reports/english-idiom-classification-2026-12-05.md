# English idiom classification audit, 2026-12-05

The earlier 118-entry POS batch treated every entry in `form: idiom` as a true
idiom. That was too broad. This audit separates literal fixed phrases and
proverbs from idioms.

## Corrections

### Literal phrases moved from `idiom` to `phrase` (23)

`all day long`, `arm in arm`, `as soon as possible`, `at night`, `by car`,
`by chance`, `by mistake`, `by train`, `day and night`, `for ever`,
`here and there`, `in a hurry`, `in future`, `on purpose`, `on the phone`,
`on the way`, `on TV`, `over and over`, `side by side`, `step by step`,
`without doubt`, `word for word`, `sooner than expected`.

Each now has `form: phrase`, `pos: adverb`, `unit_type: collocation`. Old
`:idiom` IDs are aliases to the new `:phrase` IDs.

### Proverbs moved from `idiom` to `proverb` (12)

`all roads lead to Rome`, `beggars can't be choosers`, `blood is thicker than
water`, `curiosity killed the cat`, `every cloud has a silver lining`,
`ignorance is bliss`, `it takes two to tango`, `like father, like son`,
`no pain, no gain`, `once bitten, twice shy`, `out of sight, out of mind`,
`pot calling the kettle black`.

Each now has `form: proverb`, `pos: sentence`, `unit_type: proverb`,
`register: neutral` and a `literal_meaning`. Old `:idiom` IDs are aliases.

### Missing IPA added

Two phrases and eleven proverbs had an empty `transcription`. They now carry
UK IPA and a `us` variant.

## Audit movement

| Check | Before | After |
| --- | ---: | ---: |
| `pos` missing | 2,772 | **2,758** |
| `literal_meaning` missing | 3,371 | **3,336** |
| `register` missing | 3,399 | **3,364** |
| quality findings | 5,176 | **5,163** |
| `form: idiom` | 3,452 | **3,417** |
| `form: phrase` | 2,240 | **2,263** |
| `form: proverb` | 50 | **62** |

## Still to review

- Closed 2026-12-05: the last four literal phrases (`in person`, `in public`,
  `on holiday`, `out of town`) are now `form: phrase` with `pos: adverb` and
  `unit_type: collocation`. See `reports/english-verb-idiom-pos-2026-12-05.md`.
- Nineteen sentence-like entries still use `form: idiom` with `pos: sentence`.
  Some are proverbs, some are imperative formulas or sayings. They need a
  proverb/saying/formula decision.
- Closed 2026-12-05: 10 clear similes now use `unit_type: simile`; 136 idiom
  entries with placeholder `synonyms` had the field removed. See
  `reports/safe-unit-cleanups-2026-12-05.md`.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`
- all 14 test suites pass
