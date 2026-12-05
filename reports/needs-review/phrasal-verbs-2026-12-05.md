# Needs review: English phrasal and prepositional verbs (en)

Cleanup of `form: idiom` entries that are phrasal or prepositional verbs.

## What changed

- 30 idiom entries duplicated an existing `verb`/`phrasal_verb` entry.
  - 28 same-sense duplicates were merged into the existing entry, which gained
    `pos`, `unit_type`, `transitivity`, `valency`, `separable` and, where relevant,
    `object_position`.
  - `check out` and `take off` carry a second sense. The old idiom IDs became
    `en:check-out-inspect:phrasal_verb` and `en:take-off-depart:phrasal_verb`;
    the existing verb entries keep the hotel and remove-clothing senses.
- 19 standalone phrasal/prepositional idioms were reclassified from `idiom` to
  `phrasal_verb`: `arrive at`, `arrive in`, `ask for`, `believe in`, `belong to`,
  `call back`, `depend on`, `die out`, `get rid of`, `hand down`, `point at`,
  `shout at`, `smile at`, `talk about`, `think about`, `wait for`, `wind up`,
  `worry about`, `write down`.
- `care about` was renamed from `noun` to `phrasal_verb`; `come in`, `listen to`
  and `look at` were renamed from `phrase` to `phrasal_verb`.
- `take part in` remains a verbal idiom; its duplicate `phrase` entry was merged
  into `en:take-part-in:idiom`.
- Added `en:come-across-appear:phrasal_verb` for the "give an impression" sense
  that the old `come across` idiom conflated with "find by chance".
- Fixed the IPA of `get rid of` (`/ɡet rɪd ɒv/`) and `wind up` (`/waɪnd ʌp/`).
- 35 entries now use `form: phrasal_verb`. All old IDs are in
  `shared/id-aliases.json`; the daily exclude list no longer names removed IDs.

Counts: 63 entries changed, 1 added, 33 removed. Vocabulary total: 37,637 to
37,605.

## Items left for review

1. `en:brushing-off:phrasal_verb` is a gerund. The entry should be the base form
   `brush off` with id `en:brush-off:phrasal_verb`; the current ID is kept to
   avoid an unrelated rename in this batch.
2. Many multiword English verbs still end in a particle or preposition but are
   not typed `phrasal_verb`. The remaining entries need a form-by-form review,
   especially the `noun`/`adjective` multiword verbs listed in
   `reports/needs-review/en-pos-defects-en.md` (`get in touch`, `keep in touch`,
   `stay in touch`, `fall in love`, `get married`, `get divorced`, `get lost`,
   `take care of`, `look after`, `come up with`, `put up with`).
3. `en:wind-up:phrasal_verb` still conflates "bring to a conclusion" and "find
   oneself in a situation". It needs a `sense` split if both meanings are kept.
4. `en:take-part-in:idiom` is A2 while the removed `phrase` entry was B1. The A2
   level follows the existing idiom entry; confirm it against EVP/Oxford.
5. `en:check-out:verb` keeps `form: verb` with `unit_type: phrasal_verb`; the
   entry was not renamed because the hotel sense is already established at A2.
   A later form migration can align it with `en:check-out-inspect:phrasal_verb`.
6. `en:take-off:verb` keeps `form: verb` with `unit_type: phrasal_verb` for the
   remove-clothing sense. The departure sense is now
   `en:take-off-depart:phrasal_verb`.
7. `en:come-across:verb` now covers only "find by chance"; the "give an
   impression" sense is the new `en:come-across-appear:phrasal_verb`. Check that
   the two examples and definitions are distinct enough for learners.
8. The definitions of `en:listen-to:phrasal_verb` and `en:look-at:phrasal_verb`
   are still lowercase sentence fragments inherited from the A1 phrase entries.
   They are valid but should be normalised in a later content pass.

## Sources

- Cambridge Dictionary and Oxford Learner's Dictionaries for the headword forms,
  transitivity, separability and IPA.
- Merriam-Webster for American usage and the separable particle patterns.
- Wiktionary for the inflectional cores used in examples (`came across`,
  `took off`, `took part in`).
- CEFR levels follow the existing entries and the project's EVP/Oxford policy;
  no level was raised in this batch.
