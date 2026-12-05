# Greek core verb transitivity, 2026-12-05

Added `transitivity` to all **330** Greek verbs at A1-B2.

| Level | Entries |
| --- | ---: |
| A1 | 166 |
| A2 | 157 |
| B1 | 5 |
| B2 | 2 |
| **Total** | **330** |

## Values

| Value | Entries |
| --- | ---: |
| `transitive` | 173 |
| `intransitive` | 76 |
| `ambitransitive` | 56 |
| `ditransitive` | 21 |
| `copular` | 4 |

The validator's `transitivity missing` count fell from 5,253 to **4,923**.

## Decisions

- `είμαι`, `γίνομαι`, `φαίνομαι`, `λέγομαι` are `copular`.
- Verbs with both direct-object and objectless uses are `ambitransitive`,
  for example `ανοίγω`, `κλείνω`, `τρώω`, `πίνω`, `παίζω`, `αλλάζω`.
- Verbs with direct and indirect objects are `ditransitive`, for example
  `δίνω`, `λέω`, `στέλνω`, `δείχνω`, `εξηγώ`, `παρουσιάζω`, `προσφέρω`.
- Experiencer verbs such as `αρέσω`, `μ' αρέσει`, `μου αρέσει` are
  `intransitive`.
- Deponent and reflexive verbs such as `κοιμάμαι`, `ντρέπομαι`,
  `εκπλήσσομαι`, `παραιτούμαι`, `συνταξιοδοτούμαι` are `intransitive`.
- Fixed-object expressions such as `βουρτσίζω τα δόντια`,
  `τραβώ το καζανάκι`, `κουρεύω το γρασίδι` are `transitive`.

## Remaining Greek verbs

Greek C1 and C2 verbs still have no `transitivity` (70 entries). The
validator requires the field only at A1-B2, so this is outside the current
gate.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
