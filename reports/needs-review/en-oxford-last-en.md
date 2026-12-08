# Needs review: en-oxford-last (en)

Final pass over the Oxford 3000 gaps: 38 entries added and four existing entries edited.

## Added

- **Function words (9):** `alongside`, `apart`, `aside`, `else`, `per`, `whatever`, `whoever`, `downward`, `upward` (the last two are adjectives, linked as antonyms).
- **Abbreviations and informal (4):** `CD`, `DVD`, `ms` (stored lowercase like `mr`, `mrs`), `yeah` (interjection, informal).
- **Regional pairs (9):** `disk`/`disc`, `towards`/`toward`, `drugstore`/`chemist`, `millimetre`/`millimeter`, `skilful`/`skillful`, `skilfully`/`skillfully`. They use `region`, reciprocal `regional_equivalents`, `variant_type` and `regional_notes`, as `colour`/`color` do.
- **Verbs and nouns, primary sense only (13):** `cast` (choose actors), `curb`, `curl`, `dare`, `engage` (hold interest), `mount` (climb on), `pose` (sit for a photo), `seal` (close tightly), `stroke` (move the hand gently), `trace` (find by clues), `pitch` (sports ground), `prospect` (possibility), `strip` (narrow piece).
- **Other gaps (3):** `self`, `sack` (bag), `bacterium` (its plural `bacteria` is what Oxford lists).

## Existing entries edited (additive only)

- `disc`: added `region: UK` and a link to `disk` (an entry from this series).
- `toward`: added `region: US` and a link to `towards`.
- `chemist`: added `drugstore` to its `regional_equivalents`.
- `far` (adverb): added `comparative: farther`, `superlative: farthest`.

## Open decisions

- **`ad`** (the short form of `advert`): the id `en:ad:noun` is retired in `shared/id-aliases.json` (it maps to `en:ad-infinitum:phrase`), so it cannot be reused. Either un-retire it or choose another id.
- **`cannot`**: no `modal` form exists; decide whether it needs an entry or is just `can not`.
- **`ok`**: spelling variant of the existing `okay`; not added.
- **`rid`, `spite`, `behalf`**: covered by the existing phrases `get rid of`, `in spite of`, `on behalf of`; a word-level checker still reports them as missing.
- **Other senses** still to add: `cast` (throw, actors in a cast), `pitch` (throw, sales pitch, sound), `mount` (a mountain, a frame), `pose` (pose a question), `seal` (the animal, a stamp), `stroke` (medical, a swimming stroke), `strip` (take clothes off), `trace` (a small sign), `self` (the `self-` compounds), `sack` (dismiss), `curl` (noun), `engage` (arrange, employ).
- **Levels** are editorial estimates (`cefrpy` and my judgement); no EVP lookup was available.
- **Pronunciation:** `ms` is `/mɪz/` only; a weak form `/məz/` exists. `drugstore`, `millimeter` give only one transcription.

## Status 2026-12-08

- `ok` is recorded as a spelling variant of `okay`.
- `cannot` is not added: the schema has no `modal` form; treat it as `can not`.
- `ad` remains retired; `rid`, `spite` and `behalf` remain covered by phrases.
- Added secondary senses: `cast` (actors), `pitch` (sales talk), `stroke` (medical), `sack` (dismiss), `strip` (undress), `trace` (sign), `curl` (hair), `engage` (employ), `pose` (ask/cause) and `seal` (animal).
- `farther` and `farthest` stay as the comparative and superlative of `far`.
- Remaining after the twenty-fifth pass: `self` compounds only; they are separate lexical items, not a sense of `self`.

## Status 2026-12-08 (twenty-fifth pass)

- Added `cast` throw, `pitch` sound and throw, `mount` mountain and frame, `seal` stamp, `stroke` swimming and `engage` take part.
- Normalised sense groups for `cast`, `pitch`, `mount`, `seal`, `stroke` and `minor`; entries with more than one `form` now use form-specific groups such as `en:cast-noun` and `en:cast-verb`.
- `self` compounds remain a separate compound batch; they are not a secondary sense of the noun `self`.

## Status 2026-12-08 (thirtieth pass)

- `ms` now records the weak form `/məz/` in `usage_note`.
- `self` compounds remain a separate compound batch, not a secondary sense of the noun `self`.

## Status 2026-12-08 (thirty-first pass)

Open decisions closed:

- `ad` added as `en:ad-short:noun`; the retired `en:ad:noun` alias is unchanged.
- `cannot` added as `en:cannot:verb` with `verb_form: modal`.
- `ok` is already recorded in `spelling_variants` on `okay`.
- `rid`, `spite` and `behalf` added as standalone words; their phrases remain.
- `bacteria` added as a plural-only noun.
- `shot` noun and `sexual` adjective added with `sensitive-topic`.
- `self` compounds remain a separate compound batch.
