# English modern collocations, phrasal verbs and set phrases (2026-12-10)

## What was added

| Batch | Entries or strings | Levels |
| --- | ---: | --- |
| EnglishCue phrasal verbs | 101 entries (73 base verbs, 101 senses) | A2 21, B1 61, B2 19 |
| EnglishCue idioms and set phrases | 130 entries (126 idioms, 3 proverbs, 1 adjective) | A2 8, B1 37, B2 57, C1 28 |
| EnglishCue everyday collocations | 351 strings on 23 headwords | mixed, attached to the headword |
| Academic Collocation List (ACL) | 2,382 strings on 708 headwords plus supporting entries | C1–C2 academic, attached to the headword |
| ACL supporting headwords | 14 entries | B2 6, C1 8 |

The English dictionary now has 15,525 entries, 3,118 collocation strings on 890 entries, 187 phrasal verbs, 875 idioms and 33 proverbs. The new entries are 126 idioms, 3 proverbs, the adjective `run-down`, 101 phrasal verbs and 14 supporting headwords.

## Sources

- **EnglishCue collocations** (`english-collocations.csv`, 429 rows, 23 headwords). Everyday verb + noun, adjective + noun and verb + adverb combinations.
- **EnglishCue phrasal verbs** (`english-phrasal-verbs.csv`, 328 rows). Separable, inseparable and intransitive verbs with a meaning and an example.
- **EnglishCue idioms** (`english-idioms.csv`, 256 rows). Idioms, set phrases, formulas and proverbs with a meaning, an example, a register and a topic.
- **Academic Collocation List** (Pearson PTE, version 2/2025, 40-page PDF, 2,469 rows). The PDF keeps the POS of both components, which was used to choose the right homograph entry.
- The earlier Oxford Phrase List batch is documented separately in `reports/english-phrase-coverage-2026-12-10.md`.

## Phrasal verbs

The 101 senses come from 73 base verbs. Twenty-eight verbs have more than one sense, so they were split into separate entries with `sense`, `sense_label`, `sense_group` and `sense_index`. Examples: `add up` (calculate / seem reasonable), `blow up` (destroy / inflate / become angry), `take out` (remove / invite and pay / withdraw money), `wash up` (dishes / hands), `wipe out` (destroy / exhaust).

Grammar fields:

- Separable transitive verbs use `transitivity: transitive`, `separable: true`, `object_position: before_particle`, and a `valency` such as `sth`, `sb`, `sb/sth`.
- Inseparable prepositional verbs use `transitivity: prepositional`, `separable: false`, and a pattern such as `into sth`, `on sb`, `through sth`.
- Intransitive verbs use `transitivity: intransitive` and no `valency`.
- `shut down` is `ambitransitive` because both `the factory shut down` and `they shut the factory down` are current.

The level was checked against modern usage, not copied from the source. For example `log in`, `stop by`, `save up`, `take out` and `zip up` are A2 because they are frequent in everyday digital and travel language; `talk into`, `talk out of`, `run through`, `shut down`, `see off`, `burn out` and `catch on` are B2 because the meaning is less transparent or the register is more adult.

### COSYtools links

Eighty-six new verb entries link to `COSYtools:en-irregular-verbs:<base>` so the card can reach the base verb's conjugation table. The conjugation tool contains 221 base verbs; 27 of the 73 new phrasal-verb bases and 11 of the verb-idiom bases are in it. The phrasal-verb bases are `blow`, `break`, `burn`, `catch`, `come`, `cut`, `do`, `eat`, `get`, `give`, `go`, `let`, `make`, `pay`, `run`, `see`, `sell`, `shut`, `sleep`, `speak`, `speed`, `split`, `take`, `tear`, `tell`, `think`, `throw`; the idiom bases are `catch`, `cut`, `feel`, `get`, `give`, `have`, `hit`, `learn`, `lose`, `put`, `show`.

COSYtools has no phrasal-verb records for these 73 base verbs yet. `tools/en/verb-prep/data/verbs.json` already describes itself as covering "dependent prepositions, phrasal verbs, and prepositional patterns", so the matching records belong there in a COSYtools batch. The 101 phrasal verbs are not conjugated as single words; their base verbs carry the conjugation.

## Idioms, set phrases and proverbs

One hundred and thirty net new entries: 126 idioms, 3 proverbs (`an apple a day keeps the doctor away`, `money doesn't grow on trees`, `it never rains but it pours`) and the adjective `run-down`. The first batch covered A2/B1 (45 entries); the second covered B2/C1 (85 entries).

Thirteen EnglishCue candidates were already covered by an existing entry and were not duplicated:

| Candidate | Existing entry |
| --- | --- |
| `better late than never` | `en:better-late-than-never:proverb` (B1) |
| `the early bird catches the worm` | `en:the-early-bird-catches-the-worm:proverb` (B1) |
| `brush up on` | `en:brush-up-on:verb` (B2) |
| `change your mind` | `en:change-your-mind:phrase` (B1) |
| `for the time being` | `en:for-the-time-being:phrase` (B2) |
| `from time to time` | `en:from-time-to-time:adverb` (B1) |
| `hit the books` | `en:hit-the-books:phrase` (B1) |
| `it's not rocket science` | `en:it-s-not-rocket-science:phrase` (B1) |
| `on the same page` | `en:on-the-same-page:phrase` (B1) |
| `take it easy` | `en:take-it-easy:phrase` (A2) |
| `travel light` | `en:travel-light:phrase` (A2) |
| `word of mouth` | `en:word-of-mouth:noun` (B1) |
| `a rip-off` | `en:rip-off:noun` (B1) |

The retired aliases for `from time to time`, `take it easy` and `word of mouth` were restored after the merge.

The set phrases use `pos` according to their function: verb (`lose your temper`, `give someone a hand`), noun (`a night owl`, `a white lie`), adjective (`back on your feet`, `not my cup of tea`), adverb (`around the corner`, `on the dot`) or sentence (`it's not rocket science`). Verb idioms carry `transitivity` and `valency`; noun idioms do not need `countability` because the headword is a fixed phrase.

### B2/C1 batch (85 entries)

The second batch adds the remaining EnglishCue idioms: B2 57 and C1 28. It includes `a cold fish`, `a nest egg`, `a steep learning curve`, `a wet blanket`, `break the bank`, `by the skin of your teeth`, `caught red-handed`, `get the wrong end of the stick`, `keep your nose to the grindstone`, `the eleventh hour`, `throw someone a curveball` and `work your fingers to the bone`.

- Definitions are written at the assigned level and never repeat the full headword. Where the source meaning used the headword itself (`a steep learning curve` → "a lot of new things to learn quickly"), the definition was rewritten.
- Examples are adapted to British spelling and usage: `mum`, `neighbour`, `spilt milk`, `flying colours`, `the road less travelled`. The three American forms (`cry over spilled milk`, `pass with flying colors`, `the road less traveled`) are stored as `spelling_variants` on the British entries, so search still finds them.
- All 255 EnglishCue idiom rows are now covered: 130 new entries, 13 merged into existing entries, and the rest matched an existing entry or its article variant (`a blessing in disguise`, `a dark horse`, `the lion's share`, …).
- Verb idioms carry `transitivity` and, where the verb selects a complement, `valency` (`over sth`, `sb sth`, `on sth`, `with sb`). Non-verb idioms use `noun`, `adjective`, `adverb` or `sentence`.

## ACL attachment method

1. Parse the PDF table into `(Component I, POS I, Component II, POS II)` rows.
2. Expand parenthetical additions into natural strings: `achieve (a) + goal` → `achieve a goal`; `allow + access (to)` → `allow access to`; `best + described (as, in terms of)` → `best described as` and `best described in terms of`.
3. Attach each string to the entry whose `word` matches Component I and whose `form` matches POS I (`n` → noun, `v` → verb, `adj` → adjective, `adv` → adverb, `vpp` → verb).
4. If that exact POS entry does not exist, attach to Component II with its POS instead of putting an adjective collocation on a noun homograph.
5. If Component II is inflected, try a conservative lemma (`-s`, `-ies`, `-ing`, `-ed`, `-ly`, `-er`) before giving up.

Result: 2,482 unique strings parsed; 2,382 attached and 100 already covered. The last 12 rows needed 14 supporting headwords (`densely`, `populated`, `consideration`, `frequency`, `indigenous`, `writings`, `mutually`, `exclusive`, `poorly`, `understood`, `randomly`, `chosen`, `readily`, `sparsely`); `higher` and `lower` attach to the existing `high` and `low` adjectives.

The 12 rows that initially lacked a target are now attached:

- `densely populated`
- `further consideration`
- `higher frequency`
- `indigenous people`
- `later writings`
- `lower frequency`
- `mutually exclusive`
- `poorly understood`
- `randomly chosen`
- `readily understood`
- `sparsely populated`
- `take into consideration`

## Level adaptation

Definitions and examples were rewritten to the assigned level rather than copied from the source:

- A2 definitions use short, concrete clauses: `a night owl` = "a person who likes to stay up late"; `take it easy` = "relax and not work too hard".
- B1 definitions avoid C1 abstractions: `get the wrong end of the stick` was not added at B1; `lose your temper` = "suddenly become very angry"; `learn the hard way` = "learn something through a bad experience".
- B2/C1 source items were not forced into lower levels. The B2/C1 idioms were added in the second batch; none remain.
- British spelling is used in definitions and examples: `practise`, `driving licence`, `mum`, `motorway`, `shop`, `zip`.
- Definitions do not contain the headword. Where the natural definition repeated it (`tear up`, `use up`, `wash up`, `take out`), the definition was rephrased (`rip paper into small pieces`, `finish all of something so that none is left`, `clean the dishes after a meal`, `invite someone to a meal or event and pay`).
- Examples contain the headword or a natural inflected form: `sped up`, `blew up`, `taken in`, `wiped me out`.

The content audit is at 2,159 above-level strings and 15,003 unknown-heavy strings; it reports 0 definitions containing the headword, 0 wrong-script strings and 0 English-looking non-English strings.

## Remaining work

- **EnglishCue idioms:** none remaining. All 255 rows are covered, including the three American spellings stored as `spelling_variants`.
- **ACL collocations:** none remaining. All 2,482 rows are attached or already covered.
- **616 OPAL phrases** identified in the earlier gap analysis (`reports/english-phrase-coverage-2026-12-10.md` and the OPAL CSV). These are mostly academic verb + noun and adjective + noun combinations that overlap the ACL but use a different headword set.
- **Missing homographs** that still limit some collocation attachment: `major` has only a noun entry (the adjective is missing). A homograph audit of the ACL and OPAL headwords would let more strings attach to the intended POS.

## Commands run

```
npm run build
npm run build:pwa
npm run validate
npm run audit:coverage
npm run audit:core
npm run audit:content
npm run audit:units
npm run audit:valency
npm run test:verb-inventory
npm run test:quality
npm run test:content
npm run test:units
npm run test:valency
npm run test:core
npm run test:integrity
npm run test:parity
npm run test:conjugation
npm run test:top10
npm run test:cosytools
npm run test:independence
npm run test:stats
npm run test:pages
npm run test:daily
npm run test:dictionary
npm run test:derivatives
npm run test:relations
npm run test:validator
npm run test:products
npm run test:exporter
npm run test:emoji
npm run test:pwa
npm run test:practice
```

All pass.
