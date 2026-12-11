> This file records the initial 27-entry migration. The expanded inventory and remaining gaps are in `reports/postpositions.md`, `reports/postposition-sources.md` and `reports/needs-review/postpositions-expansion-2026-12-11.md`.

# Postposition review items — 2026-12-11

All 27 entries with `form: "postposition"` were converted to formless `pos: "postposition"` units with `unit_type: "word"`. No entry in any vocabulary file carried a top-level `governs_case`, `case_forms` or `person_forms`, so there was nothing to move for most entries; the fields now live only in `morphology` when present.

## Converted entries

| ID | Language | Word | Level | Morphology |
| --- | --- | --- | --- | --- |
| `ba:belan:postposition` | ba | белән | A1 | `{}` |
| `ba:hung:postposition` | ba | һуң | A1 | `{}` |
| `ba:oson:postposition` | ba | өсөн | A1 | `{}` |
| `ba:turahynda:postposition` | ba | тураһында | A1 | `{}` |
| `cv:cinche:postposition` | cv | ҫинче | A1 | `{"case_forms":{"locative":"ҫинче","dative":"ҫине","ablative":"ҫинчен"}}` |
| `cv:cinchen:postposition` | cv | ҫинчен | A1 | `{"case_forms":{"locative":"ҫинче","dative":"ҫине","ablative":"ҫинчен"}}` |
| `cv:khyccan:postposition` | cv | хыҫҫӑн | A1 | `{}` |
| `cv:payne:postposition` | cv | пайне | A1 | `{}` |
| `cv:pirki:postposition` | cv | пирки | A1 | `{}` |
| `cv:shine:postposition` | cv | ҫине | A1 | `{"case_forms":{"locative":"ҫинче","dative":"ҫине","ablative":"ҫинчен"}}` |
| `cv:valli:postposition` | cv | валли | A1 | `{}` |
| `cv:vyranne:postposition` | cv | вырӑнне | A1 | `{}` |
| `ka:gamo:postposition` | ka | გამო | A2 | `{}` |
| `ka:ganmavlobashi:postposition` | ka | განმავლობაში | A2 | `{}` |
| `ka:gareshe:postposition` | ka | გარეშე | A2 | `{}` |
| `ka:garshemo:postposition` | ka | გარშემო | A2 | `{}` |
| `ka:kvesh:postposition` | ka | ქვეშ | A1 | `{}` |
| `ka:mier:postposition` | ka | მიერ | A2 | `{}` |
| `ka:mikhedvit:postposition` | ka | მიხედვით | A2 | `{}` |
| `ka:mimart:postposition` | ka | მიმართ | A2 | `{}` |
| `ka:shesakheb:postposition` | ka | შესახებ | A2 | `{}` |
| `ka:shoris:postposition` | ka | შორის | A2 | `{}` |
| `tt:belan:postposition` | tt | белән | A1 | `{}` |
| `tt:ochen:postposition` | tt | өчен | A1 | `{}` |
| `tt:ostenda:postposition` | tt | өстендә | A1 | `{"case_forms":{"locative":"өстендә","dative":"өстенә","ablative":"өстеннән"},"governs_case":["nominative","genitive"]}` |
| `tt:song:postposition` | tt | соң | A1 | `{}` |
| `tt:turynda:postposition` | tt | турында | A1 | `{}` |

## Verified spatial paradigms

### Tatar `tt:ostenda:postposition`

Verified forms recorded in `morphology.case_forms`:

- `locative`: `өстендә`
- `dative`: `өстенә`
- `ablative`: `өстеннән`

`morphology.governs_case` is `["nominative", "genitive"]`: Tatar denominal postpositions take a nominative noun and a genitive personal or demonstrative pronoun.

Sources: Azatliq, “Где и куда? Послелоги места на татарском с примерами” (locative and dative examples); Tatar-Finnish Dictionary, entry `өстеннән` (ablative gloss `yltä, päältä`); Institute for Bible Translation, *Tatar Grammar*, sections on postpositions governing nominative/genitive; Lyutikova & Gerasimova, “Postpositional constructions in Tatar” and Lyutikova, “Person Agreement with Anaphors: Evidence from Tatar” for nominative/genitive marking.

### Chuvash relational postpositions

The locative, dative and ablative members are separate entries. The same verified paradigm is recorded on each:

- `cv:cinche:postposition` (`ҫинче`, locative)
- `cv:shine:postposition` (`ҫине`, dative)
- `cv:cinchen:postposition` (`ҫинчен`, ablative)

`morphology.case_forms` is `{ "locative": "ҫинче", "dative": "ҫине", "ablative": "ҫинчен" }` on all three. Source: Wikipedia *Chuvash language*, which describes postpositions originating from case-declined nouns and gives `тӗп ҫи-не` “onto (the surface of) the ground”; the three forms are also the existing dictionary headwords.

## Missing paradigms — not invented

### Tatar

The following slots are not recorded because no source checked gives a complete relational-noun paradigm for `өс` with the 3rd-person possessive: nominative `өсте`, genitive `өсенең`, accusative `өстен`, and the person forms (`өстемдә`, `өстеңдә`, `өсбездә`, `өстәгездә`, `өстәрендә`). The three spatial forms above are the verified subset.

### Bashkir

Bashkir has no `өҫтөндә` entry in the current dictionary, so no `case_forms` could be attached. Glosbe confirms `өҫтөндә` and `өҫтөнән` (“over, above”), but `өҫтөнә` and the full possessive paradigm were not verified from a grammar; the Bashkir Manual describes quasi-postpositional phrases with a 3rd-person possessive but does not list this paradigm. Add the entry and paradigm only after checking a Bashkir grammar.

### Other postpositions

The remaining 22 postpositions are non-relational function words (`өсөн`, `белән`, `тураһында`, `һуң`, `пирки`, `валли`, `пайне`, `хыҫҫӑн`, `вырӑнне`, Georgian `ქვეშ`/`შორის`/`გარეშე`/`შესახებ`/`მიმართ`/`მიერ`/`გამო`/`განმავლობაში`/`გარშემო`/`მიხედვით`, Tatar `өчен`/`белән`/`турында`/`соң`). They do not have a relational-noun case paradigm; no `case_forms` were added.

## Data areas checked

Searched every JSON file under `vocabulary/`, `functional-phrases/`, `curriculum/`, `shared/` and the generated indexes. Only `vocabulary/ba`, `vocabulary/cv`, `vocabulary/ka` and `vocabulary/tt` contained postposition entries. No functional-phrase or curriculum record carries a postposition form.
