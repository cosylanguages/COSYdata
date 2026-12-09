# Bashkir monolingual and correctness pass (2026-12-08)

> **Status update (2026-12-09):** this report is historical. Current Bashkir totals are **2,100** entries — A1 **900**, A2 **1,200** — with **100%** transliteration, **0** entries carrying `status: needs_review`, and **0** missing A1/A2 themes. The 125 / 534 / 11 numbers under “Remaining work” are from 2026-12-08 and are no longer current. See `reports/needs-review/ba-status-2026-12-09.md`.

## Fixed in this pass

- Removed Russian glosses from Bashkir definitions: `ba:by` (близкий предмет), `ba:shul` (тот предмет), `ba:tugel` (не).
- Replaced Russian explanatory words with Bashkir: `объект` → `әйбер`/`ҡорал`, `оваль объект` → `оҙонса түңәрәк әйбер`, `процессы` → `эшмәкәрлек`, `комплексы` → `йыйылма`, `продукты` → `һөҙөмтә`.
- Replaced Tatar forms in definitions and examples: `Аның`/`Алар` → `Уның`/`Улар`, `хастахана` → `дауахана`, `сөйләшә` → `һөйләшә`, `арзан` → `осһоҙ`, `чиста` → `таҙа`, `яки` → `йәки`, `җиде` → `ете`, `җитмеш` → `етмеш`, `иле` → `илле`, `ононсо` → `унынсы`, `дүйшәмбе` → `дүшәмбе`, `кесеуач` → `кесаҙна`, `шимбә` → `шәмбе`, `олтороу` → `ултырыу`, `олтырғыс` → `ултырғыс`, `елмәйеү` → `йылмайыу`, `яңғыр` → `ямғыр`, `челтәр` → `селтәр`, `тотроҡло` → `тотороҡло`, `ғаҙеллек` → `ғәҙеллек`.
- Corrected Bashkir orthography: `торган` → `торған`, `вакыт` → `ваҡыт`, `үзгәр` → `үҙгәр`, `тееш` → `тиеш`, `өлешө` → `өлөшө`, `җиһаз` → `йыһаз`, `дәрәҗә` → `дәрәжә`, `һыйыҡлыҡ` → `шыйыҡлыҡ`, `зур` → `ҙур`, `тиз` → `тиҙ`, `Канун` → `Ҡанун`, and related forms.
- Rewrote 45 definitions that contained their own headword (the content audit now reports 0 for Bashkir).
- Corrected wrong definitions for `bush`, `saf`, `yyly`, `salamat`, `esh`, `baksa`, `hagynyu`, `hynyu`, `botorou`, `baylau`, `kompyuter`, `tuly`, and others.
- Corrected 21 additional B2 definitions and examples: accompaniment (`оҙата барыу`), tying (`бәйләү`), struggle (`көрәшеү`), wistful (`һағышлы`), youth leader (`йәшлек башлығы`), imitation (`оҡшатыу`), network (`селтәр`), hand over (`тапшырыу`), constant (`даими`), youth/future (`йәштәр һәм киләсәк`), press freedom (`матбуғат иреге`), sustainable energy (`тотороҡло энергетика`), anti-poverty work (`ярлылыҡҡа ҡаршы көрәш`), clean transport (`таҙа транспорт`), justice (`ғәҙеллек`), article (`мәҡәлә`), shaped (`шекләнгән`), grow (`үҫтереү`), widen (`киңәйтеү`), anger (`асыу`) and thought (`фекер`).
- Renamed 51 headwords/IDs (42 lexical headwords plus 9 function-word parts of speech) and aliased the old IDs in `shared/id-aliases.json`.
- Removed 11 duplicate entries and aliased their IDs to the surviving entries.
- Reclassified `һәм`, `ләкин`, `йәки`, `сөнки` as conjunctions, `түгел` as a particle, and `өсөн`, `белән`, `тураһында`, `һуң` as postpositions.
- Moved 15 countries to `geography/nationalities_languages`, `мәктәп` to education, `кибет` to shopping, and nature words to their proper themes.
- Updated `seasons.months.days.json` to the corrected weekday IDs and forms.
- Added Latin transliteration to the 239 entries that had no transcription; every Bashkir entry now has either a transcription or a transliteration. Removed the 118 empty `transcription` fields.
- Filled the 125 missing `domain` values on B2 entries.
- Filled the missing antonym metadata for 124 entries: 38 antonym sets and 86 `no_antonym` markers.
- Corrected two native headwords written with `з` instead of `ҙ`: `үзгәртеү` → `үҙгәртеү` and `климат үзгәреүе` → `климат үҙгәреүе`.
- Removed the duplicate `ba:uzgarteu:verb` and aliased it to the A1 entry `ba:uzhgarteu:verb`; Bashkir now has 11 removed duplicates.
- Fixed 7 fragment examples in B2 communication and general.
- Cleared `needs_review` from `уй`, `һай` and `ай`; `аһ` stays because its IPA `/ah/` equals its slug and the audit requires `needs_review`.
- Rebuilt all generated artifacts; `npm run validate` and all non-browser tests pass.

## Remaining work at the time of this pass (2026-12-08)

- 125 entries still carry `status: needs_review`: 124 B2 entries plus `ba:ah:interjection` (A1), whose IPA `/ah/` equals its slug. They have definitions, examples, domain, pronunciation and antonym metadata, but the B2 batch still needs a native-speaker check of nuance and register.
- 3 entries still lack antonym metadata because the antonym is uncertain: `ba:tilateu:verb` (speed up), `ba:togal:adjective` (exact) and `ba:hygylmaly:adjective` (flexible). Do not add `no_antonym` to these without a source.
- 50 core A1/A2 themes are still missing; A1 has 534 entries against a floor of 900, A2 has 11 against 1,200.
- `ba:zhek-kureu` (жек күреү) is a Tatar-influenced expression kept for review; verify it against a Bashkir dictionary before promoting it.
- `ba:oshatyu` is now `transitive` with valency `["sth"]` because the definition is “to like”; verify the Bashkir verb’s argument structure.
- The weekday IPA in `seasons.months.days.json` uses bracket notation and final `-e`; the other weekdays still use `-ɪ`. Normalise the style in a later pass.
- The numerals and most B2 entries now carry transliteration but no IPA transcription. Add IPA later only from a verified source; `reports/quality-baseline.json` records the accepted pronunciation debt.

## Sources

- Wiktionary: ете, етмеш, илле, унынсы, йылмайыу, ултырыу, ултырғыс, бесәй, уйнау, кесаҙна, селтәр, онотоу, ямғыр.
- Internal cross-checks: `ba:yazhyu`, `ba:ebareu`, `ba:yashau`, `ba:onotou`, `ba:uynau`, `ba:tiesh-bulyu`, `ba:tamamlau`, `ba:baha`, `ba:besay`, `ba:yamgyrly`.
- Transliteration: standard Bashkir Latin mapping (`ә` → `ä`, `ө` → `ö`, `ү` → `ü`, `ы` → `ı`, `ғ` → `ğ`, `ң` → `ñ`, `ҫ` → `ś`, `ҙ` → `ð`, `ҡ` → `q`, `х` → `x`, `һ` → `h`, `ж` → `ž`, `ш` → `š`, `ч` → `ç`), applied mechanically to the headword.
- Antonyms: reciprocal pairs already present in the dictionary (`һағышлы`/`күңелле`, `ваҡытлы`/`даими`, `ныҡлы`/`көсһөҙ`, `камил`/`камилһеҙ`, `шәһәрле`/`ауылса`, `йыйыу`/`таратыу`) and regular negative forms (`тотороҡһоҙ`, `нәтижәһеҙ`, `ышанысһыҙ`, `структураһыҙ`, `шекләнмәгән`, `асыҡһыҙ`, `тигеҙләнешһеҙ`). Uncertain cases were left in “Remaining work”.
