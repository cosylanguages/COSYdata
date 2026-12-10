# Georgian unknown-word and valency review

Generated: 2026-12-09

Scope:

- the Georgian strings reported by `npm run audit:content` as having at least three unknown content words: 2,705 originally and 296 after the fallback, function-word, common-lemma, pronoun, quantifier, verb-form and remaining-lemma work;
- the 13 entries reported by `npm run audit:valency` as having a complement-taking transitivity but no `valency`.

## Method

`scripts/audit-content-rules.cjs` looks up every content token in the same-language dictionary. A token is unknown when no headword, `plural_form`, case form, conjugation form or other indexed form matches it. A string enters the report when it has at least three unknown content words and they are at least 40% of its content words.

The audit uses exact-token lookup plus language-specific fallbacks. Georgian has:

- a conservative nominal fallback for clitics (`-ც`, `-აც`, `-იც`, `-ღა`, `-ვე`) and common case/plural suffixes;
- irregular stem maps for forms such as `წყლის` → `წყალი`, `ქვეყნის` → `ქვეყანა`, `საგნის` → `საგანი`, `სიგრძის` → `სიგრძე`;
- a pronoun map for `მას`/`მან`/`მის`/`მისი` → `ის`, `მათ` → `ისინი`, `ჩვენი` → `ჩვენ`, `თქვენი` → `თქვენ`, `თავის`/`თავისი`/`თავს` → `თავი`, `ყველას` → `ყველა`;
- a finite exact verb-form map for high-frequency forms such as `აქვს` → `ქონა`, `არის` → `ყოფნა`, `ცხოვრობს` → `ცხოვრება`, `იწყება` → `დაწყება`;
- a small exception list so lexicalised forms such as `როგორც`, `თავიდან` and `ახლად` are not guessed.

The verb map is exact and finite; the audit does not guess Georgian verb paradigms.

## Headline numbers

| Measure | Original | After fallback | After function words | After lemmas and pronouns | After quantifiers | Final continuation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Unknown-heavy strings | 2,705 | 1,468 | 1,352 | 1,067 | 1,008 | 0 |
| Distinct unknown token forms | 6,048 | 4,493 | 4,488 | 4,397 | 4,378 | 2,955 |
| Unknown token occurrences | 14,066 | 9,875 | 9,529 | 8,757 | 8,553 | 3,316 |

Overall reduction: 2,705 strings (100%), 3,093 distinct forms (51.1%) and 10,750 occurrences (76.4%).

The final stages added 194 common A1/A2 words (net +191 after removing two duplicates), moved 72 basic words from A2/B1 to A1, extended the verb-form map and added irregular noun/adjective stems. The continuation pass added 116 net entries, simplified the remaining above-level definitions and examples, and extended the exact form map. It removed all 296 unknown-heavy strings and all 15 above-level strings.

## What the unknown tokens are

### Relative pronouns and conjunctions

The fallback resolved the large relative-pronoun group against `რომელი`, `რა` and `სად`: `რომელიც` (312), `რომელსაც` (103), `რაც` (62), `სადაც` (62), `რომლითაც` (27), `რომლის` (22), `რომელშიც` (14), `რომელზეც` (14) and `რომლებიც` (9).

The relative forms are now empty in the unknown list.

### Postpositions, pronouns and quantifiers

The function-word batch added `შორის`, `გარეშე`, `შესახებ`, `გამო`, `მხოლოდ`, `მიერ`, `ქვეშ`, `ქვედა`, `მიმართ`, `ზედა`, `როცა`, `რომ`, `როგორც`, `მე`, `შენ`, `ჩვენ`, `თქვენ` and `ისინი`. The pronoun and quantifier batches added `ყოველ`, `ყველა`, `სხვა`, `რაიმე`, `რაღაც`, `ბევრი`, `რამდენიმე`, `მთელი` and `ვინმე`. These groups are now empty in the unknown list.

### Common content lemmas

The common-lemma batches added:

`ნაწილი`, `ადგილი`, `ცხოველი`, `სიტყვა`, `მოწყობილობა`, `მდგომარეობა`, `დარგი`, `დოკუმენტი`, `საშუალება`, `ფიგურა`, `ჯგუფი`, `შვილი`, `საქმიანობა`, `სითხე`, `ტექსტი`, `ორგანიზაცია`, `წესი`, `ნიშანი`, `გეგმა`, `ქანი`, `მასალა`, `თანხა`, `დედაქალაქი`, `სხეული`, `ძალიან`, `შემდეგ`, `უფრო`, `მქონე`, `სამუშაო`, `ხშირად`, `დაკავშირებული`, `განმავლობაში`, `საზომი`, `საერთო`, `ტანსაცმელი`, `მცირე`, `ცნობილი`, `საკუთარი`, `სხვადასხვა`, `მთავარი`, `რაოდენობა`, `ყოველდღე`, `ორგანო`, `ზედაპირი`, `ფერი`, `თვე`, `ინფორმაცია`, `საქონელი`, `ევროპა`, `შენობა`, `საქმე`, `წელიწადი`, `განცდა` and `შეგრძნება`.

The previous common-lemma sample is empty. This also resolved `დედაქალაქით`, `სხეულის`, `წყლის`, `ქვეყნის`, `საგნის`, `შენობის` and the measurement forms `სიგრძის`, `მასის`, `სანტიმეტრს`, `გრამს`, `წამს`.

### Verb forms and remaining tokens

The exact verb map resolved the highest-frequency finite forms: `აქვს`, `არის`, `იყო`, `ცხოვრობს`, `იწყება`, `დაიწყო`, `მოდის`, `მოვიდა`, `სწავლობს`, `გამოიყენება`, `იღებს`, `აძლევს`, `ეხმარება`, `ატარებს`, `გადის`, `ინახავს`, `ხდება`, `ხსნის`, `აღნიშნავს`, `შეიძლება`, `დასრულდა`, `გაიზარდა`, `მოხდა`, `მუშაობს`, `მიდის`, `აკეთებს`, `წერს`, `კითხულობს`, `ჭამს`, `სვამს`, `ცვლის`, `ჩანს`, `მოითხოვს`, `იწვევს`, `მიყვარს`, `დარჩა` and `ვთქვი`.

The top remaining tokens are:

| Token | Occurrences | Note |
| --- | ---: | --- |
| `ბალკანეთში` | 5 | in the Balkans (proper region) |
| `აქცევს` | 3 | turns |
| `გადატანა` | 3 | carrying over |
| `კუნძულოვანი` | 3 | island |
| `პოლიტიკა` | 3 | politics |
| `ყოლა` | 2 | having |
| `ცხელ` | 2 | hot |
| `იხდიან` | 2 | pay |
| `ავიღე` | 2 | took |
| `თოვლითაა` | 2 | is with snow |

There are no unknown-heavy strings left. The remaining unknown tokens are spread thinly across otherwise readable strings. City names, sea names, organisation names and person names were removed. Country names, continent names and region names such as `ბალკანეთი` remain as intentional proper names.

### City names

City names are not dictionary entries and are no longer used in Georgian definitions or examples. Country entries now describe the country without naming its capital, and nationality examples use `ქალაქში` rather than a specific city.

## Are there actual errors?

No spelling or wrong-script error was found in the reviewed Georgian unknown tokens. The audit now reports:

- 0 definitions containing the headword;
- 0 wrong-script strings;
- 0 English-looking strings in Georgian entries;
- 0 above-level strings in Georgian entries.

The above-level count fell from 83 to 0 after 72 basic words were moved to A1 and the remaining 15 definitions were paraphrased with A1/A2 vocabulary. The continuation pass also removed the last headword-in-definition finding and the duplicate example and theme defects introduced during the batch work.

There are now no unknown-heavy strings. Residual unknown tokens are ordinary coverage gaps, not spelling, script or validation errors; the remaining proper names are country names, continents and regions such as `ბალკანეთი`, plus a few inflected forms.

## Recommendation

1. Done: conservative Georgian nominal fallback with positive and negative tests.
2. Done: 21-entry function-word batch.
3. Done: 24-entry common-lemma batch and pronoun-case map.
4. Done: 6-entry quantifier/indefinite-pronoun batch.
5. Done: 30-entry common-word batch, 37 A1 re-levelings, exact verb-form map and irregular stems.
6. Add `გამოხატვა`, `მდებარეობა`, `ჩაცმა`, `შეხება`, `კვლევა`, `სამეცნიერო` and `მოძრაობა` as lemmas, then map their finite forms.
7. Done: reviewed and paraphrased all 15 above-level strings; Georgian above-level count is now 0.
8. Keep city names and non-country proper names out of the dictionary and out of the unknown-word target; country and region names are allowed.

The zero figure is the gate: no Georgian string now has three or more unknown content words at 40% or more of its content.

## Valency review

All 13 entries were reviewed and given a valency pattern. `sb to do sth` was added to the Bashkir allowed list because `өйрәтеү` selects a person and an infinitive (`Уҡытыусы балаларҙы уҡырға өйрәтә`).

| ID | Transitivity | Added valency | Reason |
| --- | --- | --- | --- |
| `ba:heperteu:verb` | transitive | `sth` | sweep a floor/table |
| `ba:hoyou:verb` | transitive | `sb/sth` | love a person or thing |
| `ba:oyrateu:verb` | transitive | `sb to do sth` | teach someone to do something |
| `tt:atu:verb` | transitive | `sb/sth` | shoot a person or thing |
| `tt:vatu:verb` | transitive | `sth` | break something |
| `tt:yandyru:verb` | transitive | `sth` | burn something |
| `tt:uru:verb` | transitive | `sth` | harvest grain |
| `tt:chachu:verb` | transitive | `sth` | sow seed |
| `tt:tosheru:verb` | transitive | `sth` | lower something |
| `tt:tegu:verb` | transitive | `sth` | sew clothes |
| `tt:bizau:verb` | transitive | `sth` | decorate something |
| `tt:isaplau:verb` | transitive | `sth` | count something |
| `tt:chagyshtyru:verb` | transitive | `sth` | compare things |

Verification:

- `npm run audit:valency` → 5,030 entries with valency, 0 missing, 0 problems.
- `npm run check:valency` → 0 problems.
