# Safe unit cleanups, 2026-12-05

High-confidence fixes that need no further linguistic review.

## Changes

| Change | Entries |
| --- | ---: |
| Russian C1-C2 nouns given `animacy: inanimate` | 60 |
| Formula entries given `register` | 7 |
| English similes given `unit_type: simile` | 10 |
| Idiom entries with placeholder `synonyms` removed | 136 |

Unique entries changed: **211** (60 Russian, 151 English).

### Russian animacy

All 60 Russian nouns missing `animacy` are C1 or C2 and denote concepts,
processes, technologies or objects. Each now has `animacy: inanimate`.
Russian A1-B2 was already complete; Russian now has `animacy` on all 1,460
nouns.

### Register

| Entry | Register |
| --- | --- |
| `en:break-a-leg:idiom` | informal |
| `en:you-are-welcome:phrase` | neutral |
| `en:take-care:phrase` | informal |
| `en:no-problem:phrase` | informal |
| `en:good-luck:phrase` | neutral |
| `en:long-time-no-see:phrase` | informal |
| `en:all-the-best:phrase` | neutral |

`en:no-problem:phrase` also had the malformed definition "used to indicate
refusal problem"; it now reads "Used to say that something is not a problem."

### Similes

These now carry `unit_type: simile`:

`easy as pie`, `like clockwork`, `as good as new`, `fit as a fiddle`,
`clear as day`, `mad as a hatter`, `clear as a bell`, `cool as a cucumber`,
`as quiet as a mouse`, `clear as crystal`.

### Placeholder synonyms

136 English idioms had `synonyms` consisting only of `tacit expression`,
`nuanced form` and `subtle indication`. None are synonyms. The field was
removed. `shared/data/vocabulary-relations.json` was rebuilt.

## Audit movement

| Check | Before | After |
| --- | ---: | ---: |
| `animacy` missing | 0 | **0** |
| `register` missing | 3,364 | **3,357** |
| idiom placeholder synonym entries | 136 | **0** |
| quality findings | 4,390 | **4,390** |

The `animacy` audit only checks Russian A1-B2, which was already complete.
The 60 C-level nouns are now covered too.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`
- all 14 test suites pass
