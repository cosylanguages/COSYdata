# Italian phrase part of speech, 2026-12-05

Added `pos` to all **97** Italian entries with `form: phrase` that lacked it.

| Part of speech | Entries |
| --- | ---: |
| sentence | 25 |
| verb | 22 |
| adverb | 18 |
| interjection | 13 |
| noun | 8 |
| preposition | 6 |
| conjunction | 4 |
| adjective | 1 |

The validator's `pos missing` count fell from 331 to **234**.

## Decisions

- Questions and full clauses use `sentence`: `come stai`,
  `che cosa significa`, `non capisco`, `sono d'accordo in parte`.
- Action phrases and classroom imperatives use `verb`: `alza la mano`,
  `apri il libro`, `fare la doccia`, `rendersi conto`.
- Time, place and manner adverbials use `adverb`: `a lungo termine`,
  `a volte`, `in anticipo`, `passo dopo passo`, `una volta`.
- Greetings, wishes and polite replies use `interjection`:
  `a presto`, `buon compleanno`, `buona fortuna`, `per favore`,
  `nessun problema`.
- Noun phrases use `noun`: `bene culturale`, `colpo di scena`,
  `parola chiave`, `raccolta differenziata`, `versione finale`.
- Prepositional phrases use `preposition`: `fino a`,
  `in riferimento a`, `prima di`, `quanto a`, `riguardo a`.
- `a meno che`, `anche se`, `come se` and `dopo che` use `conjunction`.
- `km zero` uses `adjective`.

## Remaining POS gaps

| Language | Entries |
| --- | ---: |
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

English has 3 non-phrase entries left.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
