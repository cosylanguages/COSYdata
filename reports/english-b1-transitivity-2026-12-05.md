# English B1 verb transitivity, 2026-12-05

Added `transitivity` to **401** English B1 verbs.

| Value | Entries |
| --- | ---: |
| `transitive` | 262 |
| `ambitransitive` | 40 |
| `prepositional` | 39 |
| `intransitive` | 38 |
| `complex_transitive` | 14 |
| `ditransitive` | 7 |
| `copular` | 1 |
| **Total** | **401** |

The validator's `transitivity missing` count fell from 2,214 to **1,813**.

## Decisions

- `remain` is `copular` in the sense "continue to be in a state".
- Complement-taking verbs such as `advise`, `assure`, `command`,
  `enable`, `induce`, `inform`, `notify`, `request`, `require`, `warn`,
  `authorize`, `prohibit`, `recommend` and `suggest` are
  `complex_transitive`.
- Verbs with direct and indirect objects such as `announce`, `broadcast`,
  `distribute`, `donate`, `export`, `import`, `ship` and `recommend` are
  `ditransitive`.
- Fixed-preposition verbs such as `aim at`, `approve of`, `accuse of`,
  `associate with`, `collaborate with`, `compete with`, `cope with`,
  `deal with`, `focus on`, `insist on`, `rely on`, `respond to`,
  `react to`, `result from`, `stem from`, `struggle with` and `vote for`
  are `prepositional`.
- Phrasal verbs were classified by their unit behaviour. For example
  `give in`, `drop out`, `fall apart`, `pass out`, `touch down` are
  `intransitive`; `take on`, `bring about`, `carry out`, `sort out` are
  `transitive`; `take over`, `make up`, `back up`, `cut back` are
  `ambitransitive`; `put up with`, `come up with`, `look down on`,
  `get away with` are `prepositional`.

## Non-verbal entries left for review

Sixty-five B1 entries are tagged `form: verb` but are not verbs, or are
inflected forms or noun phrases. They were not given `transitivity`; see
`reports/needs-review/english-b1-nonverbs-2026-12-05.md`.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
