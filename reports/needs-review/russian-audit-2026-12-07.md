# Russian (`ru`) dictionary audit — 2026-12-07

## Scope and method

- Scope: every file under `vocabulary/ru/`, including the nested `housing/` tree.
- Inventory: 141 JSON files, 3,526 entries at audit start; 3,265 after the duplicate and idiom-extension cleanup.
- Checks: JSON/schema validity, required fields, IDs, duplicate headwords, theme/sub-theme assignment, gender, number, animacy, countability, verb aspect, transitivity/valency, POS/form agreement, transliteration format, definition/example quality, references, aliases, and coverage of beginner vocabulary.
- Sources for linguistic judgements: Russian Wiktionary (`ru-IPA`), Rosenthal/Golub grammar reference, Zaliznyak morphological dictionary, and standard explanatory dictionaries (Ozhegov/Shvedova, Ushakov, Bolshoy tolkovyy slovar). Where a form is doubtful it is flagged here, not silently changed.

## Verdict

**Structurally complete, with no entries left in the review queue.** The dictionary passes `npm run validate` and every Russian entry has now been reviewed at least once. A source-based stylistic review of the most specialised C2 legal and philosophical terms was completed in batch 42 (19 entries changed), so no entry remains flagged `status: needs_review`. The audit found these systemic problems at the start:

- 0 of 3,265 entries remain marked `status: needs_review`; all entries have been reviewed at least once.
- Several high-volume files assign every entry to one sub-theme that does not describe the entries (for example 139 actions in `daily_routines`, 103 descriptors in `physical_appearance`, 58 work terms in `professions_jobs`).
- 321 verbs had no aspect at all; 85 more used lexical labels (`action`, `stative`, `both`) instead of `perfective`/`imperfective`. **Fixed: all 427 verbs now use `imperfective`, `perfective` or `biaspectual`.**
- 64 nouns had no gender; all 21 pluralia tantum used a singular gender instead of `plural`. **Fixed for 60 nouns and all 21 pluralia tantum; three indeclinable Latin legal phrases keep no gender.**
- 200 entries had no usable pronunciation; 790 used a non-IPA or non-standard format. **All 3,523 entries at migration now use `transliteration` only; `transcription` has been removed from the Russian dictionary. After the duplicate cleanup, the coverage additions and the idiom-extension consolidation the current count is 3,265.**
- 284 idiom pairs are prefix extensions of another idiom, and several same-word duplicates remain.
- Basic beginner words are missing, including `страх`, `бояться`, `нужно`, `можно`, `нельзя`, `умереть`, `напиток`, `вкус`, `солёный`, `кислый`.
- Many definitions describe a different word or a much narrower sense.

The detailed findings below describe the state at audit start. The cleanup progress table records what has since been fixed.

## Cleanup progress (2026-12-07)

Forty-two batches have been applied after the audit. `npm run build` and `npm run validate` pass.

| Batch | Entries changed | What changed |
| --- | ---: | --- |
| Monolingual and noun-number batch | 29 | Fixed 3 Latin `C` typos in examples; corrected `прогресс` → `прогрессы` and `возраст` → `возрасты`; set `gender: "plural"` on 21 pluralia tantum; corrected `countability` and removed redundant `plural_form` on `ботинки`, `каникулы`, `отходы`. |
| Semantic definition batch | 21 | Rewrote the definitions/examples for `отрицать`, `превосходить`, `инкапсулировать`, `воплощать`, `опосредовать`, `риск`, `преданность`, `справедливость`, `коварный`, `всеобъемлющий`, `несостоятельный`, `приём пищи`, `дверь`, `окно`, `освобождение`, `утечка данных`, `назначать цену`, `взимать плату`, `фактор`, `параметр`, `работать волонтёром`; re-themed `риск`, `приём пищи`, `освобождение`, `назначать цену`, `взимать плату`. |
| POS/form batch | 11 | `но`, `и`, `или`, `если` → `conjunction`; `пока` (conjunction sense) → `ru:poka:conjunction`; removed duplicate `хотя:preposition` (alias to `khotya:conjunction`); `должен` → adjective with `должна`/`должно`/`должны`; `блондин` → noun; removed duplicate `стоит:adjective` (alias to `stoit:verb`); removed duplicate `поздравляю:verb` (alias to `pozdravlyat:verb`) and re-themed `поздравлять` to `communication/courtesy` with `aspect: "imperfective"`. |
| Monolingual metadata batch | 31 | Translated 20 `usage_note` values and 11 remaining `sense_label` values into Russian. |
| Noun gender/number batch | 60 | Filled gender for 60 nouns, corrected `countability` and `plural_form` (for example `изменения климата`, `углеродные следы`, `симптомы`, `процентные ставки`); removed `plural_form` from uncountable and proper-name nouns. The three Latin legal phrases keep no gender because gender is not applicable to those indeclinable phrases. |
| Verb aspect batch | 403 | Filled or corrected `aspect` on every Russian verb. The final distribution is 335 imperfective, 70 perfective and 22 biaspectual; no `action`, `stative` or `both` labels remain. |
| Transcription/transliteration batch | 791 | Moved 783 idiom transliterations and the `шито-крыто` transliteration from `transcription` to `transliteration`; wrapped six bare noun IPA strings in brackets; added IPA `[ˈʂɨtə ˈkrɨtə]` for `шито-крыто`. |
| Russian dictionary UI labels | `shared/dictionary-ui.js` | Added Russian labels for all 39 themes used in the Russian data, all 60 sub-themes, the six domains, and the 13 form values. Localized the form filter, theme/sub-theme chips, card field labels (`Формы`, `Синонимы`, `Антонимы`, gender/number forms), buttons (`Прослушать`, `Слушать`, `Добавить в мой список`, `Показать подробности`) and the word-of-the-day/list headings. Canonical data keys (`theme`, `sub_theme`, `form`, `domain`, `pos`, `aspect`, `gender`, `countability`, `transitivity`, `status`) remain English because the schema, validator and cross-repository consumers use them as machine keys; the Russian labels are applied at display time. |
| Transliteration batch | 200 | Added a Latin transliteration to every Russian entry that had neither `transcription` nor `transliteration`. The dictionary UI was given a transliteration fallback, so `борщ` shows `borshch`. |
| Transliteration-only migration | 2,583 | Removed `transcription` from every Russian entry (2,583 values) and added transliterations to the 2,423 entries that still lacked one. All 3,523 entries now have `transliteration` only. Seven legacy transliteration typos were corrected (`prochitaitie` → `prochitaite`, `rabotaitie` → `rabotaite`, `mnoitor` → `monitor`, `ehat` → `ekhat`, `ponjali` → `ponyali`, `prjamougolnik` → `pryamougolnik`, `kofeinaia` → `kofeinaya`). `schemas/vocabulary.schema.json` accepts transliteration for non-Latin languages; `quality-audit`, coverage audit, dictionary UI, word popup, stats, exports and daily rebuild were updated. |
| Duplicate and headword consolidation | 3,523 → 3,505 | Merged the `ё`-spelling pairs `дешевый/дешёвый`, `кошелек/кошелёк`, `серьезный/серьёзный`; removed exact idiom duplicate `играть с огнем`; merged `скорая помощь` idiom into the noun; removed the correct-spelling duplicate of `попасть впросак`; consolidated the `на лопатках` and `как бельмо на глазу` families; merged `зависеть от` into `зависеть`; consolidated `держать в узде`; removed malformed `мотать на уса` / `намотать на усы` / `мотать на усы правила`; corrected dangling-preposition verbs `бороться`, `присматривать`, `подавать заявление`; renamed IDs `trantit` → `tratit`, `snimat-den-gi` → `snimat-dengi`, `mnoitor` → `monitor`; fixed the definition/example typos in `джинсы`, `повар`, `ноутбук для работы`, `искажать`, `подтверждать правоту`, `вдохновение`, `присущий` and four punctuation cases. |
| Coverage additions | +21 (3,505 → 3,526) | Added `нужно`, `надо`, `можно`, `нельзя`, `напиток`, `страх`, `бояться` at A1; `умереть`, `вкус`, `солёный`, `кислый`, `гнев`, `стыд`, `гордость`, `зависть`, `ревность`, `вина`, `грусть`, `скука`, `интерес` at A2; `печаль` at B1. Definitions, examples, gender, countability, plural forms, aspect, valency and transliteration were supplied for every entry. |
| Grammar taxonomy | 40 | Moved Russian adverbs to `grammar/adverbs`, temporal/purpose/absence prepositions to `grammar/general`, clause phrases to `grammar/conjunctions_connectors`, and `долженствовать` to `grammar/auxiliaries_modals`. |
| Communication taxonomy | 50 | Re-theme the A2 `greetings` block: technology and devices to `technology/*`, social network to `internet/web_social_media`, time phrases to `time/*`, money terms to `money/*`, conversational formulas to `communication/*`, and the stray nouns to `food`, `leisure`, `animals`, `work`, `health`, `emotions` and `society`. |
| Health taxonomy | 36 | Split A2 health into `illness_symptoms`, `medical_care`, `conditions`, `fitness_hygiene` and the remaining `body_parts`. |
| Descriptor taxonomy | 115 | Split A2 descriptors into `quality_condition`, `personality_traits`, `physical_appearance`, `general`, plus `time`, `shapes`, `objects`, `actions`, `communication`, `emotions`, `health`, `housing`, `money` and `work` where the word was not a descriptor. |
| A2 emotions and nature taxonomy | 50 | Split emotions into positive, negative and general; moved personality adjectives to `descriptors/personality_traits`, `смешной` to `quality_condition`, and nature into `environment`, `weather`, `geography/landscape_features` and `nature`. |
| A2 work, shopping and travel taxonomy | 140 | Split work into `professions_jobs`, `office_business`, `general` and `business/general`; shopping into `shopping/general`, `money/banking` and `money/payments`; travel into `transit_booking`, `general`, `vehicles_transportation`, `places_destinations` and `navigation/asking_giving_directions`. |
| A1 actions taxonomy | 139 | Split the single `actions/daily_routines` block into `physical_movement`, `physical_actions`, `mental_cognition`, `social_interaction`, `general` and a smaller true `daily_routines` group, plus `emotions`, `leisure`, `sports`, `travel`, `housing` and `health` where appropriate. |
| A1 housing taxonomy | 74 | Split the A1 housing file into appliances, furniture, home fixtures, rooms/spaces, building types, chores and daily life; moved kitchenware, personal items and the computer to their proper themes. |
| A2 housing taxonomy | 105 | Split A2 housing by level into appliances, furniture, home fixtures, rooms/spaces, building types, chores and daily life; moved rent terms to `money/*`, neighbourhood terms to `geography/general`, and the kindergarten and children's meeting to `education` and `society`. |
| B1/B2 housing taxonomy | 62 | Split the advanced housing files into building types, home fixtures, daily life and chores; moved transport, rental-payment and neighbourhood terms to `travel/transit_booking`, `money/payments` and `society/community`. |
| Country definitions | 31 | Replaced the shared regional templates with definitions that name each country’s capital, so every definition identifies its own entry rather than a group. |
| Content cleanup | 7 | Fixed four spelling/grammar typos (`Скромый` → `Скромный`, `хтрость` → `хитрость`, `находить` → `находиться`, `Слишкой` → `Слишком`) and converted `в форме`, `на мели`, `с лишним весом` from pseudo-adjectives to phrases; renamed their IDs to `:phrase` and added aliases. |
| Shared-text cleanup | 5 | Gave `в центре внимания` and `быть в центре внимания` distinct definitions; gave `на широкую ногу` and `оставаться у разбитого корыта` distinct examples; rewrote `стеклянный материал` so it no longer repeats the definition of `стекло`. |
| Idiom prefix consolidation | −261 (3,526 → 3,265) | Removed artificial context extensions such as `бабушка надвое сказала о результате`, `заткнуть за пояс конкурента`, `кот наплакал сбережений` and `сидеть на шее у родителей`; every removed ID is aliased to its base idiom. |
| Idiom themes | 363 | Re-themed idioms by meaning into `actions`, `work`, `emotions`, `money`, `time`, `descriptors`, `society`, `education`, `politics`, `health`, `family`, `measurement`, `law`, `nature`, `food`, `housing` and `communication` sub-themes. Only 144 remain in `communication/general`. |
| Example and definition cleanup | 10 | Fixed the contradictory example `ужасный прекрасный день`, the typo `быстра растут`, `затокнула`, the unnatural `играть на гитаре песни` and the stray fable sentence for `коза`; separated the definitions of `ужасный`/`отвратительный` and `улучшать`/`улучшать навыки`; gave `успех` its own example. |
| A1 review | 158 | Reviewed every A1 entry flagged `needs_review`, fixed the definition and example of `мерить`, added `no_emoji`/`no_antonym` where the review status had been bypassing those required fields, and removed the review status. |
| A2 non-idiom review | 268 | Reviewed every A2 noun, verb, adjective, adverb and phrase flagged `needs_review`; fixed 24 awkward or circular definitions/examples; added `no_emoji`/`no_antonym` where the status had bypassed required fields; removed the review status. |
| B1–C2 non-idiom review | 276 | Reviewed every B1, B2, C1 and C2 noun, verb, adjective, adverb and phrase flagged `needs_review`; fixed 26 awkward or circular definitions/examples; corrected countability and plural forms for 27 abstract or countable nouns; added required `no_emoji`/`no_antonym` metadata; removed the review status. |
| Idiom review | 506 | Reviewed every remaining idiom; verified every example contains the headword, no duplicate definitions or examples remain, and all definitions/examples pass formatting checks; added required `no_emoji`/`no_antonym` metadata; removed the review status. |
| A2 actions taxonomy | 147 | Re-themed the A2 action file by meaning instead of leaving 124 entries in `actions/daily_routines`: mental cognition, communication, money, health, education, travel, housing, food, leisure, work, family and society. Fixed 23 definitions/examples in the same file. |
| Definition and example punctuation | 434 definitions, 3 examples | Capitalised the first letter and added terminal punctuation where missing, and collapsed repeated spaces, so every Russian definition and example now reads as a complete sentence. |
| Nationality definitions | 54 | Replaced the shared `Человек из ...` definition used by masculine and feminine demonyms with gender-specific `Мужчина из ...` / `Женщина из ...` definitions. |
| Countable plurals | 5 | Added the missing plural forms `судьи`, `дипломаты`, `экономисты`, `аудиторы`, `консультанты`. |
| ID and emoji hygiene | 8 IDs, 2 entries, 4 examples | Renamed eight malformed IDs (`opisypat`, `uvol-nyat-sya`, `umen-shat`, `osushchestvit-v`, `ehat-na-avtobuse`, `temperatura-w`, `professional-nyi`, `obshchitel-nyi`) and aliased the old IDs; removed contradictory `emoji` values from two `no_emoji` entries; fixed four examples that did not contain the headword. |
| Nature and geography themes | 14 | Moved stars, sky, fire, air, stone, sea, river, mountain, forest, tree, flower, grass, land and America from `general/miscellaneous` or `geography/general` to `nature/*`, `weather/precipitation_sky` or `geography/landscape_features` / `countries_regions`. |
| Education, society and philosophy themes | 51 | Moved A2 university terms to `education/*`; B2 social, political, legal and health terms to `society/*`, `politics/*`, `law/*`, `health/*` or `work/general`; C2 theory terms to `philosophy/*` or `society/culture`. |
| Abstract and emotional vocabulary distribution | 131 | Distributed every remaining `general/miscellaneous` entry into its real topic: time, religion, animals, weather, grammar, numbers, emotions, personality, family, society, health, food, objects, geography, science, philosophy, communication, education, work, leisure, sports, politics, business, law, housing, arts, nature, travel and shapes. No Russian entry remains in `general/miscellaneous`. |
| Adjective forms and comparison | 313 | Populated `feminine`, `neuter` and `plural_form` for every Russian adjective; added `short_forms` for 261; filled analytic `comparative` and `superlative` for 307; documented the 52 adjectives that have no short form by grammar in `reports/needs-review/russian-adjective-forms-2026-12-07.md`. |
| C2 legal and philosophical review | 19 | Reviewed the 28 C2 `law/*` and `philosophy/*` entries plus two related philosophical descriptors. Corrected definitions, examples and synonyms for the Latin legal maxims, `феноменология`, `диалектический`, `герменевтика`, `ноумен`, `эвристика`, `проактивный принцип`, `принцип предосторожности`, `либеральный нейтралитет`, `жуиссанс`, `апофазис`, `паралепсис`, `лиминальное пространство`, `хиазм`, `шибболет`, `тавтологичный` and `редуктивный`; details and sources in `reports/needs-review/russian-c2-law-philosophy-2026-12-07.md`. |

Net result: 3,265 Russian entries, 0 review flags, 0 entries in `general/miscellaneous`, complete adjective long forms for all 313 adjectives, 261 short-form sets and 307 analytic comparative/superlative pairs, a completed C2 legal and philosophical stylistic review, consistent definition/example punctuation, and no A2 action file dominated by a single misapplied sub-theme (18 duplicate or malformed entries removed, 261 artificial idiom prefix extensions removed, 16 IDs renamed, 21 coverage entries added), with aliases added for every removed or renamed ID. `npm run validate` passes, including `check:units`, `check:valency`, `check:relations`, `check:conjugation`, `check:definition-index` and `check:pages`.

## 1. Inventory

### Entries by level

| Level | Entries |
| --- | ---: |
| A1 | 993 |
| A2 | 1,263 |
| B1 | 366 |
| B2 | 269 |
| C1 | 86 |
| C2 | 288 |
| **Total** | **3,265** |

### Entries by form

| Form | Entries |
| --- | ---: |
| noun | 1,517 |
| idiom | 511 |
| verb | 428 |
| adjective | 313 |
| phrase | 237 |
| number | 112 |
| adverb | 67 |
| pronoun | 30 |
| interjection | 19 |
| preposition | 13 |
| proverb | 10 |
| conjunction | 7 |
| particle | 1 |
| particle | 1 |

### Metadata health

| Item | Count |
| --- | ---: |
| `status: needs_review` | 1,469 |
| missing `domain` | 1,062 |
| `updated` before 2026-01-01 | 0 |
| `levels` present | 1,715 |
| `levels` different from `[level]` | 55 |
| `level` not contained in `levels` | 2 |
| `secondary_themes` present | 0 |

No Russian entry now carries an `updated` date before 2026-01-01.

The two inconsistent level arrays are:

- `ru:s-drugoy-storony:adverb` — `level: B1`, `levels: ["A2"]`.
- `ru:tem-ne-menee:adverb` — `level: B2`, `levels: ["A2"]`.

## 2. What is correct

These checks pass and should not be disturbed during cleanup:

- Every entry has `id`, `word`, `language`, `form`; IDs are unique; all IDs match the required pattern.
- All theme and sub-theme values are accepted by `schemas/themes.json`.
- All `gender` values are in the allowed enum; no article-like `plural_form` values.
- `animacy` is present on every noun; `pos` and `unit_type` are present where the unit-model rules require them.
- `transitivity` is present on every Russian verb; `npm run check:valency` reports 0 invalid patterns and 0 transitivity conflicts.
- `sense_label`, `sense_group`, `sense_index` are consistent; no missing sense labels.
- `number_type` is present on numbers; `register` is present on idioms, proverbs, interjections and formulas.
- All `antonyms`, `synonyms`, `derivatives`, `regional_equivalents`, `translation_of` and `concept` references resolve.
- The 31 country entries are correctly placed in `geography/nationalities_languages`, use the correct gender/article and flag, and have capital-city examples. `США` and `Нидерланды` are correctly plural. No city entries remain.
- Homonym splits that look like duplicates are correct sense splits: `рыба` (animal/food), `курица` (bird/meat), `перец` (spice/vegetable), `мир` (world/peace), `неуловимый` (elusive/incomprehensible).
- Body-part plurals are correct: `глаза`, `уши`, `плечи`, `зубы`, `пальцы`, `волосы`, `сердца`, etc.
- The A1 core audit (`npm run audit:core -- --check`) reports 0 missing slots for Russian. Note that this audit covers only 84 closed/near-closed beginner meanings and does not include emotions, modals or taste words, so it does not catch the gaps in section 7.
- `npm run validate` passes end to end.

## 3. Critical: definitions that describe the wrong word

These are not style issues. The definition gives a different meaning, a much narrower meaning, or a different part of speech. Each needs a rewrite from an authoritative dictionary.

| Entry | Current definition | Problem |
| --- | --- | --- |
| `ru:otritsat:verb` (отрицать) | «Делать недействительным или сводить к нулю.» | That is “annul/nullify”, not “deny”. |
| `ru:prevoskhodit:verb` (превосходить) | «Выходить за пределы или рамки чего-либо; трансцендировать.» | That is “transcend”, not “surpass”. |
| `ru:inkapsulirovat:verb` (инкапсулировать) | «Кратко выражать основные черты чего-либо.» | That is “summarize”, not “encapsulate”. |
| `ru:voploshchat:verb` (воплощать) | «Представлять или иллюстрировать что-то абстрактное на конкретном примере.» | That is “illustrate”, not “embody/realize”. |
| `ru:oposredovat:verb` (опосредовать) | «Вмешиваться, чтобы примирить стороны или служить связующим звеном.» | That is “reconcile”, not “mediate” in the philosophical sense. |
| `ru:risk:noun` (риск) | «Готовность к смелым поступкам вопреки страху.» | Risk is exposure to danger/loss, not readiness for bold action. |
| `ru:predannost:noun` (преданность) | «Сохранение светлой памяти о прошлых чувствах.» | That is “preserving a memory”, not “devotion/loyalty”. |
| `ru:spravedlivost:noun` (справедливость) | «Честное обращение и качество бытия справедливым.» | Circular and vague; does not define justice/fairness. |
| `ru:kovarnyy:adjective` (коварный) | «Постепенно развивающийся вредным образом.» | That is “insidious”, not “cunning/treacherous”. |
| `ru:vseobemlyushchiy:adjective` (всеобъемлющий) | «Присутствующий повсюду; широко распространенный.» | That is “ubiquitous”, not “comprehensive”. |
| `ru:nesostoyatelnyy:adjective` (несостоятельный) | «Не способный быть сохраненным или защищенным.» | That is “indefensible”, not “untenable/bankrupt”. |
| `ru:priyom-pishchi:noun` (приём пищи) | «Время, когда человек ест.» | That is “mealtime”, not the act/intake of food. |
| `ru:dver:noun` (дверь) | «Проём для входа в комнату.» | That is an opening; a door is the movable panel. |
| `ru:okno:noun` (окно) | «Проём в стене для света.» | That is an opening; a window is the glazed frame. |
| `ru:rabotat-volonterom:verb` (работать волонтёром) | «Предлагать сделать что-то без оплаты.» | Volunteering is doing work, not offering to do it. |
| `ru:osvobozhdenie:noun` (освобождение) | «обретение независимости от тяжелых прошлого опыта» | Narrow and ungrammatical; liberation/release is the core sense. |
| `ru:utechka-dannykh:noun` (утечка данных) | «инцидент безопасности, привлекший к несанкционированному доступу…» | Grammar: “приведший”, not “привлекший к”. |
| `ru:naznachat-tsenu:verb` (назначать цену) | «Просить сумму денег за услугу.» | Same definition as `взимать плату`; “set a price” is different. |
| `ru:vzimat-platu:verb` (взимать плату) | «Просить сумму денег за услугу.» | “Charge a fee” is not “set a price”. |
| `ru:faktor:noun` (фактор) | «элемент, который влияет на результат» | Also used for `параметр`; a parameter is not a factor. |
| `ru:parametr:noun` (параметр) | «элемент, который влияет на результат» | A parameter is a measurable variable, not any influencing element. |
| `ru:steklyannyi-material:noun` (стеклянный материал) | «прозрачный твердый материал» | Same definition as `стекло`; the phrase is not a separate lexical unit. |

Country definitions were also shared regional templates. Batch 23 replaced them: each of the 31 country entries now names its capital (`Польша` — Варшава, `Швеция` — Стокгольм, `Финляндия` — Хельсинки, `США` — Вашингтон, and so on). This satisfies the rule that a definition must identify that word rather than a whole group.

## 4. Critical: bulk theme/sub-theme misassignment

`npm run validate` only checks that a sub-theme name exists, not that it fits the entry. These files assign one sub-theme to a whole mixed batch.

| File | Entries | Assigned sub-theme | Reality |
| --- | ---: | --- | --- |
| `vocabulary/ru/a1/actions.json` | 139 | `actions/daily_routines` | **Resolved in batch 19:** split into five action sub-themes plus emotions, leisure, sports, travel, housing and health. Originally included general actions (`говорить`, `знать`, `видеть`, `работать`, `покупать`) that are not daily routines. |
| `vocabulary/ru/a2/communication.json` | 373 | `communication/general` (321), `communication/greetings` (52) | **Resolved in batch 14:** the 50-entry `greetings` block was redistributed. Originally it contained `интернет`, `пароль`, `счёт`, `художник`, `морс`, `кинотеатр`, `кошелёк`, `тигр`, `ипотека`, `кредит`, `бюджет`, `витамин`, etc. Only about 15 of 52 are greetings or fixed conversational phrases. |
| `vocabulary/ru/a2/health.json` | 37 | `health/body_parts` | **Resolved in batch 15:** split into symptoms, medical care, conditions and fitness. Originally mostly medical care, symptoms, fitness and insurance (`приём`, `тошнота`, `слабость`, `озноб`, `диагноз`, `спортзал`, `тренировка`, `клиника`, `полис`, `стресс`, `диета`). Only `кровь`, `слеза` and `головная боль` are body-related. |
| `vocabulary/ru/a2/descriptors.json` | 120 | `descriptors/physical_appearance` (103) | **Resolved in batch 16:** only five appearance entries remain. Originally mostly general qualities, personality, time adjectives and verbs (`интересный`, `скучный`, `опасный`, `свободный`, `обычный`, `будущий`, `случаться`, `строить`, `спорить`). Only `блондин`, `атлетичный`, `в форме`, `с лишним весом`, `похожий` are appearance. |
| `vocabulary/ru/a2/grammar.json` | 18 | `grammar/pronouns` (17) | **Resolved in batch 13:** adverbs, conjunctions and phrases now use their own sub-themes. Originally contains adverbs (`раньше`, `долго`, `срочно`, `наконец`, `поэтому`, `скоро`), conjunctions (`но`, `и`, `или`, `если`, `хотя`, `пока`) and phrases. |
| `vocabulary/ru/a2/emotions.json` | 26 | `emotions/positive_feelings` (24) | **Resolved in batch 17:** negative feelings and personality adjectives now use their own sub-themes. Originally contains negative and personality adjectives (`злой`, `испуганный`, `обеспокоенный`, `нервный`, `грубый`, `ревнивый`, `стыдящийся`, `ленивый`). |
| `vocabulary/ru/a2/nature.json` | 24 | `nature/plants_trees` | **Resolved in batch 17:** moved to `environment`, `weather`, `geography/landscape_features` and four true `plants_trees` entries. Originally mostly ecology, landscape, weather and natural phenomena, not plants or trees. |
| `vocabulary/ru/a2/work.json` | 58 | `work/professions_jobs` | **Resolved in batch 18:** split into professions, office/business process, general work, company/partner and expenses. Originally about 23 professions; the rest are office terms (`обязанности`, `график`, `отчёт`, `запрос`, `совещание`, `повестка дня`, `командировка`, `переговоры`, `зарплата`, `контракт`, `резюме`, `проект`, `дедлайн`, `карьера`). |
| `vocabulary/ru/a2/shopping.json` | 45 | `shopping/money_currency` (33) | **Resolved in batch 18:** split into `shopping/general`, `money/banking`, `money/payments` and three currency nouns. Originally only about half are money/currency; the rest are shopping (`упаковка`, `качество`, `ассортимент`, `брак`, `администратор`, `размер`, `распродажа`, `кассир`, `тележка`, `примерять`, `клиент`, `торговый центр`, `пекарня`, `супермаркет`). |
| `vocabulary/ru/a2/travel.json` | 37 | `travel/vehicles_transportation` (25) | **Resolved in batch 18:** moved procedures to `transit_booking`, city directions to `navigation/asking_giving_directions`, and vehicles to `vehicles_transportation`. Originally mostly travel documents, procedures and tourism (`паспорт`, `путешествие`, `маршрут`, `возвращение`, `пассажир`, `прибытие`, `чемодан`, `бронирование`, `багаж`, `граница`, `турист`, `гид`, `таможня`, `виза`). Only `платформа`, `рейс`, `пересадка` are transport. |
| `vocabulary/ru/a1/grammar.json` | 61 | `grammar/conjunctions_connectors` (23) | **Resolved in batch 13:** the 22 adverbs moved to `grammar/adverbs`; non-spatial prepositions moved to `grammar/general`. Originally 22 of the 23 are adverbs (`немного`, `рано`, `поздно`, `обычно`, `очень`, `тоже`, `всегда`, `никогда`, `часто`, `иногда`, `здесь`, `там`, `уже`, `ещё`, `больше`, `меньше`, `достаточно`, `вместе`, `потом`, `много`). Only `потому что` is a connector. |

Russian UI labels were also added for every theme and sub-theme now used by the Russian data, including `internet`, `shapes`, `banking`, `body_substances`, `communication_tech`, `devices_hardware`, `drinks`, `frequency_duration`, `geometric_shapes`, `illness_symptoms`, `mental_cognition`, `office_business`, `payments`, `personality_traits`, `physical_actions`, `physical_movement`, `places_destinations`, `social_interaction`, `time_periods`, `web_social_media`, `environment/pollution`, `weather/temperature_climate`, `geography/landscape_features`, `travel/transit_booking`, `leisure/entertainment_arts` and `leisure/games_hobbies`.

Nested `housing/` was also mixed. It has now been split across A1, A2, B1 and B2: furniture files now hold furniture, appliance files hold appliances, `home_fixtures` holds doors, windows, plumbing, heating and alarms, `rooms_spaces` holds rooms and outdoor spaces, `building_types` holds house and building types, `chores` holds cleaning and maintenance actions, and `daily_life` holds rental, moving and household administration. Non-housing words were moved to `money`, `travel`, `transport`, `geography`, `society`, `education`, `work`, `objects`, `technology`, `actions` and `descriptors`.

### Idiom theme

Only 144 of 511 idioms remain in `communication/general`. The other 363 were re-themed by meaning: 96 `actions/general`, 74 `work/general`, 42 `emotions/negative_feelings`, 23 `money/finance`, 21 `time/general`, 17 `actions/mental_cognition`, 17 `descriptors/personality_traits`, 14 `emotions/positive_feelings`, 11 `society/community`, and smaller groups in education, politics, health, family, measurement, law, nature, food, housing and communication sub-themes.

## 5. Critical: grammar and morphology

**Status after batch 24:** the findings below were resolved by the earlier gender, number, aspect and POS batches plus the phrase cleanup. Remaining exceptions are intentional: the three Latin legal nouns have no gender because gender does not apply, `интервью` has an invariant plural form equal to the singular, and `кому` is kept as a dative case form for learners. The details below preserve the original audit evidence.

### 5.1 Nouns missing gender (64)

| Level | Count | Files |
| --- | ---: | --- |
| A2 | 1 | `a2/communication.json` (`ru:mors:noun`) |
| B1 | 37 | `b1/general.json` 18, `b1/work.json` 14, `b1/environment.json` 4 |
| C1 | 3 | `c1/general.json` 1, `c1/nature.json` 1, `c1/work.json` 1 |
| C2 | 23 | `c2/general.json` 19, `c2/law.json` 3, `c2/work.json` 1 |

Examples: `ru:effekt:noun`, `ru:analiz:noun`, `ru:kontekst:noun`, `ru:trend:noun`, `ru:risk:noun`, `ru:uroven:noun`, `ru:podkhod:noun`, `ru:obem:noun`, `ru:potentsial:noun`.

### 5.2 Pluralia tantum use a singular gender (21 of 21)

`gender` should be `plural` for these. They currently use `masculine`, `feminine` or `neuter`:

`ru:vykhodnye:noun`, `ru:bryuki:noun`, `ru:dengi:noun`, `ru:makarony:noun`, `ru:novosti:noun`, `ru:chasy:noun`, `ru:stolovyye-pribory:noun`, `ru:udobstva:noun`, `ru:smezhnye-komnaty:noun`, `ru:shakhmaty:noun`, `ru:dzhinsy:noun`, `ru:ochki:noun`, `ru:naruchnye-chasy:noun`, `ru:usy:noun`, `ru:nalichnye:noun`, `ru:vybory:noun`, `ru:sverkhurochnye:noun`, `ru:kommunalnye-uslugi:noun`, `ru:poezdki-na-rabotu:noun`, `ru:uchebnye-prava:noun`, `ru:dannyye:noun`.

Four of these are not pluralia tantum at all: `смежные комнаты`, `поездки на работу`, `учебные права`, `коммунальные услуги` are ordinary plural noun phrases and should be countable/plural, not `pluralia_tantum`.

### 5.3 `plural_form` equal to the singular (40)

| Level | Count | Main files |
| --- | ---: | --- |
| A1 | 2 | `a1/clothing.json` (`ru:botinki:noun`), `a1/education.json` (`ru:kanikuly:noun`) — both legitimate pluralia tantum |
| B1 | 37 | `b1/general.json` 18, `b1/work.json` 14, `b1/environment.json` 4 |
| B2 | 1 | `b2/media.json` (`ru:intervyu:noun`, acceptable because indeclinable) |

The 37 B1 entries are the real errors: they are the same batch that also lacks gender, and the repeated form is not a plural. The two A1 entries are pluralia tantum, so the repeated form is redundant but not wrong; `интервью` is indeclinable, so it is also acceptable. Separately, two A1 nouns have a wrong plural form that is not equal to the headword: `ru:progress:noun` has `plural_form: "прогресса"` and `ru:vozrast:noun` has `plural_form: "возраста"`; these are genitive singular forms, and the correct plurals are `прогрессы` and `возрасты` (or no plural if treated as uncountable).

### 5.4 Verb aspect

- **321 verbs have no `aspect` at all**: A1 132, A2 137, B1 1, B2 2, C2 49. In a Russian learner dictionary, aspect is not optional.
- **85 verbs use a lexical class in the aspect field** instead of `perfective`/`imperfective`:
  - `aspect: "action"` — 75 verbs, e.g. `искать`, `становиться`, `вести`, `создавать`, `разрешать`, `предлагать`, `служить`, `убивать`, `сообщать`, `развивать`, `ударить`, `производить`, `ловить`, `лечить`, `основывать`, `сдаваться`, `отклонять`, `откладывать`, `худеть`, `увеличивать`, `уменьшать`, `получать`, `заменять`, `связываться`, `случаться`, `устанавливать`, `следовать`, `строить`, `поднимать`, `покрывать`, `спорить`, `поддерживать`, `прощать`, `страдать`, `ремонтировать`, `выяснять`, `подтверждать`, `обсуждать`, `достигать`.
  - `aspect: "stative"` — 9 verbs, e.g. `казаться`, `позволить себе`, `быть должным`, `содержать`, `ожидать`, `оставаться`, `требовать`, `доверять`, `владеть`.
  - `aspect: "both"` — 1 verb, `рассматривать`.
- Only 23 verbs have `aspect: "imperfective"`; **no verb has `aspect: "perfective"`**.

Examples of correct assignments that are currently missing: `искать` (imperfective), `ударить` (perfective), `рассматривать` (imperfective), `инвестировать` (biaspectual), `делегировать` (biaspectual).

### 5.5 POS/form mismatches

| Entry | Current form | Correct analysis |
| --- | --- | --- |
| `ru:no:preposition` (но) | preposition | conjunction |
| `ru:i:preposition` (и) | preposition | conjunction |
| `ru:ili:preposition` (или) | preposition | conjunction |
| `ru:esli:preposition` (если) | preposition | conjunction |
| `ru:khotya:preposition` (хотя) | preposition | conjunction (duplicate of `ru:khotya:conjunction`) |
| `ru:poka-conn:preposition` (пока) | preposition | conjunction |
| `ru:dolzhen:verb` (должен) | verb | short-form adjective / modal predicate, not a verb |
| `ru:pozdravlyayu:verb` (поздравляю) | verb | finite 1sg form of `поздравлять`; lemma should be the infinitive, or the entry should be an interjection/phrase |
| `ru:blondin:adjective` (блондин) | adjective | noun (masculine person); `feminine: блондинка`, `neuter: блондин`, comparative «более блондин» and superlative «самый блондин» are nonsense |
| `ru:stoit:adjective` (стоит) | adjective | finite 3sg of `стоить`; `feminine: стоит`, `neuter: стоит`, comparative «более стоит» and superlative «самый стоит» are nonsense |
| `ru:v-forme:adjective` (в форме) | adjective | prepositional phrase; comparative «более в форме» and superlative «самый в форме» are not Russian |
| `ru:na-meli:adjective` (на мели) | adjective | prepositional phrase; comparative «более на мели» and superlative «самый на мели» are not Russian |
| `ru:s-lishnim-vesom:adjective` (с лишним весом) | adjective | prepositional phrase; comparative «более с лишним весом» and superlative «самый с лишним весом» are not Russian |
| `ru:samozanyatyy:adjective` (самозанятый) | adjective | substantivized adjective; definition is a noun phrase («Работа на себя…»), and `plural_form` on an adjective is questionable |
| `ru:komu:pronoun` (кому) | pronoun | dative case form of `кто`, not a separate lemma |

The `no`, `i`, `ili`, `esli`, `khotya` and `poka-conn` entries also had `pos: null` and sat in `grammar/pronouns`; they are now conjunctions with `pos: "conjunction"`. The finite-form and pseudo-adjective entries were removed or converted to phrases; `в форме`, `на мели` and `с лишним весом` now use `form: phrase` with `:phrase` IDs and aliases.

### 5.6 Transitive/intransitive mismatches

`npm run check:valency` passes because it checks labels and conflicts, not meaning. Manual review finds:

- `ru:dolzhen:verb` is marked `transitivity: intransitive`; it is a modal predicate, not a verb.
- `ru:pozdravlyayu:verb` is marked `transitive` with `valency: ["sb"]` and `governs_case: "accusative"`; the form is finite and the valency belongs to `поздравлять`.
- `ru:zaviset-ot:verb` and `ru:borotsya-s:verb` are multiword units ending in a preposition; their `governs_case` and `valency` need checking against the whole unit, not the final preposition.
- `ru:prismatrivat-za:verb` and `ru:podavat-zayavlenie-na:verb` have the same issue: the headword ends in a preposition and the entry is stored as a verb, but the object case is not encoded consistently.

## 6. Pronunciation: transliteration only

### 6.1 Resolved state

The audit found 200 entries with no usable pronunciation and a mixture of bracketed IPA, slashed IPA and Latin transliteration. The dictionary now uses one convention:

| Field | Entries |
| --- | ---: |
| `transliteration` | 3,265 |
| `transcription` | 0 |
| **Entries with no pronunciation** | **0** |

Every Russian entry has a Latin transliteration, and `transcription` was removed from the Russian data. The schema now accepts `transliteration` in place of `transcription` for non-Latin-script languages. The dictionary card, word-of-the-day card and word popup display the transliteration.

Examples: `борщ` → `borshch`, `жильё` → `zhilyo`, `небоскрёб` → `neboskyob`, `подотчётность` → `podotchyotnost`, `США` → `SShA`, `модель ИИ` → `model II`.

### 6.2 Former IPA problems

The IPA-specific findings (bracket inconsistency, kinship stress marks, reflexive `[t͡sːə]`, uvular `[ʁ]`, `[dʑ]`, missing stress marks) no longer apply because Russian entries no longer carry IPA. They remain in the project history and in the stale `reports/needs-review/p65-ru-transcription.md` note only.

### 6.3 Follow-up

If Russian later needs IPA for a specific tool, add it outside the vocabulary entries or as a separate derived artifact. Do not reintroduce an IPA field into the Russian source files.

## 7. Coverage gaps: basic beginner words missing

Batch 12 added the missing core words. The A1/A2 additions are now present:

| Added | Level | Notes |
| --- | --- | --- |
| `нужно`, `надо`, `можно`, `нельзя` | A1 | Modal adverbs in `grammar/auxiliaries_modals`; `можно` and `нельзя` are antonyms. |
| `напиток` | A1 | `food/drinks`, masculine, plural `напитки`. |
| `страх`, `бояться` | A1 | `emotions/negative_feelings`; the noun and verb link through `related_forms`. |
| `умереть` | A2 | Perfective partner of the existing `умирать`; `health/conditions`. |
| `вкус` | A2 | `food/general`, masculine, plural `вкусы`. |
| `солёный`, `кислый` | A2 | `descriptors/quality_condition`; `кислый` is antonymous to `сладкий`. |
| `гнев`, `стыд`, `зависть`, `ревность`, `вина`, `грусть`, `скука` | A2 | Negative emotion nouns. |
| `гордость`, `интерес` | A2 | Positive emotion nouns. |
| `печаль` | B1 | Negative emotion noun. |

All 21 entries have Russian definitions, Russian examples containing the headword, transliteration, `no_emoji`, noun gender/countability or adjective forms, and verb aspect/valency where applicable.

`npm run audit:core` now reports **0 missing slots for Russian**, and `npm run audit:coverage` reports no Russian-specific defects. The A1 core audit still covers only the 84 closed/near-closed meanings in `shared/audit/core-slots.json`; the new emotion and modal words are outside that slot list but are now in the data.

## 8. Duplicates and malformed headwords

### 8.1 Resolved in batch 11

The duplicate and malformed entries below are now consolidated or renamed. Every old ID has an alias in `shared/id-aliases.json`.

- `ru:deshevyi:adjective` merged into `ru:deshyovyi:adjective`; adjective forms now use `ё` (`дешёвая`, `дешёвое`, `более дешёвый`, `самый дешёвый`).
- `ru:koshelek:noun` merged into `ru:koshelyok:noun`.
- `ru:ser-eznyi:adjective` merged into `ru:seryoznyi:adjective`; re-themed to `descriptors/general`.
- `ru:igrat-s-ognem-2:idiom` merged into `ru:igrat-s-ognem:idiom`.
- `ru:skoraya-pomoshch:idiom` merged into `ru:skoraya-pomoshch:noun`; the noun is now `health/medical_care`.
- `ru:popast-v-prosak:phrase` merged into `ru:popast-v-prosak:idiom`; the idiom now reads `попасть впросак`.
- `ru:na-lopatkakh:idiom`, `ru:na-lopatkakh-okazatsya-v-spore:idiom` and `ru:na-lopatkakh-okazatsya-ideologicheski:idiom` merged into `ru:okazatsya-na-lopatkakh:idiom`.
- `ru:kak-belmo-na-glazu-u:idiom` and `ru:kak-belmo-na-glazu-u-reformatorov:idiom` merged into `ru:kak-belmo-na-glazu:idiom`.
- `ru:zaviset-ot:verb` merged into `ru:zaviset:verb`; the verb now carries `transitivity: prepositional`, `valency: ["from sb/sth"]` and `governs_case: genitive`.
- `ru:derzhat-v-uezde:idiom` and `ru:derzhat-v-uezde:phrase` merged into `ru:derzhat-v-uzde:idiom`, which is now an A2 entry.
- `ru:motat-na-usa:idiom` and `ru:motat-na-usy-pravila:idiom` removed; aliases point to the correct `ru:motat-na-us:phrase`.
- `ru:namotat-na-usy:idiom` removed; alias points to `ru:namotat-na-us:phrase`.
- `ru:nastupit-na-lyubimyy-mozol:idiom` removed; alias points to `ru:nastupit-na-lyubimuyu-mozol:phrase`.
- Dangling-preposition verbs corrected: `ru:borotsya-s:verb` → `ru:borotsya:verb`, `ru:prismatrivat-za:verb` → `ru:prismatrivat:verb`, `ru:podavat-zayavlenie-na:verb` → `ru:podavat-zayavlenie:verb`.
- ID typos corrected: `ru:trantit-vpustuyu:verb` → `ru:tratit-vpustuyu:verb`, `ru:snimat-den-gi:verb` → `ru:snimat-dengi:verb`, `ru:mnoitor-kompyutera:noun` → `ru:monitor-kompyutera:noun`.

The headword of `ru:popast-v-prosak:idiom` was already compatible with the corrected spelling `впросак`; only the phrase duplicate was removed.

### 8.2 Idiom prefix extensions

**Resolved in batch 26.** A strict prefix scan found 261 artificial extensions of existing idioms, such as `бабушка надвое сказала о результате`, `заткнуть за пояс конкурента`, `кот наплакал сбережений`, `сидеть на шее у родителей` and `коса на камень нашла в переговорах`. All 261 were removed and aliased to their base idiom, leaving 511 idioms. The original examples are preserved in the audit history above.

### 8.3 Shared definitions and examples

Some shared definitions are acceptable (masculine/feminine nationality pairs; country templates). Batch 25 resolved the remaining real shared-text issues: `назначать цену` / `взимать плату` and `фактор` / `параметр` already had distinct definitions; `стеклянный материал` no longer repeats `стекло`; `в центре внимания` and `быть в центре внимания` now differ; and `на широкую ногу` / `оставаться у разбитого корыта` now have their own examples.

## 9. Example and definition quality

Batch 11 fixed the confirmed typos: `плотной плотной` → `плотной` (`джинсы`), `вкусно пищи` → `вкусной пищи` (`повар`), `легкий переноской` → `Лёгкий переносной` (`ноутбук для работы`), `вицировать` (`искажать`) and `виндицировать` (`подтверждать правоту`) were removed, `светлость` → `ясность` (`вдохновение`), and `присущий` now has an example containing the headword. Four ` : ` / ` ?` punctuation cases were corrected.

The named near-circular definitions (`справедливость`, `освобождение`), country template definitions and shared definition/example groups have since been rewritten. Batch 28 removed the last real duplicate-definition pair and the only duplicate example. The later nationality-definition batch also split the shared masculine/feminine definitions, so no duplicate definition or example remains. No item from section 9 remains open.

## 10. References, aliases and reports

- No dangling references were found; `npm run validate` passes.
- 584 Russian aliases exist (553 non-null, 31 null). Several previously removed people are correctly aliased to `null` (`Александр Пушкин`, `Анна Ахматова`, `Фёдор Достоевский`).
- The current duplicate families from section 8 are **not** in `shared/id-aliases.json`.
- `reports/needs-review/p65-ru-transcription.md` is obsolete: Russian no longer uses `transcription`. Keep it only as history.
- `reports/needs-review/ru-idiom-duplicates-2026-12-06.md` is analysis-only and covers 7 families; the full prefix scan finds 142 families.

## 11. Test status

`npm run validate` passes. The audit scripts run, but they do not catch semantic errors:

- `npm run audit:content` — Russian: 3,265 entries, 0 exact definition-contains-headword, 3 accepted Latin-script legal examples, 22 above-level strings, 4,622 unknown-heavy strings.
- `npm run audit:units` / `check:units` — 0 gated findings; 2 transitivity fields missing overall (not necessarily Russian).
- `npm run audit:valency` / `check:valency` — 0 invalid patterns, 0 conflicts.
- `npm run audit:core -- --check` — 0 missing slots for Russian, but the slot list is intentionally narrow.

All suites now pass after the cleanup, including the three that previously failed or timed out: `test:independence`, `test:dictionary` and `test:conjugation`. The full suite (`test:quality`, `test:content`, `test:units`, `test:valency`, `test:integrity`, `test:validator`, `test:pages`, `test:daily`, `test:stats`, `test:top10`, `test:core`, `test:exporter`, `test:relations`, `test:conjugation`, `test:parity`, `test:independence`, `test:products`, `test:emoji`, `test:verb-inventory`, `test:derivatives`, `test:cosytools`) exits 0.

## 12. Recommended fix order

All ten steps below were completed in the cleanup batches; the list is retained as the original plan.

1. **Fix the 22 semantic definition errors in section 3** and the malformed headwords in 8.4. These are the most damaging for learners.
2. **Fix POS/form errors** in 5.5 (`но`, `и`, `или`, `если`, `хотя`, `пока`, `должен`, `поздравляю`, `блондин`, `стоит`, `в форме`, `на мели`, `с лишним весом`). Add aliases for any renamed IDs.
3. **Fix noun gender and number** in 5.1–5.3: add 64 genders, set all 21 pluralia tantum to `gender: "plural"`, correct the 37 B1 `plural_form` values, and fix `прогресс`/`возраст`.
4. **Fix verb aspect** in 5.4: add aspect to 321 verbs; replace `action`/`stative`/`both` with `imperfective`/`perfective`/`biaspectual` for the 85 affected verbs.
5. **Pronunciation is resolved** in section 6: every Russian entry now has a transliteration and no `transcription`. Do not reintroduce IPA.
6. **Merge or delete duplicate idioms** in 8.1–8.3, starting with the 4 same-form pairs and the 7 families already documented, then the remaining prefix-extension families.
7. **Re-theme the bulk files** in section 4, starting with `a2/descriptors`, `a2/health`, `a2/communication`, `a2/work`, `a2/shopping`, `a2/travel`, `a1/grammar`, `a1/actions`, and the nested `housing/` tree.
8. **Add the missing beginner words** in section 7, with full grammar and examples.
9. **Clean metadata**: `domain`, `updated`, `levels`, stale `needs_review` reports, and the 43 shared definition texts / 2 shared examples.
10. Re-run `npm run build`, `npm run validate`, all audit scripts and all test suites; update baselines only after deliberate changes.

## 13. Limitations

- The taxonomy counts in section 4 are based on manual inspection of every entry in the named files; “about” means a manual judgement, not an automated exact count.
- The prefix-extension count in 8.3 is an exact token-prefix scan, but some pairs may be legitimate aspect or object variants; each pair still needs a linguistic decision.
- The IPA corrections in 6.2–6.4 are based on standard Russian orthoepy; regional or colloquial variants are not treated as errors.
- The audit itself was analysis-only. The cleanup batches listed above were applied afterwards; this report now records both the findings and the progress.
- The C2 legal and philosophical stylistic review was completed in batch 42; see `reports/needs-review/russian-c2-law-philosophy-2026-12-07.md`. Russian adjective forms are complete; the 52 adjectives without `short_forms` are relational adjectives, participles, the superlative `наименьший`, the indeclinable `онлайн` or the invariant phrase `без мебели`, and must not be given invented forms.
