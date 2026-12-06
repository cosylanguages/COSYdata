# Greek phrase part of speech, 2026-12-05

Added `pos` to all **42** Greek entries with `form: phrase` that lacked it.

| Part of speech | Entries |
| --- | ---: |
| verb | 25 |
| adverb | 5 |
| interjection | 3 |
| sentence | 3 |
| noun | 2 |
| adjective | 2 |
| preposition | 2 |

The validator's `pos missing` count fell from 187 to **145**.

## Decisions

- A1 action and classroom phrases use `verb`: `αγοράζω πράγματα`,
  `άνοιξε το βιβλίο`, `κάνε ησυχία`, `στρίψε αριστερά`.
- Time and manner adverbials use `adverb`: `γι' αυτό`,
  `για παράδειγμα`, `μερικές φορές`, `μία φορά`, `στη γωνία`.
- Greetings and apologies use `interjection`: `γεια σου`,
  `καλώς όρισες`, `με συγχωρείτε`.
- Questions and polite formulas use `sentence`: `πώς είσαι;`,
  `σε ποιο βαθμό`, `θα ήθελα`.
- Noun phrases use `noun`: `ελεύθερος χρόνος`,
  `τραπεζικός λογαριασμός`.
- Part-time and full-time phrases use `adjective`:
  `μερικής απασχόλησης`, `πλήρους απασχόλησης`.
- `μετά από` and `πριν από` use `preposition`.

## Remaining POS gaps

| Language | Entries |
| --- | ---: |
| Georgian | 36 |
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
