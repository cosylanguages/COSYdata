# Georgian native-review queue

Date: 2026-12-09

Consolidated triage of the Georgian A1/A2 review notes. This file does not replace the batch notes; it groups their questions so a reviewer can work through them in priority order.

## Summary

- **331 review bullets** from **19 batch notes**; the 20th Georgian note is the transliteration convention note, already resolved.
- **11 closed**: 6 transliteration questions verified mechanically, and 5 kinship/greeting questions verified against dictionaries and corrected where needed.
- **320 open bullets** remain for native review, covering **1,052 unique entries** (108 A1, 944 A2).
- **0 structural defects** remain in the entries named by the open bullets: countability/plural shape, theme/sub-theme, ID/form, definition/headword separation and antonym reciprocity all pass.
- The Georgian transliteration was verified against the national romanization for every Georgian entry: **0 mismatches**.
- One verb example uses a natural inflected form rather than the exact headword: `ცდა` / `ვცდილობ`. This is acceptable for a verb and is not a defect.

### Priority counts

| Priority | Meaning | Bullets |
| --- | --- | ---: |
| P1 | Definition, part of speech, or kinship meaning | 90 |
| P2 | Countability/plural, sub-theme, or antonym choice | 150 |
| P3 | Register, loanword preference, example naturalness | 80 |

### Tags

A bullet can carry more than one tag.

| Tag | Bullets |
| --- | ---: |
| `countability` | 178 |
| `other` | 66 |
| `form_pos` | 58 |
| `naturalness` | 49 |
| `definition` | 42 |
| `subtheme` | 9 |
| `example` | 9 |
| `kinship` | 4 |
| `loanword` | 3 |
| `register` | 3 |
| `antonym` | 2 |

## Closed

- [x] **ka-a1-batch2-2026-12-09.md** — `ოფისი` uses the national romanization `opisi`; `ინჟინერი` uses `inzhineri`. Confirm both.
  - transliteration verified against the national romanization
- [x] **ka-a1-batch3-2026-12-09.md** — `საღამო მშვიდობისა` and `ღამე მშვიდობისა` are stored as formulas with `pos: interjection`. Confirm they are the usual A1 greetings.
  - Verified: both formulas are standard Georgian greetings, and საღამო მშვიდობისა / ღამე მშვიდობისა are correctly tagged as interjections.
- [x] **ka-a1-batch4-2026-12-09.md** — `ბიძაშვილი` is defined as “ბიძის შვილი” and `დეიდაშვილი` as “დეიდის შვილი”. Confirm this distinction is the best A1 gloss; in everyday Georgian `ბიძაშვილი` can also be used more broadly for “cousin”.
  - Verified: ბიძაშვილი is a child of either paternal or maternal uncle; დეიდაშვილი is a child of a maternal aunt.
- [x] **ka-a1-batch4-2026-12-09.md** — `სიდედრი` (wife’s mother) and `მამამთილი` (wife’s father) are asymmetric in-law terms. Confirm the definitions from the husband’s perspective are clear and correct.
  - Definitions corrected and verified: სიდედრი wife’s mother, სიმამრი wife’s father, დედამთილი husband’s mother, მამამთილი husband’s father.
- [x] **ka-a2-batch1-2026-12-09.md** — Kinship terms `ბიძა` and `დეიდა` cover both paternal and maternal relatives and the spouse of the other parent’s sibling. Confirm the definitions match the intended learner model.
  - Verified and corrected: ბიძა is a paternal or maternal uncle; დეიდა is specifically a maternal aunt, not any aunt.
- [x] **ka-a2-batch1-2026-12-09.md** — `შვილიშვილი` is glossed as “grandchild”; confirm it is preferred over a more specific grandson/granddaughter term at A2.
  - Verified: შვილიშვილი is the general term for grandchild, granddaughter or grandson.
- [x] **ka-a2-batch1-2026-12-09.md** — `სახელმძღვანელო` uses the transliteration `sakhelmdzghvanelo`; confirm the national romanization is acceptable for the long cluster.
  - transliteration verified against the national romanization
- [x] **ka-a2-batch1-2026-12-09.md** — `ფაილი` uses `paili` because national romanization maps `ფ` to `p`; this is consistent with the Georgian scheme, not English `file`.
  - transliteration verified against the national romanization
- [x] **ka-a2-batch2-2026-12-09.md** — `ჩრდილო-დასავლეთი` keeps the hyphen in both the headword and transliteration. Confirm the compound spelling.
  - transliteration verified against the national romanization
- [x] **ka-a2-batch3-2026-12-09.md** — `მენეჯერი` uses the national romanization `menejeri` because `ჯ` maps to `j`. Confirm the form is acceptable.
  - transliteration verified against the national romanization
- [x] **ka-a2-batch3-2026-12-09.md** — `სასჯელი` uses `sasjeli` for the same reason. Confirm the transliteration.
  - transliteration verified against the national romanization

## What was mechanically confirmed

- Every noun has a `countability` value; countable A1/A2 nouns have a `plural_form`; uncountable and invariable nouns do not carry one.
- Every `transliteration` is ASCII and equals the national romanization of the headword.
- Every `theme`/`sub_theme` pair exists in `schemas/themes.json`.
- Every ID form segment equals the entry `form`.
- No definition repeats its own headword using the same token rule as `npm run validate`.
- Every antonym link named in the notes is reciprocal.

## The open queue

Work top to bottom. Each section is one source note; each bullet is one reviewer decision.

## P1

### `ka-a1-batch-2026-12-09.md`

- [ ] **P1 · form_pos, naturalness** — `იისფერი` is the violet/purple colour adjective. Confirm it is the usual A1 form rather than a more specific shade term.
- [ ] **P1 · definition** — `გატაცება` is glossed as “hobby”; the National Parliamentary Library school dictionary defines `ჰობი` as `გატაცება`.

### `ka-a1-batch2-2026-12-09.md`

- [ ] **P1 · definition** — `ბარათი` is glossed as a payment card, not any flat piece of card. Confirm the intended A1 sense.
- [ ] **P1 · form_pos, definition, countability, naturalness** — `მისაღები` is stored as a noun meaning living room. Confirm it is not confused with the adjective “acceptable”. Its plural is recorded as `მისაღები ოთახები`.
- [ ] **P1 · form_pos, countability** — `დაბადების დღე` and `საცურაო კოსტიუმი` are compound nouns. Confirm the spellings and plural forms `დაბადების დღეები` and `საცურაო კოსტიუმები`.
- [ ] **P1 · definition** — `ერი` is glossed as a people with a shared culture, distinct from `ხალხი` (people) and `მოსახლეობა` (population). Confirm the distinction is clear enough for A1.

### `ka-a1-batch3-2026-12-09.md`

- [ ] **P1 · form_pos, countability** — `სატვირთო მანქანა` is a compound noun with plural `სატვირთო მანქანები`. Confirm the compound spelling.
- [ ] **P1 · form_pos** — `ბოდიში` and `გთხოვ` are stored as interjections. Confirm the form labels.
- [ ] **P1 · form_pos** — `ვინ` and `რა` are stored as pronouns; `სად` and `როდის` as adverbs. Confirm the part-of-speech split.
- [ ] **P1 · form_pos, naturalness** — `მოყვითალო`, `მოვარდისფრო`, `მონაცრისფრო` and `მოშავო` are shade adjectives. Confirm the prefixes are the preferred A1 forms.

### `ka-a1-batch4-2026-12-09.md`

- [ ] **P1 · form_pos, definition, naturalness** — `სავარჯიშო` is stored as a noun meaning an exercise or training task. Confirm it is not better labelled as an adjective.
- [ ] **P1 · form_pos** — `მოცისფრო`, `მონარინჯისფრო` and `მოიისფრო` are shade adjectives. Confirm the prefixes and spellings.
- [ ] **P1 · definition** — `მუქი` is glossed as a dark colour. Confirm it is not confused with `ბნელი` (dark as absence of light).
- [ ] **P1 · form_pos, naturalness** — `ალო` is stored as the telephone greeting. Confirm it is the usual A1 form.
- [ ] **P1 · form_pos, register** — `როგორ ხართ` and `კეთილი იყოს თქვენი მობრძანება` are stored as formulas. Confirm the spellings and register.
- [ ] **P1 · form_pos** — `რომელი` and `რამდენი` are stored as pronouns; `რატომ` and `როგორ` as adverbs. Confirm the part-of-speech split.

### `ka-a1-batch5-2026-12-09.md`

- [ ] **P1 · definition, naturalness** — `საბურავი` is glossed as the rubber part of a wheel. Confirm the everyday sense is clear.
- [ ] **P1 · definition, naturalness** — `შეკრება` is defined without repeating the headword as “ადამიანების ერთად თავმოყრა საერთო მიზნისთვის”. Confirm this reads naturally.
- [ ] **P1 · definition** — `სუფრა` is glossed as the table set for a meal. Confirm it should not be glossed as “feast” at A1.
- [ ] **P1 · definition, example, naturalness** — `კლასი` is glossed as a group of pupils; the example “კლასი დილის რვა საათზე იწყება” uses the lesson sense. Confirm both senses are acceptable at A1.
- [ ] **P1 · definition, example, naturalness** — `სართული` is glossed as one level of a building. Confirm the example “სართული მეხუთეა, ლიფტით ავიდეთ” is natural.
- [ ] **P1 · form_pos, countability, naturalness** — `მუსიკის მოსმენა` and `ფილმის ყურება` are stored as compound nouns with `countability: uncountable`. Confirm they are better as entries than as free phrases.
- [ ] **P1 · form_pos, subtheme** — `მრუდი` and `პარალელური` are stored as adjectives in the `shapes` theme. Confirm the part of speech.
- [ ] **P1 · form_pos, definition, naturalness** — `საბაჟო` is glossed as the customs point at a border. Confirm it is not better labelled as an adjective.
- [ ] **P1 · definition** — `აუდიტორია` is glossed as the people listening to a performance or lecture. Confirm it should not be glossed as the room.
- [ ] **P1 · form_pos** — `ბიზნესმენი`, `მშენებელი`, `მეხანძრე` and `პოლიციელი` are stored as masculine-neutral profession nouns. Confirm no feminine forms are needed at A1.

### `ka-a2-batch10-2026-12-09.md`

- [ ] **P1 · definition** — `ცერი`, `ქუსლი`, `მაჯა` and `კოჭი` use `body/body_parts`. Confirm the definition of `ცერი` as the shortest finger.

### `ka-a2-batch11-2026-12-09.md`

- [ ] **P1 · form_pos, definition, countability, example** — `მონტენეგრო`, `მოლდოვა`, `ლატვია` and `ესტონეთი` are `countability: invariable` country nouns with flags and capital-city definitions and examples. Confirm `პოდგორიცა`, `კიშინიოვი`, `რიგა` and `ტალინი`.
- [ ] **P1 · definition, countability** — `სტილისტიკა`, `დიალექტოლოგია`, `ონომასტიკა` and `ფრაზეოლოგია` are uncountable grammar terms. Confirm the distinction between `ფრაზეოლოგია` and `ფრაზეოლოგიური`.
- [ ] **P1 · form_pos, naturalness** — The four `colors` entries are two-word colour adjectives. Confirm they are lexicalised enough for A2.

### `ka-a2-batch12-2026-12-09.md`

- [ ] **P1 · kinship, definition** — `სიძისშვილი`, `რძლისშვილი`, `სიდედრის შვილი` and `მამამთილის შვილი` use `family/extended_family`. Confirm the exact kinship meanings.

### `ka-a2-batch13-2026-12-09.md`

- [ ] **P1 · form_pos, definition, example** — `მალტა`, `კვიპროსი`, `ლუქსემბურგი` and `სლოვაკეთი` are invariable country nouns with flags and capital-city definitions and examples. Confirm `ვალეტა`, `ნიქოზია`, `ბრატისლავა` and the wording for Luxembourg's capital.
- [ ] **P1 · form_pos, naturalness** — The four `colors` entries are two-word colour adjectives. Confirm they are lexicalised enough for A2.
- [ ] **P1 · form_pos, subtheme** — `სასამართლო პროცესი`, `დაზარალებული`, `ეჭვმიტანილი` and `მოსამართლე` use `crime/offenses`. Confirm these nouns fit that sub-theme.
- [ ] **P1 · kinship, definition** — `ოჯახის მეგობარი`, `სიძის დედა`, `რძლის დედა` and `სიდედრის ქმარი` use `family/extended_family`. Confirm the kinship meanings.

### `ka-a2-batch14-2026-12-09.md`

- [ ] **P1 · form_pos, countability** — `საგარეო თამაშები` and `ნადირობა` are uncountable activity nouns; `სამზარეულოს კურსი` is countable. Confirm.
- [ ] **P1 · definition, countability** — `სემასიოლოგია`, `გრაფემიკა` and `ორთოეპია` are uncountable grammar terms. Confirm the distinction between `გრაფემიკა` and `გრაფიკა`.
- [ ] **P1 · form_pos, naturalness** — The three `colors` entries are two-word colour adjectives. Confirm they are lexicalised enough for A2.
- [ ] **P1 · kinship, definition** — `სიძის მამა`, `რძლის მამა` and `სიდედრის დედა` use `family/extended_family`. Confirm the kinship meanings.

### `ka-a2-batch2-2026-12-09.md`

- [ ] **P1 · form_pos, countability, loanword** — `ჰობი` plural is stored as `ჰობები`; confirm that loanword plural.
- [ ] **P1 · definition** — `სამართალი` (justice) and `სასამართლო` (court) are separate entries; confirm the distinction is clear to learners.

### `ka-a2-batch3-2026-12-09.md`

- [ ] **P1 · form_pos, naturalness** — `მოწითალო`, `მოლურჯო`, `მომწვანო` and `მოყავისფრო` are stored as adjectives. Confirm the shade prefixes are the preferred A2 forms.
- [ ] **P1 · form_pos, countability** — `მეასე` and `მეათასე` are `number` / `numeral` with `number_type: ordinal`; `მეათედი` is `number` with `number_type: fractional`; `წილადი` is a countable noun. Confirm this split.
- [ ] **P1 · form_pos, countability** — `საგზაო ნიშანი` is a compound noun with plural `საგზაო ნიშნები`. Confirm the compound spelling and plural.
- [ ] **P1 · definition** — `საცობი` is glossed as a traffic jam, not a physical plug. Confirm the intended A2 sense.

### `ka-a2-batch4-2026-12-09.md`

- [ ] **P1 · form_pos, naturalness** — `მცდელობა` and `ცდა` overlap. Confirm `მცდელობა` is the better A2 noun. **Example uses an inflected verb form; acceptable.**
- [ ] **P1 · form_pos, countability** — `სანდლები` and `შორტები` are stored as `pluralia_tantum`. Confirm no singular is expected at A2.
- [ ] **P1 · form_pos, countability** — `საშინაო დავალება` is stored as a compound noun with plural `საშინაო დავალებები`. Confirm the plural stem.
- [ ] **P1 · definition, naturalness** — `სტიპენდია` is glossed as financial support for study. Confirm it is not better glossed as a scholarship award.
- [ ] **P1 · definition** — `დედამთილი` and `სიმამრი` are glossed from the wife’s perspective as the husband’s mother and father. Confirm the perspective is clear.
- [ ] **P1 · definition, naturalness** — `აცრა` is glossed as vaccination. Confirm it is the usual A2 word rather than `ვაქცინაცია`.
- [ ] **P1 · form_pos** — `რეისი` and `ტერმინალი` use `transit_booking`; `ტურისტული` and `საერთაშორისო` are adjectives in `travel/general`. Confirm the part-of-speech split.
- [ ] **P1 · definition** — `გათავისუფლება` is glossed as dismissal from work. Confirm it is not confused with `გათავისუფლება` meaning liberation.

### `ka-a2-batch5-2026-12-09.md`

- [ ] **P1 · definition** — `აღიარება` is glossed as recognition of merit or a fact. Confirm it is not confused with official recognition.
- [ ] **P1 · definition** — `ღვიძლი` is glossed as a large blood-cleaning organ. Confirm the A2 wording is clear and distinct from `თირკმელი`.
- [ ] **P1 · kinship, definition** — `მამიდაშვილი` is glossed as the child of the father’s sister. Confirm the kinship direction.
- [ ] **P1 · form_pos, countability** — `ოჯახის წევრი` is a compound noun with plural `ოჯახის წევრები`. Confirm.
- [ ] **P1 · form_pos, countability** — `კომუნალური გადასახადი` is a compound noun; `გათბობა` and `ვენტილაცია` are uncountable. Confirm.

### `ka-a2-batch6-2026-12-09.md`

- [ ] **P1 · definition** — `მურა` is glossed as dark brown or dark-haired. Confirm the colour sense is the primary A2 sense.
- [ ] **P1 · form_pos, naturalness** — `ჟოლოსფერი`, `ალუბლისფერი` and `ფირუზისფერი` are descriptive colour adjectives. Confirm they are common enough at A2.
- [ ] **P1 · form_pos, definition, naturalness** — `თაღლითი` is glossed as a person who obtains money or property by deception. Confirm it is not better treated as an adjective.
- [ ] **P1 · definition** — `ბრალდებული` is glossed as the accused. Confirm the legal sense.
- [ ] **P1 · form_pos, definition, countability, example** — `იაპონია`, `ჩინეთი`, `ინდოეთი` and `არგენტინა` are `countability: invariable` country nouns with flags and capital-city definitions and examples. Confirm the capital names `ტოკიო`, `პეკინი`, `ნიუ-დელი` and `ბუენოს-აირესი`.
- [ ] **P1 · form_pos** — `ზედსართავი`, `რიცხვითი`, `შორისდებული` and `წინდებული` are grammar terms used as nouns. Confirm `წინდებული` is the intended term for a preposition even though Georgian mainly uses postpositions.
- [ ] **P1 · definition, countability** — `გასართობი` is countable and glossed as an activity; `რეკრეაცია` is uncountable. Confirm.
- [ ] **P1 · definition, countability** — `კოორდინატი`, `განედი`, `გრძედი` and `ატლასი` are countable. Confirm the definitions of latitude and longitude.
- [ ] **P1 · form_pos, countability** — `ერთეული`, `ათეული`, `ასეული` and `ათასეული` are countable. Confirm they are mathematical nouns rather than classifiers.
- [ ] **P1 · form_pos, countability** — `ხარბი` is an adjective; `პესიმისტი`, `ინტროვერტი` and `ექსტროვერტი` are countable nouns. Confirm.
- [ ] **P1 · form_pos, countability** — `დიაგონალი`, `რადიუსი`, `დიამეტრი` and `პერიმეტრი` are countable geometry nouns. Confirm.
- [ ] **P1 · form_pos, countability, subtheme** — `მარაგი` and `ბაზრობა` are countable; `სავაჭრო` is an adjective; `აქცია` is countable. Confirm the sub-theme split.
- [ ] **P1 · definition, countability** — `მისაბმელი` is glossed as a trailer; `ფურგონი`, `ტროლეიბუსი` and `მინიბუსი` are countable vehicles. Confirm.
- [ ] **P1 · form_pos** — `მუდმივი`, `ყოველწლიური`, `ყოველთვიური` and `ყოველკვირეული` are adjectives in `time/frequency_duration`. Confirm.

### `ka-a2-batch7-2026-12-09.md`

- [ ] **P1 · form_pos, definition, countability, example** — `ავსტრალია`, `ავსტრია`, `შვეიცარია` and `სამხრეთ კორეა` are `countability: invariable` country nouns with flags and capital-city definitions and examples. Confirm the capital names `კანბერა`, `ვენა`, `ბერნი` and `სეული`.
- [ ] **P1 · form_pos** — `რიცხვი`, `კილო`, `გვარი` and `განმსაზღვრელი` are grammar terms used as nouns. Confirm `გვარი` is the intended term for verb voice and not confused with surname.
- [ ] **P1 · form_pos, countability** — `საზაფხულო` and `სახალისო` are adjectives; `დასვენების დღე` is a countable compound noun; `ღამის ცხოვრება` is uncountable. Confirm.
- [ ] **P1 · form_pos, countability** — `მედიაწიგნიერება`, `სტრიმინგი` and `სოციალური მედია` are uncountable; `სატელევიზიო` is an adjective. Confirm.
- [ ] **P1 · form_pos, countability** — `გეოლოკაცია` is uncountable; `სანავიგაციო` is an adjective; `მისამართი` and `მანძილი` are countable. Confirm.
- [ ] **P1 · form_pos** — `ათობითი` and `ორობითი` are adjectives. Confirm.
- [ ] **P1 · form_pos, countability** — `ლიდერი` is a countable noun; `გაუბედავი`, `მიზანდასახული` and `შემოქმედებითი` are adjectives. Confirm.
- [ ] **P1 · form_pos, countability** — `პრიზმა`, `ელიფსი`, `პარალელეპიპედი` and `ტრაპეცია` are countable geometry nouns. Confirm.
- [ ] **P1 · form_pos, countability** — `ონლაინ მაღაზია` and `მაღაზიათა ქსელი` are countable compound nouns; `საბითუმო` and `საცალო` are adjectives. Confirm.
- [ ] **P1 · form_pos, countability** — `მმართველობა` is uncountable; `სამოქალაქო` is an adjective; `სენატი` and `მერი` are countable. Confirm.
- [ ] **P1 · form_pos** — `ყოველდღიური`, `საათობრივი`, `წლიური` and `დღიური` are adjectives in `time/frequency_duration`. Confirm.

### `ka-a2-batch8-2026-12-09.md`

- [ ] **P1 · definition** — `კუჭი`, `ნაწლავი`, `არტერია` and `ვენა` use `body/body_parts`. Confirm the artery and vein definitions.
- [ ] **P1 · form_pos** — `სპილენძისფერი` and `ბრინჯაოსფერი` are single-word adjectives; `ღია მწვანე` and `მუქი ლურჯი` are two-word colour adjectives. Confirm they belong in `colors`.
- [ ] **P1 · form_pos, definition, countability, example** — `ხორვატია`, `სლოვენია`, `უნგრეთი` and `ბულგარეთი` are `countability: invariable` country nouns with flags and capital-city definitions and examples. Confirm the capital names `ზაგრები`, `ლიუბლიანა`, `ბუდაპეშტი` and `სოფია`.

### `ka-a2-batch9-2026-12-09.md`

- [ ] **P1 · definition, countability** — `შური`, `სინდისის ქენჯნა`, `სიმხდალე` and `მოწყენილობა` are uncountable. Confirm the definition of `მოწყენილობა` does not read as circular.
- [ ] **P1 · form_pos, countability** — `დედინაცვალი`, `გერი` and `მემკვიდრე` are countable; `შვილობილი` is an adjective. Confirm.
- [ ] **P1 · form_pos** — `ღია ვარდისფერი`, `მუქი წითელი`, `ღია ყვითელი` and `მუქი მწვანე` are two-word colour adjectives. Confirm they belong in `colors`.
- [ ] **P1 · form_pos, definition, countability, example** — `რუმინეთი`, `სერბეთი`, `ალბანეთი` and `ისლანდია` are `countability: invariable` country nouns with flags and capital-city definitions and examples. Confirm the capital names `ბუქარესტი`, `ბელგრადი`, `ტირანა` and `რეიკიავიკი`.

## P2

### `ka-a1-batch-2026-12-09.md`

- [ ] **P2 · countability, loanword** — Loanword plurals: `კინოები`, `რადიოები`, `ტელევიზორები`. If a native editor prefers an invariable form, change `countability` to `invariable` and remove `plural_form`.
- [ ] **P2 · countability, naturalness** — `შვებულება` is treated as countable with `შვებულებები`; confirm the plural is the preferred learner form.

### `ka-a1-batch2-2026-12-09.md`

- [ ] **P2 · countability, naturalness** — `ჯინსი` is recorded as countable with plural `ჯინსები`. Confirm the usual A1 plural.
- [ ] **P2 · countability, naturalness** — Uncountable choices: `მოსახლეობა`, `სეირნობა`, `კემპინგი`, `ლიტერატურა`, `სიგანე`, `მოცულობა`. Confirm no common plural is expected at A1.

### `ka-a1-batch3-2026-12-09.md`

- [ ] **P2 · countability, naturalness** — `რძალი` is recorded with plural `რძლები`. Confirm the stem change is the preferred form.
- [ ] **P2 · countability** — `ქათამი` → `ქათმები` and `მუცელი` → `მუცლები` involve stem changes. Confirm both plurals.
- [ ] **P2 · antonym** — `ზემოთ` ↔ `ქვემოთ` and `წინ` ↔ `უკან` carry reciprocal `antonyms` links. Confirm these are the intended A1 opposites.
- [ ] **P2 · countability, naturalness** — Uncountable choices: `ცა`, `ყინული`, `ყველი`, `შაქარი`, `მარილი`, `ზეთი`, `სიხარული`, `ბედნიერება`, `ბუნება`, `სიცოცხლე`, `დრო`, `სივრცე`. Confirm no common plural is expected at A1.
- [ ] **P2 · countability, naturalness** — `შუადღე` and `შუაღამე` are countable with plurals `შუადღეები` and `შუაღამეები`. Confirm the plurals are natural.

### `ka-a1-batch4-2026-12-09.md`

- [ ] **P2 · countability** — `ყინვა` is countable with plural `ყინვები`; `სიცხე` and `სიცივე` are uncountable. Confirm the countability choices.
- [ ] **P2 · countability** — `ჯანმრთელობა` is uncountable and `ავადმყოფობა` is countable with plural `ავადმყოფობები`. Confirm.
- [ ] **P2 · countability, naturalness** — `სიცილი` and `ყვირილი` are uncountable. Confirm no common plural is expected at A1.
- [ ] **P2 · countability** — `ბალახი` and `ქვიშა` are uncountable; `ქვა` is countable with plural `ქვები`. Confirm.

### `ka-a1-batch5-2026-12-09.md`

- [ ] **P2 · antonym** — `სიმართლე` and `სიცრუე` are linked as reciprocal antonyms. Confirm the pairing is the best A1 opposition.
- [ ] **P2 · countability, loanword, naturalness** — `პარკინგი` is a loanword with plural `პარკინგები`. Confirm it is the usual A1 form rather than `სადგომი`.
- [ ] **P2 · countability** — `საწვავი` is uncountable. Confirm no plural is expected at A1.
- [ ] **P2 · subtheme** — `სესხი`, `ვალუტა`, `გადასახადი` and `ბანკომატი` use the `money` sub-themes `banking` and `payments`. Confirm the split.
- [ ] **P2 · subtheme** — `ეზო` was first placed in `housing/general`, which the schema rejects. It now uses `housing/daily_life`. Confirm that is the best sub-theme.
- [ ] **P2 · countability** — `სათამაშო მოედანი` uses the plural `სათამაშო მოედნები`. Confirm the plural stem.
- [ ] **P2 · countability** — `მედია` is uncountable. Confirm no plural is expected at A1.
- [ ] **P2 · countability** — `ქვედა საცვალი` is uncountable. Confirm no plural is expected.
- [ ] **P2 · countability** — `სპორტული ფეხსაცმელი` uses the plural `სპორტული ფეხსაცმელები`. Confirm the plural stem.

### `ka-a2-batch1-2026-12-09.md`

- [ ] **P2 · countability, naturalness** — Plurals that change the stem: `ძვლები` (`ძვალი`), `ქამრები` (`ქამარი`), `აივნები` (`აივანი`), `ცხვრები` (`ცხვარი`), `კურდღლები` (`კურდღელი`), `მინდვრები` (`მინდორი`), `ექთნები` (`ექთანი`). Confirm these are the preferred learner plurals.
- [ ] **P2 · countability, naturalness** — `ბრინჯი`, `ნისლი`, `სეტყვა`, `ელჭექი`, `ბარგი`, `ცხელება`, `სევდა`, `მადლიერება` and `მოთმინება` are marked uncountable. Confirm no common plural is expected at A2.

### `ka-a2-batch10-2026-12-09.md`

- [ ] **P2 · countability** — `ლაშქრობა` is countable; `თხილამურებით სრიალი`, `ვიდეოგადაღება` and `ფილმების ყურება` are uncountable. Confirm.
- [ ] **P2 · countability** — `ორკესტრი`, `სიმფონია`, `ქორეოგრაფია` and `პიესა` are countable. Confirm.
- [ ] **P2 · countability** — `ინვესტორი` and `აქციონერი` are countable; `ექსპორტი` and `იმპორტი` are uncountable. Confirm.
- [ ] **P2 · countability** — `ძიუდო`, `კარატე`, `გოლფი` and `რაგბი` are uncountable sport names. Confirm.
- [ ] **P2 · countability** — `შემცირება` and `გაზომვა` are countable; `გაზრდა` and `აღდგენა` are uncountable. Confirm.
- [ ] **P2 · countability** — `შენიშვნა`, `მინიშნება`, `განმარტება` and `ვიდეოზარი` are countable. Confirm.
- [ ] **P2 · countability** — `გარიჟრაჟი`, `მზის დაბნელება`, `ბუნიობა` and `მზებუდობა` are countable. Confirm.
- [ ] **P2 · countability** — `ნდობა`, `ეჭვიანობა`, `სითბო` and `სიჯიუტე` are uncountable. Confirm.
- [ ] **P2 · countability** — `ჯემი` is countable; `კეტჩუპი`, `ფქვილი` and `საფუარი` are uncountable. Confirm.
- [ ] **P2 · countability** — `რენტგენი`, `ოპერაცია` and `პანდემია` are countable; `სასწრაფო დახმარება` is uncountable. Confirm.
- [ ] **P2 · countability** — `თიხა`, `გრანიტი`, `მარმარილო` and `კირქვა` are uncountable nature materials. Confirm.
- [ ] **P2 · countability** — `პროგრამული უზრუნველყოფა` and `ხელოვნური ინტელექტი` are uncountable; `მონაცემთა ბაზა` and `ბლოკჩეინი` are countable. Confirm.
- [ ] **P2 · countability** — `ტურისტული ვიზა` and `რეისის დაგვიანება` are countable; `სამგზავრო დაზღვევა` and `ბარგის გაცემა` are uncountable. Confirm.
- [ ] **P2 · countability** — `მზის რადიაცია`, `ოზონის ფენა` and `სათბურის ეფექტი` are uncountable; `კლიმატური ზონა` is countable. Confirm.
- [ ] **P2 · countability** — `სამუშაო ადგილი` is countable; `სამუშაო პირობები`, `შრომის უსაფრთხოება` and `კარიერული ზრდა` are uncountable. Confirm.

### `ka-a2-batch11-2026-12-09.md`

- [ ] **P2 · countability** — `მეთოდოლოგია`, `პარადიგმა` and `ანალოგია` are countable; `ინტეგრაცია` is uncountable. Confirm.
- [ ] **P2 · subtheme, naturalness** — The four `crime` entries now use `crime/offenses` because `crime` has no `legal_system` sub-theme in `schemas/themes.json`. Confirm `სამოქალაქო სამართალი` and `სისხლის სამართლის კოდექსი` are acceptable as `offenses`-themed legal terms.
- [ ] **P2 · countability** — `ზღარბი`, `ღამურა`, `კუ` and `ხვლიკი` use `animals/general`. Confirm plural forms `ზღარბები`, `ღამურები`, `კუები`, `ხვლიკები`.
- [ ] **P2 · countability** — `ბარძაყი`, `მხარი`, `ყელი` and `წარბი` use `body/body_parts`. Confirm `მხარი` plural `მხრები`.
- [ ] **P2 · countability** — `სიმარტოვე`, `სიზარმაცე`, `სიხარბე` and `სიძუნწე` are uncountable. Confirm.
- [ ] **P2 · countability** — `მარმელადი`, `სიროფი` and `კარამელი` use `food/snacks_sweets`; `სოიოს სოუსი` uses `food/general`. `სიროფი` is countable and the other three uncountable. Confirm.
- [ ] **P2 · countability** — `სისხლის ანალიზი`, `ნარკოზი` and `ეპიდემია` are countable; `რეაბილიტაცია` is uncountable. Confirm.
- [ ] **P2 · countability** — `საბროკერო`, `საკრედიტო რეიტინგი`, `სავალუტო რეზერვი` and `საგარეო ვალი` use `money/finance` and are countable. Confirm.
- [ ] **P2 · countability** — `ბაზალტი`, `ქვიშაქვა`, `ქვანახშირი` and `ბუნებრივი აირი` are uncountable nature materials. Confirm.
- [ ] **P2 · countability** — `ოპერაციული სისტემა` and `ღრუბლოვანი საცავი` are countable; `მანქანური სწავლება` is uncountable; `კიბერშეტევა` is countable. Confirm.
- [ ] **P2 · countability** — `სასტუმროს ჯავშანი`, `საელჩო` and `საბაჟო დეკლარაცია` are countable; `სატარებელი ბარგი` is uncountable. Confirm.
- [ ] **P2 · countability** — `ჰაერის ნაკადი`, `ბუნებრივი კატასტროფა`, `ტემპერატურის ცვლილება` and `ატმოსფერული ფენა` are countable. Confirm.
- [ ] **P2 · countability** — `სამუშაო ხელშეკრულება` and `გუნდის ლიდერი` are countable; `სამუშაო საათები` and `სამუშაო დისციპლინა` are uncountable. Confirm.

### `ka-a2-batch12-2026-12-09.md`

- [ ] **P2 · countability** — `სამაგიდო თამაშები`, `თავსატეხების აწყობა`, `მცენარეთა მოვლა` and `ცხოველთა მოვლა` are uncountable activity names. Confirm.
- [ ] **P2 · countability** — `ესე`, `სცენარი` and `მოთხრობა` are countable; `მემუარები` is uncountable. Confirm.
- [ ] **P2 · countability** — `საწარმო`, `შესყიდვა` and `აუდიტი` are countable; `ბუღალტერია` is uncountable. Confirm.
- [ ] **P2 · countability** — `ბადმინტონი`, `კრიკეტი`, `ბეისბოლი` and `სერფინგი` are uncountable sport names. Confirm.
- [ ] **P2 · countability** — `შეჯამება` and `გამრავლება` are countable; `დახარისხება` and `კლასიფიკაცია` are uncountable. Confirm.
- [ ] **P2 · countability** — `დაზუსტება`, `კითხვარი`, `კონფერენცია` and `ხმის შეტყობინება` use `communication/social_expressions` and are countable. Confirm.
- [ ] **P2 · countability** — `ვადის გასვლა` is uncountable; `დროის ინტერვალი`, `მთვარის დაბნელება` and `ისტორიული პერიოდი` are countable. Confirm.
- [ ] **P2 · countability** — `თხუნელა`, `კალმახი`, `ზუთხი` and `კიბო` use `animals/general`. Confirm plural forms `თხუნელები`, `კალმახები`, `ზუთხები`, `კიბოები`.
- [ ] **P2 · countability** — `მონატრება`, `სინატიფე`, `სიმამაცე` and `სიმხნევე` are uncountable. Confirm.
- [ ] **P2 · countability** — `მაიონეზი`, `სიმინდის ფქვილი` and `შვრიის ფანტელები` are uncountable; `ჟელე` is countable and uses `food/snacks_sweets`. Confirm.
- [ ] **P2 · countability** — `სამედიცინო დაზღვევა` and `ვაქცინაცია` are uncountable; `პოლიკლინიკა` and `სამედიცინო შემოწმება` are countable. Confirm.
- [ ] **P2 · countability** — `ტორფი`, `კვარცი` and `რკინის მადანი` are uncountable; `მადანი` is countable. Confirm.
- [ ] **P2 · countability** — `ვირტუალური რეალობა`, `გაფართოებული რეალობა` and `ჰოსტინგი` are uncountable; `დომენი` is countable. Confirm.
- [ ] **P2 · countability** — `საერთაშორისო ბილეთი`, `კონსულობა` and `სამგზავრო ჩანთა` are countable; `საზღვრის გადაკვეთა` is uncountable. Confirm.
- [ ] **P2 · countability** — `მზის ენერგია`, `წყლის ორთქლი`, `ნალექის რაოდენობა` and `ატმოსფეროს შემადგენლობა` are uncountable. Confirm.
- [ ] **P2 · countability** — `პროფესიული კავშირი`, `სამუშაო პროექტი`, `დისტანციური თანამშრომელი` and `სამუშაო გარემო` are countable. Confirm.

### `ka-a2-batch13-2026-12-09.md`

- [ ] **P2 · countability** — `მორფემიკა`, `დერივატოლოგია`, `პრაგმატიკა` and `სოციოლინგვისტიკა` are uncountable grammar terms. Confirm.
- [ ] **P2 · countability** — `კატეგორია`, `ტაქტიკა`, `ფაქტორი` and `კონტექსტი` use `general/abstract_concepts` and are countable. Confirm.
- [ ] **P2 · countability** — `ჭიანჭველა`, `კალია`, `ბაყაყი` and `ჭია` use `animals/general`. Confirm plural forms `ჭიანჭველები`, `კალიები`, `ბაყაყები`, `ჭიები`.
- [ ] **P2 · countability** — `სახსარი`, `ხერხემალი` and `სისხლძარღვი` are countable; `ძვლის ტვინი` is uncountable. Confirm.
- [ ] **P2 · countability** — `საბავშვო ტანსაცმელი` is uncountable; `საზამთრო ქურთუკი`, `წვიმის ქურთუკი` and `საქორწილო კოსტიუმი` are countable. Confirm.
- [ ] **P2 · countability, naturalness** — `სინდისის სიმშვიდე` is uncountable; the three `... გრძნობა` entries are countable. Confirm the phrasing is natural.
- [ ] **P2 · countability** — `ბრინჯის ფქვილი`, `ჭვავის ფქვილი`, `სოიოს ფქვილი` and `კარტოფილის ფქვილი` are uncountable food materials. Confirm.
- [ ] **P2 · countability** — `სამედიცინო ცნობა`, `სამედიცინო კომისია` and `ჯანმრთელობის ცნობა` are countable; `სამედიცინო ექსპერტიზა` is uncountable. Confirm.
- [ ] **P2 · countability** — `სპილენძის მადანი`, `მიწისქვეშა წყალი` and `ნიადაგის ეროზია` are uncountable; `ბუნებრივი რესურსი` is countable. Confirm.
- [ ] **P2 · countability** — `მონაცემთა დაცვა`, `პაროლის აღდგენა` and `ორფაქტორიანი ავტორიზაცია` are uncountable; `ციფრული ხელმოწერა` is countable. Confirm.
- [ ] **P2 · countability** — `ტურისტული ცენტრი`, `სავიზო ცენტრი`, `საბარგო განყოფილება` and `სატრანზიტო ვიზა` are countable. Confirm.
- [ ] **P2 · countability** — `ჰაერის ტემპერატურა`, `ნიადაგის ტენიანობა` and `ატმოსფეროს ტენიანობა` are uncountable; `ქარის მიმართულება` is countable. Confirm.
- [ ] **P2 · countability** — `სამუშაო მაგიდა`, `სამუშაო ინსტრუმენტი`, `სამუშაო ოთახი` and `სამუშაო გუნდი` are countable. Confirm.

### `ka-a2-batch14-2026-12-09.md`

- [ ] **P2 · countability** — `პროცედურა`, `სტანდარტი` and `ნორმა` use `general/abstract_concepts` and are countable. Confirm.
- [ ] **P2 · subtheme** — `სამართალდარღვევა`, `დანაშაულის ადგილი` and `სამოქალაქო პრეტენზია` use `crime/offenses`. Confirm these terms fit that sub-theme.
- [ ] **P2 · countability** — `გეპარდი`, `ლეოპარდი` and `ჰიპოპოტამი` use `animals/general`. Confirm plural forms and spelling of `ჰიპოპოტამი`.
- [ ] **P2 · countability** — `სპორტული შარვალი` and `სახლის კაბა` are countable; `სამგლოვიარო ტანსაცმელი` is uncountable. Confirm.
- [ ] **P2 · countability** — `სერიოზულობა`, `სიცელქე` and `სიხალისე` are uncountable. Confirm the nuance of `სიცელქე` and `სიხალისე`.
- [ ] **P2 · countability** — `სოდა`, `ტომატის პასტა` and `ხახვის ფხვნილი` are uncountable food materials. Confirm.
- [ ] **P2 · countability** — `პირველადი დახმარება` and `სამედიცინო მომსახურება` are uncountable; `პაციენტის ბარათი` is countable. Confirm.
- [ ] **P2 · countability** — `მთის მწვერვალი`, `მდინარის ნაპირი` and `ტყის ბილიკი` use `nature/general` and are countable. Confirm.
- [ ] **P2 · countability** — `დინამიკი`, `მიკროფონი` and `მეხსიერება` use `technology/general` and are countable. Confirm `მეხსიერება` in the hardware sense.
- [ ] **P2 · countability** — `სამსახურებრივი მივლინება`, `საჰაერო რეისი` and `საზღვაო კრუიზი` are countable. Confirm.
- [ ] **P2 · countability** — `ზაფხულის სიცხე`, `ზამთრის სიცივე` and `შემოდგომის წვიმა` are uncountable. Confirm.
- [ ] **P2 · countability** — `სამუშაო განრიგი`, `სამუშაო ხელფასი` and `სამუშაო ვადა` are countable. Confirm.
- [ ] **P2 · countability** — `პარაშუტიზმი`, `სკეიტბორდი` and `პოლო` are uncountable sport names. Confirm.

### `ka-a2-batch2-2026-12-09.md`

- [ ] **P2 · countability** — `არჩევნები` is marked `pluralia_tantum` with no singular. Confirm the dictionary should not carry a singular workaround.
- [ ] **P2 · countability** — Stem-changing plurals: `სანთლები` (`სანთელი`), `მაკრატლები` (`მაკრატელი`), `მაკრატელი` can also be plural-only in some contexts; confirm the chosen model.
- [ ] **P2 · countability, naturalness** — Uncountable choices: `პოლიცია`, `ქაღალდი`, `მრავლობითი`, `მეცნიერება`, `სიბრძნე`, `თავისუფლება`, `ზნეობა`, `სამართალი`, `თანასწორობა`. Confirm no common plural is expected at A2.

### `ka-a2-batch3-2026-12-09.md`

- [ ] **P2 · countability, naturalness** — Uncountable choices: `თევზაობა`, `ფოტოგრაფია`, `ხელსაქმე`, `ტურიზმი`, `პოეზია`, `პრესა`, `ცნობიერება`, `არსებობა`, `ეთიკა`, `შემეცნება`, `ქიმია`, `ფიზიკა`, `ბიოლოგია`, `დემოკრატია`, `მოქალაქეობა`, `ჩოგბურთი`, `ტანვარჯიში`, `ფრენბურთი`. Confirm no common plural is expected at A2.

### `ka-a2-batch4-2026-12-09.md`

- [ ] **P2 · countability** — `ძმარი` is uncountable; `სანელებლები` is `pluralia_tantum`; `წიწაკა` is countable; `ნიორი` is uncountable. Confirm.
- [ ] **P2 · subtheme, naturalness** — `უდაბნო`, `ჩანჩქერი`, `გამოქვაბული` and `ვულკანი` are all `nature/general`. Confirm they are not better split into landscape sub-themes, which this schema does not provide.
- [ ] **P2 · countability** — `მონაცემები` is `pluralia_tantum`. Confirm no singular is expected.
- [ ] **P2 · countability** — `ბოქსი`, `ჭიდაობა`, `ნაოსნობა` and `მძლეოსნობა` are uncountable sports names. Confirm.

### `ka-a2-batch5-2026-12-09.md`

- [ ] **P2 · countability** — `დაკვირვება` is uncountable and `გამოკვლევა` is countable. Confirm the countability split.
- [ ] **P2 · countability** — `გაუმჯობესება` is uncountable. Confirm no plural is expected at A2.
- [ ] **P2 · countability** — `მოლაპარაკება` is countable with plural `მოლაპარაკებები`. Confirm.
- [ ] **P2 · countability** — `თირკმელი` uses plural `თირკმლები`; `შალვარი` uses `შალვრები`; `ბადრიჯანი` uses `ბადრიჯნები`. These syncopating plurals are the main forms to verify.
- [ ] **P2 · countability** — `კანი` is uncountable. Confirm.
- [ ] **P2 · countability, naturalness** — `სიბრაზე`, `სიმშვიდე`, `აღფრთოვანება` and `სინდისი` are uncountable. Confirm `სინდისი` is not better treated as a separate concept outside emotions.
- [ ] **P2 · countability** — `ზეგანაკვეთური სამუშაო` is uncountable; `პრემია`, `თანამდებობა` and `უფროსი` are countable. Confirm.
- [ ] **P2 · countability** — `ველოსიპედით სეირნობა` and `ცხენოსნობა` are uncountable; `თამაშების საღამო` is countable; `კარაოკე` is uncountable. Confirm.
- [ ] **P2 · countability** — `კერამიკა` and `კალიგრაფია` are uncountable; `გრავიურა` and `მოზაიკა` are countable. Confirm.
- [ ] **P2 · countability** — `სტარტაპი`, `ბრენდი` and `ფრანშიზა` are countable; `ლოგისტიკა` is uncountable. Confirm.
- [ ] **P2 · countability** — `ველოსპორტი`, `ალპინიზმი`, `ფარიკაობა` and `ყინულის ჰოკეი` are uncountable sports names. Confirm.

### `ka-a2-batch6-2026-12-09.md`

- [ ] **P2 · countability** — `ყაჩაღობა` is countable with plural `ყაჩაღობები`. Confirm.
- [ ] **P2 · countability** — `გავლენა` is countable with plural `გავლენები`; `სარგებელი` is uncountable. Confirm.
- [ ] **P2 · countability** — `ბოულინგი` and `ბილიარდი` are uncountable game names. Confirm.
- [ ] **P2 · countability, subtheme** — `სიჩქარე`, `სიმძლავრე`, `სიხშირე` and `ფართობი` are countable with plurals. Confirm the measurement sub-theme split.
- [ ] **P2 · countability** — `ვლოგი` is countable; `ჟურნალისტიკა` is uncountable. Confirm.
- [ ] **P2 · countability** — `გენეტიკა`, `ასტრონომია`, `გეოლოგია` and `ეკოლოგია` are uncountable science names in `science/general`. Confirm.
- [ ] **P2 · countability** — `გამარტივება` and `გადალახვა` are uncountable; `შეზღუდვა` and `შეჩერება` are countable. Confirm.
- [ ] **P2 · countability** — `დებატები` is `pluralia_tantum`; `კომუნიკაცია` is uncountable; `სიგნალი` and `მიმართვა` are countable. Confirm.

### `ka-a2-batch7-2026-12-09.md`

- [ ] **P2 · countability** — `ზიანი` is uncountable. Confirm.
- [ ] **P2 · countability** — `წნევა`, `სიმკვრივე` and `მასა` are countable; `სიმძიმე` is uncountable. Confirm.
- [ ] **P2 · countability** — `სული` is countable; `ცხოვრების აზრი`, `მატერიალიზმი` and `იდეალიზმი` are uncountable. Confirm the `ontology` and `existentialism` split.
- [ ] **P2 · countability** — `ინფორმატიკა`, `ანთროპოლოგია`, `ფსიქოლოგია` and `სოციოლოგია` are uncountable science names in `science/general`. Confirm.
- [ ] **P2 · countability** — `ელექტრომობილი`, `სკუტერი`, `მოპედი` and `სატვირთო ვაგონი` are countable. Confirm.
- [ ] **P2 · countability** — `განახლება` and `დაბრკოლება` are countable; `ორგანიზება` and `კოორდინაცია` are uncountable. Confirm.
- [ ] **P2 · countability** — `დიალოგი`, `მონოლოგი` and `კომენტარი` are countable; `რიტორიკა` is uncountable. Confirm.

### `ka-a2-batch8-2026-12-09.md`

- [ ] **P2 · countability** — `ვეშაპი`, `ზვიგენი`, `აქლემი` and `კენგურუ` are countable. Confirm `კენგურუ` plural `კენგურუები`.
- [ ] **P2 · countability** — `სინანული`, `მღელვარება`, `უკმაყოფილება` and `შფოთვა` are uncountable. Confirm.
- [ ] **P2 · countability** — `წიწიბურა`, `სიმინდი` and `ბარდა` are uncountable; `კაკალი` is countable with plural `კაკლები`. Confirm.
- [ ] **P2 · countability** — `ჭიშკარი` plural `ჭიშკრები`, `ბუხარი` plural `ბუხრები`, `კარის ზარი` and `სახლის კიბე` use `housing/home_fixtures`. Confirm.
- [ ] **P2 · countability** — `ჭაობი`, `მდელო`, `ნიადაგი` and `ეკოსისტემა` are countable. Confirm.
- [ ] **P2 · countability** — `რეზიუმე`, `ვაკანსია` and `დამსაქმებელი` are countable; `დაქირავება` is uncountable. Confirm.
- [ ] **P2 · countability** — `კონტრაბანდა` is uncountable; `გამოძალვა`, `ბრალდება` and `განაჩენი` are countable. Confirm.
- [ ] **P2 · countability** — `სინტაქსი`, `მორფოლოგია`, `ფონეტიკა` and `პუნქტუაცია` are uncountable grammar terms. Confirm.

### `ka-a2-batch9-2026-12-09.md`

- [ ] **P2 · countability** — `პანდა`, `კოალა`, `მაიმუნი` and `თუთიყუში` are countable. Confirm.
- [ ] **P2 · countability** — `ტვინი`, `ჩონჩხი`, `ყბა` and `შუბლი` use `body/body_parts`. Confirm the singular/plural forms `ტვინები`, `ჩონჩხები`, `ყბები`, `შუბლები`.
- [ ] **P2 · countability, naturalness** — `მოსასხამი`, `კაპიუშონი` and `სამოსი` use `clothing/everyday_wear`; `ქვედა საცვლა` is uncountable. Confirm.
- [ ] **P2 · countability** — `ნუში` is countable; `თაფლი`, `დარიჩინი` and `მდოგვი` are uncountable. Confirm.
- [ ] **P2 · countability** — `სიმპტომი`, `ანტიბიოტიკი` and `პულსი` are countable; `ქირურგია` is uncountable. Confirm.
- [ ] **P2 · countability** — `სახლის ნომერი`, `საფეხური`, `სახლის კარი` and `ფასადი` use `housing/home_fixtures`. Confirm `საფეხური` plural `საფეხურები`.
- [ ] **P2 · countability** — `საპროცენტო განაკვეთი` uses `money/finance`; `საკრედიტო ბარათი` uses `money/banking`; `ნაღდი ფული` and `ხურდა` use `money/payments` and are uncountable. Confirm.
- [ ] **P2 · countability** — `ბიომი` and `ლანდშაფტი` are countable; `ფლორა` and `ფაუნა` are uncountable. Confirm.
- [ ] **P2 · countability** — `ჰაერის ტენიანობა` and `ქარის სიჩქარე` are uncountable; `ატმოსფერული წნევა` is countable; `გლობალური დათბობა` is uncountable and uses `weather/temperature_climate`. Confirm.
- [ ] **P2 · countability** — `სამუშაო გრაფიკი` is countable; `სამუშაო გამოცდილება`, `გუნდური მუშაობა` and `დისტანციური მუშაობა` are uncountable. Confirm.
- [ ] **P2 · countability** — `დაკავება`, `ჩხრეკა` and `ალიბი` are countable; `სისხლის სამართალი` is uncountable. Confirm.
- [ ] **P2 · countability** — `მექანიზმი`, `მოდელი` and `ჰიპოთეზა` are countable; `პრაქტიკა` is uncountable. Confirm.
- [ ] **P2 · countability** — `სემანტიკა`, `ორთოგრაფია`, `ეტიმოლოგია` and `ლექსიკოლოგია` are uncountable grammar terms. Confirm.
- [ ] **P2 · countability** — `ბანკეტი`, `მასკარადი`, `ფოიერვერკი` and `კარნავალი` use `leisure/entertainment_arts` and are countable. Confirm the spelling `ფოიერვერკი`.

## P3

### `ka-a1-batch-2026-12-09.md`

- [ ] **P3 · other** — `გრადუსი`, `საათი` and `კინო` each carry two related senses in one entry. If the project wants strict sense separation, split them with `sense`/`sense_label`.
- [ ] **P3 · other** — `მართკუთხედი` (rectangle) and `სამკუთხედი` (triangle) were checked against Georgian geometry teaching material; the forms are standard.

### `ka-a1-batch2-2026-12-09.md`

- [ ] **P3 · naturalness** — `შანსი`, `სიტუაცია` and `პრობლემა` may sit near A2 in some CEFR lists. Confirm they are acceptable at A1.
- [ ] **P3 · other** — `ვიზა` is included under travel; confirm it is useful beginner vocabulary in the Georgian context.

### `ka-a2-batch1-2026-12-09.md`

- [ ] **P3 · naturalness** — `შაბათ-კვირა` is used for “weekend”; confirm the hyphenated form is preferred over `უიქენდი` for this dictionary.

### `ka-a2-batch10-2026-12-09.md`

- [ ] **P3 · other** — `სირაქლემა` and `ციყვი` use `animals/general`; `ბატი` and `ინდაური` use `animals/farm_animals`. Confirm.
- [ ] **P3 · naturalness** — `ჩუსტი`, `საღამოს კაბა`, `ტყავის ქურთუკი` and `სამუშაო ფორმა` use `clothing/everyday_wear`. Confirm.
- [ ] **P3 · other** — `საგანი`, `დისციპლინა`, `კურსული` and `სტუდენტური ბარათი` use `education/general`. Confirm.
- [ ] **P3 · other** — `ოჯახის უფროსი`, `საგვარეულო`, `დინასტია` and `საოჯახო ტრადიცია` use `family/extended_family`. Confirm.
- [ ] **P3 · other** — `საცხოვრებელი კომპლექსი`, `კოტეჯი` and `დუპლექსი` use `housing/building_types`; `სტუდიო` uses `housing/rooms_spaces`. Confirm.
- [ ] **P3 · other** — `საფონდო ბირჟა`, `დივიდენდი` and `გირაო` use `money/finance`; `აუქციონი` uses `money/payments`. Confirm.

### `ka-a2-batch11-2026-12-09.md`

- [ ] **P3 · other** — `მოუთმენელი`, `თავაზიანი`, `ძუნწი` and `მოუსვენარი` use `descriptors/quality_condition`. Confirm the nuance of `მოუსვენარი`.
- [ ] **P3 · other** — `სპორტული ღონისძიება`, `კულტურული ღონისძიება`, `საქველმოქმედო ღონისძიება` and `მუსიკალური ფესტივალი` use `leisure/entertainment_arts`. Confirm.
- [ ] **P3 · naturalness** — `საქორწილო კაბა`, `ზაფხულის კაბა`, `საზამთრო ქუდი` and `სახლის ხალათი` use `clothing/everyday_wear`. Confirm.
- [ ] **P3 · other** — `სასწავლო პროგრამა`, `გამოცდის ბილეთი`, `საკლასო ოთახი` and `სკოლის დირექტორი` use `education/general`. Confirm.
- [ ] **P3 · other** — `მამიდის შვილი`, `დეიდის შვილი`, `ბიძის შვილი` and `შვილთაშვილი` use `family/extended_family`. Confirm `შვილთაშვილი` means great-grandchild.
- [ ] **P3 · other** — `სახლის ბაღი`, `სახლის კედელი`, `სახლის ფანჯარა` and `სახლის აივანი` use `housing/home_fixtures`. Confirm.

### `ka-a2-batch12-2026-12-09.md`

- [ ] **P3 · other** — `მკერდი`, `თეძო`, `წელი` and `წამწამი` use `body/body_parts`. Confirm `წელი` means waist in this context.
- [ ] **P3 · naturalness** — `სპორტული კოსტიუმი`, `სახლის ფეხსაცმელი`, `სამხედრო ფორმა` and `სამედიცინო ხალათი` use `clothing/everyday_wear`. Confirm.
- [ ] **P3 · other** — `სასწავლო მასალა`, `ბიბლიოთეკის ბარათი`, `მასწავლებლის კაბინეტი` and `სკოლის ეზო` use `education/general`. Confirm.
- [ ] **P3 · other** — `სახლის იატაკი`, `სახლის ჭერი`, `სახლის სარდაფი` and `სახლის ეზო` use `housing/home_fixtures`. Confirm.
- [ ] **P3 · other** — `საბანკო ბარათი` uses `money/banking`; `ელექტრონული ფული` uses `money/payments`; `რეფინანსირება` and `საბიუჯეტო დეფიციტი` use `money/finance`. Confirm.

### `ka-a2-batch13-2026-12-09.md`

- [ ] **P3 · other** — `ლმობიერი`, `უსამართლო`, `გულწრფელი` and `მოთმინებითი` use `descriptors/quality_condition`. Confirm the nuance of `მოთმინებითი`.
- [ ] **P3 · other** — `საოჯახო დღესასწაული`, `საბავშვო დღესასწაული`, `საქალაქო ზეიმი` and `შობის ბაზრობა` use `leisure/entertainment_arts`. Confirm.
- [ ] **P3 · other** — `სასწავლო წიგნი`, `სკოლის ზარი`, `მშობელთა კრება` and `სასწავლო ექსკურსია` use `education/general`. Confirm.
- [ ] **P3 · other** — `სახლის სხვენი`, `სახლის ღობე`, `სახლის სახურავი` and `სახლის შიდა კარი` use `housing/home_fixtures`. Confirm.
- [ ] **P3 · other** — `ფინანსური ანგარიში`, `საინვესტიციო პროექტი` and `საპროცენტო შემოსავალი` use `money/finance`; `საკრედიტო ხელშეკრულება` uses `money/banking`. Confirm.

### `ka-a2-batch14-2026-12-09.md`

- [ ] **P3 · other** — `ყურადღებიანი`, `უყურადღებო` and `უმადური` use `descriptors/quality_condition`. Confirm.
- [ ] **P3 · other** — `საღამოს წვეულება`, `საკონცერტო დარბაზი` and `გამოფენის დარბაზი` use `leisure/entertainment_arts`. Confirm.
- [ ] **P3 · other** — `პანკრეასი`, `ყურის ბიბილო` and `თვალის გუგა` use `body/body_parts`. Confirm.
- [ ] **P3 · other** — `სკოლის ბიბლიოთეკა`, `საგამოცდო ცენტრი` and `სასწავლო კაბინეტი` use `education/general`. Confirm.
- [ ] **P3 · other** — `სახლის გარე კარი`, `სახლის საკეტი` and `სახლის ზარი` use `housing/home_fixtures`. Confirm.
- [ ] **P3 · other** — `საბანკო გადარიცხვა` and `საბანკო სესხი` use `money/banking`; `საგადასახადო დეკლარაცია` uses `money/finance`. Confirm.

### `ka-a2-batch2-2026-12-09.md`

- [ ] **P3 · register** — `ჰობი` and the existing `გატაცება` both mean “hobby”. Confirm the A2 split is useful and that `ჰობი` is not too informal for the dictionary.
- [ ] **P3 · other** — `მილიონი` and `მილიარდი` are `form: number`, `pos: numeral`, `number_type: cardinal`; `ნახევარი` and `მეოთხედი` use `number_type: fractional`. Confirm this is the intended model.
- [ ] **P3 · other** — `მეცნიერი` uses `👩‍🔬`; verified in `shared/emoji/openmoji/map.json` as `1F469-200D-1F52C`.

### `ka-a2-batch3-2026-12-09.md`

- [ ] **P3 · example, naturalness** — `ზმნიზედა` example uses curly quotes around `როგორ?`; confirm the punctuation style is acceptable.

### `ka-a2-batch4-2026-12-09.md`

- [ ] **P3 · register** — `განხილვა` and `დისკუსია` overlap. Confirm the A2 glosses distinguish a formal review from a group discussion.
- [ ] **P3 · other** — `საკვამური`, `საკეტი`, `ჭერი` and `ატიკა` use `home_fixtures` and `rooms_spaces`. Confirm the split.
- [ ] **P3 · other** — `დაზღვევა`, `პენსია`, `საკომისიო` and `ინვესტიცია` use `finance` and `banking`. Confirm.
- [ ] **P3 · other** — `ქარბუქი` and `თოვლიანი` use `precipitation_sky`; `კლიმატი` and `ტემპერატურა` use `temperature_climate`. Confirm.
- [ ] **P3 · other** — `ვადა`, `აწმყო`, `სეზონი` and `მზის ჩასვლა` use `time_periods` and `days_months_seasons`. Confirm.
- [ ] **P3 · other** — `ვოლონტიორობა`, `იოგა`, `გიტარა` and `პიანინო` use `activities/general` and `activities/hobbies`. Confirm the split.
- [ ] **P3 · other** — `არქიტექტურა`, `დიზაინი`, `სკულპტურა` and `კინემატოგრაფია` are all `arts/general`. Confirm.
- [ ] **P3 · other** — `მარკეტინგი`, `გაყიდვები`, `პარტნიორი` and `კონკურენცია` use `business/commerce`. Confirm.

### `ka-a2-batch5-2026-12-09.md`

- [ ] **P3 · naturalness** — `ბოტასი`, `სარაფანი`, `მანტია` and `შალვარი` use `everyday_wear`. Confirm `მანტია` is not dated.
- [ ] **P3 · other** — `დიპლომი`, `პროფესორი`, `რექტორი` and `სტაჟირება` use `general`, `academic_roles` and `learning_activities`. Confirm.
- [ ] **P3 · naturalness** — `ქორწინება` and `განქორწინება` use `relationships`. Confirm they are not better placed in `legal-english`.
- [ ] **P3 · other** — `ბადრიჯანი` and `ყაბაყი` both use 🥒. Confirm the emoji choice; `ბადრიჯანი` uses 🍆.
- [ ] **P3 · other** — `მკურნალობა`, `ქირურგი`, `პაციენტი` and `ალერგია` use `medical_care` and `conditions`. Confirm.
- [ ] **P3 · other** — `სუბსიდია` and `გრანტი` use `finance`; `კრედიტი` and `დეპოზიტი` use `banking`. Confirm.
- [ ] **P3 · other** — `მყინვარი`, `ველი`, `ოკეანე` and `უფსკრული` are `nature/general`. Confirm.
- [ ] **P3 · other** — `სერვერი` uses `technology/general`; `დამტენი`, `ვებკამერა` and `მაუსი` use `devices_hardware`. Confirm.
- [ ] **P3 · other** — `მიგრაცია` and `ტრანზიტი` use `transit_booking`; `საზღვარი` and `ტურისტული ჯგუფი` use `travel/general`. Confirm.
- [ ] **P3 · other** — `ციკლონი` and `წყალდიდობა` use `precipitation_sky`; `გვალვა` uses `temperature_climate`; `მიწისძვრა` uses `general`. Confirm.
- [ ] **P3 · other** — `მზის ამოსვლა` and `დროის ზონა` use `time_periods`; `კალენდარი` and `დღის წესრიგი` use `general`. Confirm.

### `ka-a2-batch6-2026-12-09.md`

- [ ] **P3 · naturalness** — `მოწმე` is placed in `crime/offenses`; confirm it is not better in `legal-english`.
- [ ] **P3 · other** — `სანთებელა`, `ყურსასმენი`, `საკიდი` and `საწვიმარი` use `objects/personal_items`. Confirm.
- [ ] **P3 · other** — `სიკეთე` and `ბოროტება` use `ethics_morality`; `სინამდვილე` and `მატერია` use `ontology`. Confirm.
- [ ] **P3 · other** — `კონსტიტუცია`, `პარლამენტი`, `მინისტრი` and `დეპუტატი` use `society/social_structures`. Confirm.

### `ka-a2-batch7-2026-12-09.md`

- [ ] **P3 · other** — `ფერმკრთალი`, `კაშკაშა`, `მბზინავი` and `მქრქალი` describe light and colour rather than a single hue. Confirm they belong in `colors` rather than `descriptors`.
- [ ] **P3 · naturalness** — `ადვოკატი`, `პროკურორი`, `გამოძიება` and `საბუთი` use `crime/offenses`. Confirm they are not better in `legal-english`.
- [ ] **P3 · other** — `უსიამოვნო`, `მოუწესრიგებელი`, `დახვეწილი` and `მიმზიდველი` use `descriptors/quality_condition`. Confirm.
- [ ] **P3 · other** — `მეასედი` and `მეათასედი` are `form: number`, `pos: numeral`, `number_type: fractional`. Confirm the fraction sense.
- [ ] **P3 · other** — `საკერავი მანქანა` uses `objects/appliances`; `სანაგვე`, `სათბურა` and `საწმენდი` use `objects/general`. Confirm.

### `ka-a2-batch8-2026-12-09.md`

- [ ] **P3 · naturalness** — `შორტი`, `პალტო`, `წინსაფარი` and `ჰალსტუხი` use `clothing/everyday_wear`. Confirm.
- [ ] **P3 · naturalness** — `სასწავლო გეგმა`, `ნაშრომი`, `დისერტაცია` and `სერტიფიკატი` use `education/general`. Confirm they are not better split into `learning_activities` and `academic_roles`.
- [ ] **P3 · other** — `ქვრივი`, `ნახევარძმა`, `ნახევარდა` and `მამინაცვალი` use `family/extended_family`. Confirm.
- [ ] **P3 · other** — `ვაქცინა`, `თერაპია`, `ინექცია` and `კარანტინი` use `health/medical_care`. Confirm.
- [ ] **P3 · other** — `იპოთეკა`, `ობლიგაცია` and `საპენსიო` use `money/finance`; `საბანკო ანგარიში` uses `money/banking`. Confirm.
- [ ] **P3 · other** — `მონიტორი`, `პრინტერი` and `სკანერი` use `technology/devices_hardware`; `ბრაუზერი` uses `technology/general`. Confirm.
- [ ] **P3 · other** — `ჰოსტელი` and `პანსიონი` use `travel/vacation_lodging`; `ტურაგენტი` and `სამგზავრო` use `travel/general`. Confirm.
- [ ] **P3 · other** — `ნალექი`, `ტორნადო` and `ცუნამი` use `weather/precipitation_sky`; `მოღრუბლულობა` uses `weather/seasons_atmosphere`. Confirm.
- [ ] **P3 · other** — `ხრეშიანი`, `სრიალა`, `წებოვანი` and `მტვრიანი` use `descriptors/quality_condition`. Confirm.
- [ ] **P3 · other** — `მიდგომა`, `პროცესი`, `ფუნქცია` and `რესურსი` use `general/abstract_concepts`. Confirm.
- [ ] **P3 · other** — `ღონისძიება` uses `leisure/entertainment_arts`; `ვიქტორინა` and `ლატარეა` use `leisure/games_hobbies`; `საბავშვო ბანაკი` uses `leisure/general`. Confirm.

### `ka-a2-batch9-2026-12-09.md`

- [ ] **P3 · other** — `რეფერატი`, `სასწავლო წელი`, `შეფასების სისტემა` and `სემესტრი` use `education/general`. Confirm.
- [ ] **P3 · other** — `მარშრუტიზატორი`, `პროცესორი` and `მყარი დისკი` use `technology/devices_hardware`; `ანტივირუსი` uses `technology/general`. Confirm.
- [ ] **P3 · other** — `ტურისტული მარშრუტი`, `სამგზავრო დოკუმენტი`, `საბაჟო კონტროლი` and `საპასპორტო კონტროლი` use `travel/general`. Confirm.
- [ ] **P3 · other** — `გამძლე`, `მყიფე`, `უწესრიგო` and `დაუდევარი` use `descriptors/quality_condition`. Confirm.

## Machine-readable copy

`reports/needs-review/ka-native-review-queue-2026-12-09.json` holds every bullet with entry IDs, levels, tags, priority, structural checks, closure status and exact-example exceptions.
