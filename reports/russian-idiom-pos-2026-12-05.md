# Russian idiom POS completion, 2026-12-05

Tagged all **412** remaining Russian idioms and proverbs without `pos`.
Russian idiom/proverb coverage is now **794 of 794**.

All fourteen languages now have complete idiom/proverb POS:
**3,475 of 3,475**.

Overall `pos` missing fell from 2,105 to 1,693.

## Distribution

| POS | Entries |
| --- | ---: |
| `verb` | 253 |
| `noun` | 79 |
| `sentence` | 33 |
| `adverb` | 26 |
| `adjective` | 19 |
| `interjection` | 2 |

## Method

Each headword was parsed with `pymorphy3`. The candidate POS came from the
presence of an infinitive, a finite verb, a participle, a nominative subject,
or a leading preposition. Candidates were then reviewed by hand and corrected
for idioms whose grammatical form and discourse function differ.

## Main groups

- `verb`: infinitive and finite verb idioms such as `искажать`,
  `показывать где раки зимуют`, `собаку съел`, `не вешать нос`.
- `noun`: noun-phrase idioms such as `двуликий Янус`, `красная нить`,
  `дамоклов меч`, `филькина грамота`.
- `sentence`: full clauses and predicative sayings such as `дело в шляпе`,
  `жребий брошен`, `рука руку моет`, `кот наплакал`.
- `adverb`: fixed adverbial phrases such as `на бегу`, `под ключ`,
  `с глазу на глаз`, `между двух огней`, `черепашьим шагом`.
- `adjective`: similes and states such as `как банный лист`,
  `как бельмо на глазу`, `не по зубам`, `вооружён до зубов`.
- `interjection`: `сколько лет сколько зим` and its variant.

## Judgement calls

- `дело в шляпе` is `sentence` because it is a complete predicative saying,
  not a noun phrase.
- `рыльце в пушку` and its variants are `sentence`: the unit asserts that
  someone is implicated.
- `не видать как своих ушей` is `verb`: the infinitive `видать` carries the
  idiom.
- `не лыком сшит специалист` and its variants are `noun` because the unit
  names a person.
- `сколько лет сколько зим` is `interjection` because it is a greeting.
- `хоть трава не расти` and `яблоку негде упасть` are `sentence`, despite
  containing an infinitive.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass

`pymorphy3` was used only for analysis and is not a runtime dependency.
