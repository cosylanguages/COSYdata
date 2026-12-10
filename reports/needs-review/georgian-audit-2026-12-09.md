# Georgian dictionary audit — 2026-12-09

## Scope

- 2,451 Georgian entries: A1 900, A2 1,200, B1 2, B2 133, C1 90, C2 126.
- 1,538 entries added on this branch: 341 A1 and 1,197 A2.
- All Georgian files under `vocabulary/ka/`, plus the generated indexes, relations, daily calendars, exports, stats, pages and PWA files.

## Checks that pass

- `npm run validate` and the full `npm run build` complete.
- No duplicate entry IDs, no duplicate `word` + `form` + `sense` pairs, no duplicate definitions and no duplicate examples.
- No Georgian definition contains its own headword token (`definitionContainsHeadword: 0`).
- No foreign-script or mixed-script content (`wrongScript: 0`); all definitions and examples are Georgian.
- No definition is above its CEFR level according to the content audit (`aboveLevel: 0`); no long-sentence warnings.
- Every new countable noun has `countability` and `plural_form`; no uncountable noun has a plural form.
- Every new multiword adjective has `unit_type: compound`.
- Every new entry has `transliteration`, an emoji or `no_emoji`, and an antonym or `no_antonym`.
- The 1,538 new entries have 0 transliteration mismatches against the Georgian-to-Latin scheme used by the dictionary.
- The 344 opaque B2/C1/C2 IDs (for example `ka:1bfbauq:verb`) were renamed to transliterated slugs, and every old ID has an alias.
- The 13 remaining legacy A1/A2 IDs with simplified slugs (`ka:fineti`, `ka:peki`, `ka:keli`, `ka:gimili`, `ka:gireba`, `ka:somketi` and the rest) were renamed to their transliterated forms; no old ID remains as an entry ID.
- A1 coverage is 900/900, A2 coverage is 1,200/1,200, and `audit:core` reports 0 missing beginner slots for Georgian.
- New country entries use country flags. Capital-city examples were removed: Georgian definitions and examples no longer name cities.

## Fixes made in this pass

- Replaced 13 non-lexical or duplicated kinship phrases with standard terms: მაზლი, მული, ცოლისდა, ცოლისძმა, მძახალი, ქვისლი, ბიცოლა, დედმამიშვილი, დისწული, ძმისცოლი, მაზლიშვილი, მულიშვილი, საქმრო.
- Added `shared/id-aliases.json` entries for the removed kinship IDs and for `ka:nishnvna:noun`.
- Renamed 344 opaque B2/C1/C2 IDs to transliterated `<lang>:<slug>:<form>` IDs and added every old ID as an alias; the three aliases that pointed at renamed nouns were re-pointed.
- Renamed 13 remaining legacy A1/A2 IDs to transliterated forms, updated the reciprocal antonym in `ka:tirili:noun`, updated `seasons.months.days.json`, `tests/data-integrity.test.mjs` and the regenerated verb inventory, and added aliases for every old ID.
- Corrected the A2 entry `საგარეო თამაშები` to `გარე თამაშები` (“outdoor games”; `საგარეო` means “foreign”), renamed its ID to `ka:gare-tamashebi:noun`, updated the example and aliased the old ID.
- Replaced the A2 duplicate `ქვედა საცვლა` with `კარდიგანი`; the old ID aliases to the existing A1 `ქვედა საცვალი`. A2 remains at 1,200 entries.
- Differentiated the remaining duplicated definitions (basement, attic, ceiling, consumer, shorts, credit, bank loan, workplace, teamwork, comparison).
- Added `unit_type: compound` to 17 multiword colour adjectives.
- Added `pos` to the new verbs and country nouns.
- Rewrote 14 examples so the headword appears in the example (adjectives and two nouns).
- Fixed circular definitions (for example სიხარული, სიყვარული, სიამოვნება, კმაყოფილი, ზრდილობიანი, მკაცრი, ყინული, ხელი, გასაღები, რადიო, კვირა).
- Fixed spelling and factual slips: `ორბირთვიანი` → `ორბორბლიანი` (bicycle, motorcycle), `მოფრენილი` → `მოტივტივე` (cloud), trolleybus wires, mushroom as an organism rather than a plant, bowling and marketing definitions.

## Items for native review

- The A2 set contains 268 multiword units, many of them compositional collocations (for example `სახლის კარი`, `სამუშაო გრაფიკი`, `ატმოსფეროს შემადგენლობა`). They are valid Georgian, but a native reviewer should decide which belong in an A2 learner dictionary and which should be removed or moved to a higher level.
- Several A2 entries are specialised terms (for example `ატმოსფეროს შემადგენლობა`, `კიბერშეტევა`, `ორფაქტორიანი ავტორიზაცია`, `სისხლის სამართლის კოდექსი`). Their level assignment is worth a native/CEFR review even though the definitions pass the readability heuristic.
- The content audit originally reported 2,705 unknown-heavy strings for Georgian (6,048 distinct forms, 14,066 token occurrences). After adding a conservative Georgian nominal fallback, a 21-entry function-word batch, a 24-entry common-lemma batch, a pronoun-case map, a 6-entry quantifier batch, a 30-entry common-word batch, a 23-entry remaining-lemma batch, a 21-entry final common-word batch, a 4-entry final lemma cleanup, a 9-entry common-word batch, an 8-entry common-word batch, a 6-entry common-word batch, a 3-entry time/issue/light batch, a 3-entry choice/little/high batch, a 7-entry abstract-action batch, 72 A1 re-levelings and 70 further common words, an exact verb-form map and irregular noun/adjective stems, it reports 296 strings (3,785 distinct forms, 5,073 occurrences), an 89.1% reduction in strings and 63.9% in token occurrences. The remaining list is mostly verb forms without lemmas (`დევს`, `აადვილებს`, `მოიცავს`), case forms such as `პირას`, `ენერგიის`, `საჭმლის` and `მთელ`, and city names. The audit also exposes 15 above-level strings in Georgian entries, mostly A1 verb definitions using B2 words and A2 abstract nouns. No spelling or script errors were found. Detailed review: `reports/needs-review/ka-unknown-words-and-valency-2026-12-09.md`.
- The new kinship plurals follow standard Georgian formation: ა-final stems truncate the final vowel before `-ები` (`ცოლისდები`, `ცოლისძმები`), and ი/ო-final stems add `-ები` (`მაზლიშვილები`, `მულიშვილები`, `საქმროები`). `მძახლები` and `ბიცოლები` are confirmed by Wiktionary; a native speaker can still confirm register.
- The new entries use `status` only where the source already carried it; a native reviewer may still want to mark the generated A2 batch `needs_review`.

## Sources used for the kinship corrections

- Wiktionary: `მძახალი` (plural `მძახლები`, “parent of one’s child’s spouse”), `ბიცოლა` (“ბიძის ცოლი”).
- Georgian synonym dictionary (`dlab.ug.edu.ge`): `მაზლი` = ქმრის ძმა; `მული` = ქმრის და; `ცოლისდა`; `ცოლისძმა`; `ქვისლი` = ცოლისდის ქმარი; `მძახალი`; `დედმამიშვილი`; `ძმისწული`; `დისწული`; `ძმისცოლი`; `მაზლიშვილი`; `მულიშვილი`.
- Georgian explanatory dictionary and the existing A1/A2 entries for `სიდედრი`, `მამამთილი`, `დედამთილი`, `სიმამრი`, `სიძე`, `რძალი`.
- Georgian noun-declension grammar on ა-final truncation before `-ები`: `children.dsl.ge/mcerloba/gramatika/brunva.htm`.

## Commands run

    npm run build
    npm run validate
    npm run audit:coverage
    npm run audit:core
    npm run audit
    npm run audit:content
    npm run audit:units
    npm run check:units
    npm run audit:valency
    npm run check:valency
    npm run test:quality
    npm run test:content
    npm run test:units
    npm run test:integrity
    npm run test:relations
    npm run test:dictionary
    npm run test:pages
    npm run test:daily
    npm run test:pwa
    npm run test:conjugation
    npm run test:stats
    npm run test:emoji
    npm run test:validator
    npm run test:verb-inventory
    npm run test:parity
    npm run test:top10
    node scripts/build-full-verb-inventory.cjs

## Continuation pass — 2026-12-09

Current state after the continuation audit:

- Georgian entries: 2,809 (A1 1,155, A2 1,302, B1 2, B2 133, C1 90, C2 126).
- Unknown-heavy strings: 0 (2,955 distinct forms, 3,316 token occurrences).
- Above-level strings: 0.
- Definitions containing the headword: 0.
- Wrong-script strings: 0; English-looking strings in Georgian entries: 0.
- Duplicate IDs: 0; duplicate `word` + `form` + `sense`: 0; invalid JSON: 0; level/folder mismatches: 0.
- A1/A2 core-slot holes: 0.
- A1 concept resolution: 115 / 1,145 (10%).

Changes in this pass:

- Added 116 common Georgian entries across A1/A2 actions, descriptors, general, grammar, science, food, communication, shapes, time, nature, emotions, clothing, business, objects, transport, technology, society, measurement and body.
- Extended the exact Georgian form map for common verb and case forms, including `ატარებს`, `აკეთებს`, `აძლევს`, `მოძრაობს`, `იღებს`, `ეხმარება`, `ამბობს`, `იქნება`, `გახდა`, `იცის`, `მუშაობს`, `დის`, `ნაკლებად`, `ეძღვნება`, `საწინააღმდეგო`, `მისაღწევად` and `გამოდის`.
- Paraphrased all 15 remaining above-level definitions with A1/A2 vocabulary; above-level count is now 0.
- Removed the last headword-in-definition finding (`მაღალი`), the duplicate `და` noun entry, the duplicate `პიჟამა ... დევს` example, the invalid `money/general` sub-theme and the duplicate example on `მალე`/`ავტობუსი`.
- Removed all city names from country definitions and examples, all nationality examples that named a capital, and the remaining sea, organisation and person proper names. Country names, continents and regions such as `ბალკანეთი` remain as intentional proper names.

Verification:

    npm run build          # rc 0
    npm run validate       # rc 0
    npm run audit:coverage # rc 0; duplicateIds 0, duplicateWordFormSense 0, levelFolderMismatch 0, invalidJson 0
    npm run audit:core     # rc 0; ka 0 missing slots
    npm run audit:content  # rc 0; ka above-level 0, unknown-heavy 0
    node scripts/audit-a1.cjs # rc 0; all Georgian checks 0

No Georgian string now has three or more unknown content words at 40% or more of its content. Residual unknown tokens remain as ordinary coverage gaps, not validation failures.
