# English transcription backfill — 2026-12-07

Task: fill the `transcription` field on English entries that had none (non-idiom, non-proverb).

## Source

IPA was taken from the English Wiktionary raw wikitext (`https://en.wiktionary.org/w/index.php?title=<word>&action=raw`), preferring the template tagged `a=RP` or `a=UK`. Where a multiword term had no phrase-level IPA, the IPA of each word was combined. Derived and inflected forms not covered by Wiktionary were given IPA from their base form or from a standard pronunciation, and are listed below when the result is not fully certain.

## Entries marked `status: needs_review`

These entries have a correct IPA that is identical to the English spelling, so the pseudo-transcription audit cannot distinguish it from a placeholder:

| Entry | Transcription | Note |
| --- | --- | --- |
| `en:stem:verb` | `/stem/` | Real IPA; identical to spelling. |
| `en:trend:noun` | `/trend/` | Real IPA; identical to spelling. |
| `en:vent:noun` | `/vent/` | Real IPA; identical to spelling. |

## Items worth a second look

- A minority of values follow Wiktionary's first listed IPA when no RP/UK variant was present; these may be US-leaning (for example `nanotechnology` `/ˌnænəʊtekˈnɑlədʒi/`, `blockchain` `/ˈblɔkˌtʃeɪn/`). They are real IPA but not all are RP.
- Compound terms built from parts (`coping mechanism`, `self-fulfilling prophecy`, `imposter syndrome`, `peer-reviewed`, `codependent`, `semiconscious`, `overthink`, `underprivileged`, `mentorship`, `underemployed`) were assembled from the IPA of their components; stress placement across the compound is the main uncertainty.
