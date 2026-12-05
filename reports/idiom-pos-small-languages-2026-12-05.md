# Idiom POS in nine smaller languages, 2026-12-05

Tagged all remaining idiom/proverb POS in German, Spanish, Greek, Portuguese,
Breton, Armenian, Georgian, Bashkir and Tatar: **114 entries**.

Overall `pos` missing fell from 2,553 to 2,439.

## Coverage after this batch

| Language | Tagged | Coverage |
| --- | ---: | ---: |
| German (`de`) | 36 | 42/42 |
| Spanish (`es`) | 22 | 48/48 |
| Greek (`el`) | 20 | 45/45 |
| Portuguese (`pt`) | 6 | 42/42 |
| Breton (`br`) | 5 | 7/7 |
| Armenian (`hy`) | 11 | 11/11 |
| Georgian (`ka`) | 8 | 8/8 |
| Bashkir (`ba`) | 3 | 3/3 |
| Tatar (`tt`) | 3 | 3/3 |
| **Total** | **114** | |

## How the POS was chosen

- Idioms built around a finite or infinitive verb are `verb`
  (`die Katze im Sack kaufen`, `ponerse las pilas`, `βάζω την ουρά στα σκέλια`).
- Full clauses and proverbs are `sentence`
  (`das ist nicht mein Bier`, `no hay mal que por bien no venga`,
  `όποιος βιάζεται σκοντάφτει`, `Gwell eo ur c'had tapet evit div o redek`).
- Fixed adverbial phrases are `adverb`
  (`im Nu`, `a duras penas`, `στο πι και φι`, `de uvas a peras`).
- Fixed noun phrases are `noun`
  (`ein Dorn im Auge`, `ein Kinderspiel`, `un dolor de cabeza`).
- Fixed predicative phrases are `adjective`
  (`de mãos atadas`, `ორ ცეცხლს შუა ჩავარდნილი`).
- Addresses, blessings and ironic responses are `interjection`
  (`Hals- und Beinbruch`, `ցավդ տանեմ`, `შენი ჭირიმე`, `σιγά τα ωά`).

## Judgement calls

- German `auf dem Holzweg sein` and `aus dem Häuschen sein` are `verb` because
  the idiom is the whole predicate with `sein`.
- Spanish `estar como una cabra` is `verb` for the same reason; the English
  gloss is adjectival, but the Spanish unit is a verbal idiom.
- Greek `με ένα σμπάρο δύο τρυγόνια` is `sentence` because it is used as a
  complete comment, not as a manner adverbial.
- Breton entries are all proverbs and therefore `sentence`.

## Remaining idiom POS

| Language | Missing | Total |
| --- | ---: | ---: |
| French (`fr`) | 96 | 801 |
| Italian (`it`) | 238 | 893 |
| Russian (`ru`) | 412 | 794 |
| **Total** | **746** | 3,475 |

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
