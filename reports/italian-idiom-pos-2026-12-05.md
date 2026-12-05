# Italian idiom POS completion, 2026-12-05

Tagged all **238** remaining Italian idioms and proverbs without `pos`. Italian
idiom/proverb coverage is now **893 of 893**.

Overall `pos` missing fell from 2,343 to 2,105.

## Distribution

| POS | Entries |
| --- | ---: |
| `verb` | 794 |
| `adverb` | 59 |
| `sentence` | 12 |
| `preposition` | 12 |
| `interjection` | 7 |
| `determiner` | 4 |
| `adjective` | 3 |
| `noun` | 1 |
| `conjunction` | 1 |

## Main groups

- `verb`: verbal idioms such as `vedere il bicchiere mezzo vuoto`,
  `mettersi in gioco`, `perdere le staffe`, `farsi strada`, and the C2
  literary idioms such as `volgere la prua verso l'incognito`.
- `adverb`: time, place and manner phrases such as `in questo momento`,
  `di tanto in tanto`, `a piedi nudi`, `fianco a fianco`, `a testa alta`.
- `preposition`: phrases that introduce a complement, such as `in fondo a`,
  `a causa di`, `grazie a`, `in ritardo di`, `sotto l'egida di`.
- `interjection`: greetings and good wishes such as `a dopo`, `a domani`,
  `grazie mille`, `buon viaggio`, `buon appetito`, `ci vediamo`,
  `in bocca al lupo`.
- `determiner`: quantity phrases `un po' di`, `molto di`, `troppo di`,
  `abbastanza di`.
- `sentence`: `non c'è storia`, `mai dire mai`.
- `adjective`: `in guasto`, `in collera`, `in pericolo`.
- `conjunction`: `vale a dire`.
- `noun`: the existing Italian noun idiom remains unchanged.

## Judgement calls

- `in guasto`, `in collera` and `in pericolo` describe a state, so `adjective`
  rather than `adverb`.
- `vale a dire` introduces a reformulation, so `conjunction`.
- `un po' di` and the other quantity phrases are `determiner`, not `adverb`.
- `a dopo` and `a domani` are greetings, so `interjection`.

## Remaining idiom POS

| Language | Missing | Total |
| --- | ---: | ---: |
| Russian (`ru`) | 412 | 794 |

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
