# Chuvash A1 verb transitivity, 2026-12-05

Added `transitivity` to all **161** Chuvash A1 verbs.

| Transitivity | Entries |
| --- | ---: |
| transitive | 83 |
| intransitive | 58 |
| ditransitive | 6 |
| copular | 5 |
| complex_transitive | 4 |
| impersonal | 3 |
| ambitransitive | 2 |

The validator's `transitivity missing` count fell from 699 to **538**.
All **161** Chuvash A1-B2 verbs and verb idioms now carry the field.

## Decisions

- Direct-object verbs are `transitive`: `вулама`, `ҫырма`, `ҫиме`,
  `ӗҫме`, `илме`, `уҫма`, `хупма`, `курма`.
- Motion and state verbs are `intransitive`: `кайма`, `килме`, `чупма`,
  `утма`, `ларма`, `тӑма`, `ҫывӑрма`, `пурӑнма`.
- Giving, saying, teaching, wishing and promising verbs are
  `ditransitive`: `парма`, `калама`, `вӗрентме`, `сывлӑх сунма`,
  `сӑмах пама`, `парама`.
- `пулма`, `уяв пулма`, `пулмаш`, `пула-пур` and `тиеш пулмаш` are
  `copular`.
- `хӑтланма`, `тӑрашма`, `пултарма` and `пултараш` are
  `complex_transitive`.
- Weather verbs are `impersonal`: `ҫумӑр ҫума`, `юр ҫума`,
  `ҫил ӗфме`.
- `выляма` and `юрлама` are `ambitransitive`.

## Remaining

The validator count is now 538: Armenian 177, Georgian 185 and Tatar 176.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
