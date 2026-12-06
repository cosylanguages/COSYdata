# Georgian phrase part of speech, 2026-12-05

Added `pos` to all **36** Georgian entries with `form: phrase` that lacked it.

| Part of speech | Entries |
| --- | ---: |
| noun | 33 |
| verb | 3 |

The validator's `pos missing` count fell from 145 to **109**.

## Decisions

- B2-C1 policy, society and economy units are noun phrases and use
  `noun`: `კლიმატის ცვლილება`, `პრესის თავისუფლება`,
  `ციფრული ინფორმაციის თავისუფლება`, `მდგრადი ენერგეტიკა`.
- A1 action phrases use `verb`: `არ მოწონება`, `პასუხის გაცემა`,
  `თვალის დევნება`.

## Remaining POS gaps

| Language | Entries |
| --- | ---: |
| Bashkir | 22 |
| Breton | 21 |
| Tatar | 20 |
| German | 18 |
| Portuguese | 13 |
| Spanish | 11 |
| Chuvash | 1 |

English has 3 non-phrase entries left.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
