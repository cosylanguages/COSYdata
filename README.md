# COSYdictionary

COSYdictionary is the canonical, machine-readable data repository and vocabulary hub for the COSY Languages ecosystem, serving standardized dictionary entries, functional phrases, and curriculum competencies across multiple languages via GitHub Pages.

Chuvash (`cv`), Tatar (`tt`), Bashkir (`ba`) and Breton (`br`) currently stop at B2; C1/C2 are intentionally not maintained for those four languages yet.

- **Live Site**: [COSYdictionary Vocabulary Hub](https://cosylanguages.github.io/COSYdictionary/)
- **Main Site**: [COSYlanguages Platform](https://cosylanguages.github.io/COSYlanguages/)

---

## Repository Structure

```
COSYdictionary/
├── vocabulary/               # Vocabulary datasets by language
│   ├── <lang>/               # ISO language directory (en, fr, it, ru, el, es, de, pt, hy, ka, ba, br, cv, tt)
│   │   ├── a1/            # Beginner/A1 vocabulary entries (JSON files by theme)
│   │   ├── <level>/housing/  # Optional nested theme dirs, e.g. a1/housing/furniture/
│   │   ├── a2/               # Elementary level vocabulary entries
│   │   ├── b1/               # Intermediate level vocabulary entries
│   │   ├── b2/               # Upper-intermediate level vocabulary entries
│   │   ├── c1/               # Advanced level vocabulary entries (not yet for cv, tt, ba, br)
│   │   ├── c2/               # Proficiency level vocabulary entries (not yet for cv, tt, ba, br)
│   │   ├── index.json        # Maps entry IDs -> relative file path
│   │   ├── flat-index.json   # Maps surface word forms -> entry ID & field references
│   │   ├── search-index.json # Lightweight search index items
│   │   └── themes-index.json # Maps theme & theme/sub_theme -> entry IDs (primary & secondary)
├── functional-phrases/       # Situational phrase datasets by language and level
├── curriculum/               # Competency maps and curriculum guidelines
├── schemas/                  # JSON Schemas (draft 2020-12)
│   ├── vocabulary.schema.json
│   ├── themes.json           # Canonical data taxonomy (48 primary themes, 246 sub-theme pairs); shared/themes.json is the 57-theme display view
│   ├── functional-phrase.schema.json
│   ├── lesson.schema.json
│   ├── curriculum-competency.schema.json
│   └── examples/             # Valid and invalid test fixtures
├── scripts/                  # Build, validation, and audit scripts
│   ├── validate.cjs          # Validates data against schemas, checks taxonomy and index freshness
│   ├── build-index.cjs       # Generates index.json and themes-index.json
│   ├── build-flat-index.js   # Generates flat-index.json
│   ├── build-search-index.js # Generates search-index.json
│   ├── a1-parity.cjs      # Cross-linguistic parity and benchmark reporting
│   ├── audit-a1.cjs       # CEFR A1 dataset audit tool
│   └── quality-audit.cjs     # Baseline-gated vocabulary quality audit
├── shared/                   # Ecosystem modules and client utilities
│   ├── vocab-resolver.js     # Framework-free client-side word resolver
│   ├── cosy-word-popup.js    # Client-side word popup UI component
│   ├── dictionary-ui.js      # Dictionary browsing UI engine
│   ├── dictionary-ui.css     # Dictionary UI styling
│   └── id-aliases.json       # Retired entry ID redirects map
└── reports/                  # Audit and taxonomy mapping reports
    ├── theme-merges.md       # Proposed theme merge catalog
    ├── multi-theme-audit.md  # 13,615 English entries multi-theme audit summary
    ├── multi-theme-audit.json# Proposed primary/secondary theme and room re-mappings
    ├── a1_parity.md       # Multi-language parity status report
    └── quality-baseline.json # Accepted quality debt; new violations fail validation
```

---

## Vocabulary Entry Fields Specification

Vocabulary entries are JSON objects defined and validated against `schemas/vocabulary.schema.json`.

### Core Identification & Headword
- `id` *(string, required)*: Canonical entry identifier matching `<lang>:<word-slug>:<form>`, e.g., `en:healthy:adjective`.
- `word` *(string, required)*: The target headword term.
- `language` *(string, required)*: 2-letter ISO language code (`en`, `fr`, `it`, `ru`, `el`, etc.).
- `form` *(string, optional)*: Grammatical form / part of speech (`noun`, `verb`, `adjective`, `adverb`, `preposition`, `pronoun`, `determiner`, `number`, `phrase`, `idiom`). Ordinary words carry it; a formula may omit it and use `unit_type: "formula"` with `pos` as its syntactic anchor.
- `unit_type` *(string, optional)*: Structural unit type. Formulas use `"formula"`; multiword units use `idiom`, `proverb`, `phrasal_verb`, `collocation` and so on.
- `pos` *(string, optional)*: Grammatical category of the whole unit. For a formless formula it is the syntactic anchor (for `let's`, `verb`).
- `level` *(string, optional)*: CEFR level of the file that stores the entry (`A1`, `A2`, `B1`, `B2`, `C1`, `C2`). Every entry currently carries it, but the schema derives the authoritative introduction level from `introduced_at`.
- `introduced_at` *(string, required)*: Lowest CEFR level in `cefr_views`; the level at which the entry is first introduced.
- `cefr_views` *(object, required)*: One view per CEFR level the entry is taught at. Each view holds `definitions` (required), `examples` (optional), `usage_note` (optional) and `valency` (optional).

### Phonetics & Dialect / Regional Variants
- `transcription` *(string, required by the target quality profile except for idioms and proverbs and for non-Latin-script languages that use `transliteration`)*: Primary IPA pronunciation transcription. Idioms and proverbs may omit it because they are long units taught at B1 and above. Existing gaps are recorded in `reports/quality-baseline.json`; other new entries must supply real IPA unless the language uses the transliteration alternative.
- `transliteration` *(string, required for `ru`, `el`, `ka`, `hy`, `ba`, `cv` and `tt` when `transcription` is absent)*: Latin-script rendering of the headword. The Russian dictionary uses transliteration only; do not add `transcription` to Russian entries.
- `transcription_variants` *(object, optional)*: Dialect IPA variants by regional code (`uk`, `us`, `ca`, `au`, `nz`).
- `region` *(array of strings, optional)*: Regional preference tags (`UK`, `US`, `CA`, `AU`, `NZ`, `PT`, `BR`, `EA`, `WA`, `ES`, `LATAM`).
- `regional_equivalents` *(array of strings, optional)*: Array of entry IDs pointing to equivalent terms in other dialects (e.g., `en:apartment:noun` <-> `en:flat:noun`).

### Taxonomy, Housing, & Concept Mapping
- `theme` *(string, optional)*: Primary theme (e.g., `housing`, `actions`, `food`).
- `sub_theme` *(string, optional)*: Primary sub-theme (e.g., `furniture`, `chores`, `daily_life`).
- `secondary_themes` *(array of strings, optional)*: Array of `"theme"` or `"theme/sub_theme"` strings validated against `schemas/themes.json`. `"general"` alone is not permitted as a secondary theme.
- `rooms` *(array of strings, optional)*: Associated rooms or house spaces (`entrance`, `hallway`, `living_room`, `dining_room`, `kitchen`, `pantry`, `bedroom`, `nursery`, `childrens_room`, `bathroom`, `study`, `laundry_room`, `garage`, `basement`, `attic`, `balcony`, `terrace`, `garden`, `storage`, `shared`).
- `verbs` *(array of strings, optional)*: Action verb entry IDs associated with the term (e.g., `["en:clean:verb", "en:wash:verb"]`).
- `see_also` *(array of strings, optional)*: Related entry IDs (e.g., `["en:broom:noun"]`).
- `literal_terms` *(array of strings, optional)*: Entry IDs for the content words in an idiom's literal reading, e.g. `["en:blue:adjective"]` for `once in a blue moon`. Keep `theme` as the idiom's real topic; add the literal word's theme to `secondary_themes` (e.g. `colors`) when the idiom should also appear on that theme page.
- `concept` *(string, optional)*: Legacy concept key. The data currently contains 80 dotted English keys (e.g., `housing.furniture.chair`) and 2,664 non-English `en:<entry-id>` references; no value is a self-reference. New entries should follow the current optional-English-ID convention in `AGENTS.md`, not the old dotted form.

### Grammar & Morphology
- `article` / `gender` / `countability` / `plural_form` / `partitive` / `contraction`: Grammatical properties for nouns and prepositions.
- `morphology` *(object, optional)*: Grammar for formless units. Determiners use `determiner_type` (for articles, `"article"`), `definiteness`, `gender`, `number`, `case` and optional `contraction`; the entry has `pos: "determiner"`, `unit_type: "word"` and no `form`.
- `past_tense` / `past_participle` / `present_participle` / `is_irregular` / `prepositions`: Verb conjugation and preposition pattern details.

### Content & Learning Metadata
- `emoji` *(string, required by the target quality profile unless `no_emoji: true`)*: Representative Unicode emoji or symbol. The dictionary renders it with the vendored OpenMoji SVG when a record exists and falls back to the native glyph. Existing gaps are baselined; new entries must supply an emoji or `no_emoji`.
- `definitions` / `examples` / `usage_note`: Stored inside each `cefr_views[level]` object, not at the top level. Definitions are required in every view; examples and the usage note are optional.
- `synonym_ids` / `unresolved_synonyms` and `antonym_ids` / `unresolved_antonyms` *(arrays of strings, optional)*: Relations whose value exactly matches an existing entry id go in the `*_ids` array; every other term goes in the `unresolved_*` array. `npm run split:relations` performs the split and removes the old `synonyms` / `antonyms` keys; `npm run resolve:relations` links unresolved terms to existing entries when the headword is unambiguous.
- `derivatives` *(array of objects, optional)*: Word-family members with `term` and `form`, and an optional `entry` id. Daily cards show them from B1.

---

## Build & Validation Commands

```bash
# Run schema and taxonomy validation, index mapping, partitive/contraction checks,
# and the vocabulary quality regression gate
npm run validate

# Fail if an entry's language field disagrees with its vocabulary/functional-phrase folder
npm run check:language-folders

# Check vocabulary quality against the accepted baseline only
npm run quality

# Data-integrity regression tests (no new defects, no removed people)
npm run test:integrity

# Accept the current quality debt as the baseline (use only after reviewing the diff)
npm run quality:update-baseline

# Build primary index.json and themes-index.json for all language datasets
npm run build:index

# Build all index artifacts (index.json, flat-index.json, search-index.json)
npm run build
```

### Vocabulary quality gate

`schemas/vocabulary.quality.schema.json` is the target quality profile. It requires
definitions and examples, enforces the `lang:slug:form` ID pattern, and restricts
forms and unsafe emoji. Because the repository already has substantial data debt,
`scripts/quality-audit.cjs` records existing violations in
`reports/quality-baseline.json` and fails only when a new violation is introduced.
`npm run quality:update-baseline` is intentionally explicit: it should only be run
after reviewing the new findings.

---

## Daily vocabulary

`index.html` shows "Today in the dictionary": the noun, verb, adjective and idiom of the day. This
repository owns that vocabulary; the other daily elements live where they belong and the page links
out to them.

| Element | Owner |
|---|---|
| Word, noun, adjective, verb, verb + preposition, phrasal verb and idiom of the day | [COSYdictionary](https://github.com/cosylanguages/COSYdictionary) (`daily/<lang>/calendar/<slot>/YYYY-MM.json`, `daily/<lang>/idioms.json`) |
| Verb conjugation and preposition drills | [COSYtools](https://github.com/cosylanguages/COSYtools) |
| Speaking and writing prompts, Daily Challenge | [COSYpractice](https://github.com/cosylanguages/COSYpractice) |
| Fun fact and the hub daily strip | [COSYlanguages](https://github.com/cosylanguages/COSYlanguages) |
| Cultural spotlights | [COSYevents](https://github.com/cosylanguages/COSYevents) |

`daily/manifest.json` is the machine-readable version of this table: every calendar slot declares its
owner, URL template, languages, levels, and the repository that renders it (COSYdictionary or COSYtools).
The ecosystem registry that the daily directory reads lives in
[`COSYtools/shared/js/daily-manifest.json`](https://github.com/cosylanguages/COSYtools/blob/main/shared/js/daily-manifest.json).

COSYdictionary and COSYtools are linked in both directions. COSYtools reads the vocabulary calendars above;
COSYdictionary keeps a pinned snapshot of the COSYtools tool catalog in `shared/cosytools-catalog.json`.
Every dictionary page lists the COSYtools conjugation, gender/declension, preposition, syntax and
speaking tools for its language, and verb, noun and adjective cards link to the matching tool. The
full paradigms stay in COSYtools; COSYdictionary records where they are. Refresh the snapshot with
`npm run sync:cosytools-catalog` after a COSYtools catalog change.

The page loads the shared hub strip and directory from COSYlanguages
(`https://cosylanguages.github.io/COSYlanguages/js/daily-strip.js`, `.../js/daily-directory.js`). The
strip mounts the directory itself (`data-directory="true"`, `data-directory-self="data"`,
`data-directory-exclude="platform"`), so the cross-site links sit inside the daily box. Each card
carries the definition and example, plus antonyms at every level and synonyms/derivatives from B1.
The calendars are prebuilt monthly by `scripts/build-daily-calendar.cjs`; the vocabulary of the day
rotates by date. Proper names are limited to countries: city names are not dictionary entries
(`scripts/validate.cjs` rejects them), and the German calendars exclude the 15 country names because
German capitalises every noun and the picker cannot tell a place name from a common noun.

## Practice

Practice is split by the question each repository answers. COSYdictionary owns word knowledge, COSYtools
owns form, and COSYpractice owns skill.

| Question | Owner | Surface |
|---|---|---|
| What is this word? | COSYdictionary | [Word Lab](./products/word-lab/) |
| How does this word change? | COSYtools | [Form Lab](https://cosylanguages.github.io/COSYtools/practice/) |
| Can I use it? | COSYpractice | [Practice Studio](https://cosylanguages.github.io/COSYpractice/) |

Word Lab is the COSYdictionary drill host. Vocabulary recognition covers A1–A2 in all 14 languages;
number and plural cover every language, and gender covers the eight languages with gendered nouns.
French also has definite/indefinite/partitive articles and adjective agreement. Questions are
generated from `vocabulary/<lang>/` into `practice/items/<lang>/<facet>/<level>.json`, and the page
renders them without a build step. Progress is written to COSYpractice's shared `cosy_study_v1`
store, so the same word is scheduled the same way in every COSY practice surface.

```
npm run build:practice     # regenerate the item feeds
npm run check:practice     # registry, schema, ids and feeds
npm run test:practice      # generator and feed contract
```

The full contract, including the facet registry and the ID scheme, is in
[`docs/practice.md`](./docs/practice.md).

Emoji graphics: OpenMoji 17.0.0, CC BY-SA 4.0. See `THIRD_PARTY_NOTICES.md`.

Copyright (c) 2025-2026 COSY Languages. All rights reserved.
