# English B2 verb transitivity, 2026-12-05

Added `transitivity` to **282** English B2 verbs.

| Value | Entries |
| --- | ---: |
| `transitive` | 151 |
| `prepositional` | 46 |
| `intransitive` | 39 |
| `ambitransitive` | 35 |
| `ditransitive` | 8 |
| `complex_transitive` | 3 |
| **Total** | **282** |

The validator's `transitivity missing` count fell from 1,813 to **1,531**.

## Decisions

- `ensure`, `presume` and `prompt` are `complex_transitive`: they take a
  that-clause or an object + infinitive complement.
- `allocate`, `ascribe`, `assist`, `attribute`, `derive`, `dictate`,
  `propose` and `redistribute` are `ditransitive`.
- Fixed-preposition verbs such as `adhere to`, `attribute to`,
  `coincide with`, `comply with`, `conform to`, `correlate with`,
  `culminate in`, `derive from`, `discriminate against`, `emerge from`,
  `inquire about`, `originate from`, `reside in` and `speculate about`
  are `prepositional`.
- Phrasal verbs were classified by their unit behaviour. For example
  `act up`, `back down`, `branch out`, `cave in`, `flare up`, `go under`
  are `intransitive`; `fine-tune`, `factor in`, `mull over`, `phase out`,
  `tone down`, `weed out` are `transitive`; `kick off`, `sail through`
  are `ambitransitive`; `account for`, `bank on`, `boil down to`,
  `count on`, `delve into`, `live up to`, `opt out of`, `wade through`
  are `prepositional`.

## Non-verbal entries left for review

Twenty-five B2 entries are tagged `form: verb` but are not verbs, or are
inflected forms or duplicated phrases with `to`. They were not given
`transitivity`; see
`reports/needs-review/english-b2-nonverbs-2026-12-05.md`.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
