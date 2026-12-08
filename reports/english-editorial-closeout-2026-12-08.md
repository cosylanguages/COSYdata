# English editorial closeout (2026-12-08)

This report closes the three editorial questions left open by the older `reports/needs-review/en-*.md` files: level estimates, secondary senses and the `sensitive-topic` tag.

## Sensitive-topic tag

Confirmed as intentional metadata. Twenty-five English entries carry `tags: ["sensitive-topic"]`; `enemy`, `god`, `military` and `navy` remain untagged as institutional or neutral terms. The policy is in `docs/sensitive-topics.md`.

## Level corrections

Levels were checked against the official Oxford 3000 list by CEFR level (`The_Oxford_3000_by_CEFR_level.pdf`). The following corrections were applied:

| Entry | Old | New |
| --- | --- | --- |
| `en:electric:adjective` | C2 | A2 |
| `en:electronic:adjective` | B1 | A2 |
| `en:simply:adverb` | A2 | B1 |
| `en:truly:adverb` | A2 | B2 |
| `en:fully:adverb` | B1 | B2 |
| `en:prince:noun` | A2 | B1 |
| `en:princess:noun` | A2 | B1 |
| `en:diamond:noun` | A2 | B1 |
| `en:nail:noun` | A2 | B1 |
| `en:pipe:noun` | A2 | B1 |
| `en:apart:adverb` | A2 | B1 |

Re-leveled entries were moved to the matching `vocabulary/en/<level>/` folder.

Confirmed as already correct against Oxford 3000: `sailor` B1, `king` A2, `queen` A2, `tool` A2, `owner` A2, `thief` A2, `wheel` A2, `shell` B1, `priest` B1, `minor` B2, `web` A2, `cast` B2, `pitch` B2, `mount` B2, `pose` B2, `engage` B2 and `self` B2.

A full alignment of all 3,198 English entries that appear in Oxford 3000 would change 1,595 levels. That is a separate curriculum decision, not a typo fix; this pass corrects only the entries raised in the needs-review reports.

## Secondary senses added

- `web` — spider's web
- `nail` — fingernail
- `pipe` — smoking pipe
- `pole` — geographic pole
- `minor` — person below the legal age
- `cast` — all the actors in a film or play
- `pitch` — persuasive sales talk
- `stroke` — medical stroke
- `sack` — dismiss someone from a job
- `strip` — take off clothes
- `trace` — small sign
- `curl` — curved piece of hair
- `engage` — arrange to employ someone
- `pose` — ask a question or cause a problem
- `seal` — sea animal

Also added: `invisible` (adjective) and `privately` (adverb). `invisible` is the reciprocal antonym of `visible`; `privately` is the reciprocal antonym of `publicly`. `backwards` now points to `forward`. `ok` is recorded as a spelling variant of `okay`.

## Missing-word decisions

- `cannot`: not added; the schema has no `modal` form, and the entry would duplicate `can not`.
- `ad`: not added; the ID `en:ad:noun` is retired and cannot be reused.
- `bacteria`: covered as the plural of `bacterium`.
- `farther`/`farthest`: covered as the comparative and superlative of `far`.
- `rid`, `spite`, `behalf`: covered by `get rid of`, `in spite of` and `on behalf of`.
- `sexual`: not in the Oxford 3000 list; left out.
- `shot`: sensitive firearm sense; left out.
- `forwards`: `backwards` points to the existing `forward` instead.

## Remaining secondary senses

These are still primary-sense entries. They are content expansion, not validation errors:

- `cast` (throw), `pitch` (sound, throw), `mount` (mountain, frame), `seal` (stamp, animal verb), `stroke` (swimming stroke), `self` compounds, `engage` (take part), `curl` (verb noun pair covered), `sack` (bag sense already covered).
- `jelly` US fruit-spread sense and `shell` bullet sense.
- `proper`, `pure`, `ideal`, `absolute`, `regional` and the other adjectives listed in `en-batch3-en.md`.

## Sources

- Oxford University Press, `The Oxford 3000 by CEFR level` (official PDF).
- Wiktionary entries for the new secondary senses and IPA.
- `schemas/themes.json`, `schemas/vocabulary.schema.json` and `docs/domain-and-tagging-conventions.md`.
