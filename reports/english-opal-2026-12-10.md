# English OPAL phrase and collocation completion

Date: 2026-12-10

## Source

- Oxford Phrasal Academic Lexicon (OPAL), written and spoken phrase lists.
- CSV mirror used for parsing: `data/oxford-opal.csv` from `github.com/nalgeon/words`, 2,096 rows with `word`, `level`, `pos`, `definition_url`, `voice_url`.
- OPAL PDFs downloaded for cross-checking the written and spoken lists (`opal_written.pdf`, `opal_spoken.pdf`).
- Existing COSYdictionary English entries and collocations were the coverage baseline.

## Coverage

- OPAL rows: 2,096.
- Phrase-like rows (space, parentheses or slash): 590, 588 unique.
- Already covered by a headword or collocation: 111 rows.
- Uncovered: 477 rows.
- Distinct phrases produced after canonicalisation: 466.
  - 444 attached as collocations to 241 existing headwords.
  - 22 standalone phrase entries.
- Canonical duplicates of another OPAL row: 11 (for example `a range of` appears in more than one notation row).
- Two canonical phrases already had entries and were not duplicated: `et cetera` (existing C2 entry) and `not only ... but also` (existing B1 entry).

## New entries (24)

Supporting headwords:

- `en:major:adjective` (B2), `en:ratio:noun` (B2), `en:reduction:noun` (B2), `en:use:noun` (B1).
- `reduction` is linked from `reduce` and `use` noun from `use` verb through `derivatives`.

Standalone function phrases (20):

- B1: `all right`, `and so on`, `many of you`, `most of you`.
- B2: `all right so`, `as in`, `for those of you`, `here we have`, `is not the same as`, `it may be`, `may or may not`, `ok now`, `ok so`, `right so`, `so we have`.
- C1: `referred to as`, `the above`.
- C2: `et al`, `if and only if`, `such that`.

## Level decisions

Levels were reviewed against modern usage, not copied from the OPAL column (the CSV level column is blank).

- Classroom and spoken formulas stay at B1/B2 (`all right`, `ok so`, `many of you`, `most of you`).
- Academic formulas that are opaque or formal are C1/C2 (`the above`, `referred to as`, `et al`, `if and only if`, `such that`).
- Definitions and examples are monolingual and written to the assigned level. Each example contains the headword; definitions do not contain it as a token.
- The new entries carry English IPA, a valid theme/sub-theme, and `no_emoji`/`no_antonym` where appropriate.

## Collocation attachment

The 444 collocations are attached to the entry chosen by the headword's grammatical role, not to every homograph. Examples:

- `the effect of`, `an impact on`, `the role of` attach to the noun entries.
- `can be seen`, `has been shown to`, `be thought of as` attach to the verb entries.
- `is likely to`, `it is important to`, `be due to` attach to the adjective/modifier entries.
- `in the same way`, `the way in which`, `a way of` attach to `way`.

Some attached strings are collocation patterns rather than complete sentences (`a very important`, `is important to`, `aspect of`, `basis for`, `of this study`). They are stored as searchable patterns; the dictionary card still shows the entry's own definition and example.

## COSYtools records

Added 97 records to `COSYtools/tools/en/verb-prep/data/verbs.json`:

- 80 records for the 84 unique EnglishCue phrasal forms; 4 already existed.
- 17 records for the remaining Oxford Phrase List verbs.
- All 159 English phrasal/prepositional forms in COSYdictionary now have a COSYtools record.
- 76 phrasal records and 21 prepositional records in the new batch.
- Each record has `is_phrasal`, `separability` (where phrasal), `particle`, `transitivity`, `transitivity_code`, `prepositions`, `pattern`, `level`, `definition`, `grammar_rule`, `examples`, `common_mistake`, `synonyms`, `antonyms`, `preposition_structure` and `particle_count`.
- Definitions and examples come from the matching COSYdictionary entries; multi-sense forms combine their senses.
- Regenerated `COSYtools/shared/data/cosydictionary-lexicon-en.json` and `COSYtools/shared/data/form-entry-ids-en.js`.

## Verification

COSYdictionary:

- `npm run build` — pass.
- `npm run build:pwa` — pass.
- `npm run validate` — pass.
- `npm run audit:coverage`, `audit:core`, `audit:content`, `audit:units`, `audit:valency`, `check:units`, `check:valency` — pass.
- `node scripts/audit-a1.cjs` — pass.
- All 24 `test:*` scripts — pass.

COSYtools:

- `validate:linguistic`, `test:english-gaps`, `test:daily-modules`, `test:tool-contract`, `test:validation`, `check:cosydictionary-ids`, `test:engine-base`, `test:form-entry-ids`, `test:cosydictionary-lexicon`, `check:shared-data`, `validate:catalog`, `test:multilingual`, `test:practice-pages` — pass.
- `test:srs-canonical` — pass after the migration fixture was changed to use yesterday's date instead of the hard-coded `2026-12-09`.

## Remaining items

- 11 OPAL rows are canonical duplicates of another row and need no separate string.
- `et cetera` and `not only ... but also` already existed and were left at their existing levels (C2 and B1).
- `en:due:noun` is tagged as a noun but its definition (`caused by something specific`) is the adjective/preposition sense used by `be due to`. The OPAL collocations attach to it, but the entry's `form`/`pos` should be reviewed. See `reports/needs-review/en-due-2026-12-10.md`.
- A future pass can expand the fragment-like collocations (`aspect of`, `basis for`, `a very important`, `is important to`) into full patterns or examples.
