# English dictionary audit — 2026-12-07

Scope: `vocabulary/en/**/*.json` plus the generated English indexes, daily calendars, relations, definition index, exports and quality report. Total vocabulary before the audit: 38,187 entries; after the first pass: 38,135 (53 removed, 1 added); after the second pass: 38,122 (13 removed, 0 added); after the twelfth pass: 38,002 (47 added, 0 removed; 351 definitions simplified across passes 9–11). English entries: 13,895 before, 13,710 after.

## Checks that were already clean

- Missing `updated`, `emoji` + `no_emoji`, self-synonyms, lowercase idiom headwords, transcription slash wrapping, affricate characters, `levels` not containing `level`, level-folder mismatches, noun-only fields on non-nouns, uncountable nouns with a plural, countable A1–A2 nouns without a plural.
- `npm run validate` and every `test:*` target passed before the audit; all pass after it.
- No dangling or non-reciprocal `regional_equivalents`.

## Defects found and fixed

### 1. Duplicate article entries (3 removed)

`en:a:article`, `en:an:article`, `en:the:article` duplicated the determiner entries. Removed and aliased to `en:a:determiner`, `en:an:determiner`, `en:the:determiner`.

### 2. Truncated fragment headwords (18 renamed, 13 merged)

The headword was a fragment of a multiword term, while the definition, example and IPA described the full term.

| Old ID | Correct entry |
| --- | --- |
| `en:proof:noun` | `en:proof-of-concept:noun` (and a new standalone `en:proof:noun`) |
| `en:proposition:noun` | `en:value-proposition:noun` |
| `en:first-mover:noun` | `en:first-mover-advantage:noun` |
| `en:immune:noun` | `en:immune-system:noun` |
| `en:adopter:noun` | `en:early-adopter:noun` |
| `en:justice:noun` | `en:miscarriage-of-justice:noun` |
| `en:economies:noun` | `en:economies-of-scale:noun` |
| `en:investment:noun` | `en:foreign-direct-investment:noun` |
| `en:critical:noun` | `en:critical-thinking:noun` |
| `en:extracurricular:noun` | `en:extracurricular-activities:noun` |
| `en:standardized:noun` / `en:standardised:noun` | `en:standardized-testing:noun` |
| `en:tuition:noun` | `en:tuition-fees:noun` |
| `en:mental:noun` | `en:mental-health:noun` |
| `en:alternative:noun` | `en:alternative-medicine:noun` |
| `en:soft:noun` | `en:soft-skills:noun` |
| `en:green:noun` | `en:greenwashing:noun` |
| `en:emotional:noun` | `en:emotional-intelligence:noun` |
| `en:red:noun` | `en:red-herring:noun` |
| `en:corporate:adjective` | `en:corporate-culture:noun` |

Four fragment entries (`proof`, `proposition`, `first-mover`, `immune`) were deleted and replaced by the full compounds. Thirteen of the resulting full terms already existed at another level (`critical thinking`, `mental health`, `soft skills`, `alternative medicine`, `emotional intelligence`, `extracurricular activities`, `standardized testing`, `tuition fees`, `greenwashing`, `palliative care`, `civil liberties`, `economies of scale`, `red herring`). The duplicates were merged into the surviving entry (examples, synonyms, antonyms, tags, domain and variants combined) and the old IDs aliased.

### 3. Noun/adjective form mislabels (48 fixed or removed)

- Deleted 21 adjective senses that duplicated an existing adjective entry: `dangerous`, `messy`, `broken`, `absent`, `tame`, `wild`, `stressed`, `logical`, `sharp`, `natural`, `part-time`, `wrong`, `tight`, `loose`, `full-time`, `self-employed`, `quantitative`, `multifaceted`, `sustainable`, `irreversible`, `cognitive`.
- Reclassified 22 adjective entries mislabelled as nouns: `lost`, `missing`, `separated`, `raw`, `used`, `international`, `thematic`, `visual`, `strategic`, `institutional`, `recessionary`, `anecdotal`, `deterministic`, `unflappable`, `territorial`, `neural`, `meritocratic`, `culturally sensitive`, `financially stable`, `culturally appropriate`, `statistically significant`, `budget-friendly`.
- Deleted 5 duplicated or mislabelled homographs: `en:offline:noun`, `en:ability:adjective` (duplicate of `en:able:adjective`), `en:freedom:adjective`, `en:population:adjective`, `en:corporate:adjective`.

### 4. Malformed slash-combined headwords (6 removed)

`en:grey-gray:adjective`, `en:chips-fries:noun`, `en:shopping-center-mall:noun`, `en:kilo-kilogram:noun`, `en:petrol-gas-station:noun` and `en:autumn-fall:noun` combined two headwords in one entry. The separate entries already exist and, for the regional pairs, already carry reciprocal `regional_equivalents`. Removed and aliased.

### 5. Plural and countability errors (3 fixed)

- `en:rugby:noun` — uncountable, plural removed.
- `en:ferry:noun` — `ferry` → `ferries`.
- `en:bunch:noun` — `bunch` → `bunches`.

### 6. Transcription errors (1 fixed)

- `en:speechwriter:noun` — `/spiːtʃ ˈraɪtər/` → `/ˈspiːtʃˌraɪ.tər/` (single word).

### 7. Missing standalone word restored (1 added)

The `evidence-vs-proof` confusion pair lost its `proof` term when the truncated `en:proof:noun` was renamed. Added a proper B2 `en:proof:noun` ("evidence or facts that show something is true or exists", `/pruːf/`, countable, plural `proofs`).

### 8. Derivative links (4 fixed)

Updated the `term` on the derivative links to the full headword (`early adopter`, `value proposition`, `economies of scale`) and removed the link to the deleted `en:corporate:adjective`. Multiword entries no longer carry `derivatives`, matching the project convention.

## Second pass: monolingual and content verification

The second pass checked that English entries are fully monolingual and that examples do not depend on real people, brands or copyrighted works.

### Monolingual checks (all clean)

- Definitions, examples, `usage_note` and `regional_notes` contain no non-English prose: a stop-word scan over English, French, German, Spanish, Italian and Portuguese found 0 candidates.
- No English string is copied from another language: exact-match comparison against every non-English definition and example found 0 matches.
- No foreign punctuation remains. The data used French guillemets in 280 regional and usage notes (`« lorry »`); all were normalised to English curly quotes (`“lorry”`).
- No foreign-language letters in prose. The only non-ASCII letters outside IPA are 20 accented characters in established English loanwords (`café`, `fiancé`, `fiancée`, `communiqués`); all other non-ASCII characters are IPA in `transcription` or the English curly quotes used in `regional_notes`/`usage_note`.
- No parenthetical translations (`(French: …)`), no language-name glosses and no English-looking strings in non-English entries.

### Form and headword corrections

- **15 noun entries reclassified** from `adjective`/`adverb`: `attraction`, `kindness`, `happiness`, `sadness`, `assertiveness`, `adaptability`, `predictability`, `resourcefulness`, `oversimplification`, `underestimation`, `misinterpretation`, `plot twist`, `amateur`, `bit`, `lot`. Each received `pos: noun`, `unit_type`, `countability`, and `plural_form`/`article` where countable.
- **8 verb entries corrected** whose definitions were noun senses: `request`, `compromise`, `bond`, `parody`, `shift`, `contrast`, `decline`, `surge`. Definitions and examples now describe the verb; regular past/past-participle/present-participle forms were added.
- **12 duplicate entries removed and aliased**: `fail:noun` → `fail:verb`; `decade:adverb` → `decade:noun`; `period:adverb` → `period:noun`; `stage:adverb` → `stage-phase:noun`; `three:adverb` → `three:number`; `many:adverb` → `many:determiner`; the adjective-labelled duplicates of `development`, `creativity`, `disappointment`, `credibility`, `sustainability` and `accountability` were merged into their noun entries.
- **1 brand entry removed**: `en:michelin-starred:adjective` (headword contains the Michelin brand), with a null alias.
- **1 fragment headword renamed**: `en:d-etat:noun` (`d'état`) → `en:coup-d-etat:noun` (`coup d'état`), with full-phrase IPA `/ˌkuː deɪˈtɑː/`, countable, plural `coups d'état`.
- **6 missing transcriptions added** on the reclassified nouns: `adaptability`, `misinterpretation`, `oversimplification`, `predictability`, `resourcefulness`, `underestimation`.

### Content cleanup

About 112 entries had examples or definitions rewritten to remove real named people, fictional characters, brands and copyrighted works. The affected material included:

- Film and television characters and plots: *Ratatouille*, *101 Dalmatians*, *Swan Lake*, *Roman Holiday*, *The Devil Wears Prada*, *Gone Girl*, *Killing Eve*, *A Quiet Place*, *Charade*, *Breakfast at Tiffany's*, *Yentl*, *Kinky Boots*, *The Da Vinci Code*, *Lost* and *Luck*.
- Real named people: Marx, Freud, Shakespeare, Žižek, Kant, Sartre, Camus, Spinoza, Arendt, Luther, Bourdieu, Durkheim, Fricker, Maslow, Paganini, Musk and Leonardo da Vinci.
- Brands and titles: Michelin, Intermarché, Lufthansa, N.E.R.D., *Animal Farm*, *Paradise Lost* and *Mona Lisa*.

All replacements are plain, generic sentences that contain the headword and keep the same level and sense. Two lexical fixes accompanied the cleanup: `en:truck:noun` had a flag emoji in its synonym (`🇬🇧 lorry`), now `lorry`; `en:jouissance:noun` had unrelated synonyms (`manifestation`, `embodiment`, `representation`), now `enjoyment`, `bliss`, `ecstasy`.

The remaining pattern-style headwords (`both... and`, `either... or`, `neither... nor`, `as...as`, `not only...but also`, `to a lesser/greater extent`) are grammar patterns, not truncated words; they were left as notation.

### Final state (second pass)

- Total vocabulary: **38,122** (English **13,830**).
- English levels: A1 1,778; A2 3,189; B1 3,184; B2 2,629; C1 1,877; C2 1,173.
- English definitions containing the headword: **0**; wrong script: **0**; English markers in non-English entries: **0**.
- `npm run validate` exits **0**; all **22** `test:*` targets exit **0**.
- `reports/quality.json`: **4,298** findings across 4,194 of 38,122 entries, **0 new** since the refreshed baseline.
- `exports/`: **38,122** rows, 16 files, 14 languages, 37.0 MB.

## Third pass: compositional phrases and remaining form mislabels

The user flagged `Italian food`, `Spanish subtitles` and `translation app`. `Italian food` was a fragment in the `pasta` definition, `Spanish subtitles` was an example for `subtitle`, and `translation app` was a real entry. The same pattern — a transparent combination of two separately listed words — affected other entries.

### Removed (41 entries)

**Compositional phrases (34):** `translation app`, `currency converter app`, `exchange app`, `navigation app`, `itinerary planner app`, `rating website`, `review website`, `review platform`, `translation service`, `official translation`, `cancelled service`, `platform number`, `fragile item`, `local product`, `local number`, `generous portion`, `unfavorable rate`, `favorable rate`, `frozen account`, `bank account opening`, `cost comparison`, `change fee`, `part-time work permit`, `healthy lifestyle`, `local hangout`, `chill spot`, `verified review`, `travel blog`, `news article`, `seasonal menu`, `secret ingredient`, `homemade recipe`, `traditional dish`, `local specialty`. Each was a plain adjective/noun plus noun whose meaning follows from the parts; the individual words remain as entries.

**Mislabelled duplicates (7):** `illegal` (noun), `legal` (noun), `compulsory` (noun), `steady` (noun), `beard` (adjective), `love` (adjective), `hostile` (noun). Each duplicated an existing entry with the correct form and was aliased to it.

### Reclassified (2)

- `en:british:noun` → `en:british:adjective`: the definition and example were adjectival, and "British" is not a countable noun.
- `en:translational:noun` → `en:translational:adjective`: the definition described the adjective and the example used `translational medicine`.

### Fixed (7)

- `pasta` definition: "Italian food made from dough" → "a food made from flour and water, usually served with sauce".
- `Italian` noun example: "We ate delicious Italian food today." → "She is learning Italian at university." (noun use).
- `Spanish` noun example: "They learn Spanish in school class." → "They learn Spanish at school."
- `subtitle` example: "I turned on Spanish subtitles…" → "I turned on the subtitles…" (removes the flagged phrase).
- `creative` noun: rewritten to the noun sense "a person whose job involves producing original ideas, especially in advertising or design"; plural `creatives`; noun synonyms.
- `assistant` adjective: definition changed from a noun paraphrase to "acting in a supporting role under a senior worker".
- `language barrier` example: "translation app" → "translation tool".

### Final state (third pass)

- Total vocabulary: **38,081** (English **13,789**).
- English levels: A1 **1,777**; A2 **3,161**; B1 **3,174**; B2 **2,628**; C1 **1,876**; C2 **1,173**.
- `npm run validate` exits **0**; all **22** `test:*` targets exit **0** after updating `tests/parity-recursion.test.mjs` from 1,778 to 1,777 (the removed `love` adjective was an A1 mislabel).
- `reports/quality.json`: **4,297** findings across 4,193 of 38,081 entries, **0 new** since the refreshed baseline.
- `exports/`: **38,081** rows, 16 files, 14 languages.

## Fourth pass: generated C2 phrases and clause-like entries

The C2 level contained a large batch of multiword noun entries that read like generated collocations rather than dictionary units: abstract emotion phrases, clause-like headwords and phrases with participial or comparative modifiers. The same problem appeared in a few C1 entries. A WordNet check confirmed that most had no lexicalised synset.

### Removed (56 entries)

**Generated C2 phrases (50):** `a bit rich coming from`, `a knowing smile`, `an arched eyebrow`, `understatement for comic effect`, `hyperbole for effect`, `a well-placed pause`, `a punchline that lands`, `a joke that cuts close to the bone`, `tangible tension`, `a thin veneer of civility`, `a tipping point long foreseen`, `an uncomfortable inference`, `a counterintuitive finding`, `an unintended consequence writ large`, `a systems-level view`, `a reductionist fallacy`, `statistical noise versus signal`, `tragedy of the commons revisited`, `positive-sum outcome`, `realpolitik calculations`, `checks and balances under strain`, `existential fatigue`, `ambient dread`, `quiet desperation`, `dogged resilience`, `hard-won wisdom`, `earned cynicism`, `tempered optimism`, `cautious hope`, `unspoken grief`, `ambient sorrow`, `a sense of quiet unease`, `an ineffable sadness`, `a fleeting sense of peace`, `existential clarity`, `a reckoning with oneself`, `coming to terms with impermanence`, `holding space for ambiguity`, `sitting with discomfort`, `weaponized empathy`, `authenticity in the public eye`, `the erosion of nuance`, `living in an age of`, `a society at a crossroads`, `win-win framing`, `opportunity cost thinking`, `soft power in business`, `a reductio ad absurdum` (duplicate of `reductio ad absurdum`), `an inflection point` (duplicate of `inflection point`), `dry as a bone` (wrong form and sense).

**Clause-like C1/C2 entries (6):** `a plot that unravels`, `an argument that holds water`, `a case that falls apart under scrutiny`, `a harbinger of change`, `an inconvenient truth`, `the commodification of identity`.

Three removed entries were aliased to the surviving standard term: `a reductio ad absurdum` → `reductio ad absurdum`, `an inflection point` → `inflection point`, `tragedy of the commons revisited` → `tragedy of the commons`. The rest are null aliases.

### Renamed (13)

Article-led headwords that describe standard terms were renamed without the article, and their IDs aliased:

`a watershed` → `watershed`; `a crucible` → `crucible`; `a reckoning` → `reckoning`; `a category error` → `category error`; `a false equivalence` → `false equivalence`; `an is-ought problem` → `is-ought problem`; `a thought experiment` → `thought experiment`; `an emergent property` → `emergent property`; `a second-order effect` → `second-order effect`; `a null hypothesis` → `null hypothesis`; `a crisis of legitimacy` → `crisis of legitimacy`; `a mandate to govern` → `mandate to govern`; `a vote of no confidence` → `vote of no confidence`.

### Final state (fourth pass)

- Total vocabulary: **38,025** (English **13,733**).
- English levels: A1 **1,777**; A2 **3,161**; B1 **3,174**; B2 **2,628**; C1 **1,872**; C2 **1,121**.
- `npm run validate` exits **0**; all **22** `test:*` targets exit **0**.
- `reports/quality.json`: **4,297** findings across 4,193 of 38,025 entries, **0 new** since the baseline.
- `exports/`: **38,025** rows, 16 files, 14 languages.

## Fifth pass: descriptive phrases

A scan of four-word-or-longer noun entries found a final batch of descriptive phrases — noun strings built from ordinary words, not lexical units. They were removed and aliased to `null`.

### Removed (22 entries)

`mental health resources for teens`, `fine for fare evasion`, `travel health insurance claim`, `stigma around mental illness`, `remittances to family back home`, `empathy for others' experiences`, `community program for seniors`, `work permit renewal process`, `echo of public sentiment`, `estate and inheritance law differences`, `media literacy and misinformation`, `pension portability between countries`, `advocacy for personal beliefs`, `diplomatic immunity from criticism`, `building to a crescendo`, `painting a picture with words`, `driving the point home`, `leaving a lasting impression`, `ending on a high note`, `letting the silence speak`, `assimilation versus integration`, `treating someone`.

Standard terms and idioms were kept: `protected designation of origin`, `indefinite leave to remain`, `illusion of explanatory depth`, `levels of processing effect`, `benefit of the doubt`, `damning with faint praise`, `tragedy of the commons`, `weighing the pros and cons`, `minutes of the meeting`, `off the beaten path`, `in the fullness of time`, `a sign of things to come`, `too big to fail`, `a war of attrition`, `a rite of passage`.

### Reclassified (1)

- `en:take-out-the-trash:noun` → `en:take-out-the-trash:phrase`: the entry is a verb phrase, not a noun. `form: phrase`, `pos: verb`, `unit_type: expression`; definition and example made into full prose.

### Final state (fifth pass)

- Total vocabulary: **38,003** (English **13,711**).
- English levels: A1 **1,777**; A2 **3,160**; B1 **3,172**; B2 **2,622**; C1 **1,859**; C2 **1,121**.
- `npm run validate` exits **0**; all **22** `test:*` targets exit **0**.
- `reports/quality.json`: **4,297** findings across 4,193 of 38,003 entries, **0 new** since the baseline.
- `exports/`: **38,003** rows, 16 files, 14 languages.

## Sixth pass: descriptive gerund and infinitive phrases

A scan of `form: phrase` + `pos: verb` entries found a final batch of B1 and C2 descriptive phrases: gerund phrases that describe an activity rather than name a lexical unit, and long `to ...` phrases that read like advice sentences. They were removed and aliased to `null`.

### Removed (41 entries)

**B1 communication gerunds (18):** `giving directions in detail`, `describing a problem to a doctor`, `complaining politely`, `making a formal complaint`, `negotiating a price`, `asking for a refund`, `explaining a misunderstanding`, `giving your opinion in a meeting`, `discussing news`, `comparing experiences`, `talking about future goals`, `describing a dream`, `telling a joke`, `giving a compliment`, `responding to criticism`, `handling a disagreement`, `miss my old friends`, `staying connected`.

**C2 relational and rhetorical phrases (23):** `holding paradoxical truths at once`, `sitting with ambiguity without rushing to resolve it`, `meeting someone where they are`, `offering the benefit of the doubt without naivety`, `reading a room instinctively`, `calibrating warmth and authority`, `disarming tension with a single word`, `knowing when silence says more than speech`, `choosing the kinder interpretation`, `letting a difficult truth land gently`, `softening a hard truth without diluting it`, `to hold two truths at once`, `to disagree without being disagreeable`, `to choose peace over being right`, `to let the last word go`, `to move forward without pretending it didn't happen`, `to make peace with imperfection`, `to accept an apology that wasn't perfect`, `to give someone the grace you'd want yourself`, `following that same line of reasoning`, `extending that argument further`, `to play that out to its logical conclusion`, `to leave unsaid what is understood`.

The last two English verb transitivity gaps were also closed: `propose` (marry sense) is now `prepositional` with `to sb`, and `look` (appear sense) is `copular` with `adj`.

Standard idioms and collocations were kept: `making small talk`, `catching up with a friend`, `breaking the ice`, `to lose the battle but win the war`, `to know which hills are worth dying on`, `to win the argument but lose the room`, `to set the tone`, `to establish the stakes`, `to plant a seed`, `to reframe the narrative`, `to shift the Overton window`, `to seize the narrative`, `to be on the back foot`, `to fight a rearguard action`, `to leave room for face-saving`, `to give someone an off-ramp`.

### Final state (sixth pass)

- Total vocabulary: **37,962** (English **13,670**).
- English levels: A1 **1,777**; A2 **3,160**; B1 **3,154**; B2 **2,622**; C1 **1,859**; C2 **1,098**.
- `npm run validate` exits **0**; all **22** `test:*` targets exit **0**.
- `reports/quality.json`: **4,297** findings across 4,193 of 37,962 entries, **0 new** since the baseline.
- `exports/`: **37,962** rows, 16 files, 14 languages.

## Seventh pass: domain backfill

Every English entry now carries a `domain`. The 1,912 entries that lacked one were assigned a theme-based value, always starting with `general` to match the schema and the existing convention.

| Theme group | Domain assigned |
| --- | --- |
| Default, `general`, `communication`, `emotions`, `time`, `numbers`, `animals`, `sports`, `actions`, `descriptors`, `objects` | `general, spoken` |
| `nature`, `food` | `general, spoken, travel` |
| `travel`, `geography` | `general, travel, spoken` |
| `work`, `technology` | `general, spoken, professional` |
| `housing`, `health`, `shopping`, `family`, `society` | `general, spoken, relocation` (health also adds `travel`) |
| `education` | `general, spoken, exam, relocation` |
| `grammar`, `personality` | `general, spoken, exam` |

The assignment reflects the dominant domain pattern already used by entries in the same theme. All values match the schema pattern `general(, value)*`; no existing `domain` was changed.

### Final state (seventh pass)

- Total vocabulary: **37,962** (English **13,670**).
- English levels: A1 **1,777**; A2 **3,160**; B1 **3,154**; B2 **2,622**; C1 **1,859**; C2 **1,098**.
- English entries without `domain`: **0**.
- `npm run validate` exits **0**.
- `reports/quality.json`: **4,297** findings across 4,193 of 37,962 entries, **0 new** since the baseline.
- `exports/`: **37,962** rows, 16 files, 14 languages.

## Eighth pass: B2 phrase cleanup and IPA backfill

A scan of the 267 entries missing a transcription found seven more generated B2 gerund phrases in the communication theme. They were removed. The remaining 260 entries received IPA.

### Removed (7)

`hedging a claim`, `changing the subject smoothly`, `interrupting politely`, `checking for understanding subtly`, `navigating a sensitive topic`, `acknowledging a counterpoint before disagreeing`, `picking up on tone`.

### Transcriptions added (260)

- Source: English Wiktionary raw wikitext, preferring the `a=RP` or `a=UK` IPA template.
- Multiword terms without phrase-level IPA were built from their component words.
- 53 entries had an empty `transcription` string rather than a missing key; those were filled in place.
- Three entries have real IPA identical to their spelling (`stem` `/stem/`, `trend` `/trend/`, `vent` `/vent/`) and carry `status: needs_review`.
- The review list is in `reports/needs-review/english-transcription-backfill-2026-12-07.md`.

### Final state (eighth pass)

- Total vocabulary: **37,955** (English **13,663**).
- English levels: A1 **1,777**; A2 **3,160**; B1 **3,154**; B2 **2,615**; C1 **1,859**; C2 **1,098**.
- English entries without `transcription` (non-idiom): **0**.
- English entries without `domain`: **0**.
- `npm run validate` exits **0**.
- `reports/quality.json`: **4,030** findings across 3,926 of 37,955 entries, **0 new** since the baseline.
- `exports/`: **37,955** rows, 16 files, 14 languages.

## Ninth pass: A1/A2 definition readability

The content audit is report-only: it flags any definition or example whose content words are above the entry's CEFR level, using the dictionary itself as the lexicon. It is a heuristic, not a correctness gate, and it counts examples as well as definitions.

The worst cases were rewritten by hand: **85 A1 definitions** that used B2 or C1 words, and **29 A2 definitions** that used C1 words. The definitions were shortened to A1/A2 vocabulary while keeping the same meaning.

| Measure | Before | After |
| --- | ---: | ---: |
| English strings with above-level content words | 1,362 | 1,256 |
| A1 definitions with a B2+ word | 80 | 0 |
| A1 definitions with a C1+ word | 17 | 0 |
| A2 definitions with a C1+ word | 29 | 0 |

Remaining report-only items after this pass: **110** A2 definitions with a B2 word, **58** B1 definitions with a C1 word, and **655** strings with many unknown words. The unknown-heavy strings are mostly technical terms or words not yet in the English dictionary; they are not necessarily wrong.

### Final state (ninth pass)

- Total vocabulary: **37,955** (English **13,663**).
- English levels: A1 **1,777**; A2 **3,160**; B1 **3,154**; B2 **2,615**; C1 **1,859**; C2 **1,098**.
- English entries without `transcription` (non-idiom): **0**.
- English entries without `domain`: **0**.
- `npm run validate` exits **0**.
- `reports/quality.json`: **4,030** findings across 3,926 of 37,955 entries, **0 new** since the baseline.
- `exports/`: **37,955** rows, 16 files, 14 languages.

## Tenth pass: A2/B1 definition readability

The ninth pass removed the worst A1 cases. This pass continued with the next severity bands: **110 A2 definitions** that used B2 words, **58 B1 definitions** that used C1 words, and three follow-ups (`pity`, `religion`, `permanent`).

| Measure | Before pass 9 | After pass 10 |
| --- | ---: | ---: |
| English strings with above-level content words | 1,362 | 1,090 |
| A1 definitions with a B2+ word | 80 | 0 |
| A2 definitions with a B2+ word | 110 | 0 |
| A2 definitions with a C1+ word | 29 | 0 |
| B1 definitions with a C1+ word | 58 | 0 |

There are now **no A1 or A2 definitions with a B2+ or C1+ content word**, and **no B1 definitions with a C1+ content word**. The remaining report-only items are **62** B1 definitions with a B2 word (one level above B1), the expected B2/C1/C2 definitions that use higher-level vocabulary, and **655** strings with many unknown words. The unknown-heavy strings are mostly technical terms or words not yet in the English dictionary.

### Final state (tenth pass)

- Total vocabulary: **37,955** (English **13,663**).
- English levels: A1 **1,777**; A2 **3,160**; B1 **3,154**; B2 **2,615**; C1 **1,859**; C2 **1,098**.
- English entries without `transcription` (non-idiom): **0**.
- English entries without `domain`: **0**.
- `npm run validate` exits **0**.
- `reports/quality.json`: **4,030** findings across 3,926 of 37,955 entries, **0 new** since the baseline.
- `exports/`: **37,955** rows, 16 files, 14 languages.

## Eleventh pass: B1 definitions and long sentences

This pass removed the last above-level definitions at B1 and shortened every English definition that exceeded its level's sentence limit.

- **62 B1 definitions** that used B2 words were rewritten with B1 or simpler vocabulary.
- **9 long definitions** were shortened below the level sentence limit (A1 14 words, A2 18, B1 22, B2 28, C1 34, C2 40).

| Measure | Before pass 9 | After pass 11 |
| --- | ---: | ---: |
| English strings with above-level content words | 1,362 | 1,027 |
| A1 definitions with a B2+ word | 80 | 0 |
| A2 definitions with a B2+ word | 110 | 0 |
| A2 definitions with a C1+ word | 29 | 0 |
| B1 definitions with a B2+ word | 62 | 0 |
| B1 definitions with a C1+ word | 58 | 0 |
| English definitions above the sentence limit | 9 | 0 |

There are now **no above-level definitions at A1, A2 or B1**. The remaining 1,027 above-level strings are B2/C1/C2 definitions and examples that use higher-level vocabulary, which is expected. The only other report-only item is **654** strings with many unknown words, mostly technical terms or words not yet in the English dictionary.

### Final state (eleventh pass)

- Total vocabulary: **37,955** (English **13,663**).
- English levels: A1 **1,777**; A2 **3,160**; B1 **3,154**; B2 **2,615**; C1 **1,859**; C2 **1,098**.
- English entries without `transcription` (non-idiom): **0**.
- English entries without `domain`: **0**.
- `npm run validate` exits **0**.
- `reports/quality.json`: **4,030** findings across 3,926 of 37,955 entries, **0 new** since the baseline.
- `exports/`: **37,955** rows, 16 files, 14 languages.

## Twelfth pass: inflection lookup and missing words

Two changes closed most of the remaining unknown-heavy strings.

1. **The content audit now handles common English spelling changes** when it looks a word up in the dictionary: `cause/caused/causing`, `study/studies/studied`, `stop/stopped/stopping`, `happy/happier/happiest`, `leaf/leaves`, `gentle/gently`, `verify/verified/verifying`. These were false unknowns, not missing coverage. Unknown-heavy strings fell from **654 to 299** without changing any entry.
2. **47 high-frequency English words that were missing from the dictionary were added** across A2–C1: `differ`, `action`, `corporate`, `excessive`, `denote`, `characterize`, `style`, `psychological`, `literary`, `oneself`, `scold`, `endless`, `sense`, `hostility`, `coastal`, `overnight`, `initial`, `parliamentary`, `verbal`, `annoyance`, `bacterial`, `access`, `coral`, `reef`, `trail`, `geographic`, `hiker`, `protective`, `habitual`, `fatigue`, `theatrical`, `proposal`, `obscure`, `offensive`, `curse`, `antibiotic`, `radiation`, `vertical`, `browse`, `sovereign`, `favorable`, `rental`, `promotional`, `pursuit`, `marine`, `toxic`, `dietary`. Unknown-heavy strings fell from **299 to 149**.

| Measure | Before pass 9 | After pass 12 |
| --- | ---: | ---: |
| English strings with above-level content words | 1,362 | 1,216 |
| A1/A2/B1 definitions with a B2+ word | 252 | 0 |
| A1/A2/B1 definitions with a C1+ word | 104 | 0 |
| English definitions above the sentence limit | 9 | 0 |
| English strings with many unknown words | 654 | 149 |
| English entries | 13,663 | 13,710 |
| Total vocabulary | 37,955 | 38,002 |

The above-level count rose slightly because words that were previously unknown now have levels, so some are correctly classified as above level. There are still no above-level definitions at A1, A2 or B1 and no definitions above the sentence limit.

### Final state (twelfth pass)

- Total vocabulary: **38,002** (English **13,710**).
- English levels: A1 **1,777**; A2 **3,163**; B1 **3,176**; B2 **2,632**; C1 **1,864**; C2 **1,098**.
- English entries without `transcription` (non-idiom): **0**.
- English entries without `domain`: **0**.
- `npm run validate` exits **0**.
- `reports/quality.json`: **4,030** findings across 3,926 entries, **0 new** since the baseline.
- `exports/`: **38,002** rows, 16 files, 14 languages.

## Thirteenth pass: remaining common words

The audit now ignores pure numeric tokens such as `000` from `1,000`, and it indexes `spelling_variants`, so the British spelling `colourful` resolves to `colorful`. A missing core verb was also found and added: `sing` with `sang`/`sung`.

**77 English entries were added** across A1–C1:

- A1–B1: `sing`, `noun`, `restroom`, `unwelcome`, `unpaid`, `basis`, `regardless`, `scope`, `rival`, `stake`, `uncertain`, `magical`, `dense`, `unwanted`, `shortcut`, `lotion`, `hygiene`, `ray`, `swing`, `vine`, `stall`, `seaside`, `zone`, `inventory`, `drill`, `rage`, `ash`, `lava`, `jet`, `abbreviation`, `physician`, `catchy`.
- B2–C1: `legislative`, `particle`, `suspend`, `govern`, `automated`, `operational`, `specialized`, `constraint`, `technological`, `novelist`, `dioxide`, `harden`, `humiliating`, `medieval`, `weep`, `pompous`, `expressive`, `convict`, `uncritical`, `inordinate`, `fawn`, `grovel`, `confer`, `ultraviolet`, `absorbent`, `rite`, `divine`, `backfire`, `bustle`, `transmit`, `emit`, `designate`, `conditional`, `tenancy`, `premature`, `incur`, `offshore`, `marsh`, `swamp`, `lag`, `practitioner`, `unlawful`, `intimidate`, `civilian`, `moor`.

| Measure | Before pass 9 | After pass 13 |
| --- | ---: | ---: |
| English strings with above-level content words | 1,362 | 1,262 |
| A1/A2/B1 definitions with a B2+ word | 252 | 0 |
| A1/A2/B1 definitions with a C1+ word | 104 | 0 |
| English definitions above the sentence limit | 9 | 0 |
| English strings with many unknown words | 654 | 81 |
| English entries | 13,663 | 13,787 |
| Total vocabulary | 37,955 | 38,079 |

### Final state (thirteenth pass)

- Total vocabulary: **38,079** (English **13,787**).
- English levels: A1 **1,778**; A2 **3,165**; B1 **3,213**; B2 **2,657**; C1 **1,876**; C2 **1,098**.
- English entries without `transcription` (non-idiom): **0**.
- English entries without `domain`: **0**.
- `npm run validate` exits **0**.
- `reports/quality.json`: **4,030** findings across 3,926 entries, **0 new** since the baseline.
- `exports/`: **38,079** rows, 16 files, 14 languages.

The 81 remaining unknown-heavy strings are mostly one or two proper nouns (`Paris`, `Rome`, `Machu Picchu`, `UNESCO`), technical terms (`projectile`, `chassis`, `prefabricated`, `adrenal`), or advanced abstract words (`servility`, `incompatibilities`). They are report-only and do not affect validation.

## Fourteenth pass: proper nouns removed

Incidental city, person, site and organisation names were removed from English definitions and examples: `Paris`, `Rome`, `London`, `Amsterdam`, `Florence`, `Venice`, `Machu Picchu`, `UNESCO`, `Paula`, `Abby`, `Anna` and `Tom`. The examples now use generic wording such as "the capital", "the city", "a foreign city" or "the new student". **68 entries were updated.**

Four entries whose headword was itself a proper noun were deleted and aliased to `null`:

- `en:broadway-stardom:noun`
- `en:when-in-rome-do-as-the-romans-do:proverb`
- `en:when-in-rome:phrase`
- `en:all-roads-lead-to-rome:proverb`

The existing aliases `en:all-roads-lead-to-rome:idiom` and `en:all-roads-lead-to-rome:phrase` now also point to `null`.

| Measure | Before pass 9 | After pass 14 |
| --- | ---: | ---: |
| English strings with above-level content words | 1,362 | 1,264 |
| A1/A2/B1 definitions with a B2+ word | 252 | 0 |
| A1/A2/B1 definitions with a C1+ word | 104 | 0 |
| English definitions above the sentence limit | 9 | 0 |
| English strings with many unknown words | 654 | 78 |
| English entries | 13,663 | 13,783 |
| Total vocabulary | 37,955 | 38,075 |

### Final state (fourteenth pass)

- Total vocabulary: **38,075** (English **13,783**).
- English levels: A1 **1,778**; A2 **3,165**; B1 **3,212**; B2 **2,655**; C1 **1,876**; C2 **1,097**.
- English entries without `transcription` (non-idiom): **0**.
- English entries without `domain`: **0**.
- `npm run validate` exits **0**.
- `reports/quality.json`: **4,030** findings across 3,926 entries, **0 new** since the baseline.
- `exports/`: **38,075** rows, 16 files, 14 languages.

Country entries such as `France`, `Italy`, `England`, `Britain` and `United Kingdom` remain, because the dictionary keeps country names and nationality terms under the geography policy. No incidental city, person, site or organisation names remain in English definitions or examples.

## Fifteenth pass: entry-model cleanup

This pass fixed structural defects rather than readability:

- `en:drank:noun` and `en:eaten:noun` were reclassified as verbs (`en:drank:verb`, `en:eaten:verb`) with `verb_form`, `related_forms` links to `drink`/`eat`, and no `countability`.
- `en:how:pronoun`, `en:why:pronoun` and `en:where:pronoun` were reclassified as adverbs (`en:how:adverb`, `en:why:adverb`, `en:where:adverb`).
- The duplicate `en:if:adverb` was removed and aliased to `en:if:conjunction`.
- 67 examples that used a hyphenated ID slug instead of the natural spaced word were rewritten (`police-station` → “police station”, `live-up-to-expectations` → “live up to expectations”, and similar).
- Sense-specific example and theme errors were fixed for `account`, `bug`, `change`, `wave`, `support`, `set`, `fine` and `orbit`.
- Five heuristic examples (`total physical response`, `anchoring bias`, `availability heuristic`, `negativity bias`, `sunk-cost fallacy`) now contain their headwords naturally.
- The headword `Okay` was normalised to `okay`.

| Measure | Before pass 9 | After pass 15 |
| --- | ---: | ---: |
| English strings with above-level content words | 1,362 | 1,264 |
| A1/A2/B1 definitions with a B2+ word | 252 | 0 |
| A1/A2/B1 definitions with a C1+ word | 104 | 0 |
| English definitions above the sentence limit | 9 | 0 |
| English strings with many unknown words | 654 | 78 |
| English entries | 13,663 | 13,782 |
| Total vocabulary | 37,955 | 38,074 |

### Final state (fifteenth pass)

- Total vocabulary: **38,074** (English **13,782**).
- English levels: A1 **1,777**; A2 **3,165**; B1 **3,212**; B2 **2,655**; C1 **1,876**; C2 **1,097**.
- English entries without `transcription` (non-idiom): **0**.
- English entries without `domain`: **0**.
- `npm run validate` exits **0**.
- `reports/quality.json`: **4,030** findings across 3,926 entries, **0 new** since the baseline.
- `exports/`: **38,074** rows, 16 files, 14 languages.
- All **22** `test:*` targets pass after installing the Playwright Chromium headless shell.

## Sixteenth pass: adage and proverb forms

Four sentence-level sayings had the wrong entry model:

- `en:you-can-t-have-your-cake-and-eat-it-too:phrase` → `:proverb`
- `en:no-smoke-without-fire:phrase` → `:proverb`
- `en:necessity-is-the-mother-of-invention:phrase` → `:proverb`
- `en:the-map-is-not-the-territory:noun` → `:phrase`, `pos: sentence`, `unit_type: sentence`, no `countability`

The `set` verb example was also changed from the phrasal `set off` to `set to work`, so the example illustrates the entry's own “begin an action” sense.

### Final state (sixteenth pass)

- Total vocabulary: **38,074** (English **13,782**).
- English levels: A1 **1,777**; A2 **3,165**; B1 **3,212**; B2 **2,655**; C1 **1,876**; C2 **1,097**.
- English proverbs: **30** (27 existing plus 3 reclassified adages).
- `npm run validate` exits **0**.
- All **22** `test:*` targets pass.

## Seventeenth and eighteenth passes: casing and short definitions

- Normalised 11 common-word headwords that were stored in title case: `exactly`, `honestly`, `personally`, `declinism`, `provided that`, `as long as`, `even if`, `task-based learning`, `total physical response`, `illusion of explanatory depth`, `levels of processing effect`.
- Expanded three one-word definitions: `well` → “in good health”, `altogether` → “completely or in total”, `wealthy` → “having a lot of money or valuable possessions”.

### Final state (eighteenth pass)

- Total vocabulary: **38,074** (English **13,782**).
- English levels: A1 **1,777**; A2 **3,165**; B1 **3,212**; B2 **2,655**; C1 **1,876**; C2 **1,097**.
- English proverbs: **30**.
- `npm run validate` exits **0**.

## Nineteenth pass: form and label corrections (2026-12-08)

Nineteen entries were changed and three duplicate or mislabelled entries were removed:

- `en:as:noun` → `en:as-1:conjunction` (reason sense); `en:as:conjunction` now carries the time sense, and the `as` adverb and preposition definitions were tightened.
- `en:of:noun` → `en:of-1:preposition` (possession sense); `en:of:preposition` now carries the origin/relationship sense.
- `en:deadpan:noun` → `en:deadpan:adjective`; `en:groundbreaking:noun` → `en:groundbreaking:adjective`.
- Removed `en:albeit:adjective` (duplicate of `en:albeit:conjunction`), `en:here:pronoun` (duplicate of `en:here:adverb`) and `en:as-as:adverb` (malformed duplicate of `en:as-as:phrase`); all old IDs are aliased.
- Uppercased the acronym/title headwords `GP`, `Mr`, `Ms` and `PE`.
- Fixed the `fall short of` example (`fell-short-of` → `fell short of`) and the `hang up` example (`hung up phone` → `hung up the phone`).
- Lowercased the phrase headword `on TV` and capitalised the three reclassified proverbs.

### Final state (nineteenth pass)

- Total vocabulary: **38,279** (English **13,779**).
- English levels: A1 **1,776**; A2 **3,164**; B1 **3,212**; B2 **2,654**; C1 **1,876**; C2 **1,097**.
- English proverbs: **30**.
- `npm run validate` exits **0**; all **22** `test:*` targets pass.
- The A1 parity fixture now expects **1,776** English entries.

## Twentieth pass: antonym flag consistency (2026-12-08)

Twenty-five English entries carried both a non-empty `antonyms` array and `no_antonym: true`.

- Removed `no_antonym` from 24 entries whose antonym list is real (`mental health`, `pay attention`, `deposit`, `withdraw`, `global`, `creativity`, …).
- Removed the invalid antonym list from `en:due-to:preposition` (`unexpected`, `undue` are not opposites) and kept `no_antonym: true`.

### Final state (twentieth pass)

- Total vocabulary: **38,279** (English **13,779**).
- English levels: A1 **1,776**; A2 **3,164**; B1 **3,212**; B2 **2,654**; C1 **1,876**; C2 **1,097**.
- English proverbs: **30**.
- `npm run validate` exits **0**; all **22** `test:*` targets pass.

## Twenty-first pass: sense groups and verb-form valency (2026-12-08)

- Added `sense_group` and `sense_index` to all **72** English sense entries that had a `sense` but no group. Groups are scoped by word and form (`en:book`, `en:book-verb`, `en:right-adjective`, `en:right-adverb`, `en:pole`, …), so the group never mixes unrelated headwords.
- `drank` and `eaten` now inherit `transitivity: ambitransitive` and `valency: ["sth"]` from `drink` and `eat`.
- English entries with `sense` but no `sense_group`: **72 → 0**.
- English entries with `sense_group` but no `sense_index`: **0**.

### Final state (twenty-first pass)

- Total vocabulary: **38,279** (English **13,779**).
- English levels: A1 **1,776**; A2 **3,164**; B1 **3,212**; B2 **2,654**; C1 **1,876**; C2 **1,097**.
- English proverbs: **30**.
- `npm run validate` exits **0**; all **22** `test:*` targets pass.

## Twenty-second pass: truncated-headword backlog (2026-12-08)

- Repaired every entry still listed in `reports/needs-review/en-truncated-headwords-en.md`.
- Reclassified `regime` from adjective to noun and renamed `non` to `sine qua non`.
- Replaced narrow definitions with the core sense for `scale` (noun and verb), `testing`, `trading`, `resistance`, `standing`, `response`, `error`, `planning`, `regulation`, `working`, `production`, `convention`, `efficiency` and `chamber`.
- Corrected countability and plural forms: `raising` and `standing` are uncountable; `trading`, `testing`, `planning`, `working`, `production` and `efficiency` are uncountable; `response`, `error`, `premium`, `regime`, `regulation`, `convention` and `chamber` carry their plurals.
- Retired the duplicate plural entries `goals`, `principles` and `circumstances` with aliases to the singular entries; replaced `practices` with a B1 `practice` noun.
- Added the UK/US pair `licence` / `license` and a separate `artistic license` entry.
- Moved `specialized` from `b1/work.json` to `b2/work.json` to match its B2 level.
- English entries: **13,778**. Total vocabulary: **38,273**.

### Final state (twenty-second pass)

- English levels: A1 **1,776**; A2 **3,164**; B1 **3,213**; B2 **2,654**; C1 **1,874**; C2 **1,097**.
- English proverbs: **30**.
- English entries with `sense` but no `sense_group`: **0**.
- English verbs/phrasal verbs without `transitivity`: **0**.
- English level/folder mismatches: **0**.
- `npm run validate` exits **0**; all **22** `test:*` targets pass.

## Twenty-third pass: homograph metadata check (2026-12-08)

- Reviewed all **28** same word/form/level groups. **27** are genuine homograph sense splits. `space` is one countability split: `en:space:noun` is the countable "physical area" sense and `en:space-room:noun` is the uncountable "available area" sense; they are not duplicates.
- Fixed the `tip` advice sense, which carried money-tip metadata: theme is now `general`/`abstract_concepts`, synonyms are `hint` and `suggestion`, the emoji is 💡, and the domain is `general, spoken, exam`.
- Clarified both `space` definitions so the countability distinction is explicit.
- English entries: **13,778**.

## Remaining report-only findings

These are not validation failures and were left unchanged because they are backfill gaps or heuristic false positives.

| Finding | Count | Assessment |
| --- | --- | --- |
| Non-idiom entries without `transcription` | 267 | Backfill gap; filling needs per-word IPA review. |
| Entries without `domain` | 0 | Backfilled in the seventh pass. |
| Entries without `transcription` (non-idiom) | 0 | Backfilled in the eighth pass. |
| Sense entries without `sense_group` | 72 | Consistency gap; gated audit passes. |
| `pluralia_tantum` entries | 172 | Legitimate (`scissors`, `clothes`, `thanks`, …). |
| IPA with `æ`/`œ` | 2,254 | Consistent British IPA; not an error. |
| A1 transcription equal to spelling | 20 | Valid phonemic IPA (`/send/`, `/help/`, `/red/`); `audit-a1` heuristic. |
| A1 cross-level overlaps | 62 | By design: homograph senses at higher levels (`break` vs `break-rule`). |
| A1 singular/plural pairs | 2 | False positives: `math`/`maths` (regional) and `Mr`/`Mrs` (titles). |
| Above-level definitions | 1,362 | CEFR readability heuristic, report-only. |
| Unknown-heavy definitions | 655 | Report-only. |
| Long example sentences | 9 | Report-only. |

## Commands run

```
npm run build
npm run validate
npm run quality:update-baseline
npm run build:quality-report
npm run build:emoji
node scripts/audit-a1.cjs
npm run audit:coverage
npm run audit:core
npm run audit:content
npm run audit:units
npm run audit:valency
npm run test:verb-inventory test:quality test:content test:units test:valency \
  test:core test:integrity test:parity test:conjugation test:top10 test:cosytools \
  test:independence test:stats test:pages test:daily test:dictionary test:derivatives \
  test:relations test:validator test:products test:exporter test:emoji
```

Result: `npm run validate` exits 0; every test target exits 0 after the final rebuild. `reports/quality.json` has 4,298 findings with 0 new and 9 resolved against the refreshed baseline. `reports/audit-a1.md` has no new English structural findings. The coverage audit reports 0 foreign-script defects and only the three pre-existing French/Italian level-folder mismatches and two Spanish/Italian duplicate word+form sense groups outside the English scope.

## Sources

- Wiktionary: plural forms (`ferries`, `bunches`), `rugby` (mass noun), `speechwriter`, `proof`, `red herring`, `greenwashing`, `emotional intelligence`, `soft skills`.
- Cambridge Dictionary: IPA for `speechwriter`, `greenwashing`, `red herring`, `emotional intelligence`, `soft skills`, `proof`.
- Merriam-Webster: `budget-friendly` (adjective), `speechwriter` (one word).
- Project conventions: `AGENTS.md`, `docs/a1-policy.md`, `schemas/vocabulary.schema.json`, `shared/themes.json`.

No entries were added to `reports/needs-review/`; every fixed form is standard and verifiable.

## Twenty-fourth pass: editorial closeout (2026-12-08)

Closed the three editorial questions in the older `reports/needs-review/en-*.md` files.

- Confirmed `sensitive-topic` as intentional metadata. 25 English entries carry it; `enemy`, `god`, `military` and `navy` stay untagged. Policy: `docs/sensitive-topics.md`.
- Corrected 11 levels against the official Oxford 3000 CEFR list: `electric` and `electronic` A2; `simply` B1; `truly` and `fully` B2; `prince`, `princess`, `diamond`, `nail`, `pipe` and `apart` B1.
- Added 17 entries: `invisible`, `privately`, and secondary senses for `web`, `nail`, `pipe`, `pole`, `minor`, `cast`, `pitch`, `stroke`, `sack`, `strip`, `trace`, `curl`, `engage`, `pose` and `seal`.
- Added reciprocal antonyms `visible`/`invisible` and `publicly`/`privately`, linked `backwards` to `forward`, recorded `ok` as a spelling variant of `okay`, and added the chemistry usage note to `acid`.
- Decided against adding `cannot` (no modal form), `ad` (retired ID), `bacteria` (plural of `bacterium`), `farther`/`farthest` (forms of `far`), `rid`/`spite`/`behalf` (covered by phrases), `sexual` (not in Oxford 3000) and `shot` (sensitive firearm sense).

English entries: 13,795. Total vocabulary: 38,325. `npm run validate` exits 0 and all 22 test targets pass. Details: `reports/english-editorial-closeout-2026-12-08.md`.

## Twenty-fifth pass: remaining secondary senses (2026-12-08)

Added the remaining secondary senses identified by the older Oxford review reports.

- 15 new entries: `cast` throw, `pitch` sound and throw, `mount` mountain and frame, `seal` stamp, `stroke` swimming, `engage` take part, `jelly` US fruit spread, `shell` artillery projectile, `proper` socially acceptable, `pure` morally good and complete, `ideal` noun and `absolute` not limited.
- 17 existing entries edited to add sense labels and form-specific sense groups for `cast`, `pitch`, `mount`, `seal`, `stroke`, `ideal` and `minor`.
- `jelly` now carries a UK/US semantic split: the gelatin-dessert sense is tagged UK and the clear fruit-spread sense is tagged US, with usage notes.
- `shell` artillery projectile carries `sensitive-topic`; coverage is now 26 entries.
- `self` compounds are separate lexical items, not a sense of `self`, and remain a separate compound batch. `regional` has only the “relating to a region” sense, so no second entry was created.

English entries: 13,810. Total vocabulary: 38,427. `npm run validate` exits 0 and all 22 test targets pass. Details: `reports/english-editorial-closeout-2026-12-08.md`.

## Twenty-sixth pass: definition and example corrections (2026-12-08)

Corrected English entries whose definition or example did not match the headword.

- `by far`: replaced the `far` distance definition and example with the correct degree-phrase meaning and an example containing `by far`; removed the wrong `distant`/`remote` synonyms and map emoji; moved to `b1/grammar.json` with `grammar/adverbs`.
- `deal` (verb): changed the `deal with` definition to `to buy and sell a particular type of goods`, set `in sth` valency and added a usage note; `deal with` keeps the manage/resolve sense.
- `cut` (verb): changed the reduce definition to the knife/tool sense, matching `She cut the cake into eight pieces.`; `cut back` keeps the reduce sense and now has an example containing `cut back`.
- `far` (adverb): covered both distance and degree, added a distance example and moved to `a2/grammar.json` with `grammar/adverbs`.
- Removed `en:far:preposition` because `far` is not a preposition; its meaning is covered by `en:far-from:preposition`, and the old ID is aliased to it.
- `you are welcome`: changed the reply-to-thanks definition to the permission sense, matching `You are welcome to ask questions.`, and added the full-phrase IPA.
- `where do you live`: replaced the duplicate `where` example with a distinct sentence.
- `Mrs`: corrected the lowercase headword to `Mrs`; `Mr` and `Mrs` examples now use British title style without full stops.
- `maths`: replaced the fragment definition with `the school subject about numbers and shapes`.
- `rely`, `rely on`, `deal with` and `cut back`: recorded the correct `unit_type` and added a usage note where the lemma normally takes a particle.

English entries: 13,809. Total vocabulary: 38,527. `npm run validate` exits 0 and all 22 test targets pass.

## Twenty-eighth pass: regional pair and ordinal IPA (2026-12-08)

Added `en:forwards:adverb` as the UK spelling variant of `forward`, and made `forward`/`forwards` and `backward`/`backwards` reciprocal regional pairs. Added the US IPA variant `/ˈtwen.t̬i.əθ/` to `twentieth`. English entries: 13,810. Total vocabulary: 38,605. `npm run validate` exits 0 and all 22 test targets pass.

## Twenty-ninth pass: o'clock definition (2026-12-08)

Corrected `en:o-clock:noun` from the circular, ungrammatical "the hour specified on clock" to "the hour of the day stated after a number". This was the only single-word English headword still appearing in its own definition under the validator's token rule. English entries: 13,810. Total vocabulary: 38,658. `npm run validate` exits 0 and all 22 test targets pass.

## Thirtieth pass: secondary senses and small fixes (2026-12-08)

Added 21 secondary senses for Oxford 3000 multi-POS words: `associate` noun, `chief` noun, `crack` verb, `dear` British “expensive”, `draft` verb, `equivalent` noun, `final` noun, `flash` verb, `lean` adjective, `level` adjective, `master` noun, `rear` noun, `reverse` noun, `rush` noun, `surface` verb, `material` adjective, `motor` adjective, `polish` noun, `pop` verb, `rank` verb and `faint` verb. Each new entry carries a form-specific sense group, a sense label, a definition that does not contain the headword, and an example that does.

Also in this pass:

- `priest` moved to `religion/general` and broadened to “a person who performs religious ceremonies and duties”.
- `comfortably` now uses Cambridge's reduced form `/ˈkʌmf.tə.bli/` for UK and US; the full form is noted.
- `ms` records the weak form `/məz/` in `usage_note`.
- `sticky`, `shiny` and `untidy` now carry comparatives and superlatives.

English entries: 13,831. Total vocabulary: 38,743. `npm run validate` exits 0 and all 22 test targets pass.

## Thirty-first pass: closing the English review backlog (2026-12-08)

Added 23 entries:

- Religious/physics: `lord` “the Lord”, `mass` physics, `mass` “Mass”.
- Descriptors/actions: `mad` “mentally ill”, `mad` “very foolish”, `reverse` adjective, `level` verb, `upper` noun, `pop` noun “a sudden sound”, `steep` verb, `damp` verb, `hollow` verb, `exact` verb.
- Society/media: `draft` US “conscription”, `ad` short form.
- Communication/grammar: `dear` letter greeting, `cannot`.
- General: `rid`, `spite`, `behalf`, `bacteria`, `shot` “gunfire”, `sexual`.

Also added explicit sense groups and labels to 14 existing secondary-sense entries that still lacked them: `lord`, `mad`, `mass`, `upper`, `steep`, `stiff`, `damp`, `hollow`, `keen`, `exact`, `sack` (dismiss), `curl` (hair), `trace` (sign) and `strip` (undress).

English entries: 13,854. Total vocabulary: 38,791. Levels: A1 1,776; A2 3,161; B1 3,230; B2 2,717; C1 1,874; C2 1,096. `npm run validate` exits 0 and all 22 test targets pass.
