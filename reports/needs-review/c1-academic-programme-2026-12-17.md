# C1 academic programme — completion summary

Date: 2026-12-17

The C1 academic lists were completed for the eight in-scope languages:
German, Greek, English, Spanish, French, Italian, Portuguese and Russian.

## Work completed in this session

- **German** — 126 remaining "other" concepts at B2 (72 nouns, 34 verbs,
  31 adjectives, 3 function words). Report: `c1-other-terms-de-2026-12-17.md`.
- **Greek** — 91 remaining "other" concepts at C1 (43 nouns, 19 verbs,
  26 adjectives, 2 function words). Report: `c1-other-terms-el-2026-12-17.md`.
- **Italian** — 97 remaining "other" concepts at C1 (44 nouns, 21 verbs,
  29 adjectives, 3 function words). Report: `c1-other-terms-it-2026-12-17.md`.
- **Portuguese** — 122 remaining "other" concepts at B2 (72 nouns, 34 verbs,
  31 adjectives, 3 function words). Report: `c1-other-terms-pt-2026-12-17.md`.
- **Russian** — 101 remaining "other" concepts at C1 (42 nouns, 22 verbs,
  31 adjectives, 2 function words). Report: `c1-other-terms-ru-2026-12-17.md`.
- **Spanish** — 125 remaining "other" concepts at B2 (72 nouns, 34 verbs,
  31 adjectives, 3 function words). Report: `c1-other-terms-es-2026-12-17.md`.

Every added entry carries `replaces` with a simpler word in the same
language. Where an entry already existed, `replaces` was added to it.

## Final coverage check

A cross-language check of the complete academic lists found the last gaps:

- **English** — 12 words added at C1: `curtail`, `distort`, `restrain`;
  `abundant`, `cumulative`, `deficient`, `divergent`, `influential`,
  `pertinent`, `reciprocal`, `tedious`, `unanimous`.
- **French** — 11 words added at C1: `justification`, `défenseur`;
  `simplifier`, `baser`, `répliquer`, `déformer`, `retenir`; `candide`,
  `décourageant`, `divergent`, `fastidieux`.

After these additions, all eight languages pass the existence check for the
full C1 academic word lists (verbs, precision adjectives and other terms).

## Checks

- `npm run build` — pass
- `npm run build:pwa` — pass
- `npm run validate` — pass
- `audit:coverage`, `audit:core`, `audit:content`, `audit:units`,
  `audit:valency` — pass
- All 25 `test:*` suites — pass
