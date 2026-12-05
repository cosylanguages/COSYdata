# Needs review: English formula and cross-form duplicates (en)

Two deduplication batches for English entries that shared a headword but were split
across `idiom`, `phrase`, `adverb`, `conjunction`, `adjective` and `noun`.

## Batch 1: transparent formulas and phrases

Removed 44 redundant entries. The retained entry is the one whose form matches its
function:

- `ahead of time`, `from time to time`, `on time` -> `adverb`.
- `at the same time` -> `conjunction`.
- `all in all`, `as well`, `at first`, `at last`, `by and large`, `by the way`,
  `in fact`, `in general`, `in the end`, `sooner or later` -> `phrase` + `pos: adverb`
  + `unit_type: connector`.
- `at the moment`, `in time`, `more or less`, `on foot` -> `phrase` + `pos: adverb`
  + `unit_type: collocation`.
- `in my opinion` -> `phrase` + `pos: adverb` + `unit_type: expression`.
- `all the best`, `good luck`, `long time no see`, `no problem`, `take care`,
  `you are welcome` -> `phrase` + `pos: interjection` + `unit_type: formula`.
- `do your best`, `get lost`, `keep track of`, `pay a visit`, `take it easy`,
  `take place`, `take your time` -> `phrase` + `pos: verb` + `unit_type: collocation`.
- `break a leg`, `bury the hatchet`, `clear the air`, `hit the road`, `mend fences`,
  `sleep on it`, `strike a chord`, `think outside the box`, `water under the bridge`,
  `in the pipeline`, `in the nick of time`, `off the beaten track` -> kept `idiom`,
  removed the non-idiom duplicate.

Counts: 44 entries changed, 0 added, 44 removed.

## Batch 2: remaining cross-form pairs

- Converted `at least` and `first of all` to `phrase` + `pos: adverb`;
  `on sale` and `out of stock` to `phrase` + `pos: adjective`.
- Removed the duplicate idiom for `in a bad mood`, `in a good mood`, `in love`,
  `in the blink of an eye`, `quantum leap`, `red herring`, `red tape`, `word of mouth`.
- Kept the idiom for `the die is cast` and removed the noun entry.
- `bottom line` and `dead end` remain as two entries each because they have two
  genuine senses. They now carry `sense`, `sense_label` and `sense_group`:
  - `bottom line`: `financial` (noun) / `conclusion` (idiom).
  - `dead end`: `road` (noun) / `situation` (idiom).

Counts: 17 entries changed, 0 added, 13 removed. Vocabulary total: 37,602 to
37,545.

## Items left for review

1. `all in all`, `by and large` and `more or less` kept their B2 `phrase` entries;
   the removed B1 idiom entries were lower. Confirm the B2 levels against EVP/Oxford.
2. `first of all` is now `phrase` + `pos: adverb`. It was previously a
   `conjunction`; the connector use is adverbial, but a later grammar pass should
   confirm whether the project wants a separate `connector` pos.
3. `at least` is now `phrase` + `pos: adverb`; the removed noun entry had
   `theme: measurement/dimensions_weight`. Confirm that the theme belongs on the
   adverb phrase.
4. `on sale` and `out of stock` are `phrase` + `pos: adjective`. They can also
   function adverbially (`bought on sale`); decide whether a second `pos` or a
   `usage_note` is needed.
5. `the die is cast` is `pos: sentence` with `unit_type: idiom`; check whether the
   project prefers `form: proverb` or `form: saying` for sentence idioms.
6. `in the blink of an eye` is now an idiom with `pos: adverb`; the removed
   `adverb` entry had synonyms `instantly` / `in a flash` and antonym `slowly`,
   which were merged into the idiom.
7. `quantum leap`, `red herring`, `red tape` and `word of mouth` are now noun-only.
   Their removed idiom entries had simpler definitions; the noun definitions are
   longer and more formal. A later content pass should make them learner-friendly.
8. `bottom line` and `dead end` are the only remaining cross-form pairs. They are
   intentional polysemy, not duplicates.

## Sources

- Cambridge Dictionary and Oxford Learner's Dictionaries for the form/function of
  each expression.
- Merriam-Webster for American usage and the noun/idiom split.
- Wiktionary for the idiomatic status of `break a leg`, `bury the hatchet`,
  `the die is cast` and `water under the bridge`.
- CEFR levels follow the existing entries; no level was raised in this batch.
