# Accepted sense-group variants — 2026-12-13

`npm run normalize:sense-groups` reports 13 variant groups and 0 collisions. A collision is two
different headwords in the same language and part of speech sharing a sense group. A variant is the
same headword written with different case or punctuation; the group key is intentionally
case-insensitive.

All 13 groups are editorial variants, not duplicates. No entry was merged.

| sense_group | entries | why the entries stay separate |
| --- | --- | --- |
| `de:ihr:determiner` | `de:ihr:determiner`, `de:ihr-formal:determiner` | Lowercase `ihr` is the third-person possessive; capitalised `Ihr` is the formal-address possessive. |
| `de:ihre:determiner` | `de:ihre:determiner`, `de:ihre-formal:determiner` | Same formal/informal distinction. |
| `de:ihrem:determiner` | `de:ihrem:determiner`, `de:ihrem-formal:determiner` | Same formal/informal distinction. |
| `de:ihren:determiner` | `de:ihren:determiner`, `de:ihren-formal:determiner` | Same formal/informal distinction. |
| `de:ihrer:determiner` | `de:ihrer:determiner`, `de:ihrer-formal:determiner` | Same formal/informal distinction. |
| `de:ihres:determiner` | `de:ihres:determiner`, `de:ihres-formal:determiner` | Same formal/informal distinction. |
| `el:τύπος:noun` | `el:typos-1:noun`, `el:typos:noun` | `τύπος` is “guy/person”; `Τύπος` is “the press/media”. Both now carry explicit `sense` and `sense_label`. |
| `en:bottom-line:noun` | `en:bottom-line:idiom`, `en:bottom-line:noun` | The idiom means “the main point”; the C1 noun means “the final financial result”. Distinct senses. |
| `en:dead-end:noun` | `en:dead-end:idiom`, `en:dead-end:noun` | The A2 noun is a road with no exit; the B1 idiom is a hopeless situation. Distinct senses. |
| `en:pole:noun` | `en:pole-1:noun`, `en:pole-geographic:noun`, `en:pole:noun` | `Pole` is a person from Poland; `pole` is a rod; `pole` is a geographic pole. Three homographs. |
| `es:noruega:noun` | `es:noruega:noun`, `es:noruega-1:noun` | `Noruega` is the country; `noruega` is the feminine demonym. |
| `it:ucraina:noun` | `it:ucraina:noun`, `it:ucraina-1:noun` | `Ucraina` is the country; `ucraina` is the feminine demonym. |
| `it:un:determiner` | `it:un:determiner`, `it:un-apostrofo:determiner` | `un` is the masculine article; `un'` is the feminine elided article. |

The group key lowercases the headword, so these pairs share a `sense_group` while remaining distinct
entries. `sense` and `sense_index` distinguish them inside the group. No schema or generator change
is needed.
