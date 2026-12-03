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

## Third pass: the same expression typed two ways

The second pass matched entries whose definitions were identical. Expressions that had been typed with slightly different wording were still doubled, and some pairs had landed at different levels. Matching by normalized word within a language found the rest.

- **48 pairs where a `phrase` entry shadowed a real part of speech**: 18 were `idiom`+`phrase` (the idiom wins), 30 were `phrase`+`verb`/`noun`/`adverb`/`conjunction`/`preposition` (the grammatical form wins: `next to` keeps `preposition`, `deal with` `verb`, `salle à manger` `noun`, `secondo me` `adverb`). Two keepers had the wrong form themselves and were retyped: `get used to` and `take responsibility` were nouns, now verbs.
- **32 pairs of the same expression at two levels** (`parce que` conjunction A0 beside phrase A2, `sac à dos` noun A1 beside phrase A0, `for example` in three forms at A1/A2/B1). Merged into one entry with the form that matches the expression, keeping the lower level unless the higher one is the defensible one (`by contrast` moved C1 → B2, `give rise to`, `take into account` and `sostenere che` moved down to B1, `beaucoup` A2 → A1). `exceed expectations`, `fall short of` were adjectives and are now verbs; `far` gained the `adverb` entry it lacked instead of keeping a third `phrase` copy.
- **6 spelling-variant duplicates** merged: `nonrenewable`/`non-renewable`, `socioeconomic`/`socio-economic`, `wellbeing`/`well-being`, `hyper-vigilance`/`hypervigilance`, `wifi`/`wi-fi`, and the Russian idiom entered twice as `…-2`.
- **15 sense labels** added where the same word is genuinely two things, so the dictionary shows why both entries exist: Italian `piacere` (greeting / to please), `certo` (of course / certain), Greek `συγγνώμη` (sorry / apology), French `salut` (hi / a greeting), Russian `пока` (bye / while), English `checkout` (shop / hotel), Italian `un'` (feminine elision).

Verification after this pass: duplicate word+definition groups **0**, duplicate word+form+sense groups **0**, and 5 same-word `phrase`+POS groups remain — exactly the intentional homographs above, each carrying a `sense`. Entries 37,215 → 37,129. All 11 test suites and `npm run validate` pass with 0 new findings.

## Fourth pass: examples that belong to another word

An example sentence reused by two entries means at least one of them does not contain its own headword. 58 shared examples covered 116 entries.

- **12 merges of idiom variants**: the same idiom entered with and without an optional complement, or with a typo: `avere carte in regola` → `avere le carte in regola`, `battere i pugno` → `battere i pugni` (typo), `lasciare sul campo` → `lasciare sul campo la vita`, `stendere un velo pietoso su` → `stendere un velo pietoso`, `chiudere le porte in faccia a qualcuno` → `chiudere le porte in faccia`, `sputare rospi contro tutti` → `sputare rospi`, `gettare l'amo per saggiare` → `gettare l'amo`, `volgere lo sguardo al futuro` → `volgere lo sguardo`, `avere la spada di Damocle sulla testa` → `avere la spada di Damocle`. English `judgement` → `judgment` (spelling), `a grey area` → `grey area`, and the A2 `phrase` copy of `make yourself at home` → its B1 idiom.
- **3 non-words deleted**: `across` and `out` had `verb` entries that duplicated the existing A1 prepositions (the definitions were really `get across` and `step out`), and `going` had a `verb` entry whose definition was `keep going`. All three alias to the real entry.
- **1 retype**: `risorgere` was an `idiom` although it is a single verb; it is now `it:risorgere:verb`.
- **16 examples rewritten** so each contains its own headword, among them `carota` (was the rabbit sentence), `cour de récréation`, `équipe`, `работать волонтёром`, `вставать с колен` (was the perfective form), `expat`, `deal` (was the `deal with` sentence), `rely`, `cut`, `set`, `veto` (noun entry had the verb sentence).
- **2 sense labels** separate the two senses of `agency`: `organization` at A2 and `capacity` at C1.
- A derivative term that pointed at the merged `judgment` entry still spelled `judgement`, and the same entry listed that derivative twice; both fixed.

Remaining shared examples: 19 in Chuvash, 1 in Tatar, 1 in Armenian, where rewriting needs a native speaker (logged for review). After the pass: entries 37,129 → 37,114, all 11 suites and `npm run validate` pass.

## Fifth pass: placeholder definitions and stray English

Scanning definitions for English function words in entries whose language is not English, and for Latin-script glosses inside Georgian, Greek and Armenian definitions, found three blocks of import damage.

- **49 Portuguese entries had `Termo para <english word>.` as their definition** — English, tautological, and useless in a Portuguese dictionary. All 49 now carry a real Portuguese definition written for that word (`bolsa` → "Saco pequeno com alças, usado para transportar objetos pessoais.", `frigorífico` → "Eletrodoméstico que mantém os alimentos frios.", `relógio` → "Instrumento que indica as horas."). `porque` was also spelled `porquê` and used as a `pronoun` with the example `Porquê estudas português?`; it is now `porque`, an `adverb`, with `Porque estudas português?`. `como` became an `adverb` for the same reason.
- **108 Georgian, Greek and Armenian definitions ended in an English gloss in parentheses** (`… (grapple with)`, `… (encapsulate)`), the trace of a bilingual import. The native part already defines the word, so the English gloss was removed.
- **3 entries had their definition entirely in English**: Spanish `jardín`, German `Garten`, Portuguese `jardim`. Each now has a definition in its own language.
- **13 single-word entries typed `phrase`** were retyped to their real part of speech: `Delhi` (noun), Italian `c'è` (verb), `se` (conjunction), `infatti` (adverb), French `d'habitude` (adverb), `c'est-à-dire` (conjunction), English `granted` (adverb), `regarding` (preposition), `ergo` (adverb), `vis-à-vis` (preposition), `opposite` (preposition), Portuguese `porque` and `como` (adverbs). The 80 single-word `phrase` entries that remain are greetings, farewells, thanks, yes/no and similar set expressions, where `phrase` is the right label.

Entries stay at 37,114; `npm run validate` reports 0 new findings and all 11 suites pass.

## Sixth pass: register labels glued to definitions, and the place names

Two more blocks of import residue, both visible only by looking at how a definition begins and how an example ends.

- **872 English definitions began with a register label and a colon** — `Formal verb: …`, `Spoken English idiom: …`, `Formal / Literary noun: …`, in 227 distinct variants. That is metadata, not meaning: it now lives in `usage_note` (`Formal register.`, `Spoken, political register.`) and the definition starts with the meaning. The `form` field already carried the part of speech, so `Formal adjective` was saying it twice.
- **5 entries were verbs typed `adjective`** whose definition described a different word: `persuade` (described *persuasive*), `criticize` (*critical*), `avoid` (*evasive*), `praise` (*laudatory*), `lie` (*lying*). The real adjectives already exist, so the five fake entries were deleted and aliased to them. `secret` was a genuine adjective but its definition described *covert*; it now describes `secret`.
- **67 French and German place entries were placeholder rows**: `Terme désignant paris.` with the example `Nous utilisons Paris tous les jours.`, and `Geografischer Ort oder Name: Paris.` Each now has a definition that says what the place is (`Paris est la capitale de la France.`, `Frankfurt`-style rows corrected the same way) and an example that uses it naturally (`Paris me fait rêver.` / `Paris ist eine Reise wert.`). Countries keep their entries — they are normal A1 vocabulary — cities stay because the other languages already carry them with real definitions.

Checked and deliberately not changed: 1,066 Armenian and Chuvash definitions end with `:`. In this dataset `:` is the sentence terminator used by the overwhelming majority of entries in those two languages (656 of 700 Armenian definitions), so it is a convention, not a truncation.

Entries 37,109. `npm run validate` 0 new findings; all 11 suites pass.

## Seventh pass: idioms and expressions in the thin languages

The idiom stock was extremely uneven: Italian 911, English 902, French 800, Russian 789, but Spanish 20, German 15, Portuguese 15, Greek 9, Armenian 8, Georgian 5, Breton 4, and none in Chuvash, Tatar or Bashkir. The common idioms (`break a leg`, `raining cats and dogs`, `once in a blue moon`, `cost an arm and a leg`) already existed in the four large languages, so the work went into the thin ones and into the specific expression the task asked for.

41 entries added, each with a definition in the entry's own language that does not repeat the headword, an example that contains it, the level the expression really belongs to, and a theme with a valid sub-theme:

- Spanish 8: `llover a cántaros` (B1), `de Pascuas a Ramos` (C1), `más vale tarde que nunca` (A2), `matar dos pájaros de un tiro` (B1), `un dolor de cabeza` (B1, labelled to separate it from the literal noun entry), `estar en la luna` (A2), `tirar la casa por la ventana` (B2), `quebrar el hielo` (B2).
- Portuguese 9: `ser um pé no saco` (B2, noted as colloquial Brazilian), `de uvas a peras` (C1), `mais vale tarde do que nunca` (A2), `custar os olhos da cara` (B1), `matar dois coelhos com uma cajadada só` (B2), `acertar na mosca` (B1), `quebrar o gelo` (B2), `ficar a ver navios` (C1), `meter os pés pelas mãos` (B2).
- Greek 8: `μου τρώει το συκώτι` (B2), `βρέχει με το τουλούμι` (C1), `κάλλιο αργά παρά ποτέ` (A2), `με ένα σμπάρο δύο τρυγόνια` (C1), `κοστίζει μια περιουσία` (B2), `έξω από τον χορό πολλά τραγούδια λέω` (C1), `όποιος βιάζεται σκοντάφτει` (B1), `σιγά τα ωά` (B2).
- German 7: `ein Dorn im Auge` (B2), `Hals- und Beinbruch` (B1), `wie aus Eimern` (B1), `alle Jubeljahre` (B2), `besser spät als nie` (A2), `zwei Fliegen mit einer Klappe schlagen` (B1), `ein Heidengeld kosten` (B2).
- Italian 2 (`una spina nel fianco`, `uccidere due piccioni con una fava`), English 1 (`pain in the ass`, marked vulgar), Russian 1 (`заноза в заднице`, marked vulgar), Tatar 1 (`ике куян артыннан куу`), Bashkir 1 (`ике ҡуян артынан ҡыуыу`), Armenian 1 (`Երկու նապաստակի հետևից ընկնողը ոչ մեկին չի հասնի`), Breton 1 (`Gwell eo ur c'had tapet evit div o redek`), Georgian 1 (`სჯობს გვიან, ვიდრე არასდროს`).

Forms were checked before they were written down: the Tatar and Bashkir "chase two hares" units appear in Tatar lesson material and in the Bashkir phraseological dictionary (as synonyms of the same unit); the Armenian proverb appears in Armenian school material; the Breton proverb in a Breton proverb collection (kervarker.org); the Georgian sentence in current Georgian press. Chuvash is the only language left without an entry because no Chuvash form could be verified, and that is recorded in `reports/needs-review/idioms-2026-12-02-cv.md`. The five low-resource transcriptions are broad IPA from the orthography, listed for a speaker in `reports/needs-review/idioms-2026-12-02-transcriptions.md`.

Entries 37,109 → 37,150.

## Eighth pass: a second idiom batch

Another 27 entries, chosen for what a B1–B2 learner actually meets rather than for rarity. Seven of the eight were checked against the existing store first; `echar una mano`, `hacer la vista gorda`, `ser pan comido`, `tomar el pelo`, `die Nase voll haben`, `aus dem Häuschen sein`, `τα κάνω θάλασσα` and `τρώω πόρτα` were already there and were left alone.

- Spanish 4: `hecho polvo` (B2), `no hay mal que por bien no venga` (B2), `en el quinto pino` (B2), `dar la lata` (B2).
- German 6: `auf dem Holzweg sein`, `etwas auf die lange Bank schieben`, `jemandem einen Bären aufbinden`, `die Kirche im Dorf lassen`, `in den sauren Apfel beißen` (B2), `ins Gras beißen` (B2, marked informal).
- Portuguese 7: `dar uma mãozinha` (B1), `fazer vista grossa` (B2), `dar com a língua nos dentes` (B2), `fazer das tripas coração` (C1), `estar com a corda no pescoço` (C1), `chorar sobre o leite derramado` (B2), `custar um rim` (B2, informal Brazilian).
- Greek 6: `βάζω πλάτη` (C1), `χάνω τα αυγά και τα καλάθια` (C1), `κοιμάμαι τον ύπνο του δικαίου` (B2), `δεν παίζεται` (B2), `τον ήπια` (B2, colloquial), `σιγά τον πολυέλαιο` (B2).
- Georgian 2 (`ასჯერ გაზომე და ერთხელ გაჭერი`, `ამღვრეულ წყალში თევზს ადვილად იჭერენ`, both from a published list of 30 common Georgian proverbs), Breton 1 (`Gwelloc'h eo plegañ evit terriñ`, from a Breton proverb collection), Bashkir 1 (`Бер ҡул менән төйөн бәйләнмәй`, from the Bashkir proverbs wikibook).

The Georgian `en el quinto pino` row first landed in a `city` theme, which exists in `shared/themes.json` but not in `schemas/themes.json`; validation caught it and it now sits under `travel/places_destinations`. The same trap applies to `money`: it has no `general` sub-theme, only `banking`, `finance`, `payments` and `legal-english`.

Entries 37,150 → 37,177. The four new low-resource transcriptions were added to `reports/needs-review/idioms-2026-12-02-transcriptions.md`.

## Ninth pass: third idiom batch

28 more entries, again checked against the store first. Six candidates already existed (`quedarse de piedra`, `die Katze im Sack kaufen`, `das ist nicht mein Bier`, `pagar o pato`, `κάνω τα στραβά μάτια`) and were left alone.

- Spanish 7: `no dar abasto` (B2), `pasarlo bomba` (B1), `estar como una cabra` (B2), `salirse con la suya` (B2), `tener la mosca detrás de la oreja` (C1), `irse de la lengua` (B2), `a duras penas` (B2).
- German 6: `etwas unter den Tisch kehren`, `die Flinte ins Korn werfen`, `jemandem auf den Schlips treten`, `etwas durch die Blume sagen`, `jemandem einen Korb geben`, `den Vogel abschießen` (all B2).
- Portuguese 6: `dar o braço a torcer` (C1), `estar entre a espada e a parede` (C1), `puxar a brasa à sua sardinha` (C1), `ir por água abaixo` (B2), `ter a faca e o queijo na mão` (C1), `fazer orelhas moucas` (C1).
- Greek 6: `βάζω νερό στο κρασί μου` (C1), `τα λέω έξω από τα δόντια` (C1), `είναι άλλου παπά ευαγγέλιο` (C1), `έχω το πάνω χέρι` (B2), `βάζω την ουρά στα σκέλια` (C1), `βάζω το χέρι μου στη φωτιά` (C1).
- Tatar 2: `баш вату` (B2), `чебеннән фил ясау` (B2), both from the Tatar phraseology list cited earlier. Bashkir 1: `Бер ҡаҙыҡҡа ике ат бәйләнмәй` (B2), from the Bashkir proverbs wikibook.

The empty-ID failure came back for the six Greek rows (a slug built from a Greek headword is empty). Rather than fix it silently a third time, the rule is now written into `AGENTS.md` together with the two theme traps, so the next pass starts from it.

Entries 37,177 → 37,205.

## Tenth pass: fourth idiom batch

28 entries. Three candidates already existed (`ser uña y carne`, `den Faden verlieren`, `estar com a pulga atrás da orelha`, `δεν βλέπω την ώρα`) and were skipped.

- Spanish 8: `no pegar ojo` (B1), `hacer el agosto` (B2), `ponerse manos a la obra` (B1), `hacer la pelota` (B2), `costar un riñón` (B2), `quedarse en blanco` (B2), `irse de las manos` (C1), `dar un plantón` (B2).
- German 6: `die Rechnung ohne den Wirt machen` (C1), `im gleichen Boot sitzen`, `Öl ins Feuer gießen`, `auf großem Fuß leben`, `die Katze aus dem Sack lassen` (B2), `jemandem einen Strich durch die Rechnung machen` (C1).
- Portuguese 6: `de mãos atadas` (C1), `dar água na boca` (B1), `ficar de cabelos em pé` (C1), `não ver a hora` (B2), `pôr lenha na fogueira` (C1), `quem não arrisca não petisca` (B2).
- Greek 5: `μου τρέχουν τα σάλια` (B2), `ρίχνω λάδι στη φωτιά` (C1), `με το σταγονόμετρο` (C1), `χάνω τον ύπνο μου` (B2), `την πάτησα` (B2, colloquial).
- Armenian 2: `գլուխը սապնել` (B2) and `գլխին նստել` (C1), both used as examples in the Armenian Wikipedia article on `դարձվածք` with their meanings given there (`խաբել`, `մեկի վրա իշխել`). Breton 1: `Gwell eo kenderc'hel eget difelc'hel`, from the kervarker proverb collection.

Armenian now has idioms beyond the single proverb added in the first pass. The empty-Greek-ID problem recurred a fourth time and was fixed the same way; `AGENTS.md` already carries the rule, and the next batch must pass the transliterated id explicitly instead of deriving it from the headword.

Entries 37,205 → 37,233.

## Eleventh pass: reading back what the earlier passes wrote

This pass added only 8 entries and spent the rest of its effort reading the existing idiom sets line by line. That found more than adding entries would have.

**Duplicates inside the thin-language sets.** `hecho polvo` duplicated `estar hecho polvo` (B1). Portuguese had three: `dar uma mãozinha` duplicated `dar uma mão` (A2), `estar com a corda no pescoço` duplicated `estar com a corda ao pescoço`, and `ter a faca e o queijo na mão` duplicated `estar com a faca e o queijo na mão`. All four were mine, from the second and fourth batches. Merged into the older entry, aliases recorded.

**Duplicates the earlier passes missed because the words differ.** Comparing definitions rather than headwords turned up 14 more pairs where one entry is the same idiom plus an object or a context phrase: `it:toccare-con-mano-la-realtà` beside `it:toccare-con-mano`, `ru:положить на обе лопатки соперника` beside `ru:положить на обе лопатки`, `en:keep-something-at-bay` beside `en:keep-at-bay`, and so on. Merged with aliases, keeping the shorter base form.

**Spelling and inflection variants.** `fr:tirer les verres du nez` (verres, "glasses") beside the correct `tirer les vers du nez` (vers, "worms"); `fr:mettre la clef sous la porte` beside `mettre la clé sous la porte`; `fr:se regarder en chien de faïence` beside the plural form; `fr:dormir sur les deux oreilles` beside `dormir sur ses deux oreilles`; `en:Behind the 8-ball` beside `Behind the eight ball`; `ru:пуд соли съесть за годы службы` beside the base form. The `clé` entry absorbed the better definition and the B2 level of the `clef` entry.

**One entry was not an idiom at all.** `it:prendere-la-strada` ("to take the road") carried the definition of `prendere la strada di non ritorno` ("to take the road of no return") and an example that contradicted it. Removed with a null alias rather than kept with a wrong gloss.

**English headword case.** 890 of 901 English idioms are capitalised and 11 were not; one of those 11 was mine, from a misguided "fix" in this same session. All 11 now follow the file convention.

**The daily calendar is the trap in all of this.** `npm run build:daily` with its default window only rewrites recent months, so removed ids stayed referenced in 2026-09…2028-04 and validation failed with `entry no longer exists`. Running it over a wider window fixed that but created 400 new month files that had never existed; those were deleted. The correct command is the one now in `AGENTS.md`: rebuild over exactly the months that already exist.

New entries, 8: `es:hacer pellas` (B1), `es:poner los pelos de punta` (B2), `pt:fazer uma vaquinha` (B2), `pt:dar um jeito` (B1), `de:jemandem die Leviten lesen` (C1), `de:auf den Keks gehen` (B1), `el:μου τη δίνει` (B1), `el:τα βρίσκω σκούρα` (B2). Each was checked against every existing headword in its language by token overlap before being written.

Entries 37,233 → 37,212 (29 duplicates merged or removed, 8 added).

## Twelfth pass: definitions that restate their own headword

The rule is that a definition must not contain the unit it defines, and 5,150 entries broke it — one in seven of the whole dataset. The dominant shape was a circular lead-in: `Ambicioso es quien quiere lograr grandes metas.`, `Die Lösung ist die Antwort auf ein Problem.`, `A field is an area of study or work.`, `Релевантность — это важность чего-либо в данном контексте.`

Fixed in three stages, each verified by re-scanning:

1. **Strip the circular lead-in** (`word + copula`), keeping the predicate: `Ambicioso es quien quiere lograr grandes metas.` → `Quien quiere lograr grandes metas.` 3,677 entries.
2. **Widen the pattern** to hyphenated reflexives (`candidatar-se é …`), a comma after the copula (`Verantwortungsvoll ist, wer …`), and more linking verbs (`heißt`, `σημαίνει`, `signifie`, `means`). 335 entries.
3. **Function words and verbs** (`Con indica …`, `Und verbindet …`, `Preferire una cosa a un'altra`). 62 entries.

That left 1,076 entries where the word sat inside the predicate instead of at its head, and those cannot be stripped mechanically without leaving a broken sentence. They were rewritten one by one, in the entry's own language and at its level:

- Spanish 20, Portuguese 7, Italian 29, French 35, Russian 17, English 118, German 75, Greek 73.
- 39 place names whose definition was a placeholder (`Франция - башҡорт телендәге һүҙ.` "France is a word in Bashkir"; `Γεωγραφική τοποθεσία ή πόλη με το όνομα …`) now say what the place is and, for countries, its capital.
- 13 leftovers where the word hid inside a compound (`am Leben sein` for `leben`, `ασήμι` for `ασημί`, `en que ocurre` for `en`).

Two things this exposed that are worth keeping:

- **Accent and compound traps.** `ασημί` and `ασήμι` are different words but the same after accent stripping; `left` hides inside `left-hand`; `всё` and `все` collapse to one form. A substring test misses these; a token test catches them.
- **The circular shape is a template, not a one-off.** The same "X is Y" pattern appears in all fourteen languages, which means it came from one import, not from fourteen authors.

Remaining: 427 entries still contain their headword. 413 of them are in the six low-resource languages (`cv` 139, `br` 104, `ba` 46, `tt` 44, `ka` 41, `hy` 39), where the definitions are short native-language paraphrases (`Күҙ менән күреү` "to see with the eyes" for `күреү` "to see"). Rewriting those by pattern would invent language, so they are listed with ids in `reports/needs-review/definitions-containing-headword-2026-12-02.md` for a native reviewer. The other 14 are now fixed.

On the CEFR side, a sample of A0–A1 entries shows the definitions are short and concrete (`things that people and animals eat`, `απουσία πολέμου και ταραχής`, `Светло-красный цвет`), which is what those levels need; the entries that were not level-appropriate were the circular ones, because a circular definition tells a beginner nothing.

## Thirteenth pass: make the rule enforceable

The repair in the twelfth pass was a one-off sweep. Nothing stopped the same shape from returning, and the quality audit only caught a definition that consisted of *nothing but* the headword (`definition-equals-word`), not one that contained it inside a sentence.

So `scripts/quality-audit.cjs` now has a `definition-contains-word` rule. It compares tokens, not substrings, after accent folding and hyphen splitting, which is what the earlier passes needed: `portare` inside `trasportare` is a false alarm, `left` inside `left-hand` is not, and `ασημί`/`ασήμι` or `всё`/`все` collapse into each other only once accents are removed. The rule runs as part of `npm run validate`; the 333 known violations are recorded in `reports/quality-baseline.json`, so any new one fails the build.

Two other things turned up while checking the data against the schema's own rules:

- **1,072 definitions ended in a colon instead of a full stop** — 656 Armenian and 416 Chuvash. The definitions were complete; only the final punctuation was wrong, so this was a mechanical fix (`:` → `։` for Armenian, `:` → `.` for Chuvash).
- **Examples that seem to miss the headword are almost always morphology.** A scan flagged 3,626, but sampling shows the example uses an inflected or mutated form (`ponerse las botas` → `nos pusimos las botas`, `kenstag` → `ar genstag`, `den Nagel auf den Kopf treffen` → `getroffen`). No systemic example problem, so nothing was changed there.

80 more definitions rewritten by hand in the two languages where I could do it without guessing: 39 Armenian and 41 Georgian, all verbs, adjectives and function words (`զգալ`, `ստանալ`, `დაწყება`, `მართვა`).

Remaining: 333, all in `cv` (139), `br` (104), `ba` (46) and `tt` (44), listed by id in `reports/needs-review/definitions-containing-headword-2026-12-02.md`.

## Fourteenth pass: what the dictionaries are missing, not just what they say wrongly

Everything so far asked whether existing entries were correct. The original question was whether the dictionaries are *complete*, and the repository already has a tool for that: `scripts/audit-core-vocabulary.cjs` checks 84 beginner meanings (greetings, family, body, food, house, weather, size, core verbs) against each language. It covered 8 of 14 languages.

Extending it to Georgian and Armenian took two things: surface forms for the 84 slots, and an honest distinction between a hole and a spelling I guessed wrong. The first run reported 24 missing in Georgian and 23 in Armenian. Probing each one against the actual word lists showed that five were my fault, not the dictionary's: Georgian already has `ნდომა` (want), `ნახვა`/`დანახვა` (see) and `მოსმენა` (hear), and Armenian has `պապ`, `տատ`, `մահճակալ` and `սառը`. Those became accepted forms in the slot table.

The rest were real holes — beginner vocabulary simply absent:

- **Georgian, 21:** `დიახ` yes, `არა` no, `ყოველთვის` always, `არასდროს` never, `ვაჟიშვილი` son, `ქალიშვილი` daughter, `ბიჭი` boy, `გოგო` girl, `ხორცი` meat, `ბოსტნეული` vegetable, `ხილი` fruit, `სამზარეულო` kitchen, `აბაზანა` bathroom, `კარი` door, `ფანჯარა` window, `თვითმფრინავი` plane, `პლაჟი` beach, `მთა` mountain, `თოვლი` snow, `ქარი` wind, `დახურვა` close.
- **Armenian, 19:** `այո` yes, `միշտ` always, `երբեք` never, `որդի` son, `դուստր` daughter, `տղա` boy, `աղջիկ` girl, `միս` meat, `միրգ` fruit, `բանջարեղեն` vegetable, `խոհանոց` kitchen, `լոգարան` bathroom, `դուռ` door, `պատուհան` window, `ինքնաթիռ` plane, `լողափ` beach, `լեռ` mountain, `ձյուն` snow, `քամի` wind.

That a language with 910 entries was missing *yes*, *no*, *door* and *window* is the useful finding: volume says nothing about coverage, which is exactly why the slot audit exists. All 40 entries are A1, with IPA, a definition that does not contain the headword, an example that does, and countability plus plural form where the schema demands them (`მთა`/`მთები`, `դուռ`/`դռներ`). `hy:mis` carries `status: needs_review` because its real IPA `/mis/` is indistinguishable from its slug.

Both languages now pass the core audit with no missing slots. The remaining four — `cv`, `br`, `ba`, `tt` — need native forms for the 84 slots before the audit can say anything about them; inventing those forms would produce a false report, which is worse than an absent one.
