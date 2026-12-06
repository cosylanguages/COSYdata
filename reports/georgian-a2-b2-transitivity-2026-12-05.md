# Georgian A2-B2 verb transitivity, 2026-12-05

Added `transitivity` to the remaining **30** Georgian A2-B2 verbs and verb
idioms.

| Transitivity | Entries |
| --- | ---: |
| transitive | 23 |
| intransitive | 5 |
| ditransitive | 2 |

The validator's `transitivity missing` count fell from 206 to **176**.
All **185** Georgian A1-B2 verbs and verb idioms now carry the field.

## Decisions

- Most A2-B2 verbs are `transitive`: `გადაცემა`, `გავრცელება`,
  `გამოცდა`, `აშენება`, `განვითარება`, `განხორციელება`,
  `გასწორება`, `გაფართოება`, `დასრულება`, `გამოქვეყნება`,
  `სესხება`, `შენარჩუნება`, `გამაგრება`, `ანალიზი`, `გაცილება`,
  `შეფასება`, `აღმოჩენა`, `დაცვა`, `დადასტურება`, `გამარჯვება`,
  `ჩაკეტვა`, `გაერთიანება`.
- `შეტყობინება` and `რჩევა` are `ditransitive`.
- `თანამშრომლობა`, `მონაწილეობა`, `აჩქარება`, `ბრძოლა` and
  `ხელი ჩაიქნია` are `intransitive`.

## Remaining

Only Tatar remains: **176** A1-B2 verbs and verb idioms.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
