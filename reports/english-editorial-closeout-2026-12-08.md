# English editorial closeout (2026-12-08)

This report closes the three editorial questions left open by the older `reports/needs-review/en-*.md` files: level estimates, secondary senses and the `sensitive-topic` tag.

## Sensitive-topic tag

Confirmed as intentional metadata. Twenty-six English entries carry `tags: ["sensitive-topic"]`, including the smoking-pipe sense of `pipe` and the artillery-projectile sense of `shell`; `enemy`, `god`, `military` and `navy` remain untagged as institutional or neutral terms. The policy is in `docs/sensitive-topics.md`.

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

## Secondary senses added in the twenty-fourth pass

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

## Secondary senses added in the twenty-fifth pass

- `cast` — throw something somewhere
- `pitch` — highness or lowness of sound; throw something with force
- `mount` — mountain, especially in names; frame or support
- `seal` — official stamp
- `stroke` — swimming stroke
- `engage` — take part in an activity
- `jelly` — US clear fruit spread, with UK/US usage notes and `region` tags
- `shell` — artillery projectile, tagged `sensitive-topic`
- `proper` — socially acceptable
- `pure` — morally good; complete or absolute
- `ideal` — noun, principle or standard
- `absolute` — not limited by law or authority

Sense groups were normalised for `cast`, `pitch`, `mount`, `seal`, `stroke`, `ideal` and `minor`, so words with more than one `form` use form-specific groups such as `en:cast-noun` and `en:cast-verb`.

## Remaining secondary senses

- `self` compounds are separate lexical items, not a sense of the noun `self`; they remain a separate compound batch.
- `regional` has only the “relating to a region” sense, so no second entry was created.
- No other secondary sense from the older reports remains open.

English entries: 13,810. Total vocabulary: 38,427.

## Sources

- Oxford University Press, `The Oxford 3000 by CEFR level` (official PDF).
- Wiktionary entries for `cast`, `pitch`, `mount`, `seal`, `stroke`, `engage`, `jelly`, `shell`, `proper`, `pure`, `ideal` and `absolute`, plus IPA.
- `schemas/themes.json`, `schemas/vocabulary.schema.json` and `docs/domain-and-tagging-conventions.md`.

## Later correction (twenty-sixth pass)

The twenty-sixth pass corrected several definition/example mismatches and removed the invalid `en:far:preposition` entry, aliasing it to `en:far-from:preposition`. Current counts after that pass: English entries 13,809; total vocabulary 38,527. See `reports/english-audit-2026-12-07.md` for the correction list.

## Later correction (twenty-eighth pass)

Added `forwards` and the `forward`/`forwards` and `backward`/`backwards` regional pairs, plus the `twentieth` US IPA variant. Current counts: English 13,810; total 38,605.

## Later correction (thirtieth pass)

Added 21 secondary senses for Oxford 3000 multi-POS words, moved `priest` to `religion/general` with a religion-neutral definition, recorded the reduced pronunciation of `comfortably` and the weak form of `ms`, and added comparatives/superlatives for `sticky`, `shiny` and `untidy`. Current counts: English 13,831; total 38,743. See `reports/english-audit-2026-12-07.md` for the full list.

## Later correction (thirty-first pass)

Closed the remaining English review backlog with 23 entries: `lord` “the Lord”, `mass` physics and “Mass”, `mad` “mentally ill” and “very foolish”, `reverse` adjective, `level` verb, `upper` noun, `pop` noun “a sudden sound”, `draft` US “conscription”, `dear` letter greeting, `steep`/`damp`/`hollow`/`exact` verbs, `ad`, `cannot`, `rid`, `spite`, `behalf`, `bacteria`, `shot` and `sexual`. Current counts: English 13,854; total 38,791. Remaining deliberate omissions are only `stiff` verb “to cheat” and `keen` verb “to wail”, both rare/archaic, plus the separate `self` compound batch.
