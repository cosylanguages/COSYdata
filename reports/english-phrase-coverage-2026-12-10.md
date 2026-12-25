# English phrase and collocation coverage (2026-12-10)

## Source and method

The inventory is the Oxford Phrase List (A1–C1), 747 rows. Each row was
normalised before lookup: lower case, straight apostrophes, `sb`/`sth`/
`yourself` placeholders removed, trailing `etc.` removed, and punctuation
trimmed. A row counts as covered when the normalised phrase matches either a
`word` value or a `collocations` value in `vocabulary/en/`.

The first pass found 465 uncovered rows. After the batch, 734 of the 747 rows
match exactly. The remaining 13 are notation variants or templates of entries
that now exist:

- `in order to do`, `in such a way (that)`, `in the way (that)`, `so as to do`,
  `such a/an`, `well known` are variants of `in order to`,
  `in such a way that`, `in the way that`, `so as to`, `such a`, `well-known`.
- `differences between a and b`, `x hours a day`, `x times a`, `x years ago`,
  `x years later`, `x years old` are templates. Their usable pieces are stored
  as collocations on `difference`, `hour`, `time` and `year`.
- `find doing` is a verb pattern, not a lexical phrase.

The list stops at C1, so it contributes no C2 rows. C2 phrase coverage was not
extended from an unsourced list in this batch.

## Added entries

237 entries: A1 44, A2 52, B1 56, B2 43, C1 42.

| Form | Count |
| --- | ---: |
| phrase | 178 |
| phrasal_verb | 26 |
| noun | 17 |
| adjective | 12 |
| pronoun | 2 |
| adverb | 2 |

The batch also added 237 collocation strings to 186 existing headwords, so
phrases that are not standalone entries are still searchable from their anchor
(`at the weekend` on `weekend`, `in the morning` on `morning`, `by no means` on
`means`).

## Level decisions

Levels were reviewed against modern usage, not copied blindly from the list.
Examples of deliberate calls:

| Entry | Level | Why |
| --- | --- | --- |
| `no way` | A2 | very frequent spoken formula, despite the informal label |
| `fed up` | B1 | common but idiomatic; A2 learners rarely meet it in coursebooks |
| `rather than` | B1 | the structure is B1 even though the words are A1/A2 |
| `as a whole` | B2 | abstract summarising phrase |
| `in the light of` | C1 | formal and metaphorical |
| `by no means` | C1 | formal negative emphasis |
| `in a position to` | C1 | polite institutional formula |

Definitions and examples were written to the chosen level. A1 definitions use
short, concrete language (`at school` = "Learning in a place where children are
taught."), while C1 definitions use the abstract vocabulary the level expects
(`in the light of` = "Considering new information."). Multi-sense words were
kept to one sense per entry.

## Family words

The batch added the missing family members of existing headwords: `based`,
`related`, `prepared`, `developed`, `developing`, `means`, `being`,
`human being`, `doubtful`, `accordance`, `conjunction`, `forth`, `midst`,
`sake`, `terms`, `airy`, `airless`, `bedding`, `homely`, `wallpaper`,
`unprepared` and `doubtless`.

## COSYtools

Two new verbs (`come from`, `work on`) already have `en-verb-prep` governance
records and were linked through `related_forms`. The other 24 verbs carry
transitivity and valency in COSYdictionary but have no English governance record in
COSYtools `a621001`; they are listed in
`reports/needs-review/en-phrases-cosytools-2026-12-10.md`.

## Sources

- Oxford Phrase List (A1–C1), 747 rows.
- English Wiktionary for IPA where the dictionary had no component
  transcription.
- The dictionary's own English transcriptions for phrase IPA.
- COSYtools `tools/en/verb-prep/data/verbs.json` at `a621001`.
