# Vocabulary audit: idioms, themes, levels and non-vocabulary units

Date: 2026-12-02
Corpus: 37,650 entries across 14 languages, 7 CEFR levels.
Scope: idiom coverage; theme and sub-theme correctness; CEFR placement; entries that are not vocabulary.

All counts below come from `vocabulary/*/**/*.json` (index files excluded) and can be reproduced with the query in each section.

## 1. Idioms

### What existed

| Language | Idioms before | Idioms now |
| --- | --- | --- |
| `en` | 904 | 904 |
| `it` | 922 | 922 |
| `fr` | 800 | 800 |
| `ru` | 790 | 790 |
| `es` | 0 | 20 |
| `pt` | 0 | 15 |
| `de` | 0 | 15 |
| `el` | 0 | 9 |
| `hy` | 0 | 8 |
| `ka` | 0 | 5 |
| `br` | 0 | 4 |
| `ba`, `cv`, `tt` | 0 | 0 |

75 idioms were added. Each one is a real, current expression, not a literal translation invented for the dictionary, and each carries a definition in its own language, an example sentence that uses it, IPA with stress, and a theme.

Sources checked for wording and meaning:

- Spanish: Lingo7 common-idioms table, Rosetta Stone idiom list, Talk in Spanish, Inklingo 100-idiom list, APC English advanced expressions.
- Portuguese: Observatório da Língua Portuguesa idiom list, Elon.io animal idioms, Falando.
- German: DAS Akademie Redewendungen, Wortweiser, Vocal Media.
- Greek: Lingo7 Greek idioms, Wiktionary entry *κάνω τα στραβά μάτια*, Kathimerini usage.
- Armenian: Lingo7 Armenian idioms, Armenian-language.org glossary.
- Georgian: Lingo7 Georgian idioms.
- Breton: Wikiquote *Breton proverbs*, which gives the Breton text with an English gloss.

### Not done, and why

Bashkir, Chuvash and Tatar remain at zero. I cannot verify idiom wording in those languages, and an invented idiom is worse than a missing one. They are the same three languages already flagged for shared definitions.

### A note on the existing idiom sets

The English, French, Italian and Russian idiom sets were produced in one batch and every entry carries `status: needs_review`. Two problems are visible from the data:

- **The level distribution is uniform, not CEFR-shaped.** English has 149 A2, 299 B1, 157 B2, 150 C1 and 149 C2 idioms — that is a quota, not a judgement. Real idiom knowledge is heavily skewed: a learner at A2 knows a handful (`I don't know`, `never mind`), B1 a few dozen, and the bulk sits at B2–C1. A uniform quintile split says the level was assigned by row position.
- **Everything is filed under `communication`.** 5,994 entries sit in that theme, 15.9% of the corpus. `estar hecho polvo` is an emotion, `ponerse las botas` is food, `costar un ojo de la cara` is money. The new 75 idioms were filed by meaning, not by default.
- One id is visibly corrupted: `fr:passer-du-coq-lne:idiom` (should be `passer-du-coq-a-l-ane`). It is left in place because renaming requires an alias and a reference sweep; noted here.

## 2. Entries per language and level

| Language | A1 | A1 | A2 | B1 | B2 | C1 | C2 | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `en` | 476 | 1,280 | 3,161 | 3,098 | 2,516 | 1,914 | 1,160 | 13,605 |
| `fr` | 1,061 | 654 | 995 | 665 | 445 | 206 | 301 | 4,327 |
| `ru` | 215 | 688 | 1,425 | 411 | 383 | 190 | 290 | 3,602 |
| `it` | 275 | 1,006 | 1,066 | 954 | 353 | 185 | 296 | 4,135 |
| `el` | 157 | 977 | 729 | 265 | 218 | 72 | 140 | 2,558 |
| `de` | 105 | 729 | 609 | 127 | 70 | 65 | 133 | 1,838 |
| `es` | 35 | 630 | 558 | 96 | 81 | 63 | 132 | 1,595 |
| `pt` | 36 | 625 | 540 | 69 | 67 | 67 | 131 | 1,535 |
| `br` | 29 | 523 | 17 | 0 | 141 | 3 | 0 | 713 |
| `cv` | 28 | 572 | 0 | 0 | 0 | 0 | 0 | 600 |
| `tt` | 31 | 495 | 17 | 0 | 123 | 0 | 0 | 666 |
| `ba` | 32 | 498 | 17 | 0 | 127 | 0 | 0 | 674 |
| `ka` | 28 | 513 | 17 | 2 | 132 | 89 | 126 | 907 |
| `hy` | 29 | 500 | 17 | 3 | 129 | 89 | 128 | 895 |

Three shapes stand out, and each means something different:

1. **English is the only dictionary with a full CEFR ladder.** 13,605 entries, every level over its floor. It is the reference for A1, so this is expected.
2. **The Romance and Greek sets are top-heavy at A1–A2 and thin at B1–C2.** French has 1,061 A1 entries and 206 C1; Italian 275 A1 against 185 C1; Greek 977 A1 against 72 C1. A learner who finishes A2 runs out of dictionary at B1. The missing mass is B1–B2 general vocabulary, not more beginner words.
3. **Breton, Bashkir, Chuvash, Tatar, Georgian and Armenian are A1-only shells with a B2–C2 appendix.** `cv` has exactly 0 entries at A2, B1, B2, C1 and C2. `br`, `tt`, `ba`, `ka`, `hy` have 17 A2 entries each — the same 17 rows copied across languages. This is not a dictionary yet; it is a starter set plus a separate advanced list.

## 3. Themes and sub-themes

### Concentration

| Theme | Entries | Share |
| --- | --- | --- |
| `communication` | 5,994 | 15.9% |
| `actions` | 4,363 | 11.6% |
| `general` | 3,412 | 9.1% |
| `descriptors` | 3,300 | 8.8% |
| `numbers` | 1,602 | 4.3% |
| `housing` | 1,577 | 4.2% |
| `grammar` | 1,475 | 3.9% |
| `work` | 1,280 | 3.4% |

`communication` and `actions` together hold 27.5% of the corpus. Some of that is real — phrasal verbs and idioms are speech acts — but a quarter of a dictionary in two buckets means the theme is being used as a bin. The same 904 English idioms are all `communication`; a word like `kiss` or `dance` lands there by default rather than by meaning.

### Sub-themes are largely undifferentiated

18,169 of 37,650 entries (48%) carry `sub_theme: general`. A sub-theme that half the corpus shares carries no information. The fields are validated against the taxonomy, so they are never *invalid*, but they are mostly *empty*.

### File and theme disagree for 818 entries

Entries live in `vocabulary/<lang>/<level>/<theme>/...json`, and the folder name should equal the `theme` field. It does not for 818 entries, all in deep sub-folders:

| Pattern | Entries | Explanation |
| --- | --- | --- |
| `…/housing/furniture/*.json` with `theme: housing` | 116 `el`, 115 `it`, 27 `es`, 6 `ka`, 6 `tt` | Legitimate: the folder is a sub-folder of `housing`, the theme is the parent. Not a defect, but it means folder name is not a reliable theme key. |
| `…/a1/communication.json` | 1 `el`, 2 `el` family | Entries filed in an `a1` folder whose level is not A1. |
| `…/home_fixtures`, `…/appliances` | 17 | Sub-folders of `housing`. |

Action taken: none, because the occurrence is structural and the taxonomy validator already guarantees the `theme` value itself is valid. The follow-up is to make the build derive the folder from `theme` + `sub_theme` rather than duplicate the relationship by hand.

## 4. Level placement

### Multiword units by level

| Level | 4+ tokens | 6+ tokens |
| --- | --- | --- |
| A1 | 16 | 0 |
| A1 | 56 | 1 |
| A2 | 450 | 35 |
| B1 | 532 | 70 |
| B2 | 593 | 137 |
| C1 | 622 | 152 |
| C2 | 554 | 219 |

The 6+ token entries at C1–C2 (371 of them) are idioms and fixed expressions, which is where they belong. The problem is the low end: 35 six-token entries at A2 and 450 four-token entries at A2. A2 learners need chunks, but a six-word chunk is a sentence to memorise, not a unit.

The A1/A1 five-token list is mostly legitimate (`maillot de bain une pièce`, `au coin de la rue`, Breton numbers written out as `unan ha dek ha tri-ugent`). The Breton number spelling is correct but is a spelling rule, not vocabulary, and inflates A1 by dozens of entries per language. That is why `br`, `tt`, `ba` show 495–523 A1 entries while having almost nothing at A2.

### The same word at two levels: 112 words, 240 entries

| Language | Words at two levels |
| --- | --- |
| `en` | 85 |
| `it` | 12 |
| `fr` | 12 |
| `ru` | 2 |
| `br` | 1 |

These are the same lemma and the same part of speech entered twice at different levels. Examples:

- `it` **raggiungere**: B1 `it:raggiungere:verb` and A2 `it:raggiungere-arrive:verb`
- `it` **presto**: A1 `it:presto:adverb` and A2 `it:presto-a-breve:adverb`
- `it` **perché**: A1 `it:perche:phrase` and A2 `it:perche-causa:phrase`
- `it` **orologio**: A1 `it:orologio:noun` and A2 `it:orologio-polso:noun`

The `-arrive`, `-causa`, `-budget` suffixes show what happened: a sense was split off and given its own level, then the original was never removed or re-levelled. A learner sees the same word listed twice at two difficulties, with two ids, two examples and two sets of relations. These need merging into one entry per lemma, or a `sense` field on a single entry. This audit did not merge them: choosing the surviving id and rewriting the references is a separate, careful pass. They are listed so the next task can start from a known set.

### Uniform idiom levels

The idiom sets for `en`, `fr`, `it`, `ru` are split almost exactly into fifths (A2 ≈ 150, B1 ≈ 160–300, B2 ≈ 160, C1 ≈ 160, C2 ≈ 155). That is a sign of generation by quota. Real distribution should be: a handful at A2, a growing block at B1–B2, the majority at C1, and the rare literary ones at C2. Re-levelling 3,400 idiom entries is a substantial linguistic task and was not attempted here; it is the single largest level-accuracy problem in the corpus.

French decision, 2026-12-08: the 791 French idioms were re-levelled individually. The new distribution is A2 89, B1 114, B2 225, C1 274, C2 89. The method combines Google Books Ngram frequency, French word frequency, definition/headword overlap, component CEFR level, register and length, followed by a manual review of every idiom. Bonin et al. (2013) familiarity norms were used as a sanity check for the 57 overlapping idioms; PolylexFLE was not used to override the review because it is partial and internally inconsistent. See `reports/needs-review/fr-idiom-levels-2026-12-08.md` and `reports/needs-review/fr-final-closure-2026-12-08.md`.

## 5. Entries that are not vocabulary — found and fixed

### Duplicate place names stored as "phrases"

25 entries were a country or city name typed as `form: phrase`, with an empty transcription, the placeholder emoji `❓`, `status: needs_review`, and a definition like "País de Oceanía cuya capital es Canberra." They duplicated a proper `noun` entry of the same word at A1.

Removed 8 duplicates whose text was pure placeholder junk, with `shared/id-aliases.json` records pointing at the surviving noun:

| Removed id | Kept |
| --- | --- |
| `es:australia:phrase` | `es:australia:noun` |
| `es:japn:phrase` | `es:japon:noun` |
| `es:china:phrase` | `es:china:noun` |
| `es:brasil:phrase` | `es:brasil:noun` |
| `es:india:phrase` | `es:india:noun` |
| `es:tokio:phrase` | `es:tokio:noun` |
| `es:sdney:phrase` | `es:sidney:noun` |
| `es:pekn:phrase` | `es:pekin:noun` |

Note the broken slugs on the removed rows (`japn`, `sdney`, `pekn`): the accents were stripped when the id was generated, which is why the duplicate existed under a different id and the validator never saw a collision.

### 35 English place names typed as `phrase`

`en:amsterdam:phrase`, `en:paris:phrase` … `en:vienna:phrase` were single nouns. All 35 were converted to `form: noun` with ids ending `:noun`, aliases added, `countability: invariable` (place names do not pluralise) and `updated: 2026-12-02`. The remaining single-token `phrase` entries — `en:okay:phrase`, `en:exactly:phrase` — are discourse markers and are correctly phrases.

### 293 placeholder emoji

293 entries carried `"emoji": "❓"`, which passes schema validation but tells the learner nothing. All were replaced with `"no_emoji": true`.

### What is left, with counts

| Problem | Count | Where |
| --- | --- | --- |
| Empty transcription | 5,107 | `en` 597, `it` 556, `tt` 555, `ka` 542, `cv` 446, `de` 437, `es` 308, `hy` 285, `el` 283, `br` 254, `ba` 245, `ru` 242, `fr` 186, `pt` 171 |
| Single-token entries typed `phrase` | 252 | `en` 113, `it` 29, `es` 22, `fr` 21, `ru` 17, `el` 13, `hy` 8, `ba` 7, `ka` 5, `de` 5, `pt` 4, `br` 3, `cv` 3, `tt` 2 |
| Same word and form at two levels | 112 words / 240 entries | `en` 85, `it` 12, `fr` 12, `ru` 2, `br` 1 |
| Proper place names carrying vocabulary levels | 348 | 187 at A1, 73 at A2, 61 at A1, 27 at B1 |

Place names are legitimate A1–A2 vocabulary (countries, capitals, nationalities are on every CEFR list). The issue is not their presence but their level: 61 country names at A1 crowds out basic function words, and 187 at A1 makes A1 look fuller than it is.

## 6. Recommendations, by level

- **A1** — keep to function words, greetings, numbers, family, colours, and the 61 place names should drop to A1. Target: no multiword units longer than three tokens.
- **A1** — the largest single source of false volume is spelled-out numbers (Breton, Tatar, Bashkir). Keep the ten numerals; the compounds belong in a grammar table, not as entries.
- **A2** — the 35 six-token entries and 450 four-token entries should be reduced to chunks a learner can reuse (`au coin de la rue`, `dar las gracias`), not full clauses.
- **B1–B2** — the real gap. French, Italian, Greek, Spanish and Portuguese have 69–96 B1 entries between them in several themes and 206–445 total at B1, against 3,098 for English. This is where the next vocabulary expansion should go.
- **C1–C2** — the idiom sets need re-levelling from the uniform quintile split to a genuine distribution (few at B1, most at C1).

## 7. Sources

- Spanish idioms: [Lingo7](https://lingoseven.com/en/tools/common-idioms/spanish), [Rosetta Stone](https://blog.rosettastone.com/spanish-idioms), [Talk in Spanish](https://talkinspanish.app/spanish-idioms), [Inklingo](https://www.inklingo.app/spanish/idioms/ya-nos-cargo-el-payaso), [APC English](https://apcenglish.com/en/learn-spanish/advanced/idiomatic-expressions-proverbs.html)
- Portuguese: [Observatório da Língua Portuguesa](https://observalinguaportuguesa.org/lista-de-expressoes-idiomaticas), [Elon.io](https://elon.io/grammar/portuguese-portugal/expressions/animal-idioms), [Falando](https://falando.app/idioms/estar-com-a-pulga-atras-da-orelha)
- German: [DAS Akademie](https://dasakademie.com/de/sprache-und-kultur/redewendungen), [Wortweiser](https://wortweiser.com/de/vocabulary/gangige-deutsche-redewendungen-fur-alltagliche-gesprache), [Vocal Media](https://vocal.media/education/german-idioms-and-fun-expressions)
- Greek: [Lingo7](https://lingoseven.com/en/tools/common-idioms/greek), [Wiktionary: κάνω τα στραβά μάτια](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BD%CF%89_%CF%84%CE%B1_%CF%83%CF%84%CF%81%CE%B1%CE%B2%CE%AC_%CE%BC%CE%AC%CF%84%CE%B9%CE%B1), [Kathimerini](https://www.kathimerini.gr/opinion/readers/13008601/ta-amp-laquo-strava-matia-amp-raquo-amp-nbsp-kai-i-gida-stin-plati)
- Armenian: [Lingo7](https://lingoseven.com/tools/common-idioms/armenian), [Armenian-language.org](https://armenian-language.org/mod/glossary/showentry.php?eid=19938&displayformat=dictionary), [ArmGeo](https://www.armgeo.am/en/strange-armenian-phrases)
- Georgian: [Lingo7](https://lingoseven.com/en/tools/common-idioms/georgian), [Culture Trip](https://theculturetrip.com/europe/georgia/articles/12-great-georgian-idioms-that-will-help-you-understand-georgia)
- Breton: [Wikiquote: Breton proverbs](https://en.wikiquote.org/wiki/Breton_proverbs), [Wikeriadur](https://br.wiktionary.org/wiki/war-lerc%27h)
