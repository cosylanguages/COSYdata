# Unit-model audit: entries, grammar, senses, idioms, proverbs, interjections

Date: 2026-12-05

Scope: `vocabulary/**/*.json` (37,688 entries, 14 languages), `schemas/vocabulary.schema.json`,
`inventory/multilingual-verb-inventory.json`, `reports/dictionary-coverage.md`, `AUDIT.md`.

Status: audit plus the unit-model backfills listed in section 8. Generated artifacts are
rebuilt and `npm run validate` passes. The 2026-12-05 proverb batch raised the total to
37,688 entries and added 50 `form: proverb` entries; `reports/unit-model.md` is the
authoritative generated count table.

## 1. Executive summary

The mechanical layer is healthy. The content layer is not yet uniformly trustworthy.

- 37,688 entries, 14 languages, 0 duplicate IDs, 0 missing definitions/examples, 0 duplicate
  word+form+sense groups, 0 level/folder mismatches, 0 foreign-script contamination.
- 6,238 entries (16.6%) are explicitly `status: needs_review`. That is honest, but it means
  roughly one in six units is not yet signed off.
- 4,847 entries (12.9%) have no usable transcription. A further large block has a transcription
  that is not real IPA: Breton 307 pseudo-transcriptions, Russian 790 Latin transliterations and
  1,142 transcriptions without stress, Greek 318 without stress.
- 331 definitions contain their own headword: cv 139, br 103, ba 45, tt 44. This is the
  existing `definition-contains-word` baseline, now visible as a single list.
- The monolingual check is clean for the Latin-script languages: 0 English-looking strings.
  The first pass found 1,014 Chuvash strings that used Latin `ă ĕ ç ÿ` instead of Cyrillic
  `ӑ ӗ ҫ ӳ`, and 21 wrong-script strings (Russian mixed-script `Rисковать`, English glosses in
  Greek and Armenian examples, and a few acronyms/loanwords). Both clusters were fixed on
  2026-12-05. The audit now reports 0; two deliberate exceptions are whitelisted.
- The CEFR readability heuristic flags 1,707 strings with above-level content words and 29
  over-long sentences. Examples: German A1 definitions use B2 `produzieren`/`verursachen`;
  Greek A1 definitions use B1 `συσκευή`; English A1 `make` is defined with C1 `construct`.
- Part of speech is unreliable for multiword units and function words: 0 single-token entries
  are labelled `phrase` (80 formulas were migrated to `form: interjection` on 2026-12-05),
  0 single-token entries are labelled `idiom` (the 28 were reclassified on 2026-12-05), the
  36-entry English phrasal/prepositional cluster is cleared (30 duplicate idiom entries were
  merged or split on 2026-12-05), 50 proverbs now use `form: proverb` (12 converted from
  `idiom`/`phrase`), and 43 entries use `form: phrasal_verb`.
- The grammar fields that already exist are mostly unused: `animacy` 13 entries after the
  pilot, `reflexive` 5, `case_forms` 0, `initial_mutations` 0, `stress` 0,
  `present_forms`/`person_forms`/`stems` 0, `conjugation_class` 3, `separable_prefix` 2. The
  schema now defines `transitivity`, `valency`, `separable`, `aktionsart`, `semantic_class`
  and the sense fields; 4,978 verbs still lack `transitivity`.
- Senses are the strongest part of the content model. There are 150 polysemy groups (317
  entries), 0 same-sense duplicates, and the one-entry-per-sense rule is working. The gaps are
  4 groups whose base entry has no `sense`, and 86 entries that still carry more than one
  definition.
- The biggest gap is still coverage, not metadata. `reports/dictionary-coverage.md` reports
  26,980 missing in-scope entries. A2 for ba/br/cv/hy/ka/tt has 17/17/0/17/17/17 entries
  against an editorial floor of 1,200. Metadata work must not block coverage work.

Recommended order:

1. Agree the model (section 5) and add the fields to the schema.
2. Add validator rules in report-only mode, then make new/changed entries comply.
3. Fix the small, high-confidence clusters (section 7, P1).
4. Backfill high-value subsets: English verbs, Russian nouns, idioms/proverbs.
5. Keep coverage work running in parallel; do not wait for a 37k-entry metadata backfill.

## 2. Inventory

### 2.1 Entries by language

| Language | Entries |
| --- | ---: |
| en | 13,716 |
| fr | 4,177 |
| it | 3,955 |
| ru | 3,446 |
| el | 2,586 |
| de | 1,901 |
| es | 1,652 |
| pt | 1,608 |
| ka | 931 |
| hy | 921 |
| br | 716 |
| ba | 677 |
| tt | 669 |
| cv | 600 |
| **Total** | **37,688** |

### 2.2 Entries by level

| Level | Entries |
| --- | ---: |
| A1 | 12,315 |
| A2 | 8,843 |
| B1 | 5,727 |
| B2 | 4,896 |
| C1 | 2,941 |
| C2 | 2,823 |

The declared scope is A1-A2 for ba, br, cv, de, es, hy, ka, pt, tt; A1-B2 for el and it;
A1-C1 for en, fr and ru. Entries above the declared scope are extra, not part of the
coverage floor. This explains the bimodal distribution in the smaller languages.

### 2.3 Entries by form

| Form | Entries |
| --- | ---: |
| noun | 17,362 |
| verb | 6,014 |
| adjective | 5,138 |
| idiom | 3,458 |
| phrase | 2,233 |
| number | 1,588 |
| adverb | 866 |
| pronoun | 274 |
| preposition | 229 |
| conjunction | 154 |
| determiner | 68 |
| particle | 12 |
| phrasal_verb | 43 |
| postposition | 8 |
| article | 3 |
| interjection | 200 |

There are no entries with `form: expression`, `prefix` or `suffix`.

### 2.4 Status and quality baseline

- `status: needs_review`: 6,238 entries (16.6%).
- `reports/quality.json`: 5,179 findings, 5,065 entries with findings, 13.5% share.
- Findings are only two rules: `missing-transcription` 4,847 and
  `definition-contains-word` 331. The other 20 rules currently report 0.

## 3. What is healthy

These points are worth protecting while the model changes.

- Every entry has at least one definition and one example. The old placeholder-example problem
  has been cleared.
- IDs are unique. The alias map is in place and the resolver handles retired IDs.
- There are no same-sense duplicates: 150 groups share `(language, word, form)` but each group
  has distinct `sense` values. This is the correct polysemy model.
- Core-slot coverage is complete for de, el, en, es, fr, it and pt (84 beginner meanings), and
  the core-slot audit covers 10 languages.
- Indexes, dictionary pages, stats, relations, conjugation registry, exports and emoji maps
  build and validate deterministically.
- 214 verified regional pairs (127 en UK/US, 24 pt PT/BR, 23 es ES/LATAM, 19 de DE/AT/CH,
  15 fr FR/QC, 4 hy EA/WA, 2 it IT/CH).
- English A1 has 1,758 entries and no missing transcription. French, Italian, Russian and Greek
  A1 also have no missing transcription.
- The `needs_review` status is used honestly. It is better than silently accepting uncertain
  forms.

## 4. Findings

### 4.1 Entry model and part of speech

#### 4.1.1 English POS/definition mismatches

A lower-bound scan of English definitions found 115 entries whose definition contradicts the
declared form:

- 46 nouns whose definition starts with `to ...` (a verb definition), for example
  `en:troubleshoot:noun`, `en:get-to-know:noun`, `en:bond-with:noun`, `en:download:noun`,
  `en:hire:noun`, `en:complain:noun`, `en:solve:noun`, `en:blame:noun`.
- 57 verbs whose definition starts with `a/an/the ...` (a noun definition), for example
  `en:assertion:verb`, `en:premise:verb`, `en:fallacy:verb`, `en:surrender:verb`,
  `en:decline:verb`, `en:surge:verb`, `en:transition:verb`, `en:empathy:verb`.
- 12 adjectives whose definition starts with `to ...`, for example `en:hone-a-skill:adjective`,
  `en:master-a-skill:adjective`, `en:excel-at:adjective`, `en:disagree:adjective`,
  `en:look:adjective`, `en:think:adjective`, `en:say:adjective`.

`AUDIT.md` already flagged this cluster (169 entries at the time). The remaining 115 are a
concrete correction batch. The pattern clusters by source file, which suggests `form` was
assigned from the file/theme rather than from the word's part of speech.

#### 4.1.2 Single-token entries labelled as multiword units

- 0 single-token entries have `form: phrase`. On 2026-12-05 the 80 single-token
  greeting/politeness formulas were migrated to `form: interjection`, `pos: interjection`,
  `unit_type: word`; their IDs were renamed from `:phrase` to `:interjection` and the old
  IDs aliased. `d'accordo`/`d'accord` remain `phrase` because they are contractions of two
  words. The four Italian adverbial phrases (`all'inizio`, `all'improvviso`, `all'aperto`,
  `all'angolo`) remain `phrase` + `pos: adverb` + `unit_type: collocation`.
- 0 single-token entries have `form: idiom`. The 28 were reclassified on 2026-12-05:
  `voltagabbana` became a noun; `figurati` an interjection; `invece`, `inoltre`, `comunque`,
  `purtroppo`, `subito`, `contemporaneamente`, `talvolta`, `raramente` adverbs; `cantando`,
  `sbrigarsi`, `sbagliarsi`, `cavarsela`, `riposarsi` verbs; `d'accordo`, `all'inizio`,
  `all'improvviso`, `all'aperto` phrases. The hyphenated English/Russian units became
  adjectives (`so-so`, `dog-eat-dog`, `run-of-the-mill`, `ham-fisted`, `janus-faced`,
  `mouth-watering`), nouns (`volte-face`, `catch-22`) and an adverb (`шито-крыто`). All old
  IDs are aliased in `shared/id-aliases.json`.
- 0 single-token entries use `expression` or `phrasal_verb`.

#### 4.1.3 Function words are mislabelled or missing

The closed-class layer is the weakest part of the POS data.

- Russian conjunctions `и`, `но`, `или`, `если`, `хотя` are stored as `preposition`; their
  definitions literally say `союз` ("conjunction"). `потому что` is a `phrase`, not a
  conjunction.
- Portuguese `e`, `mas`, `porque` are stored as `adverb`; `e`'s definition says
  `conjunção`. `ou`, `se`, `que` are missing.
- English `how`, `why`, `where` are stored as `pronoun`; they are interrogative adverbs.
  `en:if:adverb`, `en:that:verb` and `en:such:verb` are duplicate/mislabelled entries whose
  definitions describe a conjunction/determiner. `en:no` exists only as an adverb;
  `yes`, `please`, `thanks`, `sorry`, `welcome`, `okay` exist only as phrases.
- Georgian `და` is stored as a noun meaning "sister". That sense is valid, but the conjunction
  "and" is missing entirely.
- Greek `ή`, `αν`, `ότι`, `όταν`, `όπως` are missing; `γιατί` is a pronoun.
- German `wenn`, `dass`, `ob`, `als`, `denn`, `sondern` are missing; `und` and `aber` have both
  an `adverb` and a `conjunction` entry, with the adverb entries carrying conjunction
  definitions.
- Armenian `եթե`, `որ`, `երբ`, `ինչպես` are missing.
- French `comme` is missing; `que` exists only as a pronoun; `ou` is a pronoun with an adverb
  definition; `quel`, `mon`, `ton`, `notre` are pronouns whose definitions say "adjectif".
- Italian `che` exists only as a pronoun; `dove` is a pronoun with an adverb definition;
  `quanto`, `quale`, `questo`, `quello`, `mio`, `tuo`, `nostro` are pronouns whose definitions
  say "aggettivo".

#### 4.1.4 Article/determiner duplication

English has both an `article` and a `determiner` entry for each of `a`, `an`, `the`:

- `en:a:article` /eɪ/ B1, definition "before vowel sounds in idiomatic expressions" (wrong);
  `en:a:determiner` /ə/ A2, definition "before singular nouns ..." (correct).
- `en:an:article` and `en:an:determiner` are duplicates.
- `en:the:article` /ðiː/ and `en:the:determiner` /ðə/ are duplicates; the article definition
  ("specific time or event") is wrong.

German has no `article` or `determiner` entries at all. French, Italian, Spanish, Portuguese
and Greek store articles as `determiner`, not `article`. The `article` vs `determiner`
distinction is not modelled consistently.

#### 4.1.5 Inflected forms stored as lexical entries

English stores some inflected forms as separate entries:

- `en:is:verb`, `en:has:verb`, `en:does:verb`, `en:been:verb`, `en:had:verb`, `en:did:verb`,
  `en:chose:verb`, `en:being:verb` have definitions such as "past tense of choose".
- `en:drank:noun` and `en:eaten:noun` are labelled nouns, with `countability: uncountable`,
  and definitions "the past tense of the verb drink" / "the past participle of the verb eat".
  These should be verb forms with a `verb_form` and a link to the lemma, not nouns.

The schema already has `past_tense`, `past_participle`, `present_participle` and
`is_irregular`, but they are used only by English (317/317/223/328 entries). No other language
uses them.

### 4.2 Multiword units: idioms, proverbs, expressions, phrasal verbs

#### 4.2.1 The `idiom` bucket is overloaded

- The 36-entry English phrasal/prepositional cluster is cleared. The 30 that duplicated an
  existing `verb`/`phrasal_verb` entry were merged (28 same-sense) or split into separate senses
  (`check out`, `take off`); 19 standalone entries were reclassified, and four noun/phrase
  entries were renamed. Every old ID is aliased. Idioms with an object placeholder (for example
  `butter someone up`, `wrap your head around`) stay idioms.
- 325 of 372 multiword English verbs end in a particle/preposition; 43 entries now use
  `form: phrasal_verb`. Some IDs are still inconsistent (for example
  `en:brushing-off:phrasal_verb`, a gerund, should be `en:brush-off`).
- 57 duplicate English entries were removed in two batches. The first kept the correct-form
  entry for 44 transparent formulas and phrases (`all in all`, `at first`, `by the way`,
  `good luck`, `take care`, `on foot`) and removed the redundant idiom or phrase duplicate.
  The second converted `at least`, `first of all`, `on sale` and `out of stock` to
  `phrase` with the right `pos`, merged nine remaining duplicates, and labelled the two
  genuine polysemy pairs: `bottom line` (financial vs main point) and `dead end` (road vs
  situation). Only those two cross-form pairs remain, and both carry `sense`/`sense_label`/
  `sense_group`.
- 24 multiword English entries that were typed `noun` or `adjective` but had verb definitions
  were corrected: 18 became `phrase` + `pos: verb` + `unit_type: collocation`, and six became
  `phrasal_verb` + `unit_type: prepositional_verb`. Three duplicate idiom entries (`keep in
  touch`, `get married`, `fall in love`) were merged into their phrase entries. All old IDs
  are aliased.
- The 80 single-token formulas (section 4.1.2) were migrated from `phrase` to
  `interjection`; the inventory now has 200 interjections with `pos`, `unit_type`,
  `register`, `transcription`, `emoji` and `usage_note`.
- The 19 single-token Italian idioms (section 4.1.2) were ordinary words and are now
  reclassified; no single-token `idiom` remains.
- At least 46 known proverbs are currently labelled `idiom` or `phrase`: en 27, ru 9, fr 3,
  es 2, pt 2, de 1, el 2. Examples: `Better late than never`, `Easy come, easy go`,
  `First come, first served`, `Once bitten, twice shy`, `Like father, like son`,
  `No pain, no gain`, `Out of sight, out of mind`, `All roads lead to Rome`,
  `Don't count your chickens before they hatch`, `Every cloud has a silver lining`,
  `It takes two to tango`, `Look before you leap`, `Strike while the iron is hot`,
  `Curiosity killed the cat`, `Blood is thicker than water`, `Ignorance is bliss`.
  Russian proverbs are all `phrase` at A2 (`лучше поздно, чем никогда`,
  `куй железо, пока горячо`, `тише едешь — дальше будешь`, `семь раз отмерь, один раз отрежь`).
  Italian has 902 idioms but none of the common proverbs checked.

#### 4.2.2 Headword normalization

Russian idioms often carry an appended context or collocate that is not part of the idiom:

- `бабушка надвое сказала о результате`
- `беречь как зеницу ока раритет`
- `бросать слова на ветер попусту`
- `буря в стакане воды из-за пустяка`
- `вставлять палки в колеса проекту`
- `выходить сухим из воды из-за скандала`
- `держать в ежовых рукавицах армию`
- `днем с огнем не найти специалиста`
- `звезд с неба не хватает работник`
- `играть первую скрипку в оркестре`

Ten Russian idioms also end in a bare preposition or conjunction:
`белая ворона среди`, `выжимать все соки из`, `как бельмо на глазу у`,
`коса на камень нашла в`, `сидеть на шее у`, `остаться с носом после`,
`гонять чертей в`, `городить огород из`, `умывать руки от`.

French and Italian idioms often end in a preposition because they require a complement:
`casser du sucre sur le dos de`, `être dans les petits papiers de`, `mettre un frein à`,
`mettre l'accent sur`, `mettersi nei panni di`, `avere voglia di`. The headword should either
include a placeholder (`qqch`, `qqn`) or carry a valency pattern; a bare `de`/`à` is
incomplete.

#### 4.2.3 Idiom metadata is sparse

| Field | Idioms with the field |
| --- | ---: |
| `literal_meaning` | 31 / 3,458 |
| `usage_note` | 10 / 3,458 |
| `register` | 9 / 3,458 |
| `sense` | 3 / 3,458 |
| `sense_label` | 3 / 3,458 |
| `transcription` | 2,671 / 3,458 |

Missing transcriptions are concentrated in Italian (410/883) and English (278/797).

### 4.3 Interjections and formulas

The inventory now has 200 `form: interjection` entries across all 14 languages. On
2026-12-05, 80 single-token greeting/politeness formulas were migrated from `phrase` to
`interjection`, 13 answer/greeting words were converted from noun, verb, particle, adverb or
pronoun, and 105 interjections were added (72 in the first batch, 32 in the expansion and one
Tatar interjection sense beside the existing noun). Every interjection carries `pos`,
`unit_type`, `register`, `transcription`, `emoji` and `usage_note`; 32 carry
`status: needs_review` for native-speaker checking of IPA, definition or example.

The per-language inventory is in `reports/interjection-inventory.md`. Counts:
en 23, de 17, fr 22, es 16, it 27, pt 15, ru 19, el 22, hy 8, ka 8, ba 6, br 7, cv 4, tt 6.

Only Tatar `рәхмәт` keeps a noun entry beside its new interjection sense, because the noun
means "gratitude" and has a plural. The multiword greetings `ka:dila-mshvidobisa` and
`tt:khaerle-irta` became `phrase` + `pos: interjection` + `unit_type: formula`.

### 4.4 Senses and polysemy

The one-entry-per-sense model is sound. Keep it.

- 150 groups share `(language, word, form)`; 317 entries; 0 same-sense duplicates.
- 4 groups have a base entry with no `sense`: `en:bill:noun` vs `en:bill-money:noun`;
  `fr:gagner:verb` vs `fr:gagner-earn:verb`; `fr:billet:noun` vs `fr:billet-banknote:noun`;
  `fr:sur:adjective` vs `fr:sur-certain:adjective`.
- 0 entries have `sense` but no `sense_label`; 138 labels were filled on 2026-12-05.
- 86 entries have more than one definition. Some are near-duplicates
  (`en:in-light-of`, `en:with-regard-to`, `en:all-things-considered`, `en:set-a-precedent`,
  `en:play-devil-s-advocate`, `pt:elusivo`), some are distinct senses that should be split,
  and some are simply wrong (`en:raise-your-hand` includes "the end part of your arm";
  `en:be-quiet` includes "to exist in a specific condition"; `en:good-morning` includes
  "the early part of day"; `en:see-you` includes "to notice or meet someone";
  `en:no-problem` includes "used to indicate refusal problem").
- 4 English entries use template definitions: `en:software-developer` ("This person works
  with a computer."), `en:philosopher` ("This person reads many books ..."),
  `en:sushi` ("This food is originally from Japan."), `en:taco` ("This food is originally
  from Mexico.").

The model should gain `sense_group` and `sense_index` (section 5.4). It should not switch to a
`senses` array: the current model gives each sense its own level, ID, examples and CEFR tag,
which is exactly what a learner dictionary needs.

### 4.5 Verb grammar: transitivity, valency, aspect, reflexivity

- The vocabulary schema has no `transitivity` field. The inventory schema
  (`schemas/multilingual-verb-inventory.schema.json`) has the right enum
  (`transitive`, `intransitive`, `ditransitive`, `ambitransitive`, `impersonal`) and a
  `case_governance` field, but only 2 of 772 inventory translations use `transitivity`.
- `prepositions` is used by 71 entries; `governs_case` by 12; `reflexive` by 0;
  `separable_prefix` by 2; `conjugation_class` by 3.
- `aspect` is used by 279 entries, but the values are mixed:
  - Russian verbs use `action`, `stative` and `both`, which are lexical aspect/Aktionsart,
    not grammatical aspect. `искать` is `aspect: action` with `auxiliary: быть`; that is not
    a Slavic aspect value.
  - French and Italian verbs use `aspect: action` and `aspect: both`; Romance languages do not
    have grammatical aspect in the Slavic sense.
  - Only 13 Russian verbs have an `aspect_pair`.
- `auxiliary` is used by 263 entries (fr 86, it 91, ru 85, el 1), but Russian `быть` is set on
  85 verbs as a general auxiliary, which is not correct for all of them.
- `reflexive` is 0 even though French/Italian/Russian reflexive verbs exist and are stored
  with the reflexive pronoun in the headword (`se lever`, `s'appeler`, `alzarsi`).
- `separable_prefix` is 2, although German separable verbs are a core A1-A2 feature.
- `voice` is used only by Greek (152 entries), where it is useful (active/passive/deponent).

The model should separate:
- grammatical aspect: `imperfective` / `perfective` / `biaspectual` (Slavic only);
- lexical aspect/Aktionsart: `state` / `activity` / `accomplishment` / `achievement` /
  `semelfactive` / `iterative` / `causative` (optional, any language);
- transitivity and valency (all languages).

### 4.6 Animacy

`animacy` exists in the schema (`animate` / `inanimate`) and is used by 0 entries. Among the
14 languages, Russian is the clear case where animacy is grammatical and affects the
accusative/genitive. The data already has perfect test pairs:

- `ru:ryba-anim:noun` (animal) vs `ru:ryba:noun` (food)
- `ru:kuritsa-anim:noun` (animal) vs `ru:kuritsa:noun` (food)

The animal sense is animate; the food sense is inanimate. Adding `animacy` here is both
linguistically correct and pedagogically useful.

For the other languages, do not force a binary grammatical animacy field. If a semantic label
is wanted, add an optional `semantic_class` (`person`, `animal`, `plant`, `object`, `place`,
`abstract`, `collective`, `substance`, `event`, `other`) and keep it separate from grammatical
animacy.

### 4.7 Noun grammar: gender, article, countability, plural

Coverage of the basic noun fields is uneven:

| Language | Nouns | Missing gender | Missing article |
| --- | ---: | ---: | ---: |
| de | 908 | 53 | 49 |
| el | 1,535 | 317 | 348 |
| es | 727 | 90 | 90 |
| fr | 1,928 | 77 | 192 |
| it | 1,730 | 106 | 116 |
| pt | 704 | 35 | 35 |
| ru | 1,461 | 87 | n/a |
| br | 207 | 106 | 106 |

- Italian has 5 invalid `gender` values: `it:librone:noun` (`i`), `it:gattino:noun` (`i`),
  `it:giornataccia:noun` (`e`), `it:portone:noun` (`i`), `it:attimino:noun` (`i`). Their
  `article` and `plural_form` are also wrong (`la`, `il`, `un` in the plural field).
- `plural_form` equals the singular for 94 countable French nouns, 53 Italian, 67 Russian and
  59 Greek. Some are legitimate invariables (`fr:travers`, `it:crisi`, `ru:интервью`), but
  most are missing plurals: `fr:licenciement` (should be `licenciements`), `it:licenziamento`
  (should be `licenziamenti`), `ru:навык` (should be `навыки`), `el:καριέρα` (should be
  `καριέρες`). German has 106 identical plurals, but most are correct zero-plural nouns
  (`Arbeitgeber`, `Zimmer`).
- Many B1+ professional nouns were imported with `status: needs_review`, a copied singular
  plural, and no gender/article (`fr:licenciement`, `fr:compétence`, `it:licenziamento`,
  `it:ambizione`, `ru:нагрузка`, `ru:навык`, `el:καριέρα`). This is a coherent batch that can
  be corrected together.

### 4.8 Transcription quality

The `missing-transcription` count (4,847) is only part of the problem. Many entries have a
value that is not usable IPA.

- Breton: 307 of 461 transcriptions are the word itself in slashes (`/heoliek/`, `/glavek/`,
  `/tomm/`). The quality audit does not catch these because it only compares the transcription
  to the ID slug, and the Breton slug often differs from the word.
- Russian: 790 transcriptions have no delimiter and are Latin transliterations, not IPA
  (`'avgievy konyushni'`, `'akhillesova pyata'`, `'babushka nadvoe skazala o rezultate'`).
  1,142 Russian transcriptions have no stress mark.
- Greek: 318 transcriptions have no stress mark (`/e.lef.θe.ri vu.li.si/`).
- Spanish: 21 transcriptions equal the orthographic word with accents (`/él/`, `/tú/`,
  `/dieciséis/`); these are spelling, not IPA.
- Portuguese: 3 (`/três/`, `/sétimo/`, `/décimo/`).
- French: 32, Italian: 14, English: 38 transcriptions equal the word. Some are valid IPA
  coincidences (`/rest/`, `/set/`, `/in/`, `/a/`); others are not.
- The `native-script-transcription` rule catches Cyrillic/Greek/Armenian/Georgian script in
  the IPA field, but it does not catch Latin transliteration of a non-Latin language.

A1 transcription gaps are severe in some languages:

| Language | A1 entries | A1 missing transcription |
| --- | ---: | ---: |
| de | 846 | 304 |
| es | 685 | 155 |
| pt | 676 | 33 |
| ka | 562 | 191 |
| hy | 552 | 87 |
| ba | 530 | 118 |
| br | 552 | 115 |
| cv | 600 | 443 |
| tt | 526 | 432 |
| en/fr/it/ru/el | — | 0 |

Chuvash (74%) and Tatar (82%) are the worst. Number entries account for 112 missing
transcriptions each in ka, tt, ba, cv, and 106 in br. German A1 core verbs (`sein`, `haben`,
`wollen`, `mögen`, `werden`, `fühlen`, `geben`, `nehmen`, `bekommen`, `stellen`) and Spanish
A1 core verbs (`abrir`, `amar`, `aprender`, `asistir`, `ayudar`, `bailar`, `beber`, `dar`,
`deber`, `desayunar`) are among the missing.

### 4.9 Definitions and examples

- 0 entries lack definitions or examples.
- 86 entries have more than one definition (section 4.4).
- 75 English entries contain the hyphenated ID slug in the example instead of the natural
  phrase, for example:
  - `en:live-up-to-expectations` -> "managed to live-up-to-expectations"
  - `en:emotional-baggage` -> "Carrying emotional-baggage"
  - `en:cognitive-dissonance` -> "Smokers experience cognitive-dissonance"
  - `en:police-station` -> "Report the lost key at police-station."
  - `en:bus-stop` -> "Wait at the bus-stop for bus."
  - `en:next-to` -> "Sit next-to me on bench."
  The batch is concentrated in `en/b2/science.json` (24), `en/b2/family.json` (18),
  `en/b2/work.json` (6), `en/c1/communication.json` (5), `en/a1/travel.json` (3) and a few
  other files.
- Four Russian examples have a space before punctuation:
  `ru:v-kakoy-stepeni`, `ru:vysota`, `ru:pobeg`, `ru:professiya`.
- 4 English entries use "This person/This food" as a definition (section 4.4).
- 1,179 definitions contain a semicolon. Some are legitimate gloss lists; others are two
  senses compressed into one definition. A house style is needed: one definition per sense,
  optional `usage_note`/`literal_meaning` for the rest.

### 4.10 Function-word coverage

Closed-class coverage is very uneven. Counts below are entries with the given `form`.

| Language | pronoun | preposition | postposition | conjunction | determiner | article | particle | interjection |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| en | 66 | 63 | 0 | 94 | 12 | 3 | 0 | 23 |
| de | 17 | 0 | 0 | 4 | 0 | 0 | 0 | 17 |
| el | 21 | 22 | 0 | 9 | 17 | 0 | 5 | 22 |
| es | 12 | 15 | 0 | 2 | 2 | 0 | 0 | 16 |
| fr | 79 | 22 | 0 | 8 | 22 | 0 | 0 | 22 |
| it | 33 | 59 | 0 | 15 | 11 | 0 | 0 | 27 |
| pt | 12 | 14 | 0 | 0 | 0 | 0 | 0 | 15 |
| ru | 30 | 19 | 0 | 2 | 0 | 0 | 1 | 19 |
| ka | 0 | 0 | 0 | 4 | 0 | 0 | 2 | 8 |
| hy | 2 | 4 | 0 | 4 | 0 | 0 | 1 | 8 |
| ba | 2 | 4 | 0 | 0 | 0 | 0 | 0 | 6 |
| br | 0 | 7 | 0 | 4 | 2 | 0 | 0 | 7 |
| cv | 0 | 0 | 4 | 4 | 0 | 0 | 2 | 4 |
| tt | 0 | 0 | 4 | 4 | 2 | 0 | 1 | 6 |

German has no prepositions, determiners or articles. Portuguese has no conjunctions or
determiners. Georgian has no pronouns, prepositions or determiners. Armenian has 2 pronouns
and no determiners. Bashkir has no postpositions despite being a postposition language.
Chuvash and Tatar have no pronouns or prepositions. Interjection coverage is now present in
all 14 languages, but remains thin outside the eight larger languages. This is a major
A1-A2 gap, not an advanced-level nicety.

The core-slot audit does not cover function words. It checks 84 content meanings. A separate
function-word slot file is needed (section 7, P7).

### 4.11 Schema drift and unused fields

Fields present in the data but not in `schemas/vocabulary.schema.json`:

| Field | Entries |
| --- | ---: |
| `classification` | 383 |
| `example` (singular) | 258 |
| `group` | 256 |
| `definition` (singular) | 255 |
| `translation_of` | 115 |
| `feminine_form` | 35 |
| `variant_group` | 25 |
| `neuter_form` | 17 |
| `notes` | 6 |
| `masculine_form` | 3 |

Some of these duplicate schema fields: `example` vs `examples`, `definition` vs
`definitions`, `feminine_form` vs `feminine`, `neuter_form` vs `neuter`. Others
(`classification`, `group`, `variant_group`, `translation_of`, `notes`) have no schema
definition at all.

Fields that exist in the schema but are unused or nearly unused:

| Field | Entries |
| --- | ---: |
| `animacy` | 0 |
| `reflexive` | 0 |
| `case_forms` | 0 |
| `initial_mutations` | 0 |
| `stress` | 0 |
| `h_aspire` | 0 |
| `present_forms` | 0 |
| `person_forms` | 0 |
| `stems` | 0 |
| `number` | 0 |
| `conjugation_class` | 3 |
| `separable_prefix` | 2 |

This is a good problem to have: the schema anticipated much of the grammar model. The task is
to populate the fields and validate them, not to invent a new schema from scratch.

### 4.12 Staging artifacts

`vocabulary/_canonical/` is a staging tree, not a dictionary language:

- `B1_idioms_candidates.json` has 899 items with `word`, `pos`, `legacy_id`, `source_file`
  and a placeholder definition `Idiomatic expression: 'X'`. 894 overlap with the current
  English idioms; 5 are new (`behind the 8-ball`, `for example`, `hobson choice`,
  `keep something at bay`, `right now`), and only 3 of those are true idiom candidates
  (`for example` and `right now` are phrases/connectors; `hobson choice` is misspelled;
  should be `Hobson's choice`).
- `A1_master.json` is a five-string header (`["language","level","topic","description","words"]`),
  not the 1,262-word list described in `RECONCILIATION_REPORT.md`.
- `search-index.json` and `flat-index.json` are empty.

These artifacts should be moved out of `vocabulary/` or deleted; they inflate tooling counts
and confuse audits.

### 4.13 Content rules from the 2026-12-05 review

Three rules were added to the editorial policy:

1. A definition must not contain its own headword. Examples should contain it.
2. Definitions and examples must be monolingual.
3. Definitions and examples must be CEFR-adapted to the entry level, including each sense of a
   polysemous word.

The first implementation is report-only: `npm run audit:content` writes
`reports/content-rules.md` and `reports/content-rules.json`. It does not fail `validate` yet.

#### 4.13.1 Definition contains headword

331 definitions contain their own headword: cv 139, br 103, ba 45, tt 44. This is exactly the
existing `definition-contains-word` baseline, now visible as one list. Examples:

- `ba:bulyu:verb` -> `Бар булыу, ниндәйҙер хәлдә булыу.` (contains `булыу`)
- `ba:asyu:verb` -> `Ябыҡ нәмәне асыу.` (contains `асыу`)
- `br:...` and `cv:...` follow the same circular pattern.
- `tt:...` has 44 cases.

The rule is correct; the data needs fixing. Because these are mostly A1 verbs in ba/br/cv/tt,
fix them in the same batch as the A1 coverage work.

#### 4.13.2 Monolingual check

- 0 English-looking strings in fr, it, de, es, pt and br. The Latin-script dictionaries are
  clean on this heuristic.
- The first pass found 21 wrong-script strings. They were fixed on 2026-12-05:
  - Russian mixed-script `Rисковать` in `ru:igrat-s-ognem`, `ru:khodit-po-lezviyu-nozha`,
    `ru:postavit-na-kartu`, `ru:igrat-s-ognem-2` -> `Рисковать`; `Unjustly` in
    `ru:katit-bochku` -> `Несправедливо`; `Cut бюджетов` in
    `ru:otnimat-khleb-u-uchenykh` -> `Сокращение бюджетов`; `IT` in `ru:programmist` ->
    `Специалист по информационным технологиям`.
  - Greek: `tv` -> `τηλεόραση`; `CCTV` -> `κλειστό κύκλωμα τηλεόρασης`; the English/French
    glosses `(predicates)`, `(jouissance)`, `(bathos)`, `(paralepsis)` and `(apophasis)` were
    removed; `startup` -> `νεοφυών επιχειρήσεων`. `el:apofasi:noun` was corrected from the
    apophasis definition to the ordinary "decision" sense, and `el:paraleipsi:noun` from
    "another term for decision" to the rhetorical device.
  - Armenian: `sportswoman` -> `մարզուհին`; `talent` -> `տաղանդ`; `IT` ->
    `տեղեկատվական`.
  - Georgian: `IT` -> `საინფორმაციო`.
- 1,014 Chuvash strings used Latin `ă ĕ ç ÿ` instead of Cyrillic `ӑ ӗ ҫ ӳ`. All were
  replaced; 576 entries were updated. This was a systematic orthography defect, not
  foreign-language contamination. The replacement also exposed one real homonym pair,
  `cv:cu:noun` (butter/oil) and `cv:su:noun` (summer), which now carry `sense` and
  `sense_label`.
- The audit now reports 0 wrong-script strings and 0 Chuvash substitutions. Two deliberate
  exceptions are whitelisted: `hy:toronto:noun` (`CN Tower` is a proper noun) and
  `ru:stavit-tochki-nad-i:idiom` (the Latin `i` is part of the idiom).
- The monolingual rule should allow proper nouns, established loanwords and acronyms when they
  are the standard term or are explained. The audit reports them as warnings, not errors.
- Items that still need a native-speaker or source check are listed in
  `reports/needs-review/content-rules-2026-12-05.md`.

#### 4.13.3 CEFR adaptation

The audit uses the dictionary itself as the lexicon. It looks up content words in the same
language, excludes closed-class words, and compares each word's level with the entry level.
Unknown words are reported separately because they usually mean the language coverage is
incomplete, not that the sentence is bad.

Current heuristic counts:

- 1,707 strings use at least two content words above the entry level, and those words are at
  least 15% of the content words.
- 22,011 strings are unknown-heavy. This is mostly a coverage signal, not a defect.
- 29 sentences exceed the level length limit (A1 14, A2 18, B1 22, B2 28, C1 34, C2 40 words).

Representative findings:

- `de:machen:verb` (A1): `Etwas erschaffen oder produzieren; etwas verursachen.` uses B2
  `produzieren` and B2 `verursachen`.
- `de:antworten:verb` (A1): `Auf eine Frage oder Mitteilung reagieren.` uses A2 `Mitteilung`
  and B1 `reagieren`.
- `el:koyzina-mageirematos:noun` (A1): `Συσκευή για μαγείρεμα.` uses B1 `συσκευή`.
- `en:make:verb` (A1): `to construct or produce something` uses C1 `construct`.
- `en:break:verb` (A1): `to separate into pieces by force` uses A2 `separate` and A2 `force`.
- `fr:...` and `it:...` have the same pattern in A1-A2 definitions.

Proposed editorial rule:

- A1-A2 definitions should use A1-A2 words. Allow at most one above-level word when it is
  explained by the example or is a necessary technical term.
- B1-B2 definitions should use B1-B2 words. C1-C2 definitions may use C1-C2 words.
- Keep definitions short: one sentence, one sense. Put extra explanation in `usage_note`.
- For a polysemous word, adapt each sense's definition and example to that sense's level.
- Never use the headword in the definition. Paraphrase it.
- Examples must contain the headword (or a natural inflected form) and stay within the same
  level limit.
- If a definition cannot be simplified without losing accuracy, mark the entry
  `status: needs_review` and add a `reports/needs-review/` note.

The CEFR check is a heuristic, not a gate. It should become a warning in `validate` after the
first backfill, and an error only for new/changed entries.

## 5. Proposed model

The proposal keeps backward compatibility and adds the minimum needed for the planned
features. It is deliberately conservative: one entry per sense, flat fields like the rest of
the schema, and no automatic generation of definitions or examples.

### 5.1 Classification fields

Add:

```json
{
  "pos": "noun|verb|adjective|adverb|pronoun|determiner|article|preposition|postposition|conjunction|particle|interjection|numeral|sentence",
  "unit_type": "word|compound|collocation|phrasal_verb|prepositional_verb|idiom|proverb|saying|formula|connector|binomial|simile|sentence"
}
```

Rules:

- `form` remains the primary UI/entry kind. Add `proverb` to the `form` enum.
- `pos` is the grammatical category of the whole unit. It is required when `form` is
  `phrase`, `idiom`, `proverb`, `phrasal_verb`, `expression` or `interjection`; for single
  words it defaults to `form` (with `number` -> `numeral`).
- `unit_type` is required for multiword units and for formulas. Single words use `word`.
- Do not use `form: idiom` for a phrasal verb, a proverb, a formula or a plain collocation.
- Do not use `form: phrase` for a single token.

Examples:

| Entry | form | pos | unit_type |
| --- | --- | --- | --- |
| `en:give-up` | `phrasal_verb` | `verb` | `phrasal_verb` |
| `en:spill-the-beans` | `idiom` | `verb` | `idiom` |
| `en:better-late-than-never` | `proverb` | `sentence` | `proverb` |
| `en:thank-you` | `phrase` | `interjection` | `formula` |
| `en:however` | `adverb` | `adverb` | `connector` |
| `en:machine-learning` | `noun` | `noun` | `compound` |
| `en:black-and-white` | `phrase` | `adjective` | `binomial` |
| `en:ouch` | `interjection` | `interjection` | `word` |

### 5.2 Verb grammar

Add:

```json
{
  "transitivity": "intransitive|transitive|ditransitive|ambitransitive|impersonal|copular|complex_transitive|prepositional",
  "valency": ["sb", "sth", "to sb", "that-clause", "to-infinitive", "gerund"],
  "governs_case": "accusative|genitive|dative|instrumental|prepositional",
  "reflexive": true,
  "separable": true,
  "aktionsart": "state|activity|accomplishment|achievement|semelfactive|iterative|causative"
}
```

Use the existing `prepositions`, `auxiliary`, `conjugation_class`, `aspect`, `voice`,
`separable_prefix`, `past_tense`, `past_participle`, `present_participle`, `is_irregular`.

Rules:

- `transitivity` is required for verbs at A1-B2 and for verb idioms.
- `valency` lists the complement patterns, not the semantic roles. Use `sb`/`sth` for
  pronouns/nouns, `that-clause`, `to-infinitive`, `gerund`, `adjective`, `preposition + sb/sth`.
- For verb idioms, `pos: verb` + `transitivity` + `valency` is mandatory. A bare headword
  ending in `de`/`à`/`of`/`on` is not enough.
- `governs_case` is for languages with case government (Russian, German, Greek, etc.).
- `reflexive` is true when the citation form includes a reflexive pronoun or the verb is
  inherently reflexive.
- `separable`/`separable_prefix` are for German separable verbs.
- `aspect` is only `imperfective`/`perfective`/`biaspectual`; use `aktionsart` for
  state/activity/etc. Do not use `aspect: action` for French or Italian.
- `conjugation_class`/`conjugation_pattern` should link to the conjugation registry.

Illustrative entries:

```json
{
  "id": "en:build:verb",
  "form": "verb",
  "pos": "verb",
  "transitivity": "transitive",
  "valency": ["sth"]
}
```

```json
{
  "id": "en:sleep:verb",
  "form": "verb",
  "pos": "verb",
  "transitivity": "intransitive",
  "valency": []
}
```

```json
{
  "id": "en:seem:verb",
  "form": "verb",
  "pos": "verb",
  "transitivity": "copular",
  "valency": ["adjective", "to-infinitive", "that-clause"]
}
```

```json
{
  "id": "en:depend:verb",
  "form": "verb",
  "pos": "verb",
  "transitivity": "prepositional",
  "prepositions": [
    {
      "preposition": "on",
      "example": "It depends on the weather."
    }
  ],
  "valency": ["on sb/sth"]
}
```

```json
{
  "id": "en:give-up:phrasal_verb",
  "form": "phrasal_verb",
  "pos": "verb",
  "unit_type": "phrasal_verb",
  "transitivity": "ambitransitive",
  "separable": true,
  "valency": ["sth/doing sth"],
  "object_position": "either"
}
```

### 5.3 Noun grammar

Add/use:

```json
{
  "animacy": "animate|inanimate",
  "semantic_class": "person|animal|plant|object|place|abstract|collective|substance|event|other"
}
```

Rules:

- `animacy` is required for Russian nouns at A1-B2. It is optional elsewhere.
- `semantic_class` is optional for all nouns; it is a teaching/collocation aid, not a
  grammatical category.
- `animacy` must agree with `semantic_class`: person/animal -> animate;
  object/place/abstract/substance -> inanimate.
- Animal/food sense pairs must differ: `ru:ryba-anim` animate, `ru:ryba` inanimate.
- `gender` must be one of the language's allowed values. Italian `i`/`e` are invalid.
- `article` must be a definite article (or a documented language-specific form). Do not mix
  definite and indefinite articles in the same field.
- `plural_form` must not equal the singular for a countable noun in a language with a
  productive plural, unless the noun is documented as invariable/zero-plural.

Illustrative pair:

```json
{
  "id": "ru:ryba-anim:noun",
  "word": "рыба",
  "sense": "animal",
  "sense_label": "fish (animal)",
  "animacy": "animate",
  "semantic_class": "animal",
  "gender": "feminine",
  "countability": "countable",
  "plural_form": "рыбы"
}
```

```json
{
  "id": "ru:ryba:noun",
  "word": "рыба",
  "sense": "food",
  "sense_label": "fish (food)",
  "animacy": "inanimate",
  "semantic_class": "substance",
  "gender": "feminine",
  "countability": "countable",
  "plural_form": "рыбы"
}
```

### 5.4 Senses

Keep one entry per sense. Add:

```json
{
  "sense": "river",
  "sense_label": "land beside a river",
  "sense_group": "en:bank",
  "sense_index": 2,
  "sense_register": "neutral|formal|informal|slang|vulgar|dated|literary",
  "sense_frequency": "common|uncommon|rare|technical"
}
```

Rules:

- If two entries share `(language, word, form)`, each must have a distinct `sense` and a
  non-empty `sense_label`.
- `sense_group` is a stable string shared by all senses of the same word/form; `sense_index`
  orders them.
- `definitions` should contain one definition for the sense. If an entry has two distinct
  senses in `definitions`, split it. If the definitions are paraphrases, merge them.
- Do not create a `senses` array. It would break IDs, level-per-sense, examples and UI
  filters.
- Cross-language sense alignment can use `concept`/`translation_of`, but `concept` stays
  optional (per `AGENTS.md`).

Illustrative pair:

```json
{
  "id": "en:bank:noun",
  "word": "bank",
  "form": "noun",
  "sense": "finance",
  "sense_label": "financial institution",
  "sense_group": "en:bank",
  "sense_index": 1
}
```

```json
{
  "id": "en:bank-river:noun",
  "word": "bank",
  "form": "noun",
  "sense": "river",
  "sense_label": "land beside a river",
  "sense_group": "en:bank",
  "sense_index": 2
}
```

### 5.5 Multiword metadata

Add/use:

```json
{
  "literal_meaning": "to carry something in your mind",
  "usage_note": "often used in the negative",
  "register": "formal|neutral|informal|slang|vulgar|dated|literary",
  "head_word": "mind",
  "object_position": "before_particle|after_particle|either"
}
```

Rules:

- `literal_meaning` is required for idioms, proverbs, similes and metaphorical formulas.
- `register` is required for idioms, proverbs, interjections and formulas.
- `usage_note` is required when the unit is restricted (negative, question, formal, dated,
  regional, taboo).
- `head_word` is optional but useful for search and for `pos` validation.
- `object_position` is for separable phrasal verbs (`pick it up` vs `pick up it`).

Illustrative entries:

```json
{
  "id": "en:bear-in-mind:idiom",
  "form": "idiom",
  "pos": "verb",
  "unit_type": "idiom",
  "transitivity": "transitive",
  "valency": ["sth"],
  "literal_meaning": "to carry something in your mind",
  "usage_note": "often used in the imperative or with a clause",
  "register": "neutral"
}
```

```json
{
  "id": "fr:mettre-un-frein-a:idiom",
  "word": "mettre un frein à",
  "form": "idiom",
  "pos": "verb",
  "unit_type": "idiom",
  "transitivity": "transitive",
  "valency": ["à qqch"],
  "literal_meaning": "to put a brake on something",
  "register": "neutral"
}
```

```json
{
  "id": "en:better-late-than-never:proverb",
  "form": "proverb",
  "pos": "sentence",
  "unit_type": "proverb",
  "literal_meaning": "It is better to do something late than not at all.",
  "usage_note": "used to encourage someone who is late or delayed",
  "register": "neutral"
}
```

### 5.6 Interjections and formulas

- Add `form: interjection` for single-word interjections.
- For multiword formulas, keep `form: phrase` but set `pos: interjection` and
  `unit_type: formula`.
- Decide a language-specific convention for yes/no words:
  - German `ja`/`nein`: `particle` (standard German grammar).
  - Russian `да`/`нет`: `particle`.
  - Greek `ναι`/`όχι`: `particle`.
  - Armenian `այո`/`ոչ`: `particle`.
  - Georgian `დიახ`/`არა`: `particle`.
  - English `yes`/`no`: choose `interjection` or `particle` and apply it consistently.
  - French/Italian/Spanish/Portuguese `oui`/`sì`/`sí`/`sim`: choose `adverb` or
    `interjection` and document it.
- Add `register` and `usage_note` for interjections (`ouch` informal, `alas` literary,
  `wow` informal, `hey` informal).
- Add `emoji` and `transcription`.

Illustrative entries:

```json
{
  "id": "en:ouch:interjection",
  "word": "ouch",
  "form": "interjection",
  "pos": "interjection",
  "unit_type": "word",
  "register": "informal",
  "usage_note": "expresses sudden pain",
  "definitions": ["An exclamation of sudden pain."],
  "examples": ["Ouch! That hurt."]
}
```

```json
{
  "id": "fr:bonjour:interjection",
  "word": "bonjour",
  "form": "interjection",
  "pos": "interjection",
  "unit_type": "formula",
  "register": "neutral",
  "usage_note": "used during the day when meeting someone",
  "definitions": ["Formule de salutation utilisée pendant la journée."],
  "examples": ["Bonjour, comment allez-vous ?"]
}
```

## 6. Validation rules to add

Add these to `scripts/quality-audit.cjs` (or a new `scripts/audit-unit-model.cjs`). Start in
report-only mode, then fail on new violations.

| Rule | Severity | What it catches |
| --- | --- | --- |
| `pos-form-mismatch` | error | single-word `pos` differs from `form` (except `number`/`numeral`) |
| `unit-type-required` | error | multiword entry without `unit_type` |
| `single-word-phrase` | error | `form: phrase` with one token |
| `single-word-idiom` | error | `form: idiom` with one token |
| `idiom-looks-phrasal` | warning | `form: idiom` with a verb + particle/preposition pattern |
| `proverb-tagged-idiom` | warning | known proverb pattern under `idiom`/`phrase` |
| `slugified-example` | error | example contains the hyphenated ID slug instead of the phrase |
| `example-missing-headword` | warning | example does not contain the headword or a known inflected form |
| `template-definition` | error | definition starts `This person`, `This food`, `Idiomatic expression:` |
| `definition-near-duplicate` | warning | two definitions in one entry with high token overlap |
| `sense-label-missing` | error | `sense` present, `sense_label` absent |
| `sense-group-missing` | warning | word/form group without `sense_group`/`sense_index` |
| `transitivity-missing` | warning | verb at A1-B2 without `transitivity` |
| `animacy-missing` | warning | Russian noun at A1-B2 without `animacy` |
| `plural-equals-singular` | error | countable noun in a productive-plural language with `plural_form == word` |
| `gender-invalid` | error | `gender` outside the language's allowed set |
| `article-invalid` | error | `article` outside the language's allowed set |
| `article-determiner-duplicate` | warning | same word/form with both `article` and `determiner` |
| `number-type-missing` | error | number entry without `number_type` (cardinal/ordinal) |
| `pseudo-transcription-latin` | warning | long Latin-script word whose transcription equals the word |
| `transliteration-transcription` | warning | non-Latin-script language with Latin-only, stress-free transcription |
| `stress-missing` | warning | Russian/Greek transcription without stress |
| `closed-class-gap` | warning | function-word slot missing per language |
| `idiom-literal-missing` | warning | idiom/proverb without `literal_meaning` |
| `register-missing` | warning | idiom/proverb/interjection/formula without `register` |
| `schema-external-field` | error | field not in the schema |
| `staging-entry` | error | `_canonical` item without a real ID |

## 7. Migration plan

The plan is ordered by risk and value. Counts are approximate and come from the audit above.

### P0 - model and schema (done 2026-12-05)

- The open questions in section 8 were resolved with the recommended backward-compatible
  options.
- Added `pos`, `unit_type`, `transitivity`, `valency`, `separable`, `aktionsart`,
  `semantic_class`, `sense_group`, `sense_index`, `sense_register`, `sense_frequency`,
  `number_type`, `object_position` and `head_word`. `governs_case`, `reflexive`, `animacy`,
  `register`, `literal_meaning`, `usage_note`, `sense` and `sense_label` already existed.
- Added `proverb` to the `form` enum and extended `register` with `slang`, `vulgar`, `dated`
  and `literary`.
- Added the report-only audit `npm run audit:units`, which writes `reports/unit-model.md`
  and `reports/unit-model.json`.
- Documented the model in `docs/unit-model.md`, with allowed values and examples.
- Current backfill: 10,922 entries need `pos`, 10,921 multiword entries need `unit_type`,
  4,978 verbs need `transitivity`, 1,388 Russian nouns need `animacy`, 0 entries need
  `sense_label`, 0 polysemy groups need `sense_group`/`sense_index` (150 groups covered),
  1,456 numbers need `number_type`, 3,470 idioms/proverbs need `literal_meaning`, and 3,493
  entries need `register`.
- A 53-entry pilot covers English verbs, Russian nouns, English numbers, English idioms,
  five English polysemy groups and the `ru:ryba` pair; its judgments are in
  `reports/needs-review/unit-pilot-2026-12-05.md`.

### P1 - high-confidence corrections (about 300 entries)

- Single-token formula classification is done: 82 `phrase` entries now carry `pos`,
  `unit_type` and `register`, with IDs unchanged. A later `form`/ID migration to
  `interjection` remains optional.
- Single-token idiom reclassification is done: all 28 old entries now have their lexical
  `form`/`pos`, and every old ID is aliased. Two duplicate Italian verb entries were merged
  into the existing `activities.json` entries.
- The 36-entry English phrasal/prepositional cluster is cleared: 30 duplicate idiom entries
  merged or split, 19 standalone idioms reclassified, four noun/phrase entries renamed; 43
  entries use `form: phrasal_verb` and every old ID is aliased.
- 24 multiword English entries typed `noun` or `adjective` were corrected: 18 are now
  `phrase` + `pos: verb` + `unit_type: collocation`, and six are `phrasal_verb` +
  `unit_type: prepositional_verb`. Three duplicate idiom entries (`keep in touch`,
  `get married`, `fall in love`) were merged into their phrase entries; all old IDs are
  aliased.
- 57 duplicate English entries were removed: 44 transparent formula/phrase duplicates in
  the first batch and 13 remaining cross-form duplicates in the second. The retained entries
  now carry `pos`/`unit_type`; `at least`, `first of all`, `on sale` and `out of stock` are
  `phrase` entries with the right `pos`. `bottom line` and `dead end` remain as two-sense
  pairs with `sense`/`sense_label`/`sense_group`.
- Fix 4 missing base senses (`en:bill`, `fr:gagner`, `fr:billet`, `fr:sûr`).
- `sense_label` backfill is done; review the labels in
  `reports/needs-review/sense-labels-2026-12-05.md`.
- Fix 5 Italian invalid `gender` entries and their `article`/`plural_form`.
- Fix 75 English slugified examples.
- Fix 4 Russian examples with space before punctuation.
- Fix 4 English "This person/This food" definitions.
- Merge/remove `en:a/an/the` duplicate `article`/`determiner` entries.
- Fix `en:drank`/`en:eaten` (verb forms, not nouns).
- Fix `en:how/why/where` (`adverb`), `en:if:adverb`, `en:that:verb`, `en:such:verb`.
- Fix Russian `и/но/или/если/хотя` (`conjunction`), `потому что` (`conjunction`).
- Fix Portuguese `e/mas/porque` (`conjunction`).
- Add Georgian `და` conjunction sense (keep the noun "sister").
- Fix `de:und:adverb`/`de:aber:adverb` duplicates.

### P2 - transitivity and valency (2-4 weeks)

- Start with English verbs (6,014). Use Wiktionary/Oxford/ldoceonline and the inventory
  schema's enum.
- Then French, Italian, Spanish, Portuguese, German, Russian.
- Add `valency` to verb idioms and phrasal verbs.
- Add `governs_case` to Russian verbs; `reflexive` to French/Italian/Russian reflexive
  verbs; `separable`/`separable_prefix` to German separable verbs.
- Add `conjugation_class`/`conjugation_pattern` to all verbs.
- Mark uncertain entries `status: needs_review`; do not guess.

### P3 - animacy (1-2 weeks)

- Add `animacy` to all Russian nouns (1,461). Start with A1-A2.
- Fix the animal/food pairs (`рыба`, `курица`, and similar).
- Add optional `semantic_class` to nouns if the teaching value is agreed.
- Do not add grammatical `animacy` to languages where it is not grammatical.

### P4 - senses (2-3 weeks)

- `sense_group`/`sense_index` is done for 317 entries in 150 groups; review the semantic
  order in `reports/needs-review/sense-groups-2026-12-05.md`.
- Review the 86 multi-definition entries: merge paraphrases, split true senses.
- Extend `sense`/`sense_label` to non-English polysemy (currently sparse).
- Keep one entry per sense.

### P5 - idioms and proverbs (4-6 weeks)

- Add `pos`, `unit_type`, `literal_meaning`, `usage_note`, `register` to the 3,504 idioms.
- Normalize Russian headwords: remove appended context, move it to `usage_note`/`valency`.
- Complete French/Italian headwords with placeholders or `valency`.
- Add `proverb` coverage for all languages. Italian currently has 0 known proverbs; French
  has 3, German 1. Aim for at least 20 per language at B2, with sources.
- Add the 807 missing idiom transcriptions.
- Add `regional_equivalents` for regional idioms.

### P6 - interjections and formulas (started 2026-12-05)

- Inventory done: 80 single-token formulas migrated from `phrase`, 13 answer/greeting words
  converted, 105 interjections added, and 200 interjections now carry `register`,
  `usage_note`, `emoji` and `transcription`. See `reports/interjection-inventory.md`.
- Still to do: reach 30-50 interjections per language (emotion, pain, surprise, greeting,
  farewell, politeness, hesitation, agreement/disagreement).
- Native-speaker review of the 32 flagged interjections, mainly the Armenian, Georgian,
  Bashkir, Breton, Chuvash and Tatar additions and the pseudo-IPA answer words.
- Expand beyond the current 4-27 entries per language; the next batch is hesitation,
  agreement/disagreement, disgust and sympathy.

### P7 - function words and coverage (ongoing)

- Create `shared/audit/function-word-slots.json` with pronouns, determiners, articles,
  prepositions/postpositions, conjunctions, particles and interjections per language.
- Add an audit script and a report.
- Fill the gaps: German prepositions/determiners/articles; Portuguese conjunctions/
  determiners; Georgian pronouns/prepositions/determiners; Armenian determiners; Bashkir
  postpositions; Chuvash/Tatar pronouns/prepositions.
- Keep the 26,980 missing in-scope entries as the top coverage priority. Do not let
  metadata work block A2/B1 coverage.

### P8 - transcription quality (ongoing)

- Fix Breton 307 pseudo-transcriptions.
- Fix Russian 790 transliterations and 1,142 missing stress marks.
- Fix Greek 318 missing stress marks.
- Fix Spanish/Portuguese/French/Italian pseudo-transcriptions.
- Standardize delimiters (`/.../` vs `[...]`) and remove the UI's extra wrapper.
- Add a lemma-aware transcription source note per entry (`status: needs_review` if unsure).

### P9 - noun grammar (ongoing)

- Fill gender/article for 53 German, 317 Greek, 90 Spanish, 77 French, 106 Italian,
  35 Portuguese, 87 Russian, 106 Breton nouns.
- Fill correct plurals for 94 French, 53 Italian, 67 Russian, 59 Greek countable nouns.
- Fix the 5 Italian invalid gender entries.
- Review `article` vs `determiner` conventions.

### P10 - cleanup (1 week)

- Move or delete `vocabulary/_canonical/` staging artifacts.
- Migrate schema-external fields (`classification`, `example`, `group`, `definition`,
  `translation_of`, `feminine_form`, `variant_group`, `neuter_form`, `notes`,
  `masculine_form`) into schema fields or remove them.
- Add `number_type` (cardinal/ordinal) to the 1,588 number entries.
- Update `AUDIT.md` and `reports/dictionary-coverage.md` with the new counts.

## 8. Decisions (resolved 2026-12-05)

1. **`form` vs `pos`.** Keep `form` as the UI/entry kind and add `pos`. This is backward
   compatible and does not break 37k IDs or consumers.
2. **Proverb.** Add `proverb` to `form` and use `unit_type: proverb`.
3. **Yes/no words.** Use the language-specific convention in `docs/unit-model.md`:
   `particle` for German, Russian, Greek, Armenian and Georgian; choose one of
   `interjection`/`particle` for English and one of `adverb`/`interjection` for the Romance
   languages, then apply it consistently.
4. **Animacy.** Use grammatical `animacy` only for Russian; use the optional
   `semantic_class` for teaching classifications in other languages. Keep the fields
   separate.
5. **Transitivity enum.** Use the eight values: `intransitive`, `transitive`, `ditransitive`,
   `ambitransitive`, `impersonal`, `copular`, `complex_transitive`, `prepositional`.
6. **Senses.** Keep one entry per sense. Do not add a `senses` array.
7. **Scope.** The fields are optional for existing entries and required for new and changed
   entries first. Backfill A1-B2 before making a field required for all entries.

## 9. Limitations

- Counts are from a recursive JSON scan of `vocabulary/**/*.json`, excluding indexes and
  `_canonical`. They are reproducible but heuristic.
- POS/transcription flags are signals, not final judgements. Some apparent errors are valid
  homographs, polysemy or IPA coincidences. The report distinguishes the clear cases from the
  heuristic ones where possible.
- Definitions and examples were sampled, not checked one by one against a dictionary. The
  counts for missing/duplicate/template content are exact; the semantic quality of every
  definition is not.
- `needs_review` is an explicit status, not a defect count. A `needs_review` entry can be
  correct; it means the maintainers have not signed it off.
- No data or schema was changed. The sample entries in section 5 are illustrative, not
  committed data.

## 10. Bottom line

The repository has a solid mechanical backbone and a good polysemy model. The next step is
not to add another layer of ad-hoc fields; it is to make the existing grammar fields
authoritative, add `pos`/`unit_type`/`transitivity`/`animacy`/`sense_group` in a controlled
way, and fix the high-confidence clusters first. Coverage remains the largest gap: 26,980
missing in-scope entries, with A2 almost empty in six languages. Metadata work should be
schema-first, incremental, and never block coverage.
