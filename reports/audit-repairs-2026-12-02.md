# Audit repairs — 2026-12-02

Follow-up to `reports/vocabulary-theme-level-audit-2026-12-02.md`. This file records what was repaired, what was measured, and what cannot be repaired mechanically without inventing data.

## Repaired

### Entries typed `phrase` that are not phrases

255 single-token entries carried `form: phrase`, and 19 uppercase place-name rows were typed `phrase` rather than `noun`. The first number is now 100, the second 0:

- **147 entries retyped** and their ids renamed (`<lang>:<slug>:phrase` → `<lang>:<slug>:<form>`), each with an `id-aliases` record and a repository-wide reference sweep:
  - 62 adverbs (`consequently`, `hence`, `thus`, `simultaneously`; `rarement`; `konechno`, `naprimer`; `φυσικά`, `ξαφνικά`)
  - 41 nouns, of which 13 are multiword place names (`Rio de Janeiro`, `Los Angeles`, `Mexico City`, `Le Caire`, `South Korea`) and 28 are lemmas typed `phrase` (`mediation`, `rebuttal`, `memory`, `childhood`, `event`, `prediction`, `decision-making`, `trade-off`; `bande-annonce`; `киберкуркынычсызлык`, `киберҡурҡынысһыҙлыҡ`, `կիբեռանվտանգություն`)
  - 25 verbs (`dismiss`, `postpone`, `escalate`, `brainstorm`, `confirm`; `dipende`, `farcela`; Georgian, Armenian and Chuvash verb forms)
  - 9 adjectives (`convincing`, `far-fetched`, `clear-cut`, `non-negotiable`, `low-key`)
  - 8 conjunctions (`albeit`, `inasmuch`, `whereupon`; `mais`, `et`, `ou`, `si`, `perché`)
  - 2 determiners (`such`, `other`)
  - by language: en 98, it 8, fr 8, ru 8, hy 5, ka 5, el 5, ba 5, cv 3, tt 2
- **27 duplicate rows deleted**: 18 place names that duplicated a `noun` entry (Spanish `Alemania`, `Madrid`, `Berlín`, `México`, `Canadá`, `Egipto`, `Turquía`, `Portugal`, `Armenia`, `Georgia`, `Lisboa`, `Estambul`, `Ereván`, `Tiflis`, `Kazán`, `Toronto`, `Río de Janeiro`, Portuguese `Rio de Janeiro`), 8 form-duplicates that already existed as a correctly typed entry (`dismiss`, `postpone`, `confirm`, `would`, `memory`, `event`, `fr:et`, and `en:exactly` where the noun copy was an adverb), and `fr:faire la fête` at A0 against the richer A1 entry. Each one has an alias to the surviving id.
- Multiword place names (`Rio de Janeiro`, `Los Angeles`, `Mexico City`, `Le Caire`) are now `form: noun` with `countability: invariable`.
- **13 duplicate lemmas gained a `sense` slug** (`it:raggiungere` → `achieve`, `fr:visiter` → `visit`, `en:mean` → `signify`), so the dictionary shows why the same word appears at two levels.

### Transcriptions

- 61 A0–A1 entries that had no IPA now have it: French 25 (pronouns `il`, `y`, determiners `sa`/`la`/`ta`/`ma`, surviving phrases, three compound nouns), Russian 33 (numbers `ноль`–`сто`, `дом`, `дверь`, `пол`, `шкаф`, `ключ`, the housing compounds), Italian 3 (`scaffale per libri`, `tavolino da salotto`, `posto a sedere`).
- 32 more were filled for the entries renamed above, so a rename did not leave an empty field behind.
- Eight French clitics whose real IPA equals the spelling (`il` `/il/`, `la`, `ma`, `ta`, `sa`, `mal`, `film`) are marked `status: needs_review`, which is the documented escape from the pseudo-transcription heuristic.
- Empty transcriptions overall: 5,109 → 4,998.

## Measured, not repaired

### Theme binning (3,432 idioms in `communication`)

I tried to re-theme idioms from their definitions with a keyword classifier before touching data. It is not usable: on the 904 English idioms it assigned a single theme to 248, and the assignments are visibly wrong — `rule of thumb` → `animals` (matched "fly"), `Cook the books` → `health` (matched "pain"), `Word of advice` → `food` (matched "word"), `Fine-tooth comb` → `travel` (matched "comb" via "car"? no: "detail" no — the cue list misfired). Precision was around half. Writing those 3,432 themes by hand is a linguistic task, not a scripted one, and a wrong theme is worse than `communication`: it tells a learner the idiom belongs to a field it has nothing to do with.

What can be fixed without guessing: the process defect. `scripts/backfill-form-themes.cjs` has `idiom: ['communication', 'general']` in `FORM_DEFAULTS`, which is how thousands of idioms ended up in one bin. Changing that default to `general`/`abstract_concepts` would stop the next import from repeating it, but it also changes behaviour of a maintenance script and should be reviewed with the rest of that file.

### Idiom levels (the quintile quota)

English 149/299/157/150/149, French 157/164/163/160/156, Italian 158/292/157/159/156, Russian 159/160/160/159/152 across A2–C2. A near-perfect split by five is an artefact, not a CEFR judgement, and real idiom knowledge is skewed to B2–C1. Re-levelling 3,400 entries needs a per-idiom decision (transparent → B1, common figurative → B2, opaque or culturally bound → C1/C2). That is the same linguistic pass as the theme problem and was not attempted.

One policy-backed correction is available separately: `docs/a0-a1-policy.md` forbids `idiom` at A0–A1, and the corpus obeys that, but 623 idioms sit at A2 across the four large sets. CEFR lists essentially no idioms at A2. Moving them to B1 would be defensible but changes 623 entries and the level totals, so it needs a decision rather than a script.

### Remaining empty transcriptions (4,998)

By language: it 556, tt 555, ka 542, cv 446, de 437, es 308, hy 286, el 283, br 255, ba 245, ru 242, fr 186, pt 171, en 597. In the four big sets the remainder is almost entirely B2–C2 lemmas and multiword phrases, where IPA must be composed from the parts or looked up. There is no composer in this repository (the French and Iberian composers used in earlier sessions lived in `/tmp` and are gone), so this cannot be done mechanically today.

### 100 single-token `phrase` entries left

83 of them are greetings and answer words (`hello`, `thanks`, `hola`, `gracias`, `danke`, `здравствуйте`, `γεια`, `merci`) in theme `communication`. `docs/a0-a1-policy.md` explicitly allows `phrase` for "fixed greetings and survival expressions" at A0–A1, so they are correct as they are. The rest are borderline items (`d'accord`, `Let's`, `шито-крыто`) where the phrase reading is defensible.

### Spelled-out numerals in Breton, Tatar and Bashkir

Breton has 74 multiword numerals, Tatar 81, Bashkir 81, and they sit at A0–A1. Spanish has 63, Portuguese 72, Russian 72, Greek 72 and Armenian 72, and English/French/Italian/German/Kazakh have 112 single-token numbers each. The multiword forms are exactly what makes `ru` and `el` reach the A0–A1 quantitative parity target against `en`/`fr`/`it` (the policy's parity rule), so deleting them from `br`/`tt`/`ba` alone would make the corpus less consistent, not more. The policy itself says "Numbers 0–20", which suggests the parity block was built on a wider set than the policy describes. This needs a policy decision before any deletion.

## Second pass: duplicate entries and misplaced themes

The first pass removed duplicates by id. A scan by word and definition found a second layer that the id check could not see: the same word entered twice under different `form` values.

- **468 groups / 936 entries** had the same language, word and definition. 452 groups were an idiom and a phrase with the same wording at the same level (`it:dare-una-mano:idiom` next to `it:dare-una-mano:phrase`), which happened when the idiom sets were loaded and the phrase copies were not removed: French 152, Italian 150, Russian 150. The phrase twin was merged into the idiom (1,415 missing fields copied: transcription, examples, collocations) and deleted; each has an alias to the surviving entry.
- **16 English groups** had the same word in two forms where one carried the wrong part of speech: `century` as `adverb`, `opinion` as `verb`, `modern` as `adverb`, `possibility` as both `conjunction` and `adjective`, `try on`/`deposit`/`transfer`/`withdraw` as `noun` with a verb definition, `respect`/`trend`/`critic` as `verb` with a noun definition, `make up` as `noun`, `global` as `noun`, `back down` as `phrase`. 15 were deleted into the correct form, `possibility` was retyped to `noun`. `try on` keeps both an A1 verb and a B1 idiom because the definitions differ.
- **Net effect**: 467 entries removed (37,679 → 37,211). Exact duplicate groups by word and definition: 936 entries → 0.
- **4 entries added** for senses the cleanup exposed as missing: `deposit` (n.), `transfer` (n.), `withdrawal` (n.) and `respect` (v.).
- **7 entries re-themed** because they sat in a theme that contradicted the meaning: the money verbs `deposit`/`transfer`/`withdraw` were filed under `numbers` (now `money`/`banking`), `century` under `general` (now `time`/`time_periods`), `opinion` under `general` (now `communication`), `possibility` under `grammar` (now `general`/`abstract_concepts`), `trend` under `measurement`/`units_scales` (now `society`), and `right now` out of `days_months_seasons`. Each moved to the file named after its theme.
- Merge artefacts fixed: `countability` that came along with a noun twin was removed from verbs, self-links in `derivatives` were dropped, and 2 derivative links to deleted entries were removed. The derivatives test caught that the same cleanup had stripped `plural_form` from 10 Russian and Greek adjectives, where the field is the required gendered/number form; those were restored from the previous revision.

All 11 test suites pass and `npm run validate` reports 0 new findings. Entries: 37,215. Missing transcriptions: 4,906.
