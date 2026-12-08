# Bashkir monolingual and correctness pass (2026-12-08)

## Fixed in this pass

- Removed Russian glosses from Bashkir definitions: `ba:by` (близкий предмет), `ba:shul` (тот предмет), `ba:tugel` (не).
- Replaced Russian explanatory words with Bashkir: `объект` → `әйбер`/`ҡорал`, `оваль объект` → `оҙонса түңәрәк әйбер`, `процессы` → `эшмәкәрлек`, `комплексы` → `йыйылма`, `продукты` → `һөҙөмтә`.
- Replaced Tatar forms in definitions and examples: `Аның`/`Алар` → `Уның`/`Улар`, `хастахана` → `дауахана`, `сөйләшә` → `һөйләшә`, `арзан` → `осһоҙ`, `чиста` → `таҙа`, `яки` → `йәки`, `җиде` → `ете`, `җитмеш` → `етмеш`, `иле` → `илле`, `ононсо` → `унынсы`, `дүйшәмбе` → `дүшәмбе`, `кесеуач` → `кесаҙна`, `шимбә` → `шәмбе`, `олтороу` → `ултырыу`, `олтырғыс` → `ултырғыс`, `елмәйеү` → `йылмайыу`, `яңғыр` → `ямғыр`, `челтәр` → `селтәр`, `тотроҡло` → `тотороҡло`, `ғаҙеллек` → `ғәҙеллек`.
- Corrected Bashkir orthography: `торган` → `торған`, `вакыт` → `ваҡыт`, `үзгәр` → `үҙгәр`, `тееш` → `тиеш`, `өлешө` → `өлөшө`, `җиһаз` → `йыһаз`, `дәрәҗә` → `дәрәжә`, `һыйыҡлыҡ` → `шыйыҡлыҡ`, `зур` → `ҙур`, `тиз` → `тиҙ`, `Канун` → `Ҡанун`, and related forms.
- Rewrote 45 definitions that contained their own headword (the content audit now reports 0 for Bashkir).
- Corrected wrong definitions for `bush`, `saf`, `yyly`, `salamat`, `esh`, `baksa`, `hagynyu`, `hynyu`, `botorou`, `baylau`, `kompyuter`, `tuly`, and others.
- Corrected 21 additional B2 definitions and examples: accompaniment (`оҙата барыу`), tying (`бәйләү`), struggle (`көрәшеү`), wistful (`һағышлы`), youth leader (`йәшлек башлығы`), imitation (`оҡшатыу`), network (`селтәр`), hand over (`тапшырыу`), constant (`даими`), youth/future (`йәштәр һәм киләсәк`), press freedom (`матбуғат иреге`), sustainable energy (`тотороҡло энергетика`), anti-poverty work (`ярлылыҡҡа ҡаршы көрәш`), clean transport (`таҙа транспорт`), justice (`ғәҙеллек`), article (`мәҡәлә`), shaped (`шекләнгән`), grow (`үҫтереү`), widen (`киңәйтеү`), anger (`асыу`) and thought (`фекер`).
- Renamed 51 headwords/IDs (42 lexical headwords plus 9 function-word parts of speech) and aliased the old IDs in `shared/id-aliases.json`.
- Removed 10 duplicate entries and aliased their IDs to the surviving entries.
- Reclassified `һәм`, `ләкин`, `йәки`, `сөнки` as conjunctions, `түгел` as a particle, and `өсөн`, `белән`, `тураһында`, `һуң` as postpositions.
- Moved 15 countries to `geography/nationalities_languages`, `мәктәп` to education, `кибет` to shopping, and nature words to their proper themes.
- Updated `seasons.months.days.json` to the corrected weekday IDs and forms.
- Rebuilt all generated artifacts; `npm run validate` and all non-browser tests pass.

## Remaining work

- 129 entries still carry `status: needs_review` (125 B2, 2 A2, 2 A1); 125 have no `domain`, 125 have neither `antonyms` nor `no_antonym`, and 239 have no usable transcription (118 empty strings, mostly numerals).
- 50 core A1/A2 themes are still missing; A1 has 534 entries against a floor of 900, A2 has 11 against 1,200.
- `ba:zhek-kureu` (жек күреү) is a Tatar-influenced expression kept for review; verify it against a Bashkir dictionary before promoting it.
- `ba:oshatyu` is now `transitive` with valency `["sth"]` because the definition is “to like”; verify the Bashkir verb’s argument structure.
- The weekday IPA in `seasons.months.days.json` uses bracket notation and final `-e`; the other weekdays still use `-ɪ`. Normalise the style in a later pass.
- The numeral transcriptions are still empty; `reports/quality-baseline.json` records the accepted debt.

## Sources

- Wiktionary: ете, етмеш, илле, унынсы, йылмайыу, ултырыу, ултырғыс, бесәй, уйнау, кесаҙна, селтәр, онотоу, ямғыр.
- Internal cross-checks: `ba:yazhyu`, `ba:ebareu`, `ba:yashau`, `ba:onotou`, `ba:uynau`, `ba:tiesh-bulyu`, `ba:tamamlau`, `ba:baha`, `ba:besay`, `ba:yamgyrly`.
