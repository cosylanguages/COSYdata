# English A2 verb transitivity, 2026-12-05

Added `transitivity` to **390** English A2 verbs.

| Value | Entries |
| --- | ---: |
| `transitive` | 190 |
| `intransitive` | 80 |
| `ambitransitive` | 43 |
| `complex_transitive` | 38 |
| `prepositional` | 28 |
| `ditransitive` | 9 |
| `copular` | 2 |
| **Total** | **390** |

The validator's `transitivity missing` count fell from 2,604 to **2,214**.

## Decisions

- `become` and `feel` are `copular`.
- Complement-taking verbs such as `allow`, `force`, `permit`, `forbid`,
  `encourage`, `motivate`, `inspire`, `convince`, `persuade`, `remind`,
  `expect`, `intend`, `appoint`, `assign` and `challenge` are
  `complex_transitive`.
- Verbs with direct and indirect objects such as `offer`, `owe`,
  `deliver`, `provide`, `serve`, `hand`, `forward`, `introduce`,
  `explain`, `present` and `congratulate` are `ditransitive`.
- Verbs that take a fixed preposition such as `apply for`, `belong to`,
  `consist of`, `refer to`, `sympathize with`, `participate in`,
  `graduate from`, `complain about`, `concentrate on`, `subscribe to`
  are `prepositional`.
- Phrasal verbs were classified by their unit behaviour:
  `move in`, `get on`, `break down`, `calm down`, `end up` are
  `intransitive`; `tidy up`, `put away`, `fill out`, `set up` are
  `transitive`; `turn up`, `hang up`, `give up`, `pack up` are
  `ambitransitive`.
- Modal expressions such as `have to`, `be able to`, `would like`,
  `had better`, `You should`, `It's possible` and `Let's` are
  `complex_transitive`: they take a clausal or infinitival complement.

## Non-verbal entries left for review

Seventeen A2 entries are tagged `form: verb` but are not verbs. They were
not given `transitivity`; see
`reports/needs-review/english-a2-nonverbs-2026-12-05.md`.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
