# Georgian A1 verb transitivity, 2026-12-05

Added `transitivity` to all **155** Georgian A1 verbs.

| Transitivity | Entries |
| --- | ---: |
| transitive | 83 |
| intransitive | 45 |
| ditransitive | 14 |
| complex_transitive | 8 |
| copular | 3 |
| ambitransitive | 2 |

The validator's `transitivity missing` count fell from 361 to **206**.

## Decisions

- Direct-object verbs are `transitive`: `ყიდვა`, `აღება`, `მიღება`,
  `დადება`, `გაკეთება`, `გამოყენება`, `გახსნა`, `დაკეტვა`.
- Motion and state verbs are `intransitive`: `სვლა`, `მოსვლა`,
  `სიარული`, `ფრენა`, `წასვლა`, `ძილი`, `ჯდომა`, `დგომა`.
- Giving, showing, saying, telling, asking, sending, teaching,
  inviting, presenting, charging and recommending verbs are
  `ditransitive`: `მიცემა`, `ჩვენება`, `თქმა`, `თხრობა`, `კითხვა`,
  `გაგზავნა`, `სწავლება`, `დაპატიჟება`, `წარდგენა`,
  `გადახდევინება`, `რეკომენდაცია`, `ახსნა`.
- `ყოფნა`, `ჩენა` and `გახდომა` are `copular`.
- Modal and catenative verbs are `complex_transitive`: `ცდა`, `ნდომა`,
  `საჭიროება`, `იმედოვნება`, `გადაწყვეტა`, `ისურვებდა`, `შეძლება`,
  `უნდა`.
- `თამაში` and `სიმღერა` are `ambitransitive`.

## Remaining

Georgian still has 30 A2-B2 verb or idiom gaps. Tatar has 176.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
