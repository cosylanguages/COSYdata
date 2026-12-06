# English A2 phrase part of speech, 2026-12-05

Added `pos` to all **135** English A2 entries with `form: phrase` that lacked it.

| Part of speech | Entries |
| --- | ---: |
| sentence | 63 |
| interjection | 24 |
| adverb | 21 |
| verb | 11 |
| adjective | 5 |
| noun | 4 |
| conjunction | 3 |
| preposition | 2 |
| determiner | 2 |

The validator's `pos missing` count fell from 1,596 to **1,461**.

## Decisions

- Full questions, statements and clauses use `sentence`: `Are you free`,
  `How was your trip`, `I think`, `That makes sense`.
- Social formulas use `interjection`: `After you`, `Best wishes`,
  `No worries`, `Sounds good`, `My pleasure`.
- Time and place adverbials use `adverb`: `a long time ago`, `every week`,
  `on the left`, `until now`, `to be honest`.
- Imperatives and verb phrases use `verb`: `Count me in`,
  `File a police report`, `Twist an ankle`, `Take care of yourself`.
- Fixed notices use `adjective` or `noun`: `breakfast included`,
  `free entry`, `no vacancy`.
- Paired connectors use `conjunction`: `both... and`, `either... or`,
  `neither... nor`.
- `at the end of` and `in case of` use `preposition`; `some of` and
  `too many` use `determiner`.

## Remaining POS gaps

| Language | Entries |
| --- | ---: |
| English | 776 |
| French | 180 |
| Russian | 177 |
| Italian | 97 |
| Armenian | 47 |
| Greek | 42 |
| Georgian | 36 |
| Bashkir | 22 |
| Breton | 21 |
| Tatar | 20 |
| German | 18 |
| Portuguese | 13 |
| Spanish | 11 |
| Chuvash | 1 |

English has 773 B1-C2 phrases left; the other languages have 685.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
