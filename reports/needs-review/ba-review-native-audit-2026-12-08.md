# Bashkir review backlog and monolingual/native-word audit

> **Status update (2026-12-09):** this report is historical. Bashkir now has **2,100** entries — A1 **900**, A2 **1,200** — and **0** entries carrying `status: needs_review`. See `reports/needs-review/ba-status-2026-12-09.md`.

Date: 2026-12-08  
Branch: `jules/ba-review-native-audit-2026-12-08`

## Summary

- Review backlog: **21** entries carried `status: needs_review`; all **21** were reviewed and cleared. The earlier estimate of 125 was stale.
- Monolingual audit: **0** definitions contain the headword, **0** wrong-script strings, **0** English-looking strings, **0** long sentences, and **0** above-level A1 definitions in Bashkir.
- Native-word audit: **11** duplicate A2 loanwords were merged into existing A1 native entries; **18** A2 loanwords were renamed to native Bashkir words.
- Transliteration: **all 1,653** Bashkir entries now use `transliteration`; **0** use IPA `transcription`. The remaining **426** entries were converted in the follow-up transliteration pass.
- Bashkir totals: **1,653** entries — A1 **900**, A2 **753**. A2 floor remains 1,200 (deficit **447**).

## 1. Review backlog cleared

All 21 entries previously marked `status: needs_review` were checked. Two pronunciation fields were converted to transliteration; the rest already had valid transliteration. The status field was removed from all 21.

| ID | Change |
| --- | --- |
| `ba:ah:interjection` | `transcription` `/ah/` → `transliteration` `ah`; status cleared |
| `ba:yaty:adjective` | status cleared; transliteration retained |
| `ba:yshanysly:adjective` | status cleared; transliteration retained |
| `ba:torlo:adjective` | status cleared; transliteration retained |
| `ba:tygy:adjective` | status cleared; transliteration retained |
| `ba:hagyshly:adjective` | status cleared; transliteration retained |
| `ba:kunelle:adjective` | status cleared; transliteration retained |
| `ba:rassam:noun` | status cleared; transliteration retained |
| `ba:sayakhatse:noun` | status cleared; transliteration retained |
| `ba:eshse:noun` | status cleared; transliteration retained |
| `ba:yayusy:noun` | status cleared; transliteration retained |
| `ba:khabar:noun` | status cleared; transliteration retained |
| `ba:feker:noun` | status cleared; transliteration retained |
| `ba:tamashasy:noun` | status cleared; transliteration retained |
| `ba:immat:noun` | status cleared; transliteration retained |
| `ba:seltar:noun` | `transcription` `/seɫˈtær/` → `transliteration` `seltär`; status cleared |
| `ba:kilasak:noun` | status cleared; transliteration retained |
| `ba:donya:noun` | status cleared; transliteration retained |
| `ba:ostaly:noun` | status cleared; transliteration retained |
| `ba:natizha:noun` | status cleared; transliteration retained |
| `ba:masat:noun` | status cleared; transliteration retained |

## 2. A1 readability fixes

Seven A1 definitions used A2 content words. They were rewritten with A1 vocabulary. The content audit now reports **0** above-level Bashkir strings.

| ID | Old definition | New definition |
| --- | --- | --- |
| `ba:tozhou:verb` | Йорт йәки бина һалыу. | Өй һалыу. |
| `ba:oyrateu:verb` | Берәй кешегә белем йәки күнекмә биреү. | Кешегә яңы эш белергә ярҙам итеү. |
| `ba:elmak:noun` | Кейем элә торған әйбер. | Нәмә элә торған урын. |
| `ba:hughan:noun` | Ашҡа тәм биреүсе үҫемлек. | Ашты тәмле итә торған нәмә. |
| `ba:nama:noun` | Аныҡ булмаған предмет йәки хәл. | Аныҡ булмаған эш. |
| `ba:kashta:noun` | Әйбер ҡуя торған полка. | Нәмә ҡуя торған урын. |
| `ba:baksa:noun` | Йорт янында үҫемлектәр үҫтерелгән ер. | Өй янында емеш үҫә торған ер. |

## 3. Duplicate A2 loanwords merged into native A1 entries

These A2 entries duplicated an existing A1 native Bashkir word. The A2 duplicate was removed and its ID was aliased to the native entry.

| Removed A2 ID | Native A1 entry |
| --- | --- |
| `ba:lyogkie:noun` | `ba:upka:noun` (үпкә) |
| `ba:pochki:noun` | `ba:boyor:noun` (бөйөр) |
| `ba:peshchera:noun` | `ba:mamerja:noun` (мәмерйә) |
| `ba:indyuk:noun` | `ba:kurka:noun` (күркә) |
| `ba:krysa:noun` | `ba:qomaq:noun` (ҡомаҡ) |
| `ba:los:noun` | `ba:myshy:noun` (мышы) |
| `ba:rys:noun` | `ba:helawhen:noun` (һеләүһен) |
| `ba:boloto:noun` | `ba:haz:noun` (һаҙ) |
| `ba:dolina:noun` | `ba:uzan:noun` (үҙән) |
| `ba:metel:noun` | `ba:buran:noun` (буран) |
| `ba:varezhki:noun` | `ba:beyalay:noun` (бейәләй) |

## 4. A2 loanwords renamed to native Bashkir words

These entries were renamed in place; the old ID is aliased to the new one. Definitions and examples were updated so the example contains the new headword and the definition does not.

| Old ID | New ID | Native word |
| --- | --- | --- |
| `ba:pechen:noun` | `ba:bawyr:noun` | бауыр |
| `ba:yashcheritsa:noun` | `ba:kesartke:noun` | кеҫәртке |
| `ba:podsnezhnik:noun` | `ba:umyrzaya:noun` | умырзая |
| `ba:oduvanchik:noun` | `ba:bapemba:noun` | бәпембә |
| `ba:vodopad:noun` | `ba:sharlauyq:noun` | шарлауыҡ |
| `ba:poluostrov:noun` | `ba:yarimutraw:noun` | ярымутрау |
| `ba:gololyod:noun` | `ba:bozlawyq:noun` | боҙлауыҡ |
| `ba:sosulka:noun` | `ba:bozhaqal:noun` | боҙһаҡал |
| `ba:lyubopytstvo:noun` | `ba:qyzyqhyynyusanlyq:noun` | ҡыҙыҡһыныусанлыҡ |
| `ba:oblegchenie:noun` | `ba:engellek:noun` | еңеллек |
| `ba:kompliment:noun` | `ba:maqtaw:noun` | маҡтау |
| `ba:izmena:noun` | `ba:khiyanat:noun` | хыянат |
| `ba:sledovatel:noun` | `ba:tiksherewse:noun` | тикшереүсе |
| `ba:matros:noun` | `ba:dinggezse:noun` | диңгеҙсе |
| `ba:sochinenie:noun` | `ba:insha:noun` | инша |
| `ba:proisshestvie:noun` | `ba:waqiga:noun` | ваҡиға |
| `ba:sledstvie:noun` | `ba:tiksherew:noun` | тикшереү |
| `ba:potrebnost:noun` | `ba:karaklek:noun` | кәрәклек |

## 5. Monolingual audit results

`npm run audit:content` for Bashkir after the changes:

| Check | Bashkir |
| --- | ---: |
| Entries scanned | 1,653 |
| Definitions containing the headword | 0 |
| Wrong-script strings | 0 |
| Chuvash Latin substitutions | 0 |
| English-looking strings | 0 |
| Above-level strings | 0 |
| Unknown-heavy strings | 1,192 |
| Long sentences | 0 |

A targeted scan of every Bashkir definition and example also found **0** Latin-script strings and **0** Russian function words after excluding Bashkir homographs such as `был` (this), `он` (flour), `без` (we) and `ни` (what).
The 1,192 unknown-heavy strings are Bashkir words that are not yet separate dictionary entries; they are not Russian text. They point to missing headwords, not to non-monolingual content.

## 6. Remaining Russian loanword candidates

These are transparent borrowings that remain in the dictionary. They were not renamed because the native alternative needs confirmation, the word is an established internationalism, or the native term is a multiword phrase. This is the native-speaker review list.

| Entry | Current word | Possible native alternative |
| --- | --- | --- |
| `ba:nalichnye:noun` | наличные | ҡулдағы аҡса |
| `ba:programmirovanie:noun` | программирование | программалау |
| `ba:sobesedovanie:noun` | собеседование | әңгәмә (context-dependent) |
| `ba:uvolnenie:noun` | увольнение | эштән сығарыу |
| `ba:uvedomlenie:noun` | уведомление | хәбәр |
| `ba:golosovanie:noun` | голосование | тауыш биреү |
| `ba:podpiska:noun` | подписка | яҙылыу |
| `ba:obnovlenie:noun` | обновление | яңыртыу |
| `ba:prilozhenie:noun` | приложение | ҡушымта |
| `ba:dannye:noun` | данные | мәғлүмәттәр |
| `ba:putevoditel:noun` | путеводитель | юл күрһәткес |
| `ba:gid:noun` | гид | экскурсия алып барыусы |
| `ba:parom:noun` | паром | (no single-word native term confirmed) |
| `ba:zhurnal:noun` | журнал | баҫма |
| `ba:aprel:noun` | апрель | (international month name) |
| `ba:chek:noun` | чек | (no native term confirmed) |
| `ba:kachestvo:noun` | качество | сифат |
| `ba:kolichestvo:noun` | количество | һан |
| `ba:chinovnik:noun` | чиновник | (no native term confirmed) |
| `ba:ofitser:noun` | офицер | (established internationalism) |
| `ba:entsiklopediya:noun` | энциклопедия | белешмә |
| `ba:litsey:noun` | лицей | (established internationalism) |
| `ba:kvalifikatsiya:noun` | квалификация | белем кимәле |
| `ba:patsient:noun` | пациент | сирле |
| `ba:obshchezhitie:noun` | общежитие | ятаҡ |
| `ba:soobshchenie:noun` | сообщение | хәбәр |
| `ba:uborshchik:noun` | уборщик | таҙартыусы |
| `ba:zaveshchanie:noun` | завещание | васыят |
| `ba:plashch:noun` | плащ | яңғырлыҡ |
| `ba:voskhishchenie:noun` | восхищение | һоҡланыу |
| `ba:volonter:noun` | волонтёр | ирекмән |
| `ba:zachet:noun` | зачёт | (no native term confirmed) |
| `ba:styuardessa:noun` | стюардесса | (no native term confirmed) |
| `ba:rezyume:noun` | резюме | (no native term confirmed) |
| `ba:byudzhet:noun` | бюджет | (established internationalism) |
| `ba:byurokratiya:noun` | бюрократия | (established internationalism) |
| `ba:blyudo:noun` | блюдо | аш |
| `ba:tekhnologiya:noun` | технология | (established internationalism) |
| `ba:chemodan:noun` | чемодан | (no native term confirmed) |
| `ba:nochalnik:noun` | начальник | етәксе |
| `ba:primerochnaya:noun` | примерочная | кейем үлсәү бүлмәһе |
| `ba:dolzhnost:noun` | должность | вазифа |
| `ba:parol:noun` | пароль | (no native term confirmed) |
| `ba:fakultet:noun` | факультет | (established internationalism) |
| `ba:kariera:noun` | карьера | (established internationalism) |
| `ba:gospital:noun` | госпиталь | дауахана |
| `ba:rul:noun` | руль | (no native term confirmed) |
| `ba:puls:noun` | пульс | (established internationalism) |

## 7. Transliteration pass

**426** entries that still carried IPA `transcription` were converted to `transliteration`. Bashkir is now **1,653 / 1,653 (100%)** transliterated; **0** entries use `transcription`.

The pass used the dominant older Bashkir transliteration style already present in the dictionary:

| Cyrillic | Latin | Cyrillic | Latin |
| --- | --- | --- | --- |
| ә | ä | ө | ö |
| ү | ü | ы | ı |
| ғ | ğ | ң | ñ |
| ҡ | q | ҙ | ź |
| ҫ | θ | һ | h |
| х | x | ш | ş |
| ж | ž | ч | č |
| щ | şč | ц | ts |
| ю | yu | я | ya |
| ё | yo | у | w after a vowel, otherwise u |

Examples:

| ID | Word | Old IPA | New transliteration |
| --- | --- | --- | --- |
| `ba:hatyp-alyu:verb` | һатып алыу | `/hatɯp alɯu/` | `hatıp alıw` |
| `ba:bulyu:verb` | булыу | `/bulɯˈu/` | `bulıw` |
| `ba:bireu:verb` | биреү | `/bireˈy/` | `bireü` |
| `ba:eshlau:verb` | эшләү | `/eʃlæˈy/` | `eşläü` |
| `ba:kullanyu:verb` | ҡулланыу | `/qullanɯˈu/` | `qullanıw` |
| `ba:bashlau:verb` | башлау | `/baʃlaˈu/` | `başlaw` |
| `ba:yarzham-iteu:verb` | ярҙам итеү | `/jarðam itey/` | `yarźam iteü` |
| `ba:kurhateu:verb` | күрһәтеү | `/kyrhæteˈy/` | `kürhäteü` |
| `ba:haklau:verb` | һаҡлау | `/haqlaˈu/` | `haqlaw` |
| `ba:yugaltyu:verb` | юғалтыу | `/juʁaltɯˈu/` | `yuğaltıw` |
| `ba:kiseu:verb` | киҫеү | `/kiθeˈy/` | `kiθeü` |
| `ba:yazhyu:verb` | яҙыу | `/jaðɯˈu/` | `yaźıw` |

A follow-up normalisation pass replaced the remaining `š` → `ş`, `ð` → `ź` and `ś`/`s` → `θ` variants in **94** entries. All 1,653 Bashkir transliterations now use `ş`, `ź` and `θ` consistently; 0 entries retain `š`, `ð` or `ś`.

A second variant pass normalised the remaining `ch`/`zh`/`kh`/`ı`/`w` cases in **65** entries: `ch` → `č`, `zh` → `ž`, `kh` → `x` (except the `кһ` sequences), `y` → `ı` where it represented `ы`, and `u` → `w` after vowels. A final separator pass replaced those sequences with an explicit hyphen in **13** entries: `hikhän` → `hik-hän` (and 9 compounds), `käräkheź` → `käräk-heź`, `oshoź` → `os-hoź`, `köshöź` → `kös-höź`. No Bashkir transliteration now contains the `kh` or `sh` digraphs.

## 8. Remaining work at the time of this pass (2026-12-08)

- A2 is **753 / 1,200**; **447** entries remain to reach the floor.
- The loanword candidates in section 6 need native-speaker confirmation before renaming.
