# Agent instructions for COSYdictionary

## Repo facts
- Vocabulary lives in `vocabulary/<lang>/<level>/*.json` (each file is a JSON array of entries). Levels: a1, a2, b1, b2, c1, c2. Languages: ba br cv de el en es fr hy it ka pt ru tt.
- CEFR ceilings: ba/br/cv/hy/ka/tt are A1–A2 only; de/es/pt are A1–B2; el/en/fr/it/ru are A1–C2. `scripts/audit-dictionary-coverage.cjs` uses these ceilings. As of 2026-12-10 the corrected in-scope deficit is 24,173 entries against floors 900/1200/1500/1500/1000/800; work level by level and add only sourced, monolingual entries. The Goethe-Institut/ÖSD *Zertifikat B1 Wortliste* (2016 PDF) is a usable external German B1 source: its noun entries include article and plural markers, and its verb list gives clean lemmas.
- English is the size reference for A1 only. Dictionaries are independent; `concept` is optional, never required, never created for non-English entries; existing values are left untouched.
- Schema: `schemas/vocabulary.schema.json` (+ fixtures in `schemas/examples/`). Indexes: `vocabulary/<lang>/index.json`, `flat-index.json`, and `search-index.json`.
- Theme taxonomy: `docs/theme-taxonomy.md` and its machine-readable copy `shared/themes.json`.
- `shared/data/vocabulary-relations.json` is **generated** from the split relation fields of every entry: `synonym_ids`/`unresolved_synonyms` and `antonym_ids`/`unresolved_antonyms`. `npm run build:relations` after touching any of them; `npm run check:relations` verifies freshness (part of `validate`). The dictionary page itself reads relations from the entry and fetches nothing. `npm run split:relations` splits old `synonyms`/`antonyms` strings into IDs and unresolved terms; `npm run check:split-relations` reports stale data. `npm run resolve:relations` resolves unresolved terms to existing entry IDs when the headword matches exactly one entry (same part of speech wins) or one known inflected form; ambiguous and missing terms stay unresolved. `reports/relation-resolution.md` records the current ID and unresolved counts.
- `vocabulary/<lang>/index.html` is **generated**: `templates/dictionary-page.html` + `templates/dictionaries.json`. Edit the template or the JSON, then `npm run build:pages`. Never edit those 14 pages by hand, and never add one by hand; `npm run validate` fails when a page differs from its template.
- Each dictionary page is also an installable PWA. `scripts/build-pwa.cjs` writes `manifest.webmanifest`, `sw.js`, `precache.pwa` and `offline-pack.pwa` beside the page, and `shared/pwa.js` adds the install and offline controls. The service worker scope stays inside `vocabulary/<lang>/` because GitHub Pages cannot send `Service-Worker-Allowed`. App icons live in `images/app-icons/`; regenerate them with `npm run icons:app` after adding a language.
- `shared/vendor/` holds pinned copies of sibling-repository assets (design tokens, fonts, ecosystem strip, daily widgets, relations lexicon). Never edit a file there: `npm run validate` hashes every copy. Refresh with `npm run sync:ecosystem-assets` and review the diff. Rules in `docs/independence.md`.

## Commands (run all before finishing; all must pass)
    npm ci
    npm run build
    npm run validate
    npm run build:pwa                  # regenerate manifests, service workers and offline lists
    npm run check:pwa                  # part of validate
    npm run icons:app                  # only after adding a language or changing the icon design
    node scripts/audit-a1.cjs        # once it exists; must not report NEW problems compared with main
    npm run audit:coverage              # writes reports/dictionary-coverage.md: per-language/level counts, floors, missing themes, objective defects
    npm run audit:core                  # writes reports/core-vocabulary.md: beginner necessity slots in shared/audit/core-slots.json; add -- --check to fail on a hole
    npm run audit:content               # report-only: definitions containing the headword, monolingual check, CEFR readability heuristic
    npm run audit:units                 # report-only: pos, unit_type, transitivity, animacy, senses, number_type, idiom/proverb metadata; writes reports/unit-model.md
    npm run audit:valency               # report-only: canonical valency patterns and coverage; writes reports/valency.md
    npm run audit:units:baseline        # rewrite reports/unit-model-baseline.json after a deliberate change
    npm run check:units                 # fail on new gated unit-model findings (part of validate)
    npm run check:valency               # fail on invalid valency patterns or transitivity conflicts (part of validate)

Generated artifacts and the gate that keeps each one honest (all of these are part of `npm run validate`):

| Artifact | Generate | Verify |
| --- | --- | --- |
| `vocabulary/<lang>/index.json`, `flat-index.json`, `search-index.json` | `npm run build:index`, `build:flat-index`, `build:search-index` | `npm run validate` (every id in an index must exist in its target file) |
| `vocabulary/<lang>/index.html` (14 pages) | `npm run build:pages` | `check:pages` |
| `vocabulary/<lang>/manifest.webmanifest`, `sw.js`, `precache.pwa`, `offline-pack.pwa` | `npm run build:pwa` | `npm run check:pwa` |
| `images/app-icons/<lang>-192.png`, `<lang>-512.png` | `npm run icons:app` | `npm run check:pwa` (the manifest icons must exist) |
| `stats.json` | `npm run build:stats` | `check:stats` |
| `shared/data/vocabulary-relations.json` | `npm run build:relations` | `check:relations` |
| `shared/conjugation-registry.json` | `npm run build:conjugation` | `check:conjugation` |
| `shared/cosytools-catalog.json` | `npm run sync:cosytools-catalog` | `check:cosytools-catalog` (part of `validate`) |
| `reports/quality.json` | `npm run build:quality-report` | `check:quality-report` |
| `exports/**` (JSONL, CSV, per-language CSV, manifest) | `npm run build:exports` | `check:exports` |
| `shared/data/definition-index/<lang>.json` | `npm run build:definition-index` | `check:definition-index` (part of `validate`) |
| `daily/<lang>/calendar/<slot>/YYYY-MM.json` | `npm run build:daily` | `npm run validate` (cards, complete months, one card per entry per day, spacing) |
| `daily/manifest.json` | `npm run build:daily` | `npm run validate` (owner, URL template, languages, levels and render host per slot) |

`reports/unit-model-baseline.json` records the accepted structural debt for the gated unit-model rules (`posFormMismatch`, `singleWordPhrase`, `singleWordIdiom`, `senseLabelMissing`, `senseGroupMissing`). `npm run check:units` fails when a new ID appears; the high-volume backfill fields stay report-only in `reports/unit-model.md`.

Tests: `test:quality`, `test:content`, `test:units`, `test:products`, `test:validator`, `test:pages`, `test:daily`, `test:cosytools`, `test:top10`, `test:stats`, `test:relations`, `test:dictionary`, `test:pwa`, `test:independence`, `test:conjugation`, `test:integrity`, `test:derivatives`, `test:emoji`.

Products live in `products/<name>/` as three files plus a README; `test:products` enforces the isolation contract in `docs/products.md`.

## Emoji graphics
- `shared/emoji/openmoji/` is a pinned OpenMoji 17.0.0 subset (CC BY-SA 4.0). The SVGs are unmodified; the generated `map.json` maps each Unicode grapheme to a hexcode and falls back to the native glyph when absent.
- After adding a new `emoji` value, run `npm run build:emoji`. `npm run check:emoji` (part of `validate`) fails when the map or the SVG hashes are stale.
- Attribution and the license carve-out live in `THIRD_PARTY_NOTICES.md`, `LICENSE`, and the dictionary footer. Do not recolor, edit, or sprite-sheet the SVGs; that would create a CC BY-SA adaptation.
- **`image` beats `emoji` for a word the owner has drawn.** The schema already allows `"image": "images/words/<name>.png"` (repo-relative). `shared/dictionary-ui.js` renders it in the entry card's framed plate at 40 px and falls back to the emoji everywhere else — the autocomplete row and the word-of-the-day card stay emoji, because a scene drawing is unreadable at 16 px. Artwork is project-owned (not OpenMoji), so no CC BY-SA obligation attaches to it; keep `images/words/` byte-identical to the lesson copy in COSYplatform (`lessons/_media/week1/`), and `npm run build` after any change because `build-search-index.js` copies `image` into the lightweight entries.

## Frontend design
- Public pages load `shared/handmade.css` **last**, after `tokens.css`, the component CSS and `shared/vendor/`. Keep it that way: it overrides the vendored rounded/card defaults without editing `shared/vendor/`.
- The house style is a printed working lexicon: warm paper, ink rules, Fraunces display, Commissioner small caps, Literata reading text, one vermilion accent, square corners and hard offset shadows. Avoid pill buttons, floating rounded cards, gradient buttons and emoji-led headings.
- `shared/handmade.js` removes the leading emoji from the vendored daily-strip, daily-directory and ecosystem-dock labels. If a vendor component changes its class names, update the selector list there rather than editing the vendored file.
- Dictionary pages are generated from `templates/dictionary-page.html`; after changing the template run `npm run build:pages`. The page template links `shared/handmade.css` after the ecosystem strip so the local overrides win.
- The dictionary page is installable: `shared/pwa.js` registers the generated `sw.js` and adds the install/offline bar; `shared/pwa.css` is loaded after `handmade.css`. The service worker is network-first for navigations and cache-first for the shell, so the page opens offline after the first visit. Run `npm run build:pwa` whenever the page template, shell assets or dictionary data change, and keep it after `build:relations` in the pipeline because the relations file is part of the shell hash.
- `test:dictionary` reads rendered `innerText`, so CSS `text-transform` is observable. Keep counts and controls that tests assert on (for example `.cosy-dict-tile-count` and `.cosy-dict-show-all-btn`) in sentence case.
- The ecosystem is light-only. `shared/cosy-theme.js` pins `data-theme="light"` before first paint; do not add theme toggles, dark palettes or `html[data-theme="cosy-dark-disabled"]` rules. Product pages (`products/*`) and the top10 page share the same rule.
- Local asset links use a `?v=YYYYMMDD-N` query for cache busting. The generated service worker matches with `ignoreSearch: true` so those versioned URLs still resolve from the unversioned shell precache; keep that option in `scripts/build-pwa.cjs`.

## Ecosystem notifications
`.github/workflows/notify-consumers.yml` sends `repository_dispatch` (`event_type: vocabulary_updated`) to the consumer repositories when `vocabulary/`, `functional-phrases/` or `curriculum/` change. It needs the `GH_PAT` secret: a token with access to all five consumers. See `docs/ecosystem-notifications.md`.

## Editing rules
1. Only change files inside the scope named in the task. Do not touch other languages or levels.
2. Keep JSON formatting identical to the existing files: UTF-8, 2-space indent, trailing newline, existing key order. Do not reformat entries you do not change. Keep entry order inside a file unless the task says otherwise.
3. Never rename or delete an existing `id` unless the task explicitly says so. When you do remove or rename one, add `"<old id>": "<new id or null>"` to `shared/id-aliases.json` and fix every reference (`regional_equivalents`, `synonym_ids`, `antonym_ids`, `related_forms`, `concept`, index files) across the whole repo (search all levels and languages).
4. Set `"updated"` to today's date (YYYY-MM-DD) on every entry you change. Do not touch `updated` on other entries.
5. `domain` is a comma-separated string with `general`/`Général` first when present. French entries use the French labels (`Général`, `Examen`, `Préparation d'examen`, `Professionnel`, `Oral`, `Voyage`, `Installation`, `Adjectifs généraux`); every other language uses the canonical English tokens. `shared/metadata-aliases.json` maps the two, and `npm run validate` enforces the right set for the entry's language.
6. `theme` and `sub_theme` are localized the same way. French entries store the French labels (`Logement & Maison`, `Professions et métiers`, …); every other language uses the canonical keys from `schemas/themes.json`. `shared/metadata-aliases.json` maps the French labels back to the canonical keys for validation, A1 parity, coverage and stats; `shared/dictionary-ui.js` holds the display map. Use `secondary_themes` for a second theme, never a duplicate entry.
7. Every dictionary is monolingual. Definitions, examples, `sense_label`, `usage_note`, `regional_notes` and any learner-facing note are written in the entry's language (English entries in English, Russian in Russian, French in French, Tatar in Tatar, and so on). Do not leave English glosses, Russian placeholders or mixed-language notes in another language's entries. `form`, `pos`, `register`, `status`, `sense`, `theme`, `sub_theme` and `domain` stay canonical because code and identifiers depend on them. The content audit catches Latin script and English markers, but it does not detect Russian words written in Cyrillic, so check `sense_label`, `usage_note` and Russian function words by hand when editing Cyrillic dictionaries.
8. New entries need every field required by the schema and the language's conventions: id `<lang>:<slug>:<form>` (use the slug style already used in that language), word, language, form, level, transcription (real IPA, optional for idioms and proverbs), emoji or `no_emoji`, `antonym_ids`/`unresolved_antonyms` or `no_antonym`, definitions (in the entry's own language), examples (one natural sentence containing the headword), domain, theme, sub_theme, concept, updated.

## Linguistic accuracy (most important)
- Never invent forms. Use authoritative sources (reputable dictionaries, Wiktionary inflection tables, official grammars) and list them in the PR description.
- If you are not highly confident about a form, leave the field out and add a line to `reports/needs-review/<task-id>-<lang>.md` (entry id, field, what you were unsure about, sources checked). A missing field is better than a wrong one.
- Definitions and examples must be written in the entry's own language, must describe THAT word (never copy another word's definition), and must contain the headword.
- Do not add real named people, brands or copyrighted material as vocabulary.

## A1 programme
For policies, sources, domain rules, allowed forms, counting rules, and parity targets for CEFR A1 vocabulary, see [docs/a1-policy.md](docs/a1-policy.md).

## Field decisions (names are fixed; P01 adds them to the schema)
- `concept`: string, optional ID of an English entry. Dictionaries are independent monolingual reference sets; `concept` is optional, never required, never created for non-English entries, and existing values are left untouched.
- `secondary_themes`: array of canonical theme names (see `shared/themes.json`) for words that belong to more than one theme. `theme` stays the single primary theme. NEVER duplicate an entry to place it in a second theme.
- `sense`: short slug that distinguishes homographs (e.g. "animal" / "food").
- `sense_group` is `lang:slug(word):pos`; `sense_index` is 1-based inside it. Run `npm run normalize:sense-groups` after adding or renaming a headword; `npm run check:sense-groups` verifies the field is current and writes `reports/sense-group-collisions.md` / `.json`. The script derives a missing `pos` from the canonical `form` (`number` → `numeral`), so every entry ends up with a group. The slug uses the headword itself, preserving its script and diacritics; it never uses the ID, and meaning or sense order is never parsed out of an ID. `sense_label` is required whenever `sense` is present.
- `usage_note`: one short sentence of usage guidance in English.
- `literal_terms`: optional array of same-language vocabulary entry IDs for content words in an idiom's literal reading (the colour in `once in a blue moon`). Keep `theme` as the idiom's real topic; `secondary_themes` may mirror the literal word's theme for discovery (for example `colors`, `animals`, `body`).
- Language-specific grammar fields are listed in the P01 prompt and in `schemas/vocabulary.schema.json`.

## Latin and other loan phrases
- Legal Latin and other established loan phrases are entries in the language that uses them, not in a separate `la` language. Put legal terms in `theme: law` (usually `sub_theme: legal-english` or `court_procedures`), use `form`/`pos` matching their function (noun, adjective, adverb), and `unit_type: compound` for multiword terms. Definitions stay in the entry language and must not contain the headword; examples must contain it.
- Current Latin batches: English `c2/law.json` has 20 legal terms plus 5 maxims; French, Spanish, Italian, Portuguese and German `c2/law.json` each have 5 common phrases plus 3 maxims; Greek and Russian `c2/law.json` each have 3 maxims. The English terms use `legal-english` or `court_procedures`; the others use `legal_system`. Pronunciation-only `status: needs_review` is used across these batches.

## Regional varieties
- `shared/regional-forms.json` holds the teaching default and the selectable varieties for each language. The dictionary header persists the learner's choice in `localStorage`; search pins that variety's form to the top of the results.
- Entries carry `region` (variety codes), `variant_type`, `regional_equivalents` (reciprocal IDs) and `regional_notes` (keyed by the other variety). The validator rejects dangling or self links and warns on non-reciprocal links.
- A `regional_notes` entry without a sibling form is shown in the expanded card as "Regional usage". Use this for a verified regional word that is colloquial, a brand, or not yet a dictionary entry; never invent a headword just to make a pair.
- Current coverage, the candidate backlog and the sources are in `reports/regional-varieties-coverage.md`. After adding a pair, rebuild indexes and daily calendars (`npm run build:daily` refreshes every existing month), then run `npm run validate` and all tests.
- Current verified pairs: 129 en UK/US, 24 pt PT/BR, 23 es ES/LATAM, 19 de DE/AT/CH, 15 fr FR/QC, 4 hy EA/WA, 2 it IT/CH (216 total).
- A `region` tag without a link is valid for a usage-restricted word; add `usage_note` when the counterpart is a different word (British `row` = American `argument`, British `to take away` = American `to go`).

## PR rules
- One task per PR. Branch `jules/<task-id>`, title `[<task-id>] <short summary>`.
- Add a bullet under "Unreleased" in `CHANGELOG.md` (counts of entries changed/added/removed).
- PR description must contain: what changed with counts, the exact commands run and their result, sources used, and the list of items left in `reports/needs-review/`.
- If the task is too large to finish safely, finish a coherent part, say precisely what is left, and stop. Do not leave the repo failing validation.

## Gotchas found while adding idioms
- **Theme source of truth for validation is `schemas/themes.json`, not `shared/themes.json`.** They differ: `city` exists only in `shared/themes.json`, so an entry themed `city` fails `validate`. `money` has no `general` sub-theme in the schema — only `banking`, `finance`, `payments`, `legal-english`.
- **City names are not dictionary entries; countries are.** The dictionary keeps country proper names (Deutschland, France, España, …) but not city names. `scripts/lib/daily-calendar.cjs` exports `isCityName` and `scripts/validate.cjs` fails on a city noun or phrase, so do not re-add Paris, Berlin or New York. The German daily noun slot needs `daily/de/calendar/exclude.json` to list every country: German capitalises all nouns, so the picker cannot use capitalisation, and a missing country shows up as a "Noun of the Day" card (all 31 are listed there). When a country entry is added or removed, update that file and run `npm run build:daily`. If a country ID was removed earlier and is still a `null` alias, delete that alias before re-adding the entry; `npm run validate` rejects a retired ID that exists in the data files.
- **German nationality and language words are adjectives, not nouns.** `deutsch`, `österreichisch` and `schweizerisch` are lowercase `form: adjective`; the noun is `der Deutsche` / `die Deutsche` or `das Deutsche`. Do not store them as capitalised nouns with `article`, `gender`, `countability` or `plural_form`.
- **Countries and nationalities live in `theme: geography`, `sub_theme: nationalities_languages`.** Country nouns are proper names and do not become daily cards; German countries are also listed in `daily/de/calendar/exclude.json`. Nationality adjectives are lowercase in German, French, Italian, Russian and Greek and can appear in the adjective slot; German, Italian and Russian nationality nouns are lowercase and can appear in the noun slot. French and Greek nationality nouns are capitalised and therefore stay out of daily cards. English nationality adjectives and nouns are capitalised too, so they stay out of daily cards. When adding a country, add its nationality adjective and the masculine/feminine noun forms in the same batch. `nationalities_languages` is only for countries and demonyms; people nouns (child, man, woman, friend, teacher, doctor) and place nouns (house, city) belong to their own themes. French country entries need the correct article and gender (`la Pologne`, `l'Ukraine`, `le Danemark`, `les États-Unis`), and examples must start with that article; the integrity test checks them. Italian country entries use `il`, `la`, `l'`, `gli` (`gli Stati Uniti`) and `i` (`i Paesi Bassi`); the integrity test checks them. Russian country entries need a gender (`Канада` feminine, `Китай` masculine, `США` and `Нидерланды` plural) and live in `geography/nationalities_languages`; `полка` (shelf) and `полька` (Polish woman) share the slug, so the demonym uses `ru:polka-1:noun`. Greek country entries carry `ο`, `η`, `το` (`ο Καναδάς`, `το Μεξικό`, `η Πολωνία`) and live in `geography/nationalities_languages`; the integrity test checks them. Georgian country entries need a real capital-city example and a country flag, not the old shared template example; the integrity test checks them. Armenian country entries use a capital-city example and a flag; `hy:finn:noun` needs `/finː/`, not `/finn/`, or the pseudo-transcription rule fires. Breton country entries use `Bro ...` definitions and flags; `diogel` and `dañjerus` belong to `descriptors/quality_condition` and `bevañ` to `housing/daily_life`, not nationalities. Tatar country entries live in `geography/nationalities_languages`; `өй`, `шәһәр`, `мәктәп`, `кибет`, `машина`, `поезд`, `сәяхәт`, `бакча` and `автобус` belong to housing, geography, education, shopping, transport, travel and leisure, not countries. Chuvash nature nouns use `nature/plants_trees`, `geography/landscape_features` or `weather/general`; only countries and demonyms belong in `nationalities_languages`. Bashkir country entries use `... дәүләт, баш ҡалаһы — ...` and flags; `ҡояш` is nature and `яңғыр` is weather, not `geography/general`. Spanish country entries carry `el`, `la` or `los` (`el Canadá`, `la Polonia`, `los Países Bajos`) and live in `geography/nationalities_languages`; `noruega` is both the country and the feminine demonym, so the country entry owns `es:noruega:noun` and the feminine noun uses `es:noruega-1:noun`. Portuguese country entries carry `o`, `a` or `os` (`o Canadá`, `a Polónia`, `os Países Baixos`) and live in `geography/nationalities_languages`; the integrity test checks them. `Ucraina` and the feminine demonym `ucraina` share the same ID slug, so the country entry owns `it:ucraina:noun` and the feminine noun uses `it:ucraina-1:noun`. A country entry with `countability: invariable` must not carry `plural_form`; the schema rejects that combination.
- **English country names are capitalised and `Pole` is `en:pole-1:noun`.** `United Kingdom` and `United States` must keep their capitals, and `Pole` uses the numeric suffix to avoid the existing `pole` object. Italian `ucraina` and Spanish `noruega` use `it:ucraina-1:noun` and `es:noruega-1:noun` because the country entries own the unsuffixed IDs. `tests/parity-recursion.test.mjs` hardcodes the English A1 entry count (currently 1946); update it when adding A1 English entries.
- **Every alias target must exist, or be `null`.** `scripts/validate.cjs` rejects an alias whose target ID is missing; use the current ID when an entry was renamed and `null` when it was removed. `tests/data-integrity.test.mjs` covers the rule.
- **IDs for non-Latin scripts must be transliterated.** A slug built from a Greek, Cyrillic, Georgian or Armenian headword collapses to an empty string and produces `el::idiom`, which fails the id pattern. Follow the existing convention (`ru:zanoza-v-zadnitse`, `el:kano-tin-papia`, `ka:asjer-gazome-da-ertkhel-gacheri`).
- **Idiom definitions must not contain the headword**, and examples should contain it (or a natural inflected core). Check both before writing; `test:quality` only catches the "definition equals word" case.
- **`npm run build:daily` refreshes every existing month, not just the default horizon.** After removing an entry, a plain run updates the older `daily/**/YYYY-MM.json` files and `validate` no longer fails with `entry no longer exists`. Do not widen `--from/--months` to reach old files: that creates months that never existed (400 of them, in one attempt). `--repair-from YYYY-MM-DD` only changes which days may be re-picked; leave it at the default in normal work.
- **Verb and verb-prep calendars are own-level only.** `buildPools` publishes only entries whose `level` matches the band and drops the band when fewer than `minPool` own-level verbs exist. This removed lower-level cards such as `choose` (A1) from every verb band. Do not reintroduce a lower-level fallback; if a language needs more verb cards, add drillable verbs to COSYtools and refresh `shared/cosytools-verbs.json`.
- **A new calendar slot or language must be linked in two places.** `daily/manifest.json` is generated here and validated, but the daily directory and board read the hand-maintained registry in `COSYtools/shared/js/daily-manifest.json`. Add the matching element (owner `COSYdictionary`, the calendar URL template, languages, bands, `render.host`) and the slot in the `data` directory host there too, or the new calendar is published but never shown.
- **COSYtools owns the full grammar engines; COSYdictionary only links to them.** Full conjugation paradigms, gender/declension, preposition regimes, syntax and speaking tools live in `COSYtools/tools/<lang>/...`. `shared/cosytools-catalog.json` is a pinned snapshot of `COSYtools/catalog.json` (33 tools across 14 languages). Do not copy tables into COSYdictionary. Refresh the snapshot with `npm run sync:cosytools-catalog ../COSYtools` after a COSYtools catalog change; `npm run check:cosytools-catalog` (part of `validate`) requires every dictionary language to have at least one tool and a conjugation tool. The dictionary footer lists each language's tools, and expanded verb/noun/adjective cards link to the matching tool.
- **Playwright Chromium must be installed in a fresh environment.** `test:conjugation`, `test:top10`, `test:dictionary` and `test:pwa` launch a headless browser; without `npx playwright install chromium` they fail with `browserType.launch: Executable doesn't exist`. Install it before running the full `test:*` set.
- **Idiom duplicates hide behind different headwords.** The same idiom recurs as base form plus object (`it:toccare-con-mano` / `it:toccare-con-mano-la-realtà`), as a spelling variant (`verres`/`vers`, `clef`/`clé`, `8-ball`/`eight ball`), and as a singular/plural variant. Comparing normalised definitions finds these; comparing words does not.
- **Reclassifying a single-token idiom can collide with an existing word entry.** `it:sbrigarsi:idiom` and `it:riposarsi:idiom` duplicated `it:sbrigarsi:verb` and `it:riposarsi:verb` in another file. Check the target ID before changing `form`; if the word entry exists, merge the missing grammar fields into it, delete the duplicate, and alias the old ID to the existing one.
- **English phrasal/prepositional verbs are not idioms.** Use `form: phrasal_verb`, `pos: verb`, `unit_type: phrasal_verb` or `prepositional_verb`, plus `transitivity`, `valency`, `separable` and `object_position`. When an idiom duplicates an existing verb entry, merge the grammar fields into that entry and alias the old ID; when it carries a different sense, split it into a separate entry with `sense`/`sense_label`. `take part in` is a verbal idiom, not a phrasal verb.
- **English idiom headwords are capitalised** (890 of 901), unlike other languages, which are lowercase.
- **A definition must not contain its own headword.** Check with token matching after accent stripping, not substring matching: substring misses nothing but produces false positives (`portare` inside `trasportare`), while tokens catch compounds (`am Leben sein` for `leben`, `left-hand` for `left`) and accent collisions (`ασημί`/`ασήμι`, `всё`/`все`). The historical pattern was a circular lead-in (`X is Y`) in all fourteen languages; `reports/needs-review/definitions-containing-headword-2026-12-02.md` lists what is left.
- **`definition-contains-word` is enforced by `npm run validate`.** It tokenises after accent folding, so it catches compounds and accent collisions but not substring coincidences. Known violations live in `reports/quality-baseline.json`; a new one fails the build. When you fix a baselined entry, run `npm run quality:update-baseline` and `npm run build:quality-report`, or validation complains that the baseline is stale.
- **Coverage is measured, not counted.** `scripts/audit-core-vocabulary.cjs` checks 84 beginner meanings per language from `shared/audit/core-slots.json`; it covers de, el, en, es, fr, it, pt, ru, ka, hy. Georgian and Armenian once had 900+ entries and no word for "door". Adding a language needs accepted surface forms for all 84 slots; check each reported hole against the word list before believing it, because a wrong form looks exactly like a gap. Tatar now meets both floors (929 A1 entries and 1,200 A2 entries) after the `tt-p7` to `tt-p44` batches and the Russian-loan cleanup. Tatar has only A1 and A2: B1, B2, C1 and C2 are intentionally empty, and the 150 former B1/B2 entries were removed on 2026-12-08 with null aliases.
- **Noun entries need `countability`, and countable nouns at A1–A2 also need `plural_form`.** Uncountable nouns must not carry `plural_form`. A `transcription` that only repeats the slug in slashes is reported as pseudo-transcription; `transliteration` is not checked that way.
- **Russian uses transliteration instead of IPA.** All 3,265 Russian entries carry `transliteration`; `transcription` has been removed from the Russian dictionary. `schemas/vocabulary.schema.json` accepts `transliteration` in place of `transcription` for non-Latin languages (`ru`, `el`, `ka`, `hy`, `ba`, `cv`, `tt`), and the dictionary card, word popup and word-of-the-day fall back to it. Do not add `transcription` to Russian entries.
- **Idioms and proverbs do not need pronunciation.** The coverage audit excludes `form: idiom` and `form: proverb` from `missingTranscription`; do not fill phrase IPA by joining the transcriptions of the individual words. Existing IPA may stay, per `docs/unit-model.md`; new idiom and proverb entries do not need a `transcription`.
- **The Tatar content audit normalises common inflections.** `scripts/audit-content-rules.cjs` tries a conservative Tatar suffix fallback before calling a token unknown, so forms such as `торган`, `булган`, `кулланыла`, `нәрсәне` and `кешегә` resolve to their dictionary lemmas. The fallback only proposes candidates; the candidate must still exist in the Tatar index. The normalizer also preserves Cyrillic breve letters, so `й` stays distinct from `и` and `ӑ`/`ӗ` stay distinct from `а`/`е`; without that, every y-initial Tatar word is misread (`йорт` → `иорт`). Keep the negative tests for noun false positives (`бала` vs `бал`, `төнлә` vs `төн`) and the Cyrillic `й` normalization test when changing either helper.
- **Chuvash uses transliteration instead of IPA, like Russian and Tatar.** All 654 Chuvash entries carry `transliteration`; `transcription` has been removed from the Chuvash dictionary. The scheme is regular (`ӑ`→`ă`, `ӗ`→`ĕ`, `ҫ`→`ś`, `ӳ`→`ü`, `й`→`y`, `ы`→`y`, `х`→`kh`, `ч`→`ch`, `ш`→`sh`, `ю`→`yu`, `я`→`ya`). Do not add `transcription` to Chuvash entries.
- **Tatar uses an ASCII Latin transliteration.** All 2129 Tatar entries carry `transliteration`; Tatar uses no IPA `transcription` at all. Prefer native Tatar forms over Russian loanwords when adding or cleaning entries. The scheme is regular (`й`→`y`, `ә`→`a`, `ө`→`o`, `ү`→`u`, `җ`→`zh`, `ң`→`ng`, `х`→`kh`, `һ`→`h`, `ч`→`ch`, `ш`→`sh`, `ы`→`y`, `ю`→`yu`, `я`→`ya`) and is not the same as the ID slug (`tt:uilau:verb` → `uylau`). `tests/data-integrity.test.mjs` enforces ASCII coverage. Do not add guessed IPA to Tatar entries.
- **Georgian uses an ASCII Latin transliteration.** All Georgian entries carry `transliteration`; `transcription` has been removed. The scheme is the national Georgian romanization (`ღ`→`gh`, `ხ`→`kh`, `ყ`→`q`, `ც`/`წ`→`ts`, `ძ`→`dz`, `ჩ`/`ჭ`→`ch`, `ჟ`→`zh`, `შ`→`sh`, `ჯ`→`j`), not IPA. It preserves spaces, hyphens and commas. Do not add IPA `transcription` to Georgian entries. `tests/data-integrity.test.mjs` enforces ASCII coverage.
- **Russian theme and sub-theme keys must stay Russian in the UI.** `vocabulary/ru` now uses every theme/sub-theme listed in `reports/needs-review/russian-audit-2026-12-07.md`; add matching Russian labels to the `ru` block of `shared/dictionary-ui.js` when introducing a new key, or the dictionary falls back to English.
- **Postpositions are formless units.** Use `pos: "postposition"`, `unit_type: "word"` for a single word and `unit_type: "phrase"` for a multiword postposition; do not set `form`. Case government and verified paradigms live in `morphology.governs_case`, `morphology.case_forms` and `morphology.person_forms`. Never complete a relational-noun paradigm by analogy; record only sourced spatial forms and list missing slots in `reports/needs-review/`. The current inventory is 144 entries across Bashkir, Chuvash, German, English, Armenian, Georgian and Tatar; Breton, Greek, Spanish, French, Italian, Portuguese and Russian have no productive postposition class.
- **Grammar-field corruption can look like a valid string.** `gender: "i"`/`"e"` and `plural_form: "il"`/`"la"` passed the old schema because `gender` was unconstrained. `schemas/vocabulary.schema.json` now restricts `gender` to `masculine`, `feminine`, `neuter`, `common` and the Russian pluralia-tantum convention `plural`; `npm run audit:units` also gates article-like `plural_form` values. `plural_form` equal to the singular is valid for German invariant nouns and is not gated.
- **Valency labels are canonical, not free text.** Add a new label to `shared/valency-patterns.json` and to the language's `allowed` list before using it; `npm run check:valency` rejects unknown labels and transitivity conflicts. Intransitive, impersonal and ambitransitive verbs with no selected complement should have no `valency`, not an empty array. Use `governs_case` for case government, not a second pattern vocabulary.
- **`governs_case` is allowed on verbs and verb idioms**, not only prepositions. German dative-object verbs are `transitive` with `governs_case: "dative"`; German ditransitive verbs use `sb sth` with `["accusative", "dative"]`; two person objects use `sb sb`. Spanish direct objects use `"accusative"`, and ditransitive verbs use `["accusative", "dative"]`. German (381 entries with valency), French (351) and Italian (363) are complete A1-C2; Spanish (221) is complete A1-B2 after C1/C2 were removed on 2026-12-08; and Portuguese A1-A2 is complete (160); the remaining languages are tracked in `reports/valency.md` and `docs/valency-patterns.md`.

### Practice surfaces

Every language has a COSYpractice landing page at `practice/<lang>/index.html`. Word Lab
vocabulary recognition covers A1–A2 in all 14 languages; number and plural cover every language,
and gender covers the eight languages with gendered nouns. French also has articles and adjective
agreement. Use `products/word-lab/?lang=<code>` for a language-specific deck. The dictionary pages
link to Word Lab and Practice Studio for their language.


Practice is split by the question each repository answers: COSYdictionary owns word knowledge
(`word.*`), COSYtools owns form (`form.*`), COSYpractice owns skill (`skill.*`). The ownership
table is `taxonomy/practice-facets.json`; the contract is `docs/practice.md`.

Word Lab (`products/word-lab/`) is the COSYdictionary drill host. It renders generated items from
`practice/items/<lang>/<facet>/<level>.json`, never hand-written questions. Vocabulary recognition
covers A1–A2 in all 14 languages; number and plural cover every language; gender covers the eight
languages with gendered nouns; French also has articles and adjective agreement. Regenerate and
check with:

```
npm run build:practice
npm run check:practice
npm run test:practice
```

Progress uses COSYpractice's study store (`cosy_study_v1`) through the vendored
`shared/vendor/practice-kit/`. Bump the pinned source commit in
`scripts/sync-ecosystem-assets.cjs` to update it; never edit a vendored file. Entries without a
grammatical gender (Latin maxims, English nouns) produce no gender or article item. Number items
classify uncountable nouns as singular only, pluralia tantum as plural only, and countable nouns
with a distinct plural as both; invariable nouns keep one form. Vowel-initial and h-initial nouns
produce no definite or partitive item because the article does not distinguish gender. Adjectives
without a distinct feminine and at least three distinct forms produce no agreement item.
Vocabulary items need a definition of at least 12 characters; distractors come from the same level.


## Spanish preposition links
- `COSYtools/tools/es/regimen/` is the Spanish preposition drill (109 records: verbs, nouns,
  adjectives). 77 Spanish entries carry `related_forms: ["COSYtools:es-regimen:<word>"]`;
  reflexive tool keys (`acordarse`, `quejarse`) have no matching dictionary headword, so they
  carry no link. The unlinked 29 records are listed in
  `reports/needs-review/es-regimen-2026-12-10.md`.
