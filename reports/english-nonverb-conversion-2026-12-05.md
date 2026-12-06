# English non-verbal conversion, 2026-12-05

Converted **56** English entries that were tagged `form: verb` but were not verbs.

Three of them duplicated an existing entry and were merged: `en:hand:verb` into `en:on-the-other-hand:adverb`, `en:course:verb` into `en:of-course:phrase`, and `en:to-stand-out:verb` into `en:stand-out:verb`.

The dictionary fell from **37,827** to **37,824** entries. The validator's `transitivity missing` count fell from 1,129 to **1,073**, so no English A1-B2 verb or idiom now lacks the field.

## Conversions

| Old id | New id | New form |
| --- | --- | --- |
| `en:counterfeit:verb` | `en:counterfeit:adjective` | `adjective` |
| `en:domesticated:verb` | `en:domesticated:adjective` | `adjective` |
| `en:away:verb` | `en:away:adverb` | `adverb` |
| `en:let-s:verb` | `en:let-s:expression` | `expression` |
| `en:hand:verb` | `en:on-the-other-hand:adverb` | `phrase` |
| `en:course:verb` | `en:of-course:phrase` | `phrase` |
| `en:as:verb` | `en:as:preposition` | `preposition` |
| `en:dramatic:verb` | `en:dramatic:adjective` | `adjective` |
| `en:gradual:verb` | `en:gradual:adjective` | `adjective` |
| `en:slight:verb` | `en:slight:adjective` | `adjective` |
| `en:rapid:verb` | `en:rapid:adjective` | `adjective` |
| `en:transition:verb` | `en:transition:noun` | `noun` |
| `en:similarity:verb` | `en:similarity:noun` | `noun` |
| `en:unlike:verb` | `en:unlike:preposition` | `preposition` |
| `en:rapidly:verb` | `en:rapidly:adverb` | `adverb` |
| `en:steadily:verb` | `en:steadily:adverb` | `adverb` |
| `en:dramatically:verb` | `en:dramatically:adverb` | `adverb` |
| `en:significantly:verb` | `en:significantly:adverb` | `adverb` |
| `en:slightly:verb` | `en:slightly:adverb` | `adverb` |
| `en:transformation:verb` | `en:transformation:noun` | `noun` |
| `en:defeat:verb` | `en:defeat:noun` | `noun` |
| `en:sponsor:verb` | `en:sponsor:noun` | `noun` |
| `en:intimacy:verb` | `en:intimacy:noun` | `noun` |
| `en:petition:verb` | `en:petition:noun` | `noun` |
| `en:to-stand-out:verb` | `en:stand-out:verb` | `phrasal_verb` |
| `en:remain-stable:verb` | `en:remain-stable:phrase` | `phrase` |
| `en:steady-growth:verb` | `en:steady-growth:phrase` | `phrase` |
| `en:upward-trend:verb` | `en:upward-trend:phrase` | `phrase` |
| `en:downward-trend:verb` | `en:downward-trend:phrase` | `phrase` |
| `en:protest:verb` | `en:protest:noun` | `noun` |
| `en:suspect:verb` | `en:suspect:noun` | `noun` |
| `en:justification:verb` | `en:justification:noun` | `noun` |
| `en:view:verb` | `en:view-opinion:noun` | `noun` |
| `en:contradiction:verb` | `en:contradiction:noun` | `noun` |
| `en:criticism:verb` | `en:criticism:noun` | `noun` |
| `en:generally:verb` | `en:generally:adverb` | `adverb` |
| `en:undoubtedly:verb` | `en:undoubtedly:adverb` | `adverb` |
| `en:certainly:verb` | `en:certainly:adverb` | `adverb` |
| `en:obviously:verb` | `en:obviously:adverb` | `adverb` |
| `en:arguably:verb` | `en:arguably:adverb` | `adverb` |
| `en:controversy:verb` | `en:controversy:noun` | `noun` |
| `en:rescue:verb` | `en:rescue:noun` | `noun` |
| `en:overprotected:verb` | `en:overprotected:adjective` | `adjective` |
| `en:plucking:verb` | `en:pluck:verb` | `verb` |
| `en:toyed:verb` | `en:toy:verb` | `verb` |
| `en:trapped:verb` | `en:trapped:adjective` | `adjective` |
| `en:to-open-up-about:verb` | `en:open-up-about:phrasal_verb` | `phrasal_verb` |
| `en:to-touch-base:verb` | `en:touch-base:phrasal_verb` | `phrasal_verb` |
| `en:assertion:verb` | `en:assertion:noun` | `noun` |
| `en:counterargument:verb` | `en:counterargument:noun` | `noun` |
| `en:sceptic:verb` | `en:sceptic:noun` | `noun` |
| `en:sceptical:verb` | `en:sceptical:adjective` | `adjective` |
| `en:speculation:verb` | `en:speculation:noun` | `noun` |
| `en:reminiscing:verb` | `en:reminisce:verb` | `verb` |
| `en:surrender:verb` | `en:surrender:noun` | `noun` |
| `en:trouble:verb` | `en:trouble:noun` | `noun` |

## Content changes

- `away` is now an adverb with a matching definition and example.
- `let's` is an expression with a natural example.
- `hand` became the phrase `on the other hand`; `course` became the phrase `of course`.
- `as` and `unlike` became prepositions.
- `plucking`, `toyed` and `reminiscing` became the base verbs `pluck`, `toy` and `reminisce` with transitivity.
- `view` gained a second noun sense, `en:view-opinion:noun`, grouped with `en:view:noun`.
- Countable nouns received `countability` and `plural_form`; uncountable nouns received `countability: uncountable`.
- Three phrasal verbs received `unit_type: phrasal_verb` and `pos: verb`.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- all 14 test suites pass
