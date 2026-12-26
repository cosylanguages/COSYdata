# Numbers 200–900: what is not written and what needs a second pair of eyes

Task: create the `numbers` theme at A1 in all 14 languages (0–9, 10–99, the
hundreds, mathematics, ordinals).

Stage 1 added 200–900 in de, en, es, fr, it, pt, ru, el, ka, hy, tt and ba.
Stage 2 added Breton. This file records what is still open.

## cv — the hundreds are written with the owner's stems

The owner supplied the list on 2026-12-26: 200 is `ик ҫӗр`, and 80/90 are
`sakӑrвуннӑ` / `тӑхӑрвуннӑ`. That fixes the convention: the stem loses its
geminate in compounds (иккӗ → ик, виҫҫӗ → виҫ, тӑваттӑ → тӑват, улттӑ → улт,
ҫиччӗ → ҫич, саккӑр → сакӑр, тӑххӑр → тӑхӑр) while `пиллӗк` stays full, as the
owner's own 1550 example (`пин те пиллӗк ҫӗр аллӑ`) shows.

Written as `ик ҫӗр`, `виҫ ҫӗр`, `тӑват ҫӗр`, `пиллӗк ҫӗр`, `улт ҫӗр`, `ҫич ҫӗр`,
`сакӑр ҫӗр`, `тӑхӑр ҫӗр`, and the existing 80/90 entries were corrected to the
degeminated spellings. 50 was corrected from `еллӗ` to `аллӑ` (alias:
`cv:elle:number` → `cv:alla:number`).

## br — written, with the owner's mutation rule applied

Breton forms now in `vocabulary/br/a1/numbers.json`:

| Value | Word | Transcription |
| --- | --- | --- |
| 200 | daou gant | /dɔw ˈɡãnt/ |
| 300 | tri gant | /tri ˈɡãnt/ |
| 400 | pevar gant | /ˌpeː.var ˈɡãnt/ |
| 500 | pemp kant | /pɛmp ˈkant/ |
| 600 | c'hwec'h kant | /xweːx ˈkant/ |
| 700 | seizh kant | /sɛjs ˈkant/ |
| 800 | eizh kant | /ɛjs ˈkant/ |
| 900 | nav c'hant | /naw ˈxãnt/ |

The owner's mutation rule decides the consonant: K > G after 1–4
(`unan`/`daou`/`div`/`tri`/`teir`/`pevar`/`peder`), so `daou gant`, `tri gant`,
`pevar gant`; K > C'H after `nav`, so `nav c'hant`; 5–8 cause no mutation, so
`pemp kant`, `c'hwec'h kant`, `seizh kant`, `eizh kant`. The first draft used
`c'hant` after 2–4 and `kant` after 9, which was wrong on both counts.

