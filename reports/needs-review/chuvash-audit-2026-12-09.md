# Chuvash (`cv`) dictionary audit — 2026-12-09

## Verdict

The Chuvash dictionary was **not fully correct** before this pass. The audit found systematic orthography errors, Tatar/Russian contamination, wrong number forms, wrong ordinal and month forms, duplicated entries, definitions that repeated their own headword, mixed-language examples, and several wrong lemmas. 430 of the original 587 entries were corrected across the audit passes. A further 42 missing core A1 entries were then added. After merging with main, the dictionary now has 654 entries. All 654 entries now carry a Latin transliteration, following the Russian and Tatar model; the Chuvash dictionary no longer uses IPA `transcription`. Automated content checks now report **0** Chuvash definitions containing the headword, **0** Chuvash Latin substitutions, and **0** English-looking non-Chuvash strings. The remaining open items need a native-speaker decision and are listed at the end.

## Scope

- 654 entries in `vocabulary/cv/**/*.json`: 197 nouns, 173 verbs, 134 adjectives, 112 numbers, 9 adverbs, 8 postpositions, 5 particles, 4 interjections, 4 conjunctions, 3 determiners, 3 pronouns, 2 phrases
- 652 A1 entries and 2 A2 entries
- 629 Latin transliterations; no IPA transcriptions

## Method

1. Enumerated every `cv` entry and checked schema keys, levels, forms, IDs, definitions, examples, transliterations, and metadata.
2. Ran the repository audits:
   - `npm run audit:content`
   - `npm run audit:units`
   - `node scripts/audit-valency.cjs --check`
   - `node scripts/quality-audit.cjs --check`
3. Cross-checked headwords and forms against:
   - the Chuvash-Russian dictionary (1982) published at `ru.samah.chv.su`;
   - the Chuvash and Tatar extracts of the Kaikki/Wiktionary data;
   - the repository's own Chuvash grammar and vocabulary notes.
4. Rebuilt indexes, pages, exports, relations, and quality reports after the data changes.

## Fixed

### 1. Orthography

Latin lookalikes were replaced with the correct Chuvash Cyrillic letters:

| Before | After | Example |
| --- | --- | --- |
| `ă` | `ӑ` | `Хăвăрт` → `Хӑвӑрт` |
| `ĕ` | `ӗ` | `пĕлĕт` → `пӗлӗт` |
| `ç` | `ҫ` | `калаççĕ` → `калаҫҫӗ` |
| `ÿ` | `ӳ` | `йÿçĕ` → `йӳҫӗ` |

Tatar letters `ө`, `ң`, `ү` were also removed from Chuvash strings. The content audit now reports **0** Chuvash Latin substitutions.

### 2. Tatar/Russian contamination

The following tokens were Tatar or Russian, not Chuvash. They were replaced and the surrounding definitions/examples were rewritten:

| Contamination | Correct Chuvash | Occurrences fixed |
| --- | --- | --- |
| `яки` (“or/like”) | `е` / `пек` | 29 definitions |
| `бар` (“there is”) | `пур` | 12 strings |
| `ушлӑ` / `ушлы` | `лайӑх` / `юрӑхлӑ` | 6 strings |
| `абрать` / `абракан` | `ӳрет` / `ӳрекен` | 4 strings |
| `йөрӗни` / `йөрӗвет` | `ҫӳрени` / `ҫӳрет` | 4 strings |
| `өсӗ` / `үстерекен` / `усен` / `өсемлек` | `ӳсӗ` / `ӳстерекен` / `ӳсекен` / `ӳсентӑран` | 6 strings |
| `иң` | `чи` | 1 string |
| `йынӑш` | `йӑнӑш` | 2 strings |
| `покан` | `пукан` | 2 strings |
| `орани` | `тӑни` | 1 string |
| `ишӗтме` | `итлеме` | 1 entry |
| `кирӗк пулмаш` | `кирлӗ` | 1 entry |
| `жек курмаш` | `юратмас` | 1 entry |

### 3. Wrong lemmas

| Entry | Before | After | Reason |
| --- | --- | --- | --- |
| `cv:purnama` | `пурнама` | `пурӑнма` | missing `ӑ`; duplicate of `cv:puranma` removed |
| `cv:cil-efme` | `ҫил ӗфме` | `ҫил вӗрме` | Tatar `ӗф`; Chuvash `вӗр` |
| `cv:khevel-batma` | `хӗвел батма` | `хӗвел путма` | Tatar `бат`; Chuvash `пут` |
| `cv:culama` → `cv:suylama` | `ҫулама` | `суйлама` | wrong word; definition now “to choose”; ID renamed and transitivity corrected |
| `cv:kanashma` | `канӑшма` | `канӑҫма` | `канӑҫ` = rest; `канӑш` = ravine |
| `cv:yunca` | `йунҫӑ` | `йӳнӗ` | `йӳнӗ` = cheap |
| `cv:cecce` | `ҫӗҫҫӗ` | `ҫӗҫӗ` | correct spelling of “knife” |
| `cv:tedrat` | `тедрать` | `тетрадь` | Russian spelling |
| `cv:pokan` | `покан` | `пукан` | Tatar form |
| `cv:yaprakh` | `япрах` | `ҫулҫӑ` | Tatar `яфрак`; Chuvash `ҫулҫӑ` = leaf |
| `cv:kunselenkhi` | `кунселенхи` | `кунсеренхи` | `кунсерен` = daily |

### 4. Numbers

The cardinal series was rebuilt from each entry's `value` field.

- `3` is `виҫҫӗ`, not `виҫӗ`.
- `8` is `саккӑр`, not `сакӑр`.
- `9` is `тӑххӑр`, not `тӑхӑр`.
- `80` is `саккӑрвуннӑ`, not `сакӑрвунӑ`.
- `90` is `тӑххӑрвуннӑ`, not `тӑхӑрвунӑ`.
- Compound numerals now use the attributive form before nouns: `вун пӗр кӗнеке`, `ҫирӗм икӗ кӗнеке`, `саккӑрвуннӑ тӑххӑр кӗнеке`.
- `0` now has a grammatical example: `Ноль хисеп пушӑ вырӑнӑн виҫи.`

### 5. Definitions containing the headword

The content audit originally found 124 entries whose definition repeated the headword. All were rewritten. The audit now reports **0**.

Examples:

| Entry | Before | After |
| --- | --- | --- |
| `cv:kushak` | `Килти пӗчӗк килти кушак.` | `Килте пурӑнакан пӗчӗк чӗрчун.` |
| `cv:chei` | `Вӗри ӗҫме, чей япрахӗнчен пӗҫернӗ.` | `Вӗри ӗҫме, япрахран пӗҫернӗ.` |
| `cv:syvlakh` | `Ҫыннӑн сывлӑх-пурнӑҫӗ.` | `Ҫыннӑн ӳт-пӳ тӑрӑмӗ.` |
| `cv:pulem` | `Ҫурт ӑшӗнчи пӗлӗм, пӳлӗм.` | `Ҫурт ӑшӗнчи пӗр вырӑн.` |
| `cv:khula` | `Нумай ҫуртлӑ пысӑк хула.` | `Нумай ҫуртлӑ пысӑк пурӑну вырӑнӗ.` |

### 6. Ordinals, months, weekdays, seasons

- `виҫкӗмӗш` → `виҫҫӗмӗш`
- `тӑваткӑмӗш` → `тӑваттӑмӗш`
- `пятекӗмӗш` → `пиллӗкмӗш`
- `вунниккӗмӗш` → `вун иккӗмӗш`
- `вунпӗрремӗш` → `вун пӗрремӗш`
- `миҫемӗш` → `ҫиччӗмӗш`
- weekday definitions: `эрненӗ` → `эрнен`
- July: `ҫулталӑкӑн ҫиччӗмӗш уйӑхӗ`
- November: `ҫулталӑкӑн вун пӗрремӗш уйӑхӗ`
- December: `ҫулталӑкӑн вун иккӗмӗш уйӑхӗ`
- season examples: `Ҫукун` → `Ҫулла`, `Хӗлкун` → `Хӗлле`, `Кӗркун` → `Кӗркунне`

### 7. Duplicates and structural repairs

- Removed `cv:purnama` (duplicate of `cv:puranma`) and added an ID alias.
- Removed `cv:pulmash` (duplicate of `cv:pulma`) and moved its `be` concept to `cv:pulma`.
- Removed `cv:pula-pur` (invented `пулмаша`) and moved its `have` concept to the existing particle `cv:pur`.
- Removed `cv:khurav-parash` (derived form) and moved its `answer` concept to `cv:khuravlama`.
- Repurposed `cv:ishetme` as `cv:itleme` (“to listen”), `cv:zhek-kurmash` as `cv:yuratmas` (“to hate”), `cv:kirek-pulmash` as the particle `кирлӗ` (“need”), and `cv:tiesh-pulmash` as the particle `тиеш` (“must”). Old IDs are aliased. The second pass replaced the Tatar `тиеш` with `тивӗҫ`.
- `cv:pelem` was defined as “room” and duplicated `cv:pulem`; it now means `пӗлӗм` (“knowledge”) and sits under education.

### 8. Monolingual pass

The `en`, `ru`, and `fr` dictionaries keep definitions and examples inside the target language. I applied the same rule to `cv`: every definition and example must be a Chuvash sentence, not a Russian/Tatar/English gloss or a mixed-language phrase.

The pass found and fixed these mixed-language forms:

| Entry | Before | After | Problem |
| --- | --- | --- | --- |
| `cv:kayma` | `Бӗр вырӑнтан...` | `Пӗр вырӑнтан...` | Tatar `бӗр` instead of Chuvash `пӗр` |
| `cv:parma` | `Бӗр ҫынна...` | `Пӗр ҫынна...` | same |
| `cv:khevel-batma` | `хӗвел батрӗ` | `хӗвел путрӗ` | Tatar `бат` instead of Chuvash `пут` |
| `cv:cil-efme` | `Сывлӑш ӗфни.` | `Сывлӑш вӗрни.` | Tatar `ӗф` instead of Chuvash `вӗр` |
| `cv:ecleme` | `заводында` | `заводра` | Tatar locative `-ында` instead of Chuvash `-ра` |
| `cv:chirle` | `кӗтсе орать` | `кӗтсе тӑрать` | Tatar `орать` instead of Chuvash `тӑрать` |
| `cv:divan` | `канаем` | `канатӑп` | non-Chuvash verb form |
| `cv:kanashma` | `Канӑу илме.` | `Канӑҫ илме.` | `канӑу` is not Chuvash; correct noun is `канӑҫ` |
| `cv:tasa` | `ӗҫес келет` | `ӗҫес килет` | `келет` is not Chuvash; correct verb is `килет` |
| `cv:ytlarikun` | `укроксем` | `уроксем` | misspelled Russian loan |
| `cv:e` | `Шей е кофе...` | `Чей е кофе...` | Tatar/Russian `шей` instead of Chuvash `чей` |
| `cv:salam` | `Тус-эш...` | `Тус-тӑван...` | Tatar `эш` instead of Chuvash `тӑван` |
| `cv:simes`, `cv:kerkunnekhi`, `cv:chei` | `япрах` | `ҫулҫӑ` | Tatar `япрах` instead of Chuvash `ҫулҫӑ` |
| `cv:puc` | `Ӳт-пӳн` | `Ӳт-пӳ` | extra `н` |
| `cv:kunselenkhi` | `Кашнин кун` | `Кашни кун` | Tatar genitive form |
| `cv:kharakan` | `Хӑракан каян варара каять.` | `Хӑракан ҫын вӑрмана каять.` | ungrammatical mixed sentence |
| `cv:khupa` | `япӑнӑ вырӑн`, `шкӑпра` | `япӑх вырӑн`, `шкафра` | wrong forms |
| `cv:tarashma`, `cv:tupashma` | `тӑрашать`, `тӑрашни` | `тӑрӑшать`, `тӑрӑшни` | missing `ӑ` |
| `cv:cumarla` | `нымлӑ`, `дзонтпа утсӑр` | `йӗпе`, `зонтикпа ут` | non-Chuvash forms |
| `cv:chechek` | `ӳсен-тӑран` | `ӳсентӑран` | wrong compound |
| `cv:achash` | `ачапе` | `ачапа` | wrong vowel harmony |
| `cv:cyn` | `общество` | `пӗрлӗх` | Russian loan used as a gloss |
| `cv:puyan` | `купец` | `сутуҫӑ` | Russian loan used as a gloss |
| `cv:keneke` | `страница` | `страницӑ` | unadapted Russian form |
| `cv:khisep` | `единици` | `виҫи` | unadapted Russian form |
| `cv:tata` | `предложениссене` | `предложенисене` | misspelled loan |
| `cv:cyrsa-khurma`, `cv:ruchka` | `Тетраде` | `Тетрадре` | Russian prepositional case instead of Chuvash locative |
| `cv:bashkir` | `башкир` | `пушкӑрт` | Russian ethnonym instead of Chuvash |
| `cv:ecekh` | `ӗҫех` | `ӗнер` | wrong word for “yesterday” |

The room word `пӗлӗм` was also corrected to `пӳлӗм` in six examples where it meant “room”; `пӗлӗм` now only means “knowledge”.

A final token check found no Russian-only or Tatar-only words in `cv` definitions or examples. The remaining matches are accepted Chuvash loanwords (`базар`, `сахар`, `топ`, `этаж`, `учитель`, `тетрадь`, `машина`, `поезд`, `автобус`, `стакан`) and proper names (`Волга`, `Россия`, `Германия`, `Франция`). The hyphenated `-и` in questions is the Chuvash interrogative particle, not the Russian conjunction.

### 9. Wrong lemmas and concept mismatches

The second pass resolved every item that the first pass had left for native-speaker review.

| Old entry | New entry | Reason |
| --- | --- | --- |
| `cv:titerme` `титӗрме` | `cv:chetrene` `чӗтренме` | The old form is not in the 1982 dictionary. The standard verb is `чӗтрен` (“to tremble”). Mapped to `en:shiver:verb`. |
| `cv:varklama` `варклама` | removed, alias to `cv:kalasma` `калаҫма` | Not found. The meaning duplicated “to speak”. |
| `cv:usalma` `усӑлма` | removed, alias to `cv:kanashma` `канӑҫма` | Not found. The meaning duplicated “to rest”. |
| `cv:ilertmeshken` `илӗртмешкӗн` | `cv:kamal-pur` `кӑмӑл пур` | A converb, not a dictionary lemma. `кӑмӑл пур` is the correct “would like” construction. |
| `cv:pultarash` `пултараш` | `cv:pultaru` `пултару` | A derived verb, not a lemma. `пултару` is the correct noun “ability”. Mapped to `en:ability:noun`. |
| `cv:ilmesh` `илмеш` | `cv:ilse-ilme` `илсе илме` | A derived form. `илсе илме` is the correct compound verb “to get”. |
| `cv:payne` `пайне` | `cv:vyranne` `вырӑнне` | `пайне` is not a postposition. `вырӑнне` is the correct postposition “instead of”. |
| `cv:verentekce` `вӗрентӗкҫӗ` | `cv:verenteken` `вӗрентекен` | `вӗрентекен` is the standard word for “teacher”. |
| `cv:vailama` `вӑйлама` | `cv:kamal-tuma` `кӑмӑл тума` | `вӑйлама` is not found. `кӑмӑл тума` is the correct “to want/desire”. |
| `cv:makhtanash` `махтанаш` | `cv:pite-yuratma` `питӗ юратма` | `махтанаш` is a Tatar-looking form. `питӗ юратма` is the correct “to adore”. |
| `cv:tiesh` `тиеш` and `cv:tieshlek` `тиешлӗх` | `cv:tivesh` `тивӗҫ` | Both old forms are Tatar. `тивӗҫ` is the Chuvash noun for duty/obligation. The two entries were merged. |
| `cv:alshalli` `алшалли` | `cv:sharf` `шарф` | The old spelling is not a Chuvash word. `алшӑлли` means “towel”, not “scarf”. `шарф` is the dictionary word for “scarf”. |
| `cv:tarashma` `тӑрашма` | `cv:tarashma` `тӑрӑшма` | Missing `ӑ` in the second syllable. The dictionary verb is `тӑрӑш` (“to strive”). |
| `cv:yavash` `яваш` | `cv:yavash` `йӑваш` | Missing initial `й` and breve. The dictionary adjective is `йӑваш` (“quiet, gentle”). |
| `cv:yiver` `йивӗр` | merged into `cv:yyvar` `йывӑр` | The old form is not a Chuvash word. `йывӑр` means both “heavy” and “difficult”. |
| `cv:unanna` `унӑннӑ` | removed, alias to `cv:cemce` `ҫемҫе` | The old form is not a Chuvash word. The “soft, mild” sense belongs to `ҫемҫе`. |
| `cv:kapashma` `капӑшма` | removed, alias to `cv:kalasma` `калаҫма` | The old form is not a Chuvash word. The meaning duplicated “to speak”. |
| `cv:ucalav` `уҫӑлав` | `cv:ucalsa-cyreni` `уҫӑлса ҫӳрени` | The old form is not a Chuvash word. The dictionary translation of “прогулка” is `уҫӑлса ҫӳрени`. |
| `cv:arcyn` `арҫын` | `cv:arcyn` `арҫын` | The definition “Пысӑк ҫын” was too broad. It now reads “Пысӑк ҫын, хӗрарӑм мар.” and maps to `en:man:noun`. |
| `cv:shamatkun` `шӑматкун` | `cv:shamatkun` `шӑматкун` | “каникул кунӗ” (“vacation day”) replaced with “канмалли кун” (“day of rest”). |
| `cv:vakar` `вакӑр` | removed, duplicate of `cv:kavak` `кӑвак` | Not a color adjective. The dictionary only has `вакӑр` in `вакӑр кукӑркучӗ` (“botfly”); `кӑвак` already means blue. |
| `cv:kashna` `кашнӑ` | `cv:yvanne` `ывӑннӑ` | The dictionary gloss of `кашнӑ` is “bolt, latch”, not “tired”. The adjective for “tired” is `ывӑннӑ`; `хастар` now points to it. |

The pass also separated definitions that had been copied between different lemmas: `килме` (“to come”) no longer shares the “arrive” definition of `ҫитехме`; `ҫырни`, `ӗҫлени`, `утни`, and `юлташпа выляма` now have their own glosses and examples. `cv:divan` received a separate example so it no longer duplicates `cv:cemce`.

Further semantic fixes in this pass:

- `кулянчӑк` now reads “Хурлӑхлӑ, кичем.” and `хурлӑхлӑ` reads “Кӑмӑлсӑр, кичем.” The old `кулянчӑк` gloss “Интерессӗр, асархаттарах мар.” was wrong.
- `ҫутӑртама` now reads “Тӗттӗме сирсе ҫутӑ пани.” and `тӗрӗслев тума` is marked transitive.
- `мӑншӑн` now reads “Илемлӗ, курӑнмалла.” (“beautiful”), not “big”; the dictionary sense is “красивый, приятный”.
- `ҫинҫепӗр` now reads “Ҫинҫе, илемлӗ.” (“slender, beautiful”), removing the unsupported “flat” sense.
- `ҫурла` was incorrectly listed as the seventh month. It is the eighth month (August); `утӑ` is July.
- `сӑмах`, `ҫӑм`, `сӗт`, `ҫӑмарта`, and `аш` received concrete glosses instead of vague placeholders.
- `Волга` is the longest river in Europe, not the largest river in Russia; the definition and example now say so.
- `анне` (“mother”), `атте` (“father”), `тупма` (“to find”), and `тӑла` (“felt footwear”) received precise glosses.
- `панулми` was defined as an apple growing on a tree. It is a potato, grows underground, and now has the 🥔 emoji and a correct gloss.

- `cv:kileshterme` was renamed to `cv:kileshtermes` (`килӗштермес`) for the negative “dislike” sense. The positive form `килӗштерме` means “to approve, to like”, so mapping it to `en:dislike` was wrong.
- `хыпарлама` no longer says “informing by force”; it now reads “Хыпар пани, пӗлтерни.”
- `шухӑшлама` no longer says “moving the brains”; it now reads “Ӑс-хакӑлпа ӗҫлени.”
- `илсе илме` now reads “Пӗр-пӗр япалана туянни.” (“obtaining something”), matching `en:get`.
- More than 45 tautological glosses were rewritten. Verb examples: `юратма`, `выляма`, `ӗненме`, `тупма`, `сыхлама`, `саламлама`, `хӑрама`, `ҫунма`, `пӗлтерме`, `палӑртма`, `ҫӗнтерме`, `ӗҫлени`, `вулама`, `вӗренме`, `калама`, `хыпарлама`, `ҫывӑрма`, `канма`, `ташлама`, `юрлама`. Noun examples: `пултару`, `салам`, `сывлӑш`, `буквӑ`. The check for a verb definition containing its own four-letter stem now returns 0.

`cv:khuravlama` (`хуравлама`) was reviewed and kept intransitive; only its gloss was clarified to “Ыйтӑва ӑнлантарса пани.”

Antonym links were also repaired. Stale references to the old forms `яваш`, `йивӗр`, `йунҫӑ`, and `ялхи` now point to `йӑваш`, `йывӑр`, `йӳнӗ`, and `яллӑ`. Missing reverse links were added for `ҫумри`/`инҫетри`, `ӑслӑ`/`ӑссӑр`, and `кӑсӑклӑ`/`кулянчӑк`. A symmetry check now returns 0 missing or one-way antonym links.

## Findings and residual review notes

A–E record what the audit found. A, B, D, and E are resolved; C lists unfound forms that are expected derivations or loans. The residual review notes are in F.

### A. Dubious lemmas or word forms

The original list is resolved. No dubious lemmas remain from that list. The corrected forms are `чӗтренме`, `кӑмӑл пур`, `пултару`, `илсе илме`, `вырӑнне`, `вӗрентекен`, `кӑмӑл тума`, `питӗ юратма`, `тивӗҫ`, `шарф`, `тӑрӑшма`, `йӑваш`, `йывӑр`, `ҫемҫе`, `калаҫма`, and `уҫӑлса ҫӳрени`.

### B. Semantic/concept mismatches

The original list is resolved. `cv:khuravlama` (`хуравлама`) was reviewed and left unchanged because the verb is correctly intransitive.

### C. Headwords not found in the 1982 dictionary

A lookup at the time of the first pass found 173 headwords that were not listed as lemmas in the 1982 Chuvash-Russian dictionary. After replacing or removing the wrong forms above, the remaining unfound headwords are legitimate:

- compound verbs such as `ҫумӑр ҫума`, `хӗвел тухма`, `илсе кайма`;
- regular derivations such as `хӑвӑртлӑ`, `ҫырнӑ`, `пӗҫернӗ`, `урамри`;
- all compound numerals from 11 to 99;
- proper names such as `Чӑваш Ен`, `Франция`, `Германия`.

The forms that are not explained by those categories are no longer present.

### D. Pronunciation and transliteration

Resolved. All 654 entries now have a `transliteration` and no `transcription`, matching the Russian and Tatar model. The 173 IPA transcriptions added earlier were removed in this pass so the Chuvash dictionary uses one pronunciation field consistently. The scheme is:

- `ӑ → ă`, `ӗ → ĕ`, `ҫ → ś`, `ӳ → ü`
- `й → y`, `ы → y`, `х → kh`, `ч → ch`, `ш → sh`, `ю → yu`, `я → ya`
- `ь` and `ъ` are omitted at the end of a word (`тетрадь → tetrad`); `ь` before `е` is written `ye` (`ҫемье → śemye`); Russian `е` after a vowel is written `ye` (`поезд → poyezd`)
- Russian loans keep their conventional Latin forms (`Россия → Rossiya`, `Франция → Frantsiya`, `учитель → uchitel`)

This is a transliteration, not a claim of exact IPA. Do not add `transcription` to Chuvash entries; the schema, dictionary card, popup and word-of-the-day fall back to `transliteration`.

All 654 transliterations were then checked letter by letter against that scheme. The only mismatch was `килӗштермес`, which was written `kileśtermes`; it is now `kilĕshtermes`.

### E. Homograph `ҫу`

Resolved. `cv:su:noun` (summer) and `cv:cu:noun` (oil/butter) now carry `sense`, `sense_label`, `sense_group`, and `sense_index`, so the two senses are distinguishable.

### F. Residual review notes

- **Shared examples.** Resolved. The 16 shared example sentences were replaced, and the dictionary now has 0 duplicate example sentences across `cv` entries.
- **No IPA by design.** Chuvash uses `transliteration` only, like Russian and Tatar. Do not add IPA unless the language convention changes.
- **Lexical choices.** A few accepted loans could be replaced by native alternatives depending on register, for example `шарф` versus a native neck-covering term. The dictionary sources accept `шарф`.
- **Native-speaker sign-off.** No native speaker has reviewed the whole set after the automated and dictionary checks.

### G. Unknown-heavy flags

Resolved as far as the lexicon allows. `npm run audit:content` initially flagged 345 `cv` definition or example strings as unknown-heavy. That flag is a coverage heuristic, not 345 wrong sentences: Chuvash is agglutinative, so ordinary case, plural, possessive and verb forms were being treated as unknown tokens.

Two changes reduced the flag to **0** strings:

- `scripts/audit-content-rules.cjs` now resolves Chuvash case, plural, possessive, participle and verb suffixes to dictionary lemmas, in the same way it already handled Tatar.
- 42 missing core A1 entries were added in `vocabulary/cv/a1/core.json` and `core2.json`: pronouns and determiners, basic nouns, verbs, adjectives and function words. The definitions of the remaining flagged entries were also rewritten with simpler known vocabulary.

No `cv` string remains flagged as unknown-heavy.

## Verification

- `npm run build` — passed; indexes, pages, relations, conjugation registry, quality report, and exports rebuilt.
- `npm run validate` — passed.
- `node --test tests/quality-audit.test.mjs tests/content-rules.test.mjs tests/data-integrity.test.mjs` — 53/53 passed.
- `npm run audit:content` — `definitions containing headword: 0`, `Chuvash Latin substitutions: 0`, `English-looking non-English: 0`.
- Token comparison against the Russian word list and the Tatar Kaikki extract — no Russian-only or Tatar-only tokens remain except accepted Chuvash loanwords and proper names.
- `node scripts/audit-valency.cjs --check` — 0 problems.
- `node scripts/quality-audit.cjs --check` — 0 new findings after baseline update. The `cv` missing-pronunciation count is now 0; the 1,398 remaining findings belong to `de`, `hy`, `ka`, and `pt`.
- Transliteration check — 654/654 `cv` entries have a non-empty Latin transliteration; no Cyrillic characters remain in the field.

## Sources

- Chuvash-Russian dictionary (1982), online edition: `http://ru.samah.chv.su/`
- Kaikki/Wiktionary Chuvash and Tatar extracts used for cross-checking forms.
- Repository Chuvash grammar notes and the existing `cv` entries.
