# Needs review: multiword English verb forms (en)

Correction of 24 English entries typed `noun` or `adjective` whose definitions are verbs.

## Decisions

- Prepositional verbs use `form: phrasal_verb`, `pos: verb`,
  `unit_type: prepositional_verb`, `transitivity: prepositional` and a `valency`
  entry: `bond with`, `connect with`, `click with someone`, `adapt to`, `adjust to`,
  `excel at`, `feel like`, `look like`.
- Verb + object / adjective / to-infinitive collocations use `form: phrase`,
  `pos: verb`, `unit_type: collocation` and the appropriate `transitivity`:
  `get to know`, `stay in touch`, `immerse yourself`, `hone a skill`,
  `master a skill`, `get upset`, `save money`, `spend money`, `skip class`,
  `get divorced`, `get in touch`, `lose touch`, `be yourself`.
- Three duplicate pairs were merged into the lower-level A2 phrase entry:
  `keep in touch`, `get married`, `fall in love`. The old B1/A2 idiom entries and
  the old noun IDs are aliased to the phrase entry.
- Noun-only `countability` fields were removed from all 18 former noun entries.
- `hone a skill` and `excel at` gained real IPA; their examples lost the slugified
  `hone-their-skills` / `excel-at` forms.
- `be yourself` no longer uses a real named person in its example.
- `reflexive` was not kept on `be yourself` and `immerse yourself`: the schema
  allows it only on verb forms, not on `form: phrase`.

Counts: 24 entries changed, 0 added, 3 removed. Vocabulary total: 37,605 to
37,602.

## Items left for review

1. The 59 cross-form pairs found after this batch were resolved in a later
   deduplication pass: 57 duplicate entries were removed and the retained entries
   gained `pos`/`unit_type`. Only `bottom line` and `dead end` remain as
   intentional polysemy with `sense`/`sense_label`/`sense_group`.
2. `get lost` is now a single `phrase` entry; the duplicate idiom was removed.
3. `get to know` is classified as a `phrase`/collocation. If the project later
   adopts a dedicated `verb_phrase` form, migrate it together with `stay in touch`,
   `get in touch`, `lose touch`, `be yourself` and the `save/spend money` type.
4. `click with someone` keeps the object-like `someone` in its headword; check
   whether the dictionary should store the pattern as `click with sb` instead.
5. The remaining 4,979 verbs still need `transitivity`; this batch added the field
   only where the entry was already being corrected.

## Sources

- Cambridge Dictionary and Oxford Learner's Dictionaries for the headword forms,
  transitivity, valency and IPA.
- Merriam-Webster for American usage and collocation patterns.
- CEFR levels follow the existing entries; no level was raised.
