# Numbers 200–900: what is not written and what needs a second pair of eyes

Task: create the `numbers` theme at A1 in all 14 languages (0–9, 10–99, the
hundreds, mathematics, ordinals).

Stage 1 added 200–900 in de, en, es, fr, it, pt, ru, el, ka, hy, tt and ba.
Stage 2 added Breton. This file records what is still open.

## cv — the hundreds are deliberately missing

Chuvash is the one language where the form of "two hundred" is not settled
without a source. Two conventions exist:

- full standalone forms before `ҫӗр`: `иккӗ ҫӗр`, `виҫҫӗ ҫӗр`, `тӑваттӑ ҫӗр`,
  `пиллӗк ҫӗр`, `улттӑ ҫӗр`, `ҫиччӗ ҫӗр`, `саккӑр ҫӗр`, `тӑххӑр ҫӗр`;
- shortened attributive forms: `ик ҫӗр`, `виҫ ҫӗр`, `тӑват ҫӗр`,
  `пилӗк ҫӗр`, `улт ҫӗр`, `ҫич ҫӗр`, `сакӑр ҫӗр`, `тӑхӑр ҫӗр`.

The dictionary itself is not decisive: it writes tens with the full forms —
18 `вун саккӑр`, 88 `саккӑрвуннӑ саккӑр` — but that is the tens pattern, not
the hundreds pattern. No external source was consulted (the search quota was
exhausted during this task), so the eight entries were withheld rather than
guessed.

To close this: confirm the convention against a Chuvash grammar (for example
the numeral chapter of a Chuvash reference grammar) or a Chuvash–Russian
dictionary entry for `ҫӗр`, then add the eight entries as
`vocabulary/cv/a1/numbers.json` with `morphology.value` 200…900,
`unit_type: compound` and `transliteration` following the existing scheme
(`ҫ`→`ś`, `ӗ`→`ĕ`, `ӑ`→`ă`, `х`→`kh`, `ч`→`ch`).

## br — written, but the mutation set should be confirmed

Breton forms now in `vocabulary/br/a1/numbers.json`:

| Value | Word | Transcription |
| --- | --- | --- |
| 200 | daou c'hant | /dɔw ˈxãnt/ |
| 300 | tri c'hant | /tri ˈxãnt/ |
| 400 | pevar c'hant | /ˌpeː.var ˈxãnt/ |
| 500 | pemp kant | /pɛmp ˈkant/ |
| 600 | c'hwec'h kant | /xweːx ˈkant/ |
| 700 | seizh kant | /sɛjs ˈkant/ |
| 800 | eizh kant | /ɛjs ˈkant/ |
| 900 | nav kant | /naw ˈkant/ |

The spirantised `c'hant` after `daou`, `tri` and `pevar` (and plain `kant`
after `pemp`, `c'hwec'h`, `seizh`, `eizh`, `nav`) follows the standard Breton
numeral pattern, but it was written from grammar knowledge, not from a source
consulted in this session. If a Breton grammar disagrees, the eight entries are
the only ones to correct.

## Mathematics: German done, thirteen languages to go

German is written (see the CHANGELOG). Points for the owner to confirm:

- `de:gleich-1:adjective` and `de:mal-1:particle` are second entries for
  `gleich` and `mal` because the existing A1/A2 entries carry other senses
  ("soon/same" and the modal particle). Both new entries carry `sense: math` and
  an in-language `sense_label`.
- `de:rechnung-1:noun` ("calculation") sits beside `de:rechnung:noun` (A1,
  "restaurant bill").
- `addieren`, `subtrahieren` and `Summe` are catalogued at A1 because the task
  asks for the mathematics list at A1; they are usually taught a little later.
- `Ergebnis` ("answer of a sum") is **not** at A1: `de:ergebnis:noun` already
  exists at B1 and was left alone rather than downgraded.

The same decisions are needed per language, so the remaining thirteen follow one
at a time.
- **Ordinals at A2/B1**: the ordinals first–tenth already exist in every
  language, but they are at A1, not A2/B1. Moving 140 entries between levels
  changes A1 counts, floors, daily calendars and exports, so it is a separate
  decision rather than a silent edit.

## Mathematics: forms that want a native check

Written from grammar knowledge, not from a consulted source:

- **Breton** `mui` (plus), `nemet` (minus), `gwech` (times), `rannet dre`
  (divided by). `kevatal`, `niver`, `sifr`, `jedadenn`, `respont`, `hollad`,
  `kontañ`, `ouzhpennañ`, `lamout` are the standard school words.
- **Chuvash** `хут` (times), `тан` (equals), `катерт` (subtract), `пайла`
  (divide), `шут` (calculation), `суммӑ` (total). `хуш` (add) and `шутла`
  (count) are certain. The hundreds and 80/90 now follow the owner's stems.
- **Greek** has no A1 word for "total": the only candidate `άθροισμα` is
  catalogued C1 and was not downgraded.
- **English** `calculation` stays at B1 for the same reason.

Everything else came from an entry that already existed in the dictionary
(re-themed or re-levelled) or from a word already present next to it (the
digits for the hundreds, the existing `Zahl`, `число`, `сан` for "number").
