# Tatar transliteration coverage

Generated: 2026-12-08. Scope: all Tatar entries.

All 2279 Tatar entries carry an ASCII Latin `transliteration` and none carries an IPA `transcription`. The 2279 entries below (A1 929, A2 1200, B1 24, B2 126) are readable through the transliteration.

## Decision

Tatar uses no IPA. Every entry carries an ASCII Latin transliteration, which is the learner-facing pronunciation in the dictionary card, word popup and word-of-the-day.

## Transliteration scheme

The scheme is ASCII so that it matches the project IDs and the Tatar verb inventory. It is a readable rendering, not a phonological transcription.

| Cyrillic | Latin | Cyrillic | Latin |
| --- | --- | --- | --- |
| а | a | ә | a |
| б | b | в | v |
| г | g | д | d |
| е | e | ё | yo |
| ж | zh | җ | zh |
| з | z | и | i |
| й | y | к | k |
| л | l | м | m |
| н | n | ң | ng |
| о | o | ө | o |
| п | p | р | r |
| с | s | т | t |
| у | u | ү | u |
| ф | f | х | kh |
| һ | h | ц | ts |
| ч | ch | ш | sh |
| щ | shch | ъ | — |
| ы | y | ь | — |
| э | e | ю | yu |
| я | ya |  |  |

Examples: `җитәкче` → `zhitakche`, `сөйләү` → `soylau`, `кәңәшче` → `kangashche`, `уйлау` → `uylau`, `машина йөртү` → `mashina yortu`.

The only collision in the current data is `ай` (moon/month) and `әй` (interjection), both `ay`. The `sense` field keeps them apart.

## Why no IPA was added

The available sources did not provide Tatar IPA for these words:

- English Wiktionary Tatar entries usually give only the Cyrillic form and the Latin transliteration; the entries checked for `зур`, `дус`, `ир`, `эшче`, `язучы` and `кыйммәт` had no Tatar IPA. The IPA shown on those pages belongs to Bashkir, Tuvan, Klingon or other languages.
- The archived `scripts/archive/migrations/migrate_tt_a1_gap.cjs` IPA map is an internal, unverified list. It covers 95 words, but only 6 current entries lack IPA. Those 6 are listed under “Candidates” below and were deliberately not applied without external confirmation.
- Tatar stress is not marked in the orthography. A rule-based transcription would guess the stress position and would create more false data than it removes.

## Candidates from the archived map (not applied as IPA)

| Entry | Word | Archived IPA | Status |
| --- | --- | --- | --- |
| `tt:kyymmat:noun` | кыйммәт | `/qɯjˈmæt/` | Needs external confirmation |
| `tt:zur:adjective` | зур | `/zur/` | Needs external confirmation |
| `tt:dus:noun` | дус | `/dus/` | Needs external confirmation |
| `tt:ir:noun` | ир | `/ir/` | Needs external confirmation |
| `tt:eshche:noun` | эшче | `/eʃˈtʃe/` | Needs external confirmation |
| `tt:yazuchy:noun` | язучы | `/jazuˈtʃɯ/` | Needs external confirmation |

## Entries without IPA

| Level | ID | Word | Transliteration | Form | File |
| --- | --- | --- | --- | --- | --- |
| A1 | `tt:abi:noun` | әби | `abi` | noun | `tt/a1/family.json` |
| A1 | `tt:abyi:noun` | абый | `abyy` | noun | `tt/a1/family.json` |
| A1 | `tt:ach:adjective` | ач | `ach` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:achkych:noun` | ачкыч | `achkych` | noun | `tt/a1/housing/furniture/general.json` |
| A1 | `tt:achu:verb` | ачу | `achu` | verb | `tt/a1/actions.json` |
| A1 | `tt:achuly:adjective` | ачулы | `achuly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:achy:adjective` | ачы | `achy` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:achyk:adjective` | ачык | `achyk` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:adaple:adjective` | әдәпле | `adaple` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:adebiyat:noun` | әдәбият | `adebiyat` | noun | `tt/a1/education.json` |
| A1 | `tt:aeroport:noun` | аэропорт | `aeroport` | noun | `tt/a1/travel.json` |
| A1 | `tt:aflisun:noun` | әфлисун | `aflisun` | noun | `tt/a1/food.json` |
| A1 | `tt:agach:noun` | агач | `agach` | noun | `tt/a1/weather.json` |
| A1 | `tt:agar:conjunction` | әгәр | `agar` | conjunction | `tt/a1/grammar.json` |
| A1 | `tt:ai:noun` | ай | `ay` | noun | `tt/a1/weather.json` |
| A1 | `tt:aiber:noun` | әйбер | `aiber` | noun | `tt/a1/general.json` |
| A1 | `tt:aitu:verb` | әйтү | `aytu` | verb | `tt/a1/actions.json` |
| A1 | `tt:ak:adjective` | ак | `ak` | adjective | `tt/a1/colors.json` |
| A1 | `tt:akcha:noun` | акча | `akcha` | noun | `tt/a1/clothing.json` |
| A1 | `tt:akh:interjection` | ах | `akh` | interjection | `tt/a1/communication.json` |
| A1 | `tt:akkosh:noun` | аккош | `akkosh` | noun | `tt/a1/animals.json` |
| A1 | `tt:akryn:adjective` | акрын | `akryn` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:aksh:noun` | АКШ | `AKSH` | noun | `tt/a1/geography.json` |
| A1 | `tt:akylly:adjective` | акыллы | `akylly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:al:adjective` | ал | `al` | adjective | `tt/a1/colors.json` |
| A1 | `tt:alar:pronoun` | алар | `alar` | pronoun | `tt/a1/grammar.json` |
| A1 | `tt:alma:noun` | алма | `alma` | noun | `tt/a1/food.json` |
| A1 | `tt:alsu:adjective` | алсу | `alsu` | adjective | `tt/a1/colors.json` |
| A1 | `tt:altmysh-alty:number` | алтмыш алты | `altmysh alty` | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-ber:number` | алтмыш бер | `altmysh ber` | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-bish:number` | алтмыш биш | `altmysh bish` | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-durt:number` | алтмыш дүрт | `altmysh durt` | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-ike:number` | алтмыш ике | `altmysh ike` | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-och:number` | алтмыш өч | `altmysh och` | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-sigez:number` | алтмыш сигез | `altmysh sigez` | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-tugyz:number` | алтмыш тугыз | `altmysh tugyz` | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-zhide:number` | алтмыш җиде | `altmysh zhide` | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh:number` | алтмыш | `altmysh` | number | `tt/a1/numbers.json` |
| A1 | `tt:alty:number` | алты | `alty` | number | `tt/a1/numbers.json` |
| A1 | `tt:altynchy:number` | алтынчы | `altynchy` | number | `tt/a1/numbers.json` |
| A1 | `tt:alu:verb` | алу | `alu` | verb | `tt/a1/actions.json` |
| A1 | `tt:amma:conjunction` | амма | `amma` | conjunction | `tt/a1/grammar.json` |
| A1 | `tt:ana:noun` | ана | `ana` | noun | `tt/a1/family.json` |
| A1 | `tt:ananas:noun` | ананас | `ananas` | noun | `tt/a1/food.json` |
| A1 | `tt:anar:noun` | анар | `anar` | noun | `tt/a1/food.json` |
| A1 | `tt:anda:adverb` | анда | `anda` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:anglatu-1:verb` | аңлату | `anglatu` | verb | `tt/a1/actions.json` |
| A1 | `tt:anglatu:verb` | аңлату | `anglatu` | verb | `tt/a1/actions.json` |
| A1 | `tt:anglau:verb` | аңлау | `anglau` | verb | `tt/a1/actions.json` |
| A1 | `tt:angliya:noun` | Англия | `Angliya` | noun | `tt/a1/geography.json` |
| A1 | `tt:ani:noun` | әни | `ani` | noun | `tt/a1/family.json` |
| A1 | `tt:apa:noun` | апа | `apa` | noun | `tt/a1/family.json` |
| A1 | `tt:aprel:noun` | апрель | `aprel` | noun | `tt/a1/time.json` |
| A1 | `tt:arka:noun` | арка | `arka` | noun | `tt/a1/health.json` |
| A1 | `tt:arygan:adjective` | арыган | `arygan` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:aryslan:noun` | арыслан | `aryslan` | noun | `tt/a1/animals.json` |
| A1 | `tt:arzan:adjective` | арзан | `arzan` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:ash-pesheru:verb` | аш пешерү | `ash pesheru` | verb | `tt/a1/actions.json` |
| A1 | `tt:ash:noun` | аш | `ash` | noun | `tt/a1/food.json` |
| A1 | `tt:ashau:verb` | ашау | `ashau` | verb | `tt/a1/actions.json` |
| A1 | `tt:ashchy:noun` | ашчы | `ashchy` | noun | `tt/a1/work.json` |
| A1 | `tt:ashkhana:noun` | ашханә | `ashkhana` | noun | `tt/a1/leisure.json` |
| A1 | `tt:at:noun` | ат | `at` | noun | `tt/a1/animals.json` |
| A1 | `tt:ata:noun` | ата | `ata` | noun | `tt/a1/family.json` |
| A1 | `tt:atach:noun` | әтәч | `atach` | noun | `tt/a1/animals.json` |
| A1 | `tt:ati:noun` | әти | `ati` | noun | `tt/a1/family.json` |
| A1 | `tt:atna:noun` | атна | `atna` | noun | `tt/a1/time.json` |
| A1 | `tt:avgust:noun` | август | `avgust` | noun | `tt/a1/time.json` |
| A1 | `tt:avtobus:noun` | автобус | `avtobus` | noun | `tt/a1/geography.json` |
| A1 | `tt:avyl:noun` | авыл | `avyl` | noun | `tt/a1/geography.json` |
| A1 | `tt:avyr:adjective` | авыр | `avyr` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:avyrtu:verb` | авырту | `avyrtu` | verb | `tt/a1/actions.json` |
| A1 | `tt:avyru:adjective` | авыру | `avyru` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:avyz:noun` | авыз | `avyz` | noun | `tt/a1/health.json` |
| A1 | `tt:ay:interjection` | ай | `ay` | interjection | `tt/a1/communication.json` |
| A1 | `tt:ayak-kieme:noun` | аяк киеме | `ayak kieme` | noun | `tt/a1/clothing.json` |
| A1 | `tt:ayak:noun` | аяк | `ayak` | noun | `tt/a1/health.json` |
| A1 | `tt:ayu:noun` | аю | `ayu` | noun | `tt/a1/animals.json` |
| A1 | `tt:azyk:noun` | азык | `azyk` | noun | `tt/a1/food.json` |
| A1 | `tt:babai:noun` | бабай | `babay` | noun | `tt/a1/family.json` |
| A1 | `tt:bairam-itu:verb` | бәйрәм итү | `bayram itu` | verb | `tt/a1/actions.json` |
| A1 | `tt:bairam:noun` | бәйрәм | `bayram` | noun | `tt/a1/communication.json` |
| A1 | `tt:baka:noun` | бака | `baka` | noun | `tt/a1/animals.json` |
| A1 | `tt:bakcha:noun` | бакча | `bakcha` | noun | `tt/a1/geography.json` |
| A1 | `tt:bakhetle:adjective` | бәхетле | `bakhetle` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:bakhetsez:adjective` | бәхетсез | `bakhetsez` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:bal-korty:noun` | бал корты | `bal korte` | noun | `tt/a1/animals.json` |
| A1 | `tt:bal:noun` | бал | `bal` | noun | `tt/a1/food.json` |
| A1 | `tt:bala:noun` | бала | `bala` | noun | `tt/a1/family.json` |
| A1 | `tt:balesh:noun` | бәлеш | `balesh` | noun | `tt/a1/food.json` |
| A1 | `tt:balkon:noun` | балкон | `balkon` | noun | `tt/a1/housing/rooms.json` |
| A1 | `tt:balyk:noun` | балык | `balyk` | noun | `tt/a1/animals.json` |
| A1 | `tt:banan:noun` | банан | `banan` | noun | `tt/a1/food.json` |
| A1 | `tt:bar:adjective` | бар | `bar` | adjective | `tt/a1/general.json` |
| A1 | `tt:barange:noun` | бәрәңге | `barange` | noun | `tt/a1/food.json` |
| A1 | `tt:barmak:noun` | бармак | `barmak` | noun | `tt/a1/health.json` |
| A1 | `tt:baru:verb` | бару | `baru` | verb | `tt/a1/actions.json` |
| A1 | `tt:bash-kieme:noun` | баш киеме | `bash kieme` | noun | `tt/a1/clothing.json` |
| A1 | `tt:bash:noun` | баш | `bash` | noun | `tt/a1/health.json` |
| A1 | `tt:bashka:adjective` | башка | `bashka` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:bashkala:noun` | башкала | `bashkala` | noun | `tt/a1/geography.json` |
| A1 | `tt:bashlau:verb` | башлау | `bashlau` | verb | `tt/a1/actions.json` |
| A1 | `tt:bashlyk:noun` | башлык | `bashlyk` | noun | `tt/a1/clothing.json` |
| A1 | `tt:basu:verb` | басу | `basu` | verb | `tt/a1/work.json` |
| A1 | `tt:batyr:adjective` | батыр | `batyr` | adjective | `tt/a1/personality.json` |
| A1 | `tt:baya:noun` | бәя | `baya` | noun | `tt/a1/clothing.json` |
| A1 | `tt:bazar:noun` | базар | `bazar` | noun | `tt/a1/shopping.json` |
| A1 | `tt:beisbolka:noun` | бейсболка | `beisbolka` | noun | `tt/a1/clothing.json` |
| A1 | `tt:belan:postposition` | белән | `belan` | postposition | `tt/a1/grammar.json` |
| A1 | `tt:belu:verb` | белү | `belu` | verb | `tt/a1/actions.json` |
| A1 | `tt:ber-uk:adjective` | бер үк | `ber uk` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:ber:number` | бер | `ber` | number | `tt/a1/numbers.json` |
| A1 | `tt:berenche:number` | беренче | `berenche` | number | `tt/a1/numbers.json` |
| A1 | `tt:berge:adverb` | бергә | `berge` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:berkaychan:adverb` | беркайчан | `berkaychan` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:berket:noun` | бөркет | `berket` | noun | `tt/a1/animals.json` |
| A1 | `tt:bertugan:noun` | бертуган | `bertugan` | noun | `tt/a1/family.json` |
| A1 | `tt:beteru:verb` | бетерү | `beteru` | verb | `tt/a1/actions.json` |
| A1 | `tt:betu:verb` | бетү | `betu` | verb | `tt/a1/actions.json` |
| A1 | `tt:bez:pronoun` | без | `bez` | pronoun | `tt/a1/grammar.json` |
| A1 | `tt:biek:adjective` | биек | `biek` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:bik-nachar:adjective` | бик начар | `bik nachar` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:bik-yakhshy:adjective` | бик яхшы | `bik yakhshy` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:bik:adverb` | бик | `bik` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:bilge:noun` | билге | `bilge` | noun | `tt/a1/education.json` |
| A1 | `tt:biologiya:noun` | биология | `biologiya` | noun | `tt/a1/education.json` |
| A1 | `tt:biru:verb` | бирү | `biru` | verb | `tt/a1/actions.json` |
| A1 | `tt:bish:number` | биш | `bish` | number | `tt/a1/numbers.json` |
| A1 | `tt:bishenche:number` | бишенче | `bishenche` | number | `tt/a1/numbers.json` |
| A1 | `tt:biyalay:noun` | бияләй | `biyalay` | noun | `tt/a1/clothing.json` |
| A1 | `tt:biyu:verb` | бию | `biyu` | verb | `tt/a1/actions.json` |
| A1 | `tt:biyuche:noun` | биюче | `biyuche` | noun | `tt/a1/work.json` |
| A1 | `tt:boek:adjective` | бөек | `boek` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:bolyt:noun` | болыт | `bolyt` | noun | `tt/a1/weather.json` |
| A1 | `tt:bolytly:adjective` | болытлы | `bolytly` | adjective | `tt/a1/weather.json` |
| A1 | `tt:borchak:noun` | борчак | `borchak` | noun | `tt/a1/food.json` |
| A1 | `tt:borchuly:adjective` | борчулы | `borchuly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:boru:verb` | бору | `boru` | verb | `tt/a1/actions.json` |
| A1 | `tt:borych:noun` | борыч | `borych` | noun | `tt/a1/food.json` |
| A1 | `tt:borylu:verb` | борылу | `borylu` | verb | `tt/a1/actions.json` |
| A1 | `tt:boryn:noun` | борын | `boryn` | noun | `tt/a1/health.json` |
| A1 | `tt:botka:noun` | ботка | `botka` | noun | `tt/a1/food.json` |
| A1 | `tt:boz:noun` | боз | `boz` | noun | `tt/a1/weather.json` |
| A1 | `tt:bozhek:noun` | бөҗәк | `bozhek` | noun | `tt/a1/animals.json` |
| A1 | `tt:bozlavyk:noun` | бозлавык | `bozlavyk` | noun | `tt/a1/weather.json` |
| A1 | `tt:bu:determiner` | бу | `bu` | determiner | `tt/a1/grammar.json` |
| A1 | `tt:bugen:adverb` | бүген | `bugen` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:bukhgalter:noun` | бухгалтер | `bukhgalter` | noun | `tt/a1/work.json` |
| A1 | `tt:buldyra-alu:verb` | булдыра алу | `buldyra alu` | verb | `tt/a1/actions.json` |
| A1 | `tt:buldyru:verb` | булдыру | `buldyru` | verb | `tt/a1/actions.json` |
| A1 | `tt:buleshu:verb` | бүлешү | `buleshu` | verb | `tt/a1/actions.json` |
| A1 | `tt:bulma:noun` | бүлмә | `bulma` | noun | `tt/a1/housing/rooms.json` |
| A1 | `tt:bulu:verb` | булу | `bulu` | verb | `tt/a1/actions.json` |
| A1 | `tt:bur:noun` | бур | `bur` | noun | `tt/a1/education.json` |
| A1 | `tt:buran:noun` | буран | `buran` | noun | `tt/a1/weather.json` |
| A1 | `tt:bure:noun` | бүре | `bure` | noun | `tt/a1/animals.json` |
| A1 | `tt:burek:noun` | бүрек | `burek` | noun | `tt/a1/clothing.json` |
| A1 | `tt:burychly-bulu:verb` | бурычлы булу | `burychly bulu` | verb | `tt/a1/actions.json` |
| A1 | `tt:bush:adjective` | буш | `bush` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:chach:noun` | чәч | `chach` | noun | `tt/a1/health.json` |
| A1 | `tt:chachak:noun` | чәчәк | `chachak` | noun | `tt/a1/nature.json` |
| A1 | `tt:chai:noun` | чәй | `chay` | noun | `tt/a1/food.json` |
| A1 | `tt:chak-chak:noun` | чәк-чәк | `chak-chak` | noun | `tt/a1/food.json` |
| A1 | `tt:chakyru:verb` | чакыру | `chakyru` | verb | `tt/a1/actions.json` |
| A1 | `tt:chalbar:noun` | чалбар | `chalbar` | noun | `tt/a1/clothing.json` |
| A1 | `tt:chanechke:noun` | чәнечке | `chanechke` | noun | `tt/a1/objects.json` |
| A1 | `tt:charshambe:noun` | чәршәмбе | `charshambe` | noun | `tt/a1/time.json` |
| A1 | `tt:chashka:noun` | чәшка | `chashka` | noun | `tt/a1/objects.json` |
| A1 | `tt:cheben:noun` | чебен | `cheben` | noun | `tt/a1/animals.json` |
| A1 | `tt:cherki:noun` | черки | `cherki` | noun | `tt/a1/animals.json` |
| A1 | `tt:chiklevek:noun` | чикләвек | `chiklevek` | noun | `tt/a1/food.json` |
| A1 | `tt:chista:adjective` | чиста | `chista` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:chiya:noun` | чия | `chiya` | noun | `tt/a1/food.json` |
| A1 | `tt:chonki:conjunction` | чөнки | `chonki` | conjunction | `tt/a1/grammar.json` |
| A1 | `tt:chul:noun` | чүл | `chul` | noun | `tt/a1/nature.json` |
| A1 | `tt:chypchyk:noun` | чыпчык | `chypchyk` | noun | `tt/a1/animals.json` |
| A1 | `tt:dacha:noun` | дача | `dacha` | noun | `tt/a1/leisure.json` |
| A1 | `tt:daftar:noun` | дәфтәр | `daftar` | noun | `tt/a1/education.json` |
| A1 | `tt:dala:noun` | дала | `dala` | noun | `tt/a1/nature.json` |
| A1 | `tt:dares:noun` | дәрес | `dares` | noun | `tt/a1/education.json` |
| A1 | `tt:dareslek:noun` | дәреслек | `dareslek` | noun | `tt/a1/education.json` |
| A1 | `tt:davam-itu:verb` | дәвам итү | `davam itu` | verb | `tt/a1/actions.json` |
| A1 | `tt:davyl:noun` | давыл | `davyl` | noun | `tt/a1/weather.json` |
| A1 | `tt:dekabr:noun` | декабрь | `dekabr` | noun | `tt/a1/time.json` |
| A1 | `tt:dinggez:noun` | диңгез | `dinggez` | noun | `tt/a1/weather.json` |
| A1 | `tt:direktor:noun` | директор | `direktor` | noun | `tt/a1/education.json` |
| A1 | `tt:divan:noun` | диван | `divan` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:doge:noun` | дөге | `doge` | noun | `tt/a1/food.json` |
| A1 | `tt:dores:adjective` | дөрес | `dores` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:dulkynlangan:adjective` | дулкынланган | `dulkynlangan` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:dungyz:noun` | дуңгыз | `dungyz` | noun | `tt/a1/animals.json` |
| A1 | `tt:durt:number` | дүрт | `durt` | number | `tt/a1/numbers.json` |
| A1 | `tt:durtenche:number` | дүртенче | `durtenche` | number | `tt/a1/numbers.json` |
| A1 | `tt:dus:noun` | дус | `dus` | noun | `tt/a1/communication.json` |
| A1 | `tt:dushambe:noun` | дүшәмбе | `dushambe` | noun | `tt/a1/time.json` |
| A1 | `tt:duslarcha:adjective` | дусларча | `duslarcha` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:duslyk:noun` | дуслык | `duslyk` | noun | `tt/a1/society.json` |
| A1 | `tt:dymly:adjective` | дымлы | `dymly` | adjective | `tt/a1/weather.json` |
| A1 | `tt:echu:verb` | эчү | `echu` | verb | `tt/a1/actions.json` |
| A1 | `tt:egerme-alty:number` | егерме алты | `egerme alty` | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-ber:number` | егерме бер | `egerme ber` | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-bish:number` | егерме биш | `egerme bish` | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-durt:number` | егерме дүрт | `egerme durt` | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-ike:number` | егерме ике | `egerme ike` | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-och:number` | егерме өч | `egerme och` | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-sigez:number` | егерме сигез | `egerme sigez` | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-tugyz:number` | егерме тугыз | `egerme tugyz` | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-zhide:number` | егерме җиде | `egerme zhide` | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme:number` | егерме | `egerme` | number | `tt/a1/numbers.json` |
| A1 | `tt:egylu:verb` | егылу | `egylu` | verb | `tt/a1/actions.json` |
| A1 | `tt:ekonomist:noun` | экономист | `ekonomist` | noun | `tt/a1/work.json` |
| A1 | `tt:el:noun` | ел | `el` | noun | `tt/a1/time.json` |
| A1 | `tt:elan:noun` | елан | `elan` | noun | `tt/a1/animals.json` |
| A1 | `tt:elau:verb` | елау | `elau` | verb | `tt/a1/actions.json` |
| A1 | `tt:elga:noun` | елга | `elga` | noun | `tt/a1/weather.json` |
| A1 | `tt:elmayu:verb` | елмаю | `elmayu` | verb | `tt/a1/actions.json` |
| A1 | `tt:ene:noun` | эне | `ene` | noun | `tt/a1/family.json` |
| A1 | `tt:eremchek:noun` | эремчек | `eremchek` | noun | `tt/a1/food.json` |
| A1 | `tt:esh-1:adverb` | еш | `esh` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:esh:noun` | эш | `esh` | noun | `tt/a1/work.json` |
| A1 | `tt:eshka-ioru:verb` | эшкә йөрү | `eshka yoru` | verb | `tt/a1/actions.json` |
| A1 | `tt:eshlap-alu:verb` | эшләп алу | `eshlap alu` | verb | `tt/a1/actions.json` |
| A1 | `tt:eshlape:noun` | эшләпә | `eshlape` | noun | `tt/a1/clothing.json` |
| A1 | `tt:eshlau:verb` | эшләү | `eshlau` | verb | `tt/a1/actions.json` |
| A1 | `tt:esse:adjective` | эссе | `esse` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:et:noun` | эт | `et` | noun | `tt/a1/animals.json` |
| A1 | `tt:etaru:verb` | этәрү | `etaru` | verb | `tt/a1/actions.json` |
| A1 | `tt:evropa:noun` | Европа | `evropa` | noun | `tt/a1/geography.json` |
| A1 | `tt:ezlau:verb` | эзләү | `ezlau` | verb | `tt/a1/actions.json` |
| A1 | `tt:faidaly:adjective` | файдалы | `faydaly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:fantastik:adjective` | фантастик | `fantastik` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:fevral:noun` | февраль | `fevral` | noun | `tt/a1/time.json` |
| A1 | `tt:fil:noun` | фил | `fil` | noun | `tt/a1/animals.json` |
| A1 | `tt:fizika:noun` | физика | `fizika` | noun | `tt/a1/education.json` |
| A1 | `tt:fizkultura:noun` | физкультура | `fizkultura` | noun | `tt/a1/education.json` |
| A1 | `tt:frantsiya:noun` | Франция | `Frantsiya` | noun | `tt/a1/geography.json` |
| A1 | `tt:futbol:noun` | футбол | `futbol` | noun | `tt/a1/sports.json` |
| A1 | `tt:futbolka:noun` | футболка | `futbolka` | noun | `tt/a1/clothing.json` |
| A1 | `tt:gadi:adjective` | гади | `gadi` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:gaila:noun` | гаилә | `gaila` | noun | `tt/a1/family.json` |
| A1 | `tt:galim:noun` | галим | `galim` | noun | `tt/a1/work.json` |
| A1 | `tt:galstuk:noun` | галстук | `galstuk` | noun | `tt/a1/clothing.json` |
| A1 | `tt:garazh:noun` | гараж | `garazh` | noun | `tt/a1/transport.json` |
| A1 | `tt:gazhap:adjective` | гаҗәп | `gazhap` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:gazhaplangan:adjective` | гаҗәпләнгән | `gazhaplangan` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:geografiya:noun` | география | `geografiya` | noun | `tt/a1/education.json` |
| A1 | `tt:gomba:noun` | гөмбә | `gomba` | noun | `tt/a1/nature.json` |
| A1 | `tt:gorur:adjective` | горур | `gorur` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:gretsiya:noun` | Греция | `Gretsiya` | noun | `tt/a1/geography.json` |
| A1 | `tt:grusha:noun` | груша | `grusha` | noun | `tt/a1/food.json` |
| A1 | `tt:gyna:particle` | гына | `gyna` | particle | `tt/a1/grammar.json` |
| A1 | `tt:gyynvar:noun` | гыйнвар | `gyynvar` | noun | `tt/a1/time.json` |
| A1 | `tt:ham:conjunction` | һәм | `ham` | conjunction | `tt/a1/grammar.json` |
| A1 | `tt:har:determiner` | һәр | `har` | determiner | `tt/a1/grammar.json` |
| A1 | `tt:harvakyt:adverb` | һәрвакыт | `harvakyt` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:hava:noun` | һава | `hava` | noun | `tt/a1/weather.json` |
| A1 | `tt:idan:noun` | идән | `idan` | noun | `tt/a1/housing/rooms.json` |
| A1 | `tt:idara-itu:verb` | идарә итү | `idara itu` | verb | `tt/a1/actions.json` |
| A1 | `tt:ikau:number` | икәү | `ikau` | number | `tt/a1/numbers.json` |
| A1 | `tt:ike:number` | ике | `ike` | number | `tt/a1/numbers.json` |
| A1 | `tt:ikenche:number` | икенче | `ikenche` | number | `tt/a1/numbers.json` |
| A1 | `tt:ikmak:noun` | икмәк | `ikmak` | noun | `tt/a1/food.json` |
| A1 | `tt:il:noun` | ил | `il` | noun | `tt/a1/geography.json` |
| A1 | `tt:ille-alty:number` | илле алты | `ille alty` | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-ber:number` | илле бер | `ille ber` | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-bish:number` | илле биш | `ille bish` | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-durt:number` | илле дүрт | `ille durt` | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-ike:number` | илле ике | `ille ike` | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-och:number` | илле өч | `ille och` | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-sigez:number` | илле сигез | `ille sigez` | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-tugyz:number` | илле тугыз | `ille tugyz` | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-zhide:number` | илле җиде | `ille zhide` | number | `tt/a1/numbers.json` |
| A1 | `tt:ille:number` | илле | `ille` | number | `tt/a1/numbers.json` |
| A1 | `tt:iman:noun` | имән | `iman` | noun | `tt/a1/nature.json` |
| A1 | `tt:iogeru:verb` | йөгерү | `yogeru` | verb | `tt/a1/actions.json` |
| A1 | `tt:ioklarga-yatu:verb` | йокларга яту | `yoklarga yatu` | verb | `tt/a1/actions.json` |
| A1 | `tt:ioklau:verb` | йоклау | `yoklau` | verb | `tt/a1/actions.json` |
| A1 | `tt:iomshak:adjective` | йомшак | `yomshak` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:iomyrka:noun` | йомырка | `yomyrka` | noun | `tt/a1/food.json` |
| A1 | `tt:iozu:verb` | йөзү | `yozu` | verb | `tt/a1/actions.json` |
| A1 | `tt:ipi:noun` | ипи | `ipi` | noun | `tt/a1/food.json` |
| A1 | `tt:iptesh:noun` | иптәш | `iptesh` | noun | `tt/a1/society.json` |
| A1 | `tt:ir-at:noun` | ир-ат | `ir-at` | noun | `tt/a1/family.json` |
| A1 | `tt:ir:noun` | ир | `ir` | noun | `tt/a1/family.json` |
| A1 | `tt:iren:noun` | ирен | `iren` | noun | `tt/a1/health.json` |
| A1 | `tt:irta:noun` | иртә | `irta` | noun | `tt/a1/time.json` |
| A1 | `tt:irtaga:adverb` | иртәгә | `irtaga` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:irtange-ash:noun` | иртәнге аш | `irtange ash` | noun | `tt/a1/food.json` |
| A1 | `tt:irtange-ashny-ashau:verb` | иртәнге ашны ашау | `irtange ashny ashau` | verb | `tt/a1/actions.json` |
| A1 | `tt:irtange:adjective` | иртәнге | `irtange` | adjective | `tt/a1/time.json` |
| A1 | `tt:isanmesez:interjection` | исәнмесез | `isanmesez` | interjection | `tt/a1/communication.json` |
| A1 | `tt:isem:noun` | исем | `isem` | noun | `tt/a1/general.json` |
| A1 | `tt:ishegaldy:noun` | ишегалды | `ishegaldy` | noun | `tt/a1/housing/rooms.json` |
| A1 | `tt:ishek:noun` | ишек | `ishek` | noun | `tt/a1/housing/rooms.json` |
| A1 | `tt:ishetu:verb` | ишетү | `ishetu` | verb | `tt/a1/actions.json` |
| A1 | `tt:iske:adjective` | иске | `iske` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:iskitkech-yakhshy:adjective` | искиткеч яхшы | `iskitkech yakhshy` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:ispaniya:noun` | Испания | `Ispaniya` | noun | `tt/a1/geography.json` |
| A1 | `tt:italiya:noun` | Италия | `Italiya` | noun | `tt/a1/geography.json` |
| A1 | `tt:itek:noun` | итек | `itek` | noun | `tt/a1/clothing.json` |
| A1 | `tt:itu:verb` | итү | `itu` | verb | `tt/a1/actions.json` |
| A1 | `tt:iya-bulu:verb` | ия булу | `iya bulu` | verb | `tt/a1/actions.json` |
| A1 | `tt:iyak:noun` | ияк | `iyak` | noun | `tt/a1/health.json` |
| A1 | `tt:iyaru:verb` | иярү | `iyaru` | verb | `tt/a1/actions.json` |
| A1 | `tt:iyul:noun` | июль | `iyul` | noun | `tt/a1/time.json` |
| A1 | `tt:iyun:noun` | июнь | `iyun` | noun | `tt/a1/time.json` |
| A1 | `tt:kabak:noun` | кабак | `kabak` | noun | `tt/a1/food.json` |
| A1 | `tt:kabatlau:verb` | кабатлау | `kabatlau` | verb | `tt/a1/actions.json` |
| A1 | `tt:kabesta:noun` | кәбестә | `kabesta` | noun | `tt/a1/food.json` |
| A1 | `tt:kabinet:noun` | кабинет | `kabinet` | noun | `tt/a1/education.json` |
| A1 | `tt:kaen:noun` | каен | `kaen` | noun | `tt/a1/nature.json` |
| A1 | `tt:kaesh:noun` | каеш | `kaesh` | noun | `tt/a1/clothing.json` |
| A1 | `tt:kafe:noun` | кафе | `kafe` | noun | `tt/a1/food.json` |
| A1 | `tt:kagaz:noun` | кәгазь | `kagaz` | noun | `tt/a1/objects.json` |
| A1 | `tt:kaitu:verb` | кайту | `kaytu` | verb | `tt/a1/actions.json` |
| A1 | `tt:kalem:noun` | каләм | `kalem` | noun | `tt/a1/education.json` |
| A1 | `tt:kalu:verb` | калу | `kalu` | verb | `tt/a1/actions.json` |
| A1 | `tt:kalyn:adjective` | калын | `kalyn` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kamil:adjective` | камил | `kamil` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kamysh:noun` | камыш | `kamysh` | noun | `tt/a1/nature.json` |
| A1 | `tt:kar:noun` | кар | `kar` | noun | `tt/a1/weather.json` |
| A1 | `tt:kara:adjective` | кара | `kara` | adjective | `tt/a1/colors.json` |
| A1 | `tt:karandash:noun` | карандаш | `karandash` | noun | `tt/a1/objects.json` |
| A1 | `tt:karangy:adjective` | караңгы | `karangy` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:karap-toru:verb` | карап тору | `karap toru` | verb | `tt/a1/media.json` |
| A1 | `tt:karar-itu:verb` | карар итү | `karar itu` | verb | `tt/a1/actions.json` |
| A1 | `tt:karau:verb` | карау | `karau` | verb | `tt/a1/actions.json` |
| A1 | `tt:karavat:noun` | карават | `karavat` | noun | `tt/a1/housing/furniture/bedroom.json` |
| A1 | `tt:karbys:noun` | карбыз | `karbys` | noun | `tt/a1/food.json` |
| A1 | `tt:karga:noun` | карга | `karga` | noun | `tt/a1/animals.json` |
| A1 | `tt:karly:adjective` | карлы | `karly` | adjective | `tt/a1/weather.json` |
| A1 | `tt:karlygach:noun` | карлыгач | `karlygach` | noun | `tt/a1/animals.json` |
| A1 | `tt:karlygan:noun` | карлыган | `karlygan` | noun | `tt/a1/food.json` |
| A1 | `tt:kart:adjective` | карт | `kart` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:karte:noun` | кәртә | `karte` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:kash:noun` | каш | `kash` | noun | `tt/a1/health.json` |
| A1 | `tt:kashyk:noun` | кашык | `kashyk` | noun | `tt/a1/objects.json` |
| A1 | `tt:kat:noun` | кат | `kat` | noun | `tt/a1/housing/rooms.json` |
| A1 | `tt:katnashu:verb` | катнашу | `katnashu` | verb | `tt/a1/actions.json` |
| A1 | `tt:katy:adjective` | каты | `katy` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:katyk:noun` | катык | `katyk` | noun | `tt/a1/food.json` |
| A1 | `tt:kavyn:noun` | кавын | `kavyn` | noun | `tt/a1/food.json` |
| A1 | `tt:kaychan:adverb` | кайчан | `kaychan` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:kayda:adverb` | кайда | `kayda` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:kaymak:noun` | каймак | `kaymak` | noun | `tt/a1/food.json` |
| A1 | `tt:kaynar:adjective` | кайнар | `kaynar` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kayvakyt:adverb` | кайвакыт | `kayvakyt` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:kaz:noun` | каз | `kaz` | noun | `tt/a1/animals.json` |
| A1 | `tt:kazha:noun` | кәҗә | `kazha` | noun | `tt/a1/animals.json` |
| A1 | `tt:kechkena:adjective` | кечкенә | `kechkena` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kefir:noun` | кефир | `kefir` | noun | `tt/a1/food.json` |
| A1 | `tt:kelu:verb` | көлү | `kelu` | verb | `tt/a1/emotions.json` |
| A1 | `tt:kem:pronoun` | кем | `kem` | pronoun | `tt/a1/grammar.json` |
| A1 | `tt:kerfek:noun` | керфек | `kerfek` | noun | `tt/a1/health.json` |
| A1 | `tt:kerpe:noun` | керпе | `kerpe` | noun | `tt/a1/animals.json` |
| A1 | `tt:keshe:noun` | кеше | `keshe` | noun | `tt/a1/family.json` |
| A1 | `tt:khaerle-irta:phrase` | хәерле иртә | `khaerle irta` | phrase | `tt/a1/communication.json` |
| A1 | `tt:khalat:noun` | халат | `khalat` | noun | `tt/a1/clothing.json` |
| A1 | `tt:khalyk:noun` | халык | `khalyk` | noun | `tt/a1/society.json` |
| A1 | `tt:kharef:noun` | хәреф | `kharef` | noun | `tt/a1/grammar.json` |
| A1 | `tt:khastakhana:noun` | хастаханә | `khastakhana` | noun | `tt/a1/health.json` |
| A1 | `tt:khat:noun` | хат | `khat` | noun | `tt/a1/communication.json` |
| A1 | `tt:khata:adjective` | хата | `khata` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:khaterlau:verb` | хәтерләү | `khaterlau` | verb | `tt/a1/actions.json` |
| A1 | `tt:khatyn-kyz:noun` | хатын-кыз | `khatyn-kyz` | noun | `tt/a1/family.json` |
| A1 | `tt:khatyn:noun` | хатын | `khatyn` | noun | `tt/a1/family.json` |
| A1 | `tt:khayvan:noun` | хайван | `khayvan` | noun | `tt/a1/animals.json` |
| A1 | `tt:khazer:adverb` | хәзер | `khazer` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:khikaya:noun` | хикәя | `khikaya` | noun | `tt/a1/communication.json` |
| A1 | `tt:khimiya:noun` | химия | `khimiya` | noun | `tt/a1/education.json` |
| A1 | `tt:kibet:noun` | кибет | `kibet` | noun | `tt/a1/geography.json` |
| A1 | `tt:kich:noun` | кич | `kich` | noun | `tt/a1/time.json` |
| A1 | `tt:kicha:adverb` | кичә | `kicha` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:kichke-ash:noun` | кичке аш | `kichke ash` | noun | `tt/a1/food.json` |
| A1 | `tt:kichke:adjective` | кичке | `kichke` | adjective | `tt/a1/time.json` |
| A1 | `tt:kiem:noun` | кием | `kiem` | noun | `tt/a1/clothing.json` |
| A1 | `tt:kilep-zhitu:verb` | килеп җитү | `kilep zhitu` | verb | `tt/a1/actions.json` |
| A1 | `tt:kileshmaw:verb` | килешмәү | `kileshmau` | verb | `tt/a1/communication.json` |
| A1 | `tt:kileshu:verb` | килешү | `kileshu` | verb | `tt/a1/communication.json` |
| A1 | `tt:kilogramm:noun` | килограмм | `kilogramm` | noun | `tt/a1/measurement.json` |
| A1 | `tt:kilu:verb` | килү | `kilu` | verb | `tt/a1/actions.json` |
| A1 | `tt:kim:adjective` | ким | `kim` | adjective | `tt/a1/general.json` |
| A1 | `tt:king:adjective` | киң | `king` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kino:noun` | кино | `kino` | noun | `tt/a1/leisure.json` |
| A1 | `tt:kirak-bulu:verb` | кирәк булу | `kirak bulu` | verb | `tt/a1/actions.json` |
| A1 | `tt:kirakle:adjective` | кирәкле | `kirakle` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kiraksez:adjective` | кирәксез | `kiraksez` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kisher:noun` | кишер | `kisher` | noun | `tt/a1/food.json` |
| A1 | `tt:kisu:verb` | кисү | `kisu` | verb | `tt/a1/actions.json` |
| A1 | `tt:kitap:noun` | китап | `kitap` | noun | `tt/a1/education.json` |
| A1 | `tt:kiteru:verb` | китерү | `kiteru` | verb | `tt/a1/actions.json` |
| A1 | `tt:kitu:verb` | китү | `kitu` | verb | `tt/a1/actions.json` |
| A1 | `tt:kiyu:verb` | кию | `kiyu` | verb | `tt/a1/actions.json` |
| A1 | `tt:klass:noun` | класс | `klass` | noun | `tt/a1/education.json` |
| A1 | `tt:koch:noun` | көч | `koch` | noun | `tt/a1/general.json` |
| A1 | `tt:kochle:adjective` | көчле | `kochle` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kochsez:adjective` | көчсез | `kochsez` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kofe:noun` | кофе | `kofe` | noun | `tt/a1/food.json` |
| A1 | `tt:kofta:noun` | кофта | `kofta` | noun | `tt/a1/clothing.json` |
| A1 | `tt:kolak:noun` | колак | `kolak` | noun | `tt/a1/health.json` |
| A1 | `tt:kolkele:adjective` | көлкеле | `kolkele` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kom:noun` | ком | `kom` | noun | `tt/a1/nature.json` |
| A1 | `tt:kompyuter:noun` | компьютер | `kompyuter` | noun | `tt/a1/education.json` |
| A1 | `tt:kon:noun` | көн | `kon` | noun | `tt/a1/time.json` |
| A1 | `tt:konbatysh:noun` | көнбатыш | `konbatysh` | noun | `tt/a1/navigation.json` |
| A1 | `tt:konchygysh:noun` | көнчыгыш | `konchygysh` | noun | `tt/a1/navigation.json` |
| A1 | `tt:kondes:adverb` | көндез | `kondes` | adverb | `tt/a1/time.json` |
| A1 | `tt:konggyrt:adjective` | коңгырт | `konggyrt` | adjective | `tt/a1/colors.json` |
| A1 | `tt:kontsert:noun` | концерт | `kontsert` | noun | `tt/a1/activities.json` |
| A1 | `tt:konyak:noun` | көньяк | `konyak` | noun | `tt/a1/navigation.json` |
| A1 | `tt:korsak:noun` | корсак | `korsak` | noun | `tt/a1/health.json` |
| A1 | `tt:kory:adjective` | коры | `kory` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kosh:noun` | кош | `kosh` | noun | `tt/a1/animals.json` |
| A1 | `tt:kotu:verb` | көтү | `kotu` | verb | `tt/a1/actions.json` |
| A1 | `tt:koyash:noun` | кояш | `koyash` | noun | `tt/a1/weather.json` |
| A1 | `tt:koyashly:adjective` | кояшлы | `koyashly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:koymak:noun` | коймак | `koymak` | noun | `tt/a1/food.json` |
| A1 | `tt:koyme:noun` | көймә | `koyme` | noun | `tt/a1/transport.json` |
| A1 | `tt:koz:noun` | көз | `koz` | noun | `tt/a1/time.json` |
| A1 | `tt:kozge:noun` | көзге | `kozge` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:kreslo:noun` | кресло | `kreslo` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:krossovka:noun` | кроссовка | `krossovka` | noun | `tt/a1/clothing.json` |
| A1 | `tt:kuak:noun` | куак | `kuak` | noun | `tt/a1/nature.json` |
| A1 | `tt:kubalak:noun` | күбәләк | `kubalak` | noun | `tt/a1/animals.json` |
| A1 | `tt:kuchu:verb` | күчү | `kuchu` | verb | `tt/a1/actions.json` |
| A1 | `tt:kugarchen:noun` | күгәрчен | `kugarchen` | noun | `tt/a1/animals.json` |
| A1 | `tt:kuk:noun` | күк | `kuk` | noun | `tt/a1/nature.json` |
| A1 | `tt:kuke:noun` | күке | `kuke` | noun | `tt/a1/animals.json` |
| A1 | `tt:kukhnya:noun` | кухня | `kukhnya` | noun | `tt/a1/housing/rooms.json` |
| A1 | `tt:kukrau:noun` | күкрәү | `kukrau` | noun | `tt/a1/weather.json` |
| A1 | `tt:kukuruz:noun` | кукуруз | `kukuruz` | noun | `tt/a1/food.json` |
| A1 | `tt:kul-1:noun` | күл | `kul` | noun | `tt/a1/nature.json` |
| A1 | `tt:kul:noun` | кул | `kul` | noun | `tt/a1/health.json` |
| A1 | `tt:kullanu:verb` | куллану | `kullanu` | verb | `tt/a1/actions.json` |
| A1 | `tt:kulmak:noun` | күлмәк | `kulmak` | noun | `tt/a1/clothing.json` |
| A1 | `tt:kunak:noun` | кунак | `kunak` | noun | `tt/a1/society.json` |
| A1 | `tt:kunegular-yasau:verb` | күнегүләр ясау | `kunegular yasau` | verb | `tt/a1/actions.json` |
| A1 | `tt:kungele-kaitkan:adjective` | күңеле кайткан | `kungele kaytkan` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kup:adjective` | күп | `kup` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kuper:noun` | күпер | `kuper` | noun | `tt/a1/navigation.json` |
| A1 | `tt:kura-zhilege:noun` | кура җиләге | `kura zhilege` | noun | `tt/a1/food.json` |
| A1 | `tt:kurkak:adjective` | куркак | `kurkak` | adjective | `tt/a1/personality.json` |
| A1 | `tt:kurkam:adjective` | күркәм | `kurkam` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kurke:noun` | күркә | `kurke` | noun | `tt/a1/animals.json` |
| A1 | `tt:kurku:verb` | курку | `kurku` | verb | `tt/a1/emotions.json` |
| A1 | `tt:kurkynych:adjective` | куркыныч | `kurkynych` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kurkynychsyz:adjective` | куркынычсыз | `kurkynychsyz` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kursatu:verb` | күрсәтү | `kursatu` | verb | `tt/a1/actions.json` |
| A1 | `tt:kurshe:noun` | күрше | `kurshe` | noun | `tt/a1/society.json` |
| A1 | `tt:kurtka:noun` | куртка | `kurtka` | noun | `tt/a1/clothing.json` |
| A1 | `tt:kuru:verb` | күрү | `kuru` | verb | `tt/a1/actions.json` |
| A1 | `tt:kurykkan:adjective` | курыккан | `kurykkan` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kuyan:noun` | куян | `kuyan` | noun | `tt/a1/animals.json` |
| A1 | `tt:kuz:noun` | күз | `kuz` | noun | `tt/a1/health.json` |
| A1 | `tt:kuzlek:noun` | күзлек | `kuzlek` | noun | `tt/a1/clothing.json` |
| A1 | `tt:kvadrat:noun` | квадрат | `kvadrat` | noun | `tt/a1/shapes.json` |
| A1 | `tt:kyimmat:adjective` | кыйммәт | `kyymmat` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kyiyn:adjective` | кыйын | `kyyyn` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kyr:noun` | кыр | `kyr` | noun | `tt/a1/nature.json` |
| A1 | `tt:kyrau:noun` | кырау | `kyrau` | noun | `tt/a1/weather.json` |
| A1 | `tt:kyrmyska:noun` | кырмыска | `kyrmyska` | noun | `tt/a1/animals.json` |
| A1 | `tt:kyryk-alty:number` | кырык алты | `kyryk alty` | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-ber:number` | кырык бер | `kyryk ber` | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-bish:number` | кырык биш | `kyryk bish` | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-durt:number` | кырык дүрт | `kyryk durt` | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-ike:number` | кырык ике | `kyryk ike` | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-och:number` | кырык өч | `kyryk och` | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-sigez:number` | кырык сигез | `kyryk sigez` | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-tugyz:number` | кырык тугыз | `kyryk tugyz` | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-zhide:number` | кырык җиде | `kyryk zhide` | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk:number` | кырык | `kyryk` | number | `tt/a1/numbers.json` |
| A1 | `tt:kysh:noun` | кыш | `kysh` | noun | `tt/a1/time.json` |
| A1 | `tt:kyshky:adjective` | кышкы | `kyshky` | adjective | `tt/a1/time.json` |
| A1 | `tt:kyska:adjective` | кыска | `kyska` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kystybyi:noun` | кыстыбый | `kystybyy` | noun | `tt/a1/food.json` |
| A1 | `tt:kyyar:noun` | кыяр | `kyyar` | noun | `tt/a1/food.json` |
| A1 | `tt:kyz:noun` | кыз | `kyz` | noun | `tt/a1/family.json` |
| A1 | `tt:kyzgylt-sary:adjective` | кызгылт сары | `kyzgylt sary` | adjective | `tt/a1/colors.json` |
| A1 | `tt:kyzykly:adjective` | кызыклы | `kyzykly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kyzyksyz:adjective` | кызыксыз | `kyzyksyz` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kyzyl:adjective` | кызыл | `kyzyl` | adjective | `tt/a1/colors.json` |
| A1 | `tt:lachyn:noun` | лачын | `lachyn` | noun | `tt/a1/animals.json` |
| A1 | `tt:laklak:noun` | ләкләк | `laklak` | noun | `tt/a1/animals.json` |
| A1 | `tt:lampa:noun` | лампа | `lampa` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:lazzat-alu:verb` | ләззәт алу | `lazzat alu` | verb | `tt/a1/actions.json` |
| A1 | `tt:lekin:conjunction` | ләкин | `lekin` | conjunction | `tt/a1/grammar.json` |
| A1 | `tt:lift:noun` | лифт | `lift` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:limon:noun` | лимон | `limon` | noun | `tt/a1/food.json` |
| A1 | `tt:mache:noun` | мәче | `mache` | noun | `tt/a1/animals.json` |
| A1 | `tt:mai:noun` | май | `may` | noun | `tt/a1/food.json` |
| A1 | `tt:makaron:noun` | макарон | `makaron` | noun | `tt/a1/food.json` |
| A1 | `tt:maktap:noun` | мәктәп | `maktap` | noun | `tt/a1/geography.json` |
| A1 | `tt:mangay:noun` | маңгай | `mangay` | noun | `tt/a1/health.json` |
| A1 | `tt:markhamatle:adjective` | мәрхәмәтле | `markhamatle` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:mart:noun` | март | `mart` | noun | `tt/a1/time.json` |
| A1 | `tt:mashgul:adjective` | мәшгуль | `mashgul` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:mashina-iortu:verb` | машина йөртү | `mashina yortu` | verb | `tt/a1/actions.json` |
| A1 | `tt:mashina:noun` | машина | `mashina` | noun | `tt/a1/geography.json` |
| A1 | `tt:matematika:noun` | математика | `matematika` | noun | `tt/a1/education.json` |
| A1 | `tt:matur:adjective` | матур | `matur` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:may:noun` | май | `may` | noun | `tt/a1/time.json` |
| A1 | `tt:maydan:noun` | мәйдан | `maydan` | noun | `tt/a1/navigation.json` |
| A1 | `tt:maymyl:noun` | маймыл | `maymyl` | noun | `tt/a1/animals.json` |
| A1 | `tt:medsestra:noun` | медсестра | `medsestra` | noun | `tt/a1/work.json` |
| A1 | `tt:mender:noun` | мендәр | `mender` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:meng:number` | мең | `meng` | number | `tt/a1/numbers.json` |
| A1 | `tt:menu:verb` | менү | `menu` | verb | `tt/a1/actions.json` |
| A1 | `tt:metr:noun` | метр | `metr` | noun | `tt/a1/measurement.json` |
| A1 | `tt:metro:noun` | метро | `metro` | noun | `tt/a1/transport.json` |
| A1 | `tt:min:pronoun` | мин | `min` | pronoun | `tt/a1/grammar.json` |
| A1 | `tt:minut:noun` | минут | `minut` | noun | `tt/a1/time.json` |
| A1 | `tt:mohim:adjective` | мөһим | `mohim` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:momkin-tugel:adjective` | мөмкин түгел | `momkin tugel` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:momkin:adjective` | мөмкин | `momkin` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:monda:adverb` | монда | `monda` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:mongly:adjective` | моңлы | `mongly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:morozhenoe:noun` | мороженое | `morozhenoe` | noun | `tt/a1/food.json` |
| A1 | `tt:mototsikl:noun` | мотоцикл | `mototsikl` | noun | `tt/a1/transport.json` |
| A1 | `tt:muk:noun` | мүк | `muk` | noun | `tt/a1/nature.json` |
| A1 | `tt:muyen:noun` | муен | `muyen` | noun | `tt/a1/health.json` |
| A1 | `tt:muzey:noun` | музей | `muzey` | noun | `tt/a1/leisure.json` |
| A1 | `tt:muzyka:noun` | музыка | `muzyka` | noun | `tt/a1/arts.json` |
| A1 | `tt:nachar:adjective` | начар | `nachar` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:nafrat-itu:verb` | нәфрәт итү | `nafrat itu` | verb | `tt/a1/actions.json` |
| A1 | `tt:namusly:adjective` | намуслы | `namusly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:narat:noun` | нарат | `narat` | noun | `tt/a1/nature.json` |
| A1 | `tt:narsa:pronoun` | нәрсә | `narsa` | pronoun | `tt/a1/general.json` |
| A1 | `tt:ni-ochen:phrase` | ни өчен | `ni ochen` | phrase | `tt/a1/grammar.json` |
| A1 | `tt:nicek:adverb` | ничек | `nicek` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:nicha:adverb` | ничә | `nicha` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:nol:number` | ноль | `nol` | number | `tt/a1/numbers.json` |
| A1 | `tt:noski:noun` | носки | `noski` | noun | `tt/a1/clothing.json` |
| A1 | `tt:noyabr:noun` | ноябрь | `noyabr` | noun | `tt/a1/time.json` |
| A1 | `tt:och:number` | өч | `och` | number | `tt/a1/numbers.json` |
| A1 | `tt:ochen:postposition` | өчен | `ochen` | postposition | `tt/a1/grammar.json` |
| A1 | `tt:ochenche:number` | өченче | `ochenche` | number | `tt/a1/numbers.json` |
| A1 | `tt:ochpochmak:noun` | өчпочмак | `ochpochmak` | noun | `tt/a1/food.json` |
| A1 | `tt:ochrashu:verb` | очрашу | `ochrashu` | verb | `tt/a1/actions.json` |
| A1 | `tt:ochu:verb` | очу | `ochu` | verb | `tt/a1/actions.json` |
| A1 | `tt:oi:noun` | өй | `oy` | noun | `tt/a1/geography.json` |
| A1 | `tt:oiranu:verb` | өйрәнү | `oyranu` | verb | `tt/a1/actions.json` |
| A1 | `tt:oktyabr:noun` | октябрь | `oktyabr` | noun | `tt/a1/time.json` |
| A1 | `tt:omet-itu:verb` | өмет итү | `omet itu` | verb | `tt/a1/actions.json` |
| A1 | `tt:on:noun` | он | `on` | noun | `tt/a1/food.json` |
| A1 | `tt:onlain:adjective` | онлайн | `onlayn` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:onytu:verb` | оныту | `onytu` | verb | `tt/a1/actions.json` |
| A1 | `tt:orlyk:noun` | орлык | `orlyk` | noun | `tt/a1/nature.json` |
| A1 | `tt:oshash:adjective` | ошаш | `oshash` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:oshatu:verb` | ошату | `oshatu` | verb | `tt/a1/actions.json` |
| A1 | `tt:ostal:noun` | өстәл | `ostal` | noun | `tt/a1/housing/furniture/general.json` |
| A1 | `tt:ostau:verb` | өстәү | `ostau` | verb | `tt/a1/actions.json` |
| A1 | `tt:ostenda:postposition` | өстендә | `ostenda` | postposition | `tt/a1/grammar.json` |
| A1 | `tt:ozyn:adjective` | озын | `ozyn` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:palas:noun` | палас | `palas` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:panjeshambe:noun` | пәнҗешәмбе | `panzheshambe` | noun | `tt/a1/time.json` |
| A1 | `tt:parde:noun` | пәрдә | `parde` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:parikmakher:noun` | парикмахер | `parikmakher` | noun | `tt/a1/work.json` |
| A1 | `tt:park:noun` | парк | `park` | noun | `tt/a1/leisure.json` |
| A1 | `tt:pasta:noun` | паста | `pasta` | noun | `tt/a1/food.json` |
| A1 | `tt:pechene:noun` | печенье | `pechene` | noun | `tt/a1/food.json` |
| A1 | `tt:pesheru:verb` | пешерү | `pesheru` | verb | `tt/a1/actions.json` |
| A1 | `tt:pitstsa:noun` | пицца | `pitstsa` | noun | `tt/a1/food.json` |
| A1 | `tt:pizhama:noun` | пижама | `pizhama` | noun | `tt/a1/clothing.json` |
| A1 | `tt:plasch:noun` | плащ | `plasch` | noun | `tt/a1/clothing.json` |
| A1 | `tt:plita:noun` | плита | `plita` | noun | `tt/a1/housing/appliances.json` |
| A1 | `tt:poezd:noun` | поезд | `poezd` | noun | `tt/a1/geography.json` |
| A1 | `tt:polka:noun` | полка | `polka` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:pomidor:noun` | помидор | `pomidor` | noun | `tt/a1/food.json` |
| A1 | `tt:populyar:adjective` | популяр | `populyar` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:port:noun` | порт | `port` | noun | `tt/a1/navigation.json` |
| A1 | `tt:portfel:noun` | портфель | `portfel` | noun | `tt/a1/education.json` |
| A1 | `tt:programma:noun` | программа | `programma` | noun | `tt/a1/technology.json` |
| A1 | `tt:programmist:noun` | программист | `programmist` | noun | `tt/a1/work.json` |
| A1 | `tt:prostynya:noun` | простыня | `prostynya` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:pychak:noun` | пычак | `pychak` | noun | `tt/a1/objects.json` |
| A1 | `tt:pychrak:adjective` | пычрак | `pychrak` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:rakhmat-aitu:verb` | рәхмәт әйтү | `rakhmat aytu` | verb | `tt/a1/actions.json` |
| A1 | `tt:rakhmat:interjection` | рәхмәт | `rakhmat` | interjection | `tt/a1/communication.json` |
| A1 | `tt:rakhmat:noun` | рәхмәт | `rakhmat` | noun | `tt/a1/communication.json` |
| A1 | `tt:rasem-yasau:verb` | рәсем ясау | `rasem yasau` | verb | `tt/a1/actions.json` |
| A1 | `tt:rasem:noun` | рәсем | `rasem` | noun | `tt/a1/leisure.json` |
| A1 | `tt:restoran:noun` | ресторан | `restoran` | noun | `tt/a1/food.json` |
| A1 | `tt:riza-bulu:verb` | риза булу | `riza bulu` | verb | `tt/a1/actions.json` |
| A1 | `tt:rizyk:noun` | ризык | `rizyk` | noun | `tt/a1/food.json` |
| A1 | `tt:rossiya:noun` | Россия | `Rossiya` | noun | `tt/a1/geography.json` |
| A1 | `tt:ruchka:noun` | ручка | `ruchka` | noun | `tt/a1/education.json` |
| A1 | `tt:saf:adjective` | саф | `saf` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:sagat:noun` | сәгать | `sagat` | noun | `tt/a1/time.json` |
| A1 | `tt:sagynu:verb` | сагыну | `sagynu` | verb | `tt/a1/actions.json` |
| A1 | `tt:sai:adjective` | сай | `sai` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:sailau:verb` | сайлау | `saylau` | verb | `tt/a1/actions.json` |
| A1 | `tt:sait:noun` | сайт | `sait` | noun | `tt/a1/technology.json` |
| A1 | `tt:saklau:verb` | саклау | `saklau` | verb | `tt/a1/actions.json` |
| A1 | `tt:salamat:adjective` | сәламәт | `salamat` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:salat:noun` | салат | `salat` | noun | `tt/a1/food.json` |
| A1 | `tt:salavat-kupere:noun` | салават күпере | `salavat kupere` | noun | `tt/a1/weather.json` |
| A1 | `tt:salkyn:adjective` | салкын | `salkyn` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:salu:verb` | салу | `salu` | verb | `tt/a1/actions.json` |
| A1 | `tt:san:noun` | сан | `san` | noun | `tt/a1/grammar.json` |
| A1 | `tt:sandugach:noun` | сандугач | `sandugach` | noun | `tt/a1/animals.json` |
| A1 | `tt:sangat:noun` | сәнгать | `sangat` | noun | `tt/a1/arts.json` |
| A1 | `tt:sarafan:noun` | сарафан | `sarafan` | noun | `tt/a1/clothing.json` |
| A1 | `tt:sary:adjective` | сары | `sary` | adjective | `tt/a1/colors.json` |
| A1 | `tt:saryk:noun` | сарык | `saryk` | noun | `tt/a1/animals.json` |
| A1 | `tt:satu:verb` | сату | `satu` | verb | `tt/a1/actions.json` |
| A1 | `tt:satuchy:noun` | сатучы | `satuchy` | noun | `tt/a1/work.json` |
| A1 | `tt:satyp-alu:verb` | сатып алу | `satyp alu` | verb | `tt/a1/actions.json` |
| A1 | `tt:sau-bulygyz:phrase` | сау булыгыз | `sau bulygyz` | phrase | `tt/a1/communication.json` |
| A1 | `tt:savygu:verb` | савыгу | `savygu` | verb | `tt/a1/actions.json` |
| A1 | `tt:sayakhat-itu:verb` | сәяхәт итү | `sayakhat itu` | verb | `tt/a1/actions.json` |
| A1 | `tt:sayakhat:noun` | сәяхәт | `sayakhat` | noun | `tt/a1/geography.json` |
| A1 | `tt:saz:noun` | саз | `saz` | noun | `tt/a1/nature.json` |
| A1 | `tt:sekund:noun` | секунд | `sekund` | noun | `tt/a1/time.json` |
| A1 | `tt:sengel:noun` | сеңел | `sengel` | noun | `tt/a1/family.json` |
| A1 | `tt:sentyabr:noun` | сентябрь | `sentyabr` | noun | `tt/a1/time.json` |
| A1 | `tt:sez:pronoun` | сез | `sez` | pronoun | `tt/a1/grammar.json` |
| A1 | `tt:shahar:noun` | шәһәр | `shahar` | noun | `tt/a1/geography.json` |
| A1 | `tt:shaltyratu:verb` | шалтырату | `shaltyratu` | verb | `tt/a1/actions.json` |
| A1 | `tt:sharf:noun` | шарф | `sharf` | noun | `tt/a1/clothing.json` |
| A1 | `tt:shat:adjective` | шат | `shat` | adjective | `tt/a1/emotions.json` |
| A1 | `tt:shau-shuly:adjective` | шау-шулы | `shau-shuly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:shigyr:noun` | шигырь | `shigyr` | noun | `tt/a1/leisure.json` |
| A1 | `tt:shikar:noun` | шикәр | `shikar` | noun | `tt/a1/food.json` |
| A1 | `tt:shimba:noun` | шимбә | `shimba` | noun | `tt/a1/time.json` |
| A1 | `tt:shkaf:noun` | шкаф | `shkaf` | noun | `tt/a1/housing/furniture/general.json` |
| A1 | `tt:shofer:noun` | шофёр | `shofyor` | noun | `tt/a1/work.json` |
| A1 | `tt:shokolad:noun` | шоколад | `shokolad` | noun | `tt/a1/food.json` |
| A1 | `tt:shorty:noun` | шорты | `shorty` | noun | `tt/a1/clothing.json` |
| A1 | `tt:shul:determiner` | шул | `shul` | determiner | `tt/a1/grammar.json` |
| A1 | `tt:shulpa:noun` | шулпа | `shulpa` | noun | `tt/a1/food.json` |
| A1 | `tt:sigez:number` | сигез | `sigez` | number | `tt/a1/numbers.json` |
| A1 | `tt:sigezenche:number` | сигезенче | `sigezenche` | number | `tt/a1/numbers.json` |
| A1 | `tt:sikeru:verb` | сикерү | `sikeru` | verb | `tt/a1/actions.json` |
| A1 | `tt:siksan-alty:number` | сиксән алты | `siksan alty` | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-ber:number` | сиксән бер | `siksan ber` | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-bish:number` | сиксән биш | `siksan bish` | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-durt:number` | сиксән дүрт | `siksan durt` | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-ike:number` | сиксән ике | `siksan ike` | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-och:number` | сиксән өч | `siksan och` | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-sigez:number` | сиксән сигез | `siksan sigez` | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-tugyz:number` | сиксән тугыз | `siksan tugyz` | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-zhide:number` | сиксән җиде | `siksan zhide` | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan:number` | сиксән | `siksan` | number | `tt/a1/numbers.json` |
| A1 | `tt:sin:pronoun` | син | `sin` | pronoun | `tt/a1/grammar.json` |
| A1 | `tt:sirak:adverb` | сирәк | `sirak` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:sishambe:noun` | сишәмбе | `sishambe` | noun | `tt/a1/time.json` |
| A1 | `tt:sliva:noun` | слива | `sliva` | noun | `tt/a1/food.json` |
| A1 | `tt:soilashu:noun` | сөйләшү | `soylashu` | noun | `tt/a1/communication.json` |
| A1 | `tt:soilau:verb` | сөйләү | `soylau` | verb | `tt/a1/actions.json` |
| A1 | `tt:sok:noun` | сок | `sok` | noun | `tt/a1/food.json` |
| A1 | `tt:solge:noun` | сөлге | `solge` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:song:postposition` | соң | `song` | postposition | `tt/a1/grammar.json` |
| A1 | `tt:sorau:verb` | сорау | `sorau` | verb | `tt/a1/actions.json` |
| A1 | `tt:sory:adjective` | соры | `sory` | adjective | `tt/a1/colors.json` |
| A1 | `tt:sot:noun` | сөт | `sot` | noun | `tt/a1/food.json` |
| A1 | `tt:soyak:noun` | сөяк | `soyak` | noun | `tt/a1/health.json` |
| A1 | `tt:soylashu:verb` | сөйләшү | `soylashu` | verb | `tt/a1/communication.json` |
| A1 | `tt:sport:noun` | спорт | `sport` | noun | `tt/a1/sports.json` |
| A1 | `tt:sportchy:noun` | спортчы | `sportchy` | noun | `tt/a1/work.json` |
| A1 | `tt:sportzal:noun` | спортзал | `sportzal` | noun | `tt/a1/leisure.json` |
| A1 | `tt:stena:noun` | стена | `stena` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:stoyanka:noun` | стоянка | `stoyanka` | noun | `tt/a1/transport.json` |
| A1 | `tt:stressly:adjective` | стресслы | `stressly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:stroitel:noun` | строитель | `stroitel` | noun | `tt/a1/work.json` |
| A1 | `tt:student:noun` | студент | `student` | noun | `tt/a1/education.json` |
| A1 | `tt:su:noun` | су | `su` | noun | `tt/a1/food.json` |
| A1 | `tt:sugan:noun` | суган | `sugan` | noun | `tt/a1/food.json` |
| A1 | `tt:sul:adjective` | сул | `sul` | adjective | `tt/a1/navigation.json` |
| A1 | `tt:sumka:noun` | сумка | `sumka` | noun | `tt/a1/housing/furniture/general.json` |
| A1 | `tt:suyk:adjective` | суык | `suyk` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:suytkych:noun` | суыткыч | `suytkych` | noun | `tt/a1/housing/appliances.json` |
| A1 | `tt:suz:noun` | сүз | `suz` | noun | `tt/a1/grammar.json` |
| A1 | `tt:syer:noun` | сыер | `syer` | noun | `tt/a1/animals.json` |
| A1 | `tt:synu:verb` | сыну | `synu` | verb | `tt/a1/actions.json` |
| A1 | `tt:syr:noun` | сыр | `syr` | noun | `tt/a1/food.json` |
| A1 | `tt:syzgych:noun` | сызгыч | `syzgych` | noun | `tt/a1/education.json` |
| A1 | `tt:tabib:noun` | табиб | `tabib` | noun | `tt/a1/work.json` |
| A1 | `tt:tabigat:noun` | табигать | `tabigat` | noun | `tt/a1/nature.json` |
| A1 | `tt:tabu:verb` | табу | `tabu` | verb | `tt/a1/actions.json` |
| A1 | `tt:tabynu:verb` | табыну | `tabynu` | verb | `tt/a1/emotions.json` |
| A1 | `tt:tagyn:adverb` | тагын | `tagyn` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:takdim-itu:verb` | тәкъдим итү | `takdim itu` | verb | `tt/a1/actions.json` |
| A1 | `tt:taksi:noun` | такси | `taksi` | noun | `tt/a1/transport.json` |
| A1 | `tt:takta:noun` | такта | `takta` | noun | `tt/a1/education.json` |
| A1 | `tt:talinka:noun` | тәлинкә | `talinka` | noun | `tt/a1/objects.json` |
| A1 | `tt:tamamlau:verb` | тәмамлау | `tamamlau` | verb | `tt/a1/actions.json` |
| A1 | `tt:tamle:adjective` | тәмле | `tamle` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tamyr:noun` | тамыр | `tamyr` | noun | `tt/a1/nature.json` |
| A1 | `tt:tan:noun` | тән | `tan` | noun | `tt/a1/health.json` |
| A1 | `tt:tanysh:adjective` | таныш | `tanysh` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tanyshtyru:verb` | таныштыру | `tanyshtyru` | verb | `tt/a1/actions.json` |
| A1 | `tt:tanyshu:verb` | танышу | `tanyshu` | verb | `tt/a1/actions.json` |
| A1 | `tt:tapash:adjective` | тәпәш | `tapash` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tapochka:noun` | тапочка | `tapochka` | noun | `tt/a1/clothing.json` |
| A1 | `tt:tar:adjective` | тар | `tar` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:taraza:noun` | тәрәзә | `taraza` | noun | `tt/a1/housing/rooms.json` |
| A1 | `tt:tarih:noun` | тарих | `tarih` | noun | `tt/a1/education.json` |
| A1 | `tt:tartu:verb` | тарту | `tartu` | verb | `tt/a1/actions.json` |
| A1 | `tt:tash:noun` | таш | `tash` | noun | `tt/a1/nature.json` |
| A1 | `tt:tashbaka:noun` | ташбака | `tashbaka` | noun | `tt/a1/animals.json` |
| A1 | `tt:tashu:verb` | ташу | `tashu` | verb | `tt/a1/actions.json` |
| A1 | `tt:tatar:noun` | татар | `tatar` | noun | `tt/a1/geography.json` |
| A1 | `tt:tatly:adjective` | татлы | `tatly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tau:noun` | тау | `tau` | noun | `tt/a1/nature.json` |
| A1 | `tt:tavyk:noun` | тавык | `tavyk` | noun | `tt/a1/animals.json` |
| A1 | `tt:tavysh:noun` | тавыш | `tavysh` | noun | `tt/a1/general.json` |
| A1 | `tt:taza:adjective` | таза | `taza` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tazartu:verb` | тазарту | `tazartu` | verb | `tt/a1/actions.json` |
| A1 | `tt:telak:noun` | теләк | `telak` | noun | `tt/a1/general.json` |
| A1 | `tt:telar-idem:phrase` | теләр идем | `telar idem` | phrase | `tt/a1/actions.json` |
| A1 | `tt:telau:verb` | теләү | `telau` | verb | `tt/a1/actions.json` |
| A1 | `tt:telefon:noun` | телефон | `telefon` | noun | `tt/a1/education.json` |
| A1 | `tt:televizor:noun` | телевизор | `televizor` | noun | `tt/a1/media.json` |
| A1 | `tt:tersek:noun` | терсәк | `tersek` | noun | `tt/a1/health.json` |
| A1 | `tt:tesh:noun` | теш | `tesh` | noun | `tt/a1/health.json` |
| A1 | `tt:tez:noun` | тез | `tez` | noun | `tt/a1/health.json` |
| A1 | `tt:tien:noun` | тиен | `tien` | noun | `tt/a1/animals.json` |
| A1 | `tt:tiesh-bulu:verb` | тиеш булу | `tiesh bulu` | verb | `tt/a1/actions.json` |
| A1 | `tt:tiksheru:verb` | тикшерү | `tiksheru` | verb | `tt/a1/actions.json` |
| A1 | `tt:tiran:adjective` | тирән | `tiran` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tire:noun` | тире | `tire` | noun | `tt/a1/health.json` |
| A1 | `tt:tiz:adjective` | тиз | `tiz` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tizdan:adverb` | тиздән | `tizdan` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:toelu:verb` | тоелу | `toelu` | verb | `tt/a1/actions.json` |
| A1 | `tt:toman:noun` | томан | `toman` | noun | `tt/a1/weather.json` |
| A1 | `tt:ton:noun` | төн | `ton` | noun | `tt/a1/time.json` |
| A1 | `tt:tonke:adjective` | төнге | `tonke` | adjective | `tt/a1/time.json` |
| A1 | `tt:tonla:adverb` | төнлә | `tonla` | adverb | `tt/a1/time.json` |
| A1 | `tt:tonyak:noun` | төньяк | `tonyak` | noun | `tt/a1/navigation.json` |
| A1 | `tt:torek:noun` | төрек | `torek` | noun | `tt/a1/geography.json` |
| A1 | `tt:tormysh:noun` | тормыш | `tormysh` | noun | `tt/a1/general.json` |
| A1 | `tt:torna:noun` | торна | `torna` | noun | `tt/a1/animals.json` |
| A1 | `tt:tort:noun` | торт | `tort` | noun | `tt/a1/food.json` |
| A1 | `tt:toru-1:verb` | тору | `toru` | verb | `tt/a1/actions.json` |
| A1 | `tt:toru:verb` | тору | `toru` | verb | `tt/a1/actions.json` |
| A1 | `tt:toshke-ash:noun` | төшке аш | `toshke ash` | noun | `tt/a1/food.json` |
| A1 | `tt:toshu:verb` | төшү | `toshu` | verb | `tt/a1/actions.json` |
| A1 | `tt:totonu:verb` | тотону | `totonu` | verb | `tt/a1/actions.json` |
| A1 | `tt:totu:verb` | тоту | `totu` | verb | `tt/a1/actions.json` |
| A1 | `tt:toyu:verb` | тою | `toyu` | verb | `tt/a1/actions.json` |
| A1 | `tt:toz:noun` | тоз | `toz` | noun | `tt/a1/food.json` |
| A1 | `tt:tozatu:verb` | төзәтү | `tozatu` | verb | `tt/a1/actions.json` |
| A1 | `tt:tozly:adjective` | тозлы | `tozly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tozu:verb` | төзү | `tozu` | verb | `tt/a1/actions.json` |
| A1 | `tt:tramvay:noun` | трамвай | `tramvay` | noun | `tt/a1/transport.json` |
| A1 | `tt:trolleybus:noun` | троллейбус | `trolleybus` | noun | `tt/a1/transport.json` |
| A1 | `tt:tuban:adjective` | түбән | `tuban` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tufli:noun` | туфли | `tufli` | noun | `tt/a1/clothing.json` |
| A1 | `tt:tufrak:noun` | туфрак | `tufrak` | noun | `tt/a1/nature.json` |
| A1 | `tt:tugan-kon:noun` | туган көн | `tugan kon` | noun | `tt/a1/time.json` |
| A1 | `tt:tugarak:noun` | түгәрәк | `tugarak` | noun | `tt/a1/shapes.json` |
| A1 | `tt:tugel:particle` | түгел | `tugel` | particle | `tt/a1/grammar.json` |
| A1 | `tt:tugyz:number` | тугыз | `tugyz` | number | `tt/a1/numbers.json` |
| A1 | `tt:tugyzynchy:number` | тугызынчы | `tugyzynchy` | number | `tt/a1/numbers.json` |
| A1 | `tt:tukran:noun` | тукран | `tukran` | noun | `tt/a1/animals.json` |
| A1 | `tt:tuksan-alty:number` | туксан алты | `tuksan alty` | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-ber:number` | туксан бер | `tuksan ber` | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-bish:number` | туксан биш | `tuksan bish` | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-durt:number` | туксан дүрт | `tuksan durt` | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-ike:number` | туксан ике | `tuksan ike` | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-och:number` | туксан өч | `tuksan och` | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-sigez:number` | туксан сигез | `tuksan sigez` | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-tugyz:number` | туксан тугыз | `tuksan tugyz` | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-zhide:number` | туксан җиде | `tuksan zhide` | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan:number` | туксан | `tuksan` | number | `tt/a1/numbers.json` |
| A1 | `tt:tuktau:verb` | туктау | `tuktau` | verb | `tt/a1/actions.json` |
| A1 | `tt:tulau-alu:verb` | түләү алу | `tulau alu` | verb | `tt/a1/actions.json` |
| A1 | `tt:tulau:verb` | түләү | `tulau` | verb | `tt/a1/shopping.json` |
| A1 | `tt:tuly-bulmagan-kon:adjective` | тулы булмаган көн | `tuly bulmagan kon` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tuly-kon:adjective` | тулы көн | `tuly kon` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tuly:adjective` | тулы | `tuly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tupas:adjective` | тупас | `tupas` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:turynda:postposition` | турында | `turynda` | postposition | `tt/a1/grammar.json` |
| A1 | `tt:tusham:noun` | түшәм | `tusham` | noun | `tt/a1/housing/rooms.json` |
| A1 | `tt:tutyi:noun` | тутый | `tutyi` | noun | `tt/a1/animals.json` |
| A1 | `tt:tychan:noun` | тычкан | `tychan` | noun | `tt/a1/animals.json` |
| A1 | `tt:tynglau:verb` | тыңлау | `tynglau` | verb | `tt/a1/actions.json` |
| A1 | `tt:tynych:adjective` | тыныч | `tynych` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tyrnak:noun` | тырнак | `tyrnak` | noun | `tt/a1/health.json` |
| A1 | `tt:tyryshu:verb` | тырышу | `tyryshu` | verb | `tt/a1/actions.json` |
| A1 | `tt:uen:noun` | уен | `uen` | noun | `tt/a1/activities.json` |
| A1 | `tt:uf:interjection` | уф | `uf` | interjection | `tt/a1/communication.json` |
| A1 | `tt:uilau:verb` | уйлау | `uylau` | verb | `tt/a1/actions.json` |
| A1 | `tt:uinau:verb` | уйнау | `uynau` | verb | `tt/a1/leisure.json` |
| A1 | `tt:ukenechle:adjective` | үкенечле | `ukenechle` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:uksa:noun` | үксә | `uksa` | noun | `tt/a1/health.json` |
| A1 | `tt:uku:verb` | уку | `uku` | verb | `tt/a1/actions.json` |
| A1 | `tt:ukuchy:noun` | укучы | `ukuchy` | noun | `tt/a1/education.json` |
| A1 | `tt:ukytu:verb` | укыту | `ukytu` | verb | `tt/a1/actions.json` |
| A1 | `tt:ukytuchy:noun` | укытучы | `ukytuchy` | noun | `tt/a1/work.json` |
| A1 | `tt:ul-1:noun` | ул | `ul` | noun | `tt/a1/family.json` |
| A1 | `tt:ul:pronoun` | ул | `ul` | pronoun | `tt/a1/grammar.json` |
| A1 | `tt:ulan:noun` | үлән | `ulan` | noun | `tt/a1/nature.json` |
| A1 | `tt:ulu:verb` | үлү | `ulu` | verb | `tt/a1/actions.json` |
| A1 | `tt:un-alty:number` | ун алты | `un alty` | number | `tt/a1/numbers.json` |
| A1 | `tt:un-ber:number` | ун бер | `un ber` | number | `tt/a1/numbers.json` |
| A1 | `tt:un-bish:number` | ун биш | `un bish` | number | `tt/a1/numbers.json` |
| A1 | `tt:un-durt:number` | ун дүрт | `un durt` | number | `tt/a1/numbers.json` |
| A1 | `tt:un-ike:number` | ун ике | `un ike` | number | `tt/a1/numbers.json` |
| A1 | `tt:un-och:number` | ун өч | `un och` | number | `tt/a1/numbers.json` |
| A1 | `tt:un-sigez:number` | ун сигез | `un sigez` | number | `tt/a1/numbers.json` |
| A1 | `tt:un-tugyz:number` | ун тугыз | `un tugyz` | number | `tt/a1/numbers.json` |
| A1 | `tt:un-zhide:number` | ун җиде | `un zhide` | number | `tt/a1/numbers.json` |
| A1 | `tt:un:number` | ун | `un` | number | `tt/a1/numbers.json` |
| A1 | `tt:unynchy:number` | унынчы | `unynchy` | number | `tt/a1/numbers.json` |
| A1 | `tt:uram:noun` | урам | `uram` | noun | `tt/a1/navigation.json` |
| A1 | `tt:urdek:noun` | үрдәк | `urdek` | noun | `tt/a1/animals.json` |
| A1 | `tt:urmakuch:noun` | үрмәкүч | `urmakuch` | noun | `tt/a1/animals.json` |
| A1 | `tt:urman:noun` | урман | `urman` | noun | `tt/a1/nature.json` |
| A1 | `tt:urnashu:verb` | урнашу | `urnashu` | verb | `tt/a1/actions.json` |
| A1 | `tt:uryn:noun` | урын | `uryn` | noun | `tt/a1/general.json` |
| A1 | `tt:uryndyk:noun` | урындык | `uryndyk` | noun | `tt/a1/housing/furniture/general.json` |
| A1 | `tt:urys:noun` | урыс | `urys` | noun | `tt/a1/geography.json` |
| A1 | `tt:usmer:noun` | үсмер | `usmer` | noun | `tt/a1/society.json` |
| A1 | `tt:usu:verb` | үсү | `usu` | verb | `tt/a1/actions.json` |
| A1 | `tt:ut:noun` | ут | `ut` | noun | `tt/a1/nature.json` |
| A1 | `tt:utkaru:verb` | үткәрү | `utkaru` | verb | `tt/a1/actions.json` |
| A1 | `tt:utu:verb` | үтү | `utu` | verb | `tt/a1/actions.json` |
| A1 | `tt:utyru:verb` | утыру | `utyru` | verb | `tt/a1/actions.json` |
| A1 | `tt:utyz-alty:number` | утыз алты | `utyz alty` | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-ber:number` | утыз бер | `utyz ber` | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-bish:number` | утыз биш | `utyz bish` | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-durt:number` | утыз дүрт | `utyz durt` | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-ike:number` | утыз ике | `utyz ike` | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-och:number` | утыз өч | `utyz och` | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-sigez:number` | утыз сигез | `utyz sigez` | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-tugyz:number` | утыз тугыз | `utyz tugyz` | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-zhide:number` | утыз җиде | `utyz zhide` | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz:number` | утыз | `utyz` | number | `tt/a1/numbers.json` |
| A1 | `tt:uyanu:verb` | уяну | `uyanu` | verb | `tt/a1/actions.json` |
| A1 | `tt:uz-echena-alu:verb` | үз эченә алу | `uz echena alu` | verb | `tt/a1/actions.json` |
| A1 | `tt:uzena-yshangan:adjective` | үзенә ышанган | `uzena yshangan` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:uzenchalekle:adjective` | үзенчәлекле | `uzenchalekle` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:uzgartu:verb` | үзгәртү | `uzgartu` | verb | `tt/a1/actions.json` |
| A1 | `tt:vakyt:noun` | вакыт | `vakyt` | noun | `tt/a1/time.json` |
| A1 | `tt:vanna:noun` | ванна | `vanna` | noun | `tt/a1/housing/rooms.json` |
| A1 | `tt:varenie:noun` | варенье | `varenie` | noun | `tt/a1/food.json` |
| A1 | `tt:velosiped:noun` | велосипед | `velosiped` | noun | `tt/a1/transport.json` |
| A1 | `tt:veterinar:noun` | ветеринар | `veterinar` | noun | `tt/a1/work.json` |
| A1 | `tt:vokzal:noun` | вокзал | `vokzal` | noun | `tt/a1/travel.json` |
| A1 | `tt:vrach:noun` | врач | `vrach` | noun | `tt/a1/work.json` |
| A1 | `tt:xis-itu:verb` | хис итү | `khis itu` | verb | `tt/a1/emotions.json` |
| A1 | `tt:yabalak:noun` | ябалак | `yabalak` | noun | `tt/a1/animals.json` |
| A1 | `tt:yabu:verb` | ябу | `yabu` | verb | `tt/a1/actions.json` |
| A1 | `tt:yabyk:adjective` | ябык | `yabyk` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yak:noun` | як | `yak` | noun | `tt/a1/navigation.json` |
| A1 | `tt:yakhshy:adjective` | яхшы | `yakhshy` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yaki:conjunction` | яки | `yaki` | conjunction | `tt/a1/grammar.json` |
| A1 | `tt:yakshambe:noun` | якшәмбе | `yakshambe` | noun | `tt/a1/time.json` |
| A1 | `tt:yakyn:adjective` | якын | `yakyn` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yal-itu:verb` | ял итү | `yal itu` | verb | `tt/a1/actions.json` |
| A1 | `tt:yalgysh:adverb` | ялгыш | `yalgysh` | adverb | `tt/a1/grammar.json` |
| A1 | `tt:yalgyz:adjective` | ялгыз | `yalgyz` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yalkau:adjective` | ялкау | `yalkau` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yalykkan:adjective` | ялыккан | `yalykkan` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yana-el:noun` | яңа ел | `yana el` | noun | `tt/a1/time.json` |
| A1 | `tt:yanga:adjective` | яңа | `yanga` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yanggyr:noun` | яңгыр | `yanggyr` | noun | `tt/a1/weather.json` |
| A1 | `tt:yanggyrly:adjective` | яңгырлы | `yanggyrly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yaratmau:verb` | яратмау | `yaratmau` | verb | `tt/a1/emotions.json` |
| A1 | `tt:yaratu:verb` | ярату | `yaratu` | verb | `tt/a1/actions.json` |
| A1 | `tt:yardam-itu:verb` | ярдәм итү | `yardam itu` | verb | `tt/a1/actions.json` |
| A1 | `tt:yasau:verb` | ясау | `yasau` | verb | `tt/a1/actions.json` |
| A1 | `tt:yash:adjective` | яшь | `yash` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yashau:verb` | яшәү | `yashau` | verb | `tt/a1/actions.json` |
| A1 | `tt:yashel:adjective` | яшел | `yashel` | adjective | `tt/a1/colors.json` |
| A1 | `tt:yashelcha:noun` | яшелчә | `yashelcha` | noun | `tt/a1/food.json` |
| A1 | `tt:yashen:noun` | яшен | `yashen` | noun | `tt/a1/weather.json` |
| A1 | `tt:yat:adjective` | ят | `yat` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yatu:verb` | яту | `yatu` | verb | `tt/a1/actions.json` |
| A1 | `tt:yaz:noun` | яз | `yaz` | noun | `tt/a1/time.json` |
| A1 | `tt:yazgy:adjective` | язгы | `yazgy` | adjective | `tt/a1/time.json` |
| A1 | `tt:yazu:verb` | язу | `yazu` | verb | `tt/a1/communication.json` |
| A1 | `tt:yazyu:verb` | языу | `yazyu` | verb | `tt/a1/actions.json` |
| A1 | `tt:yerak:adjective` | ерак | `yerak` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yogurt:noun` | йогурт | `yogurt` | noun | `tt/a1/food.json` |
| A1 | `tt:yoldyz:noun` | йолдыз | `yoldyz` | noun | `tt/a1/nature.json` |
| A1 | `tt:yort:noun` | йорт | `yort` | noun | `tt/a1/housing/homes.json` |
| A1 | `tt:yoru:verb` | йөрү | `yoru` | verb | `tt/a1/actions.json` |
| A1 | `tt:yoz:number` | йөз | `yoz` | number | `tt/a1/numbers.json` |
| A1 | `tt:yozem:noun` | йөзем | `yozem` | noun | `tt/a1/food.json` |
| A1 | `tt:yshtan:noun` | ыштан | `yshtan` | noun | `tt/a1/clothing.json` |
| A1 | `tt:yubka:noun` | юбка | `yubka` | noun | `tt/a1/clothing.json` |
| A1 | `tt:yuesh:adjective` | юеш | `yuesh` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yugaltu:verb` | югалту | `yugaltu` | verb | `tt/a1/actions.json` |
| A1 | `tt:yugary:adjective` | югары | `yugary` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yuka:adjective` | юка | `yuka` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yul:noun` | юл | `yul` | noun | `tt/a1/navigation.json` |
| A1 | `tt:yulbarys:noun` | юлбарыс | `yulbarys` | noun | `tt/a1/animals.json` |
| A1 | `tt:yurgan:noun` | юрган | `yurgan` | noun | `tt/a1/housing/fixtures.json` |
| A1 | `tt:yuu:verb` | юу | `yuu` | verb | `tt/a1/actions.json` |
| A1 | `tt:zakaz-biru:verb` | заказ бирү | `zakaz biru` | verb | `tt/a1/actions.json` |
| A1 | `tt:zanggar:adjective` | зәңгәр | `zanggar` | adjective | `tt/a1/colors.json` |
| A1 | `tt:zapravka:noun` | заправка | `zapravka` | noun | `tt/a1/transport.json` |
| A1 | `tt:zebra:noun` | зебра | `zebra` | noun | `tt/a1/animals.json` |
| A1 | `tt:zhavap-biru:verb` | җавап бирү | `zhavap biru` | verb | `tt/a1/actions.json` |
| A1 | `tt:zhavap:noun` | җавап | `zhavap` | noun | `tt/a1/communication.json` |
| A1 | `tt:zhay:noun` | җәй | `zhay` | noun | `tt/a1/time.json` |
| A1 | `tt:zhayau-ioru:verb` | җәяү йөрү | `zhayau yoru` | verb | `tt/a1/actions.json` |
| A1 | `tt:zhayge:adjective` | җәйге | `zhayge` | adjective | `tt/a1/time.json` |
| A1 | `tt:zhek-kuru:verb` | җек күрү | `zhek kuru` | verb | `tt/a1/emotions.json` |
| A1 | `tt:zhibaru:verb` | җибәрү | `zhibaru` | verb | `tt/a1/actions.json` |
| A1 | `tt:zhide:number` | җиде | `zhide` | number | `tt/a1/numbers.json` |
| A1 | `tt:zhidenche:number` | җиденче | `zhidenche` | number | `tt/a1/numbers.json` |
| A1 | `tt:zhilek:noun` | җиләк | `zhilek` | noun | `tt/a1/food.json` |
| A1 | `tt:zhilet:noun` | жилет | `zhilet` | noun | `tt/a1/clothing.json` |
| A1 | `tt:zhille:adjective` | җилле | `zhille` | adjective | `tt/a1/weather.json` |
| A1 | `tt:zhimesh:noun` | җимеш | `zhimesh` | noun | `tt/a1/food.json` |
| A1 | `tt:zhingel:adjective` | җиңел | `zhingel` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:zhingu:verb` | җиңү | `zhingu` | verb | `tt/a1/actions.json` |
| A1 | `tt:zhir:noun` | җир | `zhir` | noun | `tt/a1/nature.json` |
| A1 | `tt:zhitmesh-alty:number` | җитмеш алты | `zhitmesh alty` | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-ber:number` | җитмеш бер | `zhitmesh ber` | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-bish:number` | җитмеш биш | `zhitmesh bish` | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-durt:number` | җитмеш дүрт | `zhitmesh durt` | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-ike:number` | җитмеш ике | `zhitmesh ike` | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-och:number` | җитмеш өч | `zhitmesh och` | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-sigez:number` | җитмеш сигез | `zhitmesh sigez` | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-tugyz:number` | җитмеш тугыз | `zhitmesh tugyz` | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-zhide:number` | җитмеш җиде | `zhitmesh zhide` | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh:number` | җитмеш | `zhitmesh` | number | `tt/a1/numbers.json` |
| A1 | `tt:zhomga:noun` | җомга | `zhomga` | noun | `tt/a1/time.json` |
| A1 | `tt:zhyly:adjective` | җылы | `zhyly` | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:zhyr:noun` | җыр | `zhyr` | noun | `tt/a1/leisure.json` |
| A1 | `tt:zhyrchy:noun` | җырчы | `zhyrchy` | noun | `tt/a1/work.json` |
| A1 | `tt:zhyrlau:verb` | җырлау | `zhyrlau` | verb | `tt/a1/actions.json` |
| A1 | `tt:zhyyu:verb` | җыю | `zhyyu` | verb | `tt/a1/actions.json` |
| A1 | `tt:zontik:noun` | зонтик | `zontik` | noun | `tt/a1/clothing.json` |
| A1 | `tt:zur:adjective` | зур | `zur` | adjective | `tt/a1/descriptors.json` |
| A2 | `tt:ache:adjective` | әче | `ache` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:achulanu:verb` | ачулану | `achulanu` | verb | `tt/a2/emotions.json` |
| A2 | `tt:achyklau:verb` | ачыклау | `achyklau` | verb | `tt/a2/communication.json` |
| A2 | `tt:achylyk:noun` | ачылык | `achylyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:adap:noun` | әдәп | `adap` | noun | `tt/a2/society.json` |
| A2 | `tt:adapsez:adjective` | әдәпсез | `adapsez` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:adres:noun` | адрес | `adres` | noun | `tt/a2/communication.json` |
| A2 | `tt:advokat:noun` | адвокат | `advokat` | noun | `tt/a2/society.json` |
| A2 | `tt:aerylu:verb` | аерылу | `aerylu` | verb | `tt/a2/actions.json` |
| A2 | `tt:aerym:adjective` | аерым | `aerym` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:agu:noun` | агу | `agu` | noun | `tt/a2/health.json` |
| A2 | `tt:agym:noun` | агым | `agym` | noun | `tt/a2/nature.json` |
| A2 | `tt:agza:noun` | әгъза | `agza` | noun | `tt/a2/body.json` |
| A2 | `tt:ailanu:verb` | әйләнү | `ailanu` | verb | `tt/a2/actions.json` |
| A2 | `tt:ailyk:adjective` | айлык | `ailyk` | adjective | `tt/a2/time.json` |
| A2 | `tt:akhmak:noun` | ахмак | `akhmak` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:akhyrda:adverb` | ахырда | `akhyrda` | adverb | `tt/a2/grammar.json` |
| A2 | `tt:akkaunt:noun` | аккаунт | `akkaunt` | noun | `tt/a2/technology.json` |
| A2 | `tt:akren:adjective` | әкрен | `akren` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:akshar:noun` | акшар | `akshar` | noun | `tt/a2/nature.json` |
| A2 | `tt:aksyl:adjective` | аксыл | `aksyl` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:akter:noun` | актёр | `akter` | noun | `tt/a2/arts.json` |
| A2 | `tt:aktsiya:noun` | акция | `aktsiya` | noun | `tt/a2/shopping.json` |
| A2 | `tt:akula:noun` | акула | `akula` | noun | `tt/a2/animals.json` |
| A2 | `tt:akyl:noun` | акыл | `akyl` | noun | `tt/a2/general.json` |
| A2 | `tt:akyllylyk:noun` | акыллылык | `akyllylyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:alan:noun` | алан | `alan` | noun | `tt/a2/nature.json` |
| A2 | `tt:aledan-ale:adverb` | әледән-әле | `aledan-ale` | adverb | `tt/a2/grammar.json` |
| A2 | `tt:algy-bulma:noun` | алгы бүлмә | `algy bulma` | noun | `tt/a2/housing.json` |
| A2 | `tt:alka:noun` | алка | `alka` | noun | `tt/a2/clothing.json` |
| A2 | `tt:allergiya:noun` | аллергия | `allergiya` | noun | `tt/a2/health.json` |
| A2 | `tt:almagach:noun` | алмагач | `almagach` | noun | `tt/a2/nature.json` |
| A2 | `tt:almashlyk:noun` | алмашлык | `almashlyk` | noun | `tt/a2/grammar.json` |
| A2 | `tt:altyn:adjective` | алтын | `altyn` | adjective | `tt/a2/colors.json` |
| A2 | `tt:alyapkych:noun` | алъяпкыч | `alyapkych` | noun | `tt/a2/clothing.json` |
| A2 | `tt:alyshtyru:verb` | алыштыру | `alyshtyru` | verb | `tt/a2/actions.json` |
| A2 | `tt:alyshu:noun` | алышу | `alyshu` | noun | `tt/a2/money.json` |
| A2 | `tt:alyuminiy:noun` | алюминий | `alyuminiy` | noun | `tt/a2/nature.json` |
| A2 | `tt:amanat:noun` | әманәт | `amanat` | noun | `tt/a2/society.json` |
| A2 | `tt:ambar:noun` | амбар | `ambar` | noun | `tt/a2/business.json` |
| A2 | `tt:analiz:noun` | анализ | `analiz` | noun | `tt/a2/health.json` |
| A2 | `tt:angama:noun` | әңгәмә | `angama` | noun | `tt/a2/communication.json` |
| A2 | `tt:angina:noun` | ангина | `angina` | noun | `tt/a2/health.json` |
| A2 | `tt:anglylyk:noun` | аңлылык | `anglylyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:antenna:noun` | антенна | `antenna` | noun | `tt/a2/technology.json` |
| A2 | `tt:apteka:noun` | аптека | `apteka` | noun | `tt/a2/health.json` |
| A2 | `tt:aptyrau:noun` | аптырау | `aptyrau` | noun | `tt/a2/emotions.json` |
| A2 | `tt:aradash:noun` | арадаш | `aradash` | noun | `tt/a2/society.json` |
| A2 | `tt:aralashu:verb` | аралашу | `aralashu` | verb | `tt/a2/actions.json` |
| A2 | `tt:arba:noun` | арба | `arba` | noun | `tt/a2/transport.json` |
| A2 | `tt:arkan:noun` | аркан | `arkan` | noun | `tt/a2/housing.json` |
| A2 | `tt:armeniya:noun` | Армения | `Armeniya` | noun | `tt/a2/geography.json` |
| A2 | `tt:arnu:noun` | әрнү | `arnu` | noun | `tt/a2/emotions.json` |
| A2 | `tt:arpa:noun` | арпа | `arpa` | noun | `tt/a2/nature.json` |
| A2 | `tt:artist:noun` | артист | `artist` | noun | `tt/a2/work.json` |
| A2 | `tt:artyk:adjective` | артык | `artyk` | adjective | `tt/a2/general.json` |
| A2 | `tt:aru:noun` | ару | `aru` | noun | `tt/a2/health.json` |
| A2 | `tt:arzanlyk:noun` | арзанлык | `arzanlyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:asar:noun` | әсәр | `asar` | noun | `tt/a2/arts.json` |
| A2 | `tt:ashkazany:noun` | ашказаны | `ashkazany` | noun | `tt/a2/health.json` |
| A2 | `tt:ashygu:verb` | ашыгу | `ashygu` | verb | `tt/a2/actions.json` |
| A2 | `tt:ashygych-yardem:noun` | ашыгыч ярдәм | `ashygych yardem` | noun | `tt/a2/health.json` |
| A2 | `tt:ashygych:adjective` | ашыгыч | `ashygych` | adjective | `tt/a2/health.json` |
| A2 | `tt:astma:noun` | астма | `astma` | noun | `tt/a2/health.json` |
| A2 | `tt:atchy:noun` | атчы | `atchy` | noun | `tt/a2/work.json` |
| A2 | `tt:atnalyk:adjective` | атналык | `atnalyk` | adjective | `tt/a2/time.json` |
| A2 | `tt:atu:verb` | ату | `atu` | verb | `tt/a2/actions.json` |
| A2 | `tt:auktsion:noun` | аукцион | `auktsion` | noun | `tt/a2/business.json` |
| A2 | `tt:avariya:noun` | авария | `avariya` | noun | `tt/a2/transport.json` |
| A2 | `tt:avyrlyk:noun` | авырлык | `avyrlyk` | noun | `tt/a2/measurement.json` |
| A2 | `tt:ayaz:adjective` | аяз | `ayaz` | adjective | `tt/a2/weather.json` |
| A2 | `tt:aytem:noun` | әйтем | `aytem` | noun | `tt/a2/arts.json` |
| A2 | `tt:azatlyk:noun` | азатлык | `azatlyk` | noun | `tt/a2/society.json` |
| A2 | `tt:azerlau:verb` | әзерләү | `azerlau` | verb | `tt/a2/actions.json` |
| A2 | `tt:babka:noun` | бәбкә | `babka` | noun | `tt/a2/animals.json` |
| A2 | `tt:bagana:noun` | багана | `bagana` | noun | `tt/a2/housing.json` |
| A2 | `tt:bagazh:noun` | багаж | `bagazh` | noun | `tt/a2/travel.json` |
| A2 | `tt:baglanysh:noun` | багланыш | `baglanysh` | noun | `tt/a2/communication.json` |
| A2 | `tt:bai:adjective` | бай | `bai` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:bailyk:noun` | байлык | `bailyk` | noun | `tt/a2/society.json` |
| A2 | `tt:bakchachy:noun` | бакчачы | `bakchachy` | noun | `tt/a2/work.json` |
| A2 | `tt:bakhas:noun` | бәхәс | `bakhas` | noun | `tt/a2/communication.json` |
| A2 | `tt:bakhaslashu:verb` | бәхәсләшү | `bakhaslashu` | verb | `tt/a2/actions.json` |
| A2 | `tt:bakhet:noun` | бәхет | `bakhet` | noun | `tt/a2/emotions.json` |
| A2 | `tt:bakhetsyzlek:noun` | бәхетсезлек | `bakhetsyzlek` | noun | `tt/a2/emotions.json` |
| A2 | `tt:bakteriya:noun` | бактерия | `bakteriya` | noun | `tt/a2/health.json` |
| A2 | `tt:bakyr:noun` | бакыр | `bakyr` | noun | `tt/a2/nature.json` |
| A2 | `tt:balan:noun` | балан | `balan` | noun | `tt/a2/nature.json` |
| A2 | `tt:balchyk:noun` | балчык | `balchyk` | noun | `tt/a2/nature.json` |
| A2 | `tt:baldak:noun` | балдак | `baldak` | noun | `tt/a2/clothing.json` |
| A2 | `tt:bally:adjective` | баллы | `bally` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:ballylyk:noun` | баллылык | `ballylyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:balta:noun` | балта | `balta` | noun | `tt/a2/housing.json` |
| A2 | `tt:baltachy:noun` | балтачы | `baltachy` | noun | `tt/a2/work.json` |
| A2 | `tt:baltyr:noun` | балтыр | `baltyr` | noun | `tt/a2/body.json` |
| A2 | `tt:balykchy:noun` | балыкчы | `balykchy` | noun | `tt/a2/work.json` |
| A2 | `tt:bank:noun` | банк | `bank` | noun | `tt/a2/money.json` |
| A2 | `tt:banka:noun` | банка | `banka` | noun | `tt/a2/objects.json` |
| A2 | `tt:banknota:noun` | банкнота | `banknota` | noun | `tt/a2/money.json` |
| A2 | `tt:bankomat:noun` | банкомат | `bankomat` | noun | `tt/a2/money.json` |
| A2 | `tt:baren:noun` | бәрән | `baren` | noun | `tt/a2/animals.json` |
| A2 | `tt:barlyk:adjective` | барлык | `barlyk` | adjective | `tt/a2/general.json` |
| A2 | `tt:baryber:adverb` | барыбер | `baryber` | adverb | `tt/a2/grammar.json` |
| A2 | `tt:bash-avyrtu:noun` | баш авырту | `bash avyrtu` | noun | `tt/a2/health.json` |
| A2 | `tt:bashak:noun` | башак | `bashak` | noun | `tt/a2/nature.json` |
| A2 | `tt:bashta:adverb` | башта | `bashta` | adverb | `tt/a2/grammar.json` |
| A2 | `tt:basketbol:noun` | баскетбол | `basketbol` | noun | `tt/a2/sports.json` |
| A2 | `tt:baskych:noun` | баскыч | `baskych` | noun | `tt/a2/housing.json` |
| A2 | `tt:basma:noun` | басма | `basma` | noun | `tt/a2/arts.json` |
| A2 | `tt:basseyn:noun` | бассейн | `basseyn` | noun | `tt/a2/leisure.json` |
| A2 | `tt:bastyrgych:noun` | бастыргыч | `bastyrgych` | noun | `tt/a2/technology.json` |
| A2 | `tt:basym:noun` | басым | `basym` | noun | `tt/a2/health.json` |
| A2 | `tt:basynkylyk:noun` | басынкылык | `basynkylyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:batyrlyk:noun` | батырлык | `batyrlyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:bau:noun` | бау | `bau` | noun | `tt/a2/housing.json` |
| A2 | `tt:bavyr:noun` | бавыр | `bavyr` | noun | `tt/a2/health.json` |
| A2 | `tt:bavyrsak:noun` | бавырсак | `bavyrsak` | noun | `tt/a2/food.json` |
| A2 | `tt:bayan:noun` | баян | `bayan` | noun | `tt/a2/arts.json` |
| A2 | `tt:bayge:noun` | бәйге | `bayge` | noun | `tt/a2/leisure.json` |
| A2 | `tt:baylam:noun` | бәйләм | `baylam` | noun | `tt/a2/housing.json` |
| A2 | `tt:baylau:verb` | бәйләү | `baylau` | verb | `tt/a2/actions.json` |
| A2 | `tt:baylauche:noun` | бәйләүче | `baylauche` | noun | `tt/a2/grammar.json` |
| A2 | `tt:baylavech:noun` | бәйләвеч | `baylavech` | noun | `tt/a2/clothing.json` |
| A2 | `tt:baysezlek:noun` | бәйсезлек | `baysezlek` | noun | `tt/a2/society.json` |
| A2 | `tt:belderu:verb` | белдерү | `belderu` | verb | `tt/a2/communication.json` |
| A2 | `tt:belem:noun` | белем | `belem` | noun | `tt/a2/education.json` |
| A2 | `tt:belemle:adjective` | белемле | `belemle` | adjective | `tt/a2/education.json` |
| A2 | `tt:beleshma:noun` | белешмә | `beleshma` | noun | `tt/a2/communication.json` |
| A2 | `tt:belgech:noun` | белгеч | `belgech` | noun | `tt/a2/work.json` |
| A2 | `tt:belgechlek:noun` | белгечлек | `belgechlek` | noun | `tt/a2/education.json` |
| A2 | `tt:benzin:noun` | бензин | `benzin` | noun | `tt/a2/transport.json` |
| A2 | `tt:berar:determiner` | берәр | `berar` | determiner | `tt/a2/grammar.json` |
| A2 | `tt:berdamlek:noun` | бердәмлек | `berdamlek` | noun | `tt/a2/society.json` |
| A2 | `tt:berencheden:adverb` | беренчедән | `berencheden` | adverb | `tt/a2/grammar.json` |
| A2 | `tt:bil:noun` | бил | `bil` | noun | `tt/a2/body.json` |
| A2 | `tt:bilbau:noun` | билбау | `bilbau` | noun | `tt/a2/clothing.json` |
| A2 | `tt:bilet:noun` | билет | `bilet` | noun | `tt/a2/travel.json` |
| A2 | `tt:bilgelau:verb` | билгеләү | `bilgelau` | verb | `tt/a2/actions.json` |
| A2 | `tt:bilgele:adjective` | билгеле | `bilgele` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:bint:noun` | бинт | `bint` | noun | `tt/a2/health.json` |
| A2 | `tt:birem:noun` | бирем | `birem` | noun | `tt/a2/education.json` |
| A2 | `tt:bitlek:noun` | битлек | `bitlek` | noun | `tt/a2/health.json` |
| A2 | `tt:biyeklek:noun` | биеклек | `biyeklek` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:bizak:noun` | бизәк | `bizak` | noun | `tt/a2/arts.json` |
| A2 | `tt:bizau:verb` | бизәү | `bizau` | verb | `tt/a2/arts.json` |
| A2 | `tt:bluzka:noun` | блузка | `bluzka` | noun | `tt/a2/clothing.json` |
| A2 | `tt:bodai:noun` | бодай | `bodai` | noun | `tt/a2/nature.json` |
| A2 | `tt:boer:noun` | бөер | `boer` | noun | `tt/a2/health.json` |
| A2 | `tt:bolan:noun` | болан | `bolan` | noun | `tt/a2/animals.json` |
| A2 | `tt:bolnichny:noun` | больничный | `bolnichny` | noun | `tt/a2/health.json` |
| A2 | `tt:bolyn:noun` | болын | `bolyn` | noun | `tt/a2/nature.json` |
| A2 | `tt:borchu:noun` | борчу | `borchu` | noun | `tt/a2/emotions.json` |
| A2 | `tt:borchylu:verb` | борчылу | `borchylu` | verb | `tt/a2/emotions.json` |
| A2 | `tt:bore:noun` | бөре | `bore` | noun | `tt/a2/nature.json` |
| A2 | `tt:borgych:noun` | боргыч | `borgych` | noun | `tt/a2/housing.json` |
| A2 | `tt:borlegen:noun` | бөрлегән | `borlegen` | noun | `tt/a2/nature.json` |
| A2 | `tt:bortek:noun` | бөртек | `bortek` | noun | `tt/a2/nature.json` |
| A2 | `tt:bot:noun` | бот | `bot` | noun | `tt/a2/body.json` |
| A2 | `tt:boten:adjective` | бөтен | `boten` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:botenlai:adverb` | бөтенләй | `botenlai` | adverb | `tt/a2/general.json` |
| A2 | `tt:botinki:noun` | ботинки | `botinki` | noun | `tt/a2/clothing.json` |
| A2 | `tt:bozau:noun` | бозау | `bozau` | noun | `tt/a2/animals.json` |
| A2 | `tt:bozlyk:noun` | бозлык | `bozlyk` | noun | `tt/a2/nature.json` |
| A2 | `tt:brend:noun` | бренд | `brend` | noun | `tt/a2/business.json` |
| A2 | `tt:bron:noun` | бронь | `bron` | noun | `tt/a2/travel.json` |
| A2 | `tt:bulak:noun` | бүләк | `bulak` | noun | `tt/a2/shopping.json` |
| A2 | `tt:bulaklau:verb` | бүләкләү | `bulaklau` | verb | `tt/a2/communication.json` |
| A2 | `tt:bulka:noun` | булка | `bulka` | noun | `tt/a2/food.json` |
| A2 | `tt:bulu-1:verb` | бүлү | `bulu` | verb | `tt/a2/actions.json` |
| A2 | `tt:burana:noun` | бүрәнә | `burana` | noun | `tt/a2/nature.json` |
| A2 | `tt:burger:noun` | бургер | `burger` | noun | `tt/a2/food.json` |
| A2 | `tt:bursyk:noun` | бурсык | `bursyk` | noun | `tt/a2/animals.json` |
| A2 | `tt:burych:noun` | бурыч | `burych` | noun | `tt/a2/business.json` |
| A2 | `tt:buser:noun` | бүсер | `buser` | noun | `tt/a2/health.json` |
| A2 | `tt:bushatu:verb` | бушату | `bushatu` | verb | `tt/a2/actions.json` |
| A2 | `tt:bushka:adverb` | бушка | `bushka` | adverb | `tt/a2/grammar.json` |
| A2 | `tt:bushlyk:noun` | бушлык | `bushlyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:buyau:verb` | буяу | `buyau` | verb | `tt/a2/actions.json` |
| A2 | `tt:byel:adverb` | быел | `byel` | adverb | `tt/a2/time.json` |
| A2 | `tt:bylbyl:noun` | былбыл | `bylbyl` | noun | `tt/a2/animals.json` |
| A2 | `tt:byltyr:adverb` | былтыр | `byltyr` | adverb | `tt/a2/time.json` |
| A2 | `tt:byudzhet:noun` | бюджет | `byudzhet` | noun | `tt/a2/money.json` |
| A2 | `tt:chachu:verb` | чәчү | `chachu` | verb | `tt/a2/actions.json` |
| A2 | `tt:chagyshtyru:verb` | чагыштыру | `chagyshtyru` | verb | `tt/a2/education.json` |
| A2 | `tt:chainek:noun` | чәйнек | `chainek` | noun | `tt/a2/food.json` |
| A2 | `tt:chakchak:noun` | чакчак | `chakchak` | noun | `tt/a2/food.json` |
| A2 | `tt:chana:noun` | чана | `chana` | noun | `tt/a2/transport.json` |
| A2 | `tt:changy:noun` | чаңгы | `changy` | noun | `tt/a2/sports.json` |
| A2 | `tt:charlak:noun` | чарлак | `charlak` | noun | `tt/a2/animals.json` |
| A2 | `tt:chauka:noun` | чәүкә | `chauka` | noun | `tt/a2/animals.json` |
| A2 | `tt:chebi:noun` | чеби | `chebi` | noun | `tt/a2/animals.json` |
| A2 | `tt:chek:noun` | чек | `chek` | noun | `tt/a2/shopping.json` |
| A2 | `tt:chemodan:noun` | чемодан | `chemodan` | noun | `tt/a2/travel.json` |
| A2 | `tt:chempion:noun` | чемпион | `chempion` | noun | `tt/a2/sports.json` |
| A2 | `tt:cherdak:noun` | чердак | `cherdak` | noun | `tt/a2/housing.json` |
| A2 | `tt:chiga:noun` | чигә | `chiga` | noun | `tt/a2/body.json` |
| A2 | `tt:chigu:noun` | чигү | `chigu` | noun | `tt/a2/arts.json` |
| A2 | `tt:chik:noun` | чик | `chik` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:chilak:noun` | чиләк | `chilak` | noun | `tt/a2/housing.json` |
| A2 | `tt:chirkau:noun` | чиркәү | `chirkau` | noun | `tt/a2/society.json` |
| A2 | `tt:chishenu:verb` | чишенү | `chishenu` | verb | `tt/a2/actions.json` |
| A2 | `tt:chishu:verb` | чишү | `chishu` | verb | `tt/a2/actions.json` |
| A2 | `tt:chistalyk:noun` | чисталык | `chistalyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:chitekche:noun` | читекче | `chitekche` | noun | `tt/a2/work.json` |
| A2 | `tt:chor:noun` | чор | `chor` | noun | `tt/a2/time.json` |
| A2 | `tt:chukech:noun` | чүкеч | `chukech` | noun | `tt/a2/housing.json` |
| A2 | `tt:chuky:noun` | чукы | `chuky` | noun | `tt/a2/nature.json` |
| A2 | `tt:chumech:noun` | чумеч | `chumech` | noun | `tt/a2/housing.json` |
| A2 | `tt:chup:noun` | чүп | `chup` | noun | `tt/a2/housing.json` |
| A2 | `tt:chuplek:noun` | чүплек | `chuplek` | noun | `tt/a2/housing.json` |
| A2 | `tt:chuprak:noun` | чүпрәк | `chuprak` | noun | `tt/a2/housing.json` |
| A2 | `tt:chygaru:verb` | чыгару | `chygaru` | verb | `tt/a2/actions.json` |
| A2 | `tt:chygym:noun` | чыгым | `chygym` | noun | `tt/a2/business.json` |
| A2 | `tt:chyk:noun` | чык | `chyk` | noun | `tt/a2/nature.json` |
| A2 | `tt:chylbyr:noun` | чылбыр | `chylbyr` | noun | `tt/a2/clothing.json` |
| A2 | `tt:chynayak:noun` | чынаяк | `chynayak` | noun | `tt/a2/housing.json` |
| A2 | `tt:chyra:noun` | чыра | `chyra` | noun | `tt/a2/housing.json` |
| A2 | `tt:chyrak:noun` | чырак | `chyrak` | noun | `tt/a2/housing.json` |
| A2 | `tt:chyrshy:noun` | чыршы | `chyrshy` | noun | `tt/a2/nature.json` |
| A2 | `tt:dan:noun` | дан | `dan` | noun | `tt/a2/society.json` |
| A2 | `tt:danly:adjective` | данлы | `danly` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:daru:noun` | дару | `daru` | noun | `tt/a2/health.json` |
| A2 | `tt:darukhana:noun` | даруханә | `darukhana` | noun | `tt/a2/health.json` |
| A2 | `tt:daulat:noun` | дәүләт | `daulat` | noun | `tt/a2/society.json` |
| A2 | `tt:dava:noun` | дәва | `dava` | noun | `tt/a2/health.json` |
| A2 | `tt:davalau:noun` | дәвалау | `davalau` | noun | `tt/a2/health.json` |
| A2 | `tt:delfin:noun` | делфин | `delfin` | noun | `tt/a2/animals.json` |
| A2 | `tt:demokratiya:noun` | демократия | `demokratiya` | noun | `tt/a2/society.json` |
| A2 | `tt:diabet:noun` | диабет | `diabet` | noun | `tt/a2/health.json` |
| A2 | `tt:dieta:noun` | диета | `dieta` | noun | `tt/a2/health.json` |
| A2 | `tt:diktant:noun` | диктант | `diktant` | noun | `tt/a2/education.json` |
| A2 | `tt:din:noun` | дин | `din` | noun | `tt/a2/society.json` |
| A2 | `tt:dindar:noun` | диндар | `dindar` | noun | `tt/a2/society.json` |
| A2 | `tt:dingezche:noun` | диңгезче | `dingezche` | noun | `tt/a2/work.json` |
| A2 | `tt:diplom:noun` | диплом | `diplom` | noun | `tt/a2/education.json` |
| A2 | `tt:dista:number` | дистә | `dista` | number | `tt/a2/numbers.json` |
| A2 | `tt:dizainer:noun` | дизайнер | `dizainer` | noun | `tt/a2/work.json` |
| A2 | `tt:dokument:noun` | документ | `dokument` | noun | `tt/a2/society.json` |
| A2 | `tt:dolg:noun` | долг | `dolg` | noun | `tt/a2/money.json` |
| A2 | `tt:doreslek:noun` | дөреслек | `doreslek` | noun | `tt/a2/general.json` |
| A2 | `tt:dostavka:noun` | доставка | `dostavka` | noun | `tt/a2/business.json` |
| A2 | `tt:doya:noun` | дөя | `doya` | noun | `tt/a2/animals.json` |
| A2 | `tt:dukhi:noun` | духи | `dukhi` | noun | `tt/a2/health.json` |
| A2 | `tt:dulkyn:noun` | дулкын | `dulkyn` | noun | `tt/a2/nature.json` |
| A2 | `tt:dulkynlanu:noun` | дулкынлану | `dulkynlanu` | noun | `tt/a2/emotions.json` |
| A2 | `tt:dungyzchy:noun` | дуңгызчы | `dungyzchy` | noun | `tt/a2/work.json` |
| A2 | `tt:duslashu:verb` | дуслашу | `duslashu` | verb | `tt/a2/society.json` |
| A2 | `tt:dymlau:verb` | дымлау | `dymlau` | verb | `tt/a2/actions.json` |
| A2 | `tt:dymlyk:noun` | дымлык | `dymlyk` | noun | `tt/a2/weather.json` |
| A2 | `tt:echek:noun` | эчәк | `echek` | noun | `tt/a2/body.json` |
| A2 | `tt:echke-kiem:noun` | эчке кием | `echke kiem` | noun | `tt/a2/clothing.json` |
| A2 | `tt:echpochmak:noun` | эчпочмак | `echpochmak` | noun | `tt/a2/food.json` |
| A2 | `tt:echposhu:noun` | эчпошу | `echposhu` | noun | `tt/a2/emotions.json` |
| A2 | `tt:egipet:noun` | Египет | `Egipet` | noun | `tt/a2/geography.json` |
| A2 | `tt:ekran:noun` | экран | `ekran` | noun | `tt/a2/technology.json` |
| A2 | `tt:ekskursiya:noun` | экскурсия | `ekskursiya` | noun | `tt/a2/activities.json` |
| A2 | `tt:elektr:noun` | электр | `elektr` | noun | `tt/a2/technology.json` |
| A2 | `tt:elektrichka:noun` | электричка | `elektrichka` | noun | `tt/a2/transport.json` |
| A2 | `tt:elektron:adjective` | электрон | `elektron` | adjective | `tt/a2/technology.json` |
| A2 | `tt:ellyk:adjective` | еллык | `ellyk` | adjective | `tt/a2/time.json` |
| A2 | `tt:ena:noun` | энә | `ena` | noun | `tt/a2/housing.json` |
| A2 | `tt:enzhe:noun` | энҗе | `enzhe` | noun | `tt/a2/clothing.json` |
| A2 | `tt:eraklyk:noun` | ераклык | `eraklyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:eshchan:adjective` | эшчән | `eshchan` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:eshezslek:noun` | эшсезлек | `eshezslek` | noun | `tt/a2/work.json` |
| A2 | `tt:eshmakar:noun` | эшмәкәр | `eshmakar` | noun | `tt/a2/work.json` |
| A2 | `tt:esselek:noun` | эсселек | `esselek` | noun | `tt/a2/weather.json` |
| A2 | `tt:etu:verb` | этү | `etu` | verb | `tt/a2/actions.json` |
| A2 | `tt:ey:interjection` | әй | `ay` | interjection | `tt/a2/communication.json` |
| A2 | `tt:fabrika:noun` | фабрика | `fabrika` | noun | `tt/a2/business.json` |
| A2 | `tt:falsafa:noun` | фәлсәфә | `falsafa` | noun | `tt/a2/philosophy.json` |
| A2 | `tt:fan:noun` | фән | `fan` | noun | `tt/a2/science.json` |
| A2 | `tt:fasol:noun` | фасоль | `fasol` | noun | `tt/a2/food.json` |
| A2 | `tt:fasyl:noun` | фасыл | `fasyl` | noun | `tt/a2/time.json` |
| A2 | `tt:fatir:noun` | фатир | `fatir` | noun | `tt/a2/housing.json` |
| A2 | `tt:faydalylyk:noun` | файдалылык | `faydalylyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:fayl:noun` | файл | `fayl` | noun | `tt/a2/technology.json` |
| A2 | `tt:fen:noun` | фен | `fen` | noun | `tt/a2/housing.json` |
| A2 | `tt:fermer:noun` | фермер | `fermer` | noun | `tt/a2/work.json` |
| A2 | `tt:figura:noun` | фигура | `figura` | noun | `tt/a2/shapes.json` |
| A2 | `tt:figyl:noun` | фигыль | `figyl` | noun | `tt/a2/grammar.json` |
| A2 | `tt:film:noun` | фильм | `film` | noun | `tt/a2/arts.json` |
| A2 | `tt:firma:noun` | фирма | `firma` | noun | `tt/a2/business.json` |
| A2 | `tt:fitness:noun` | фитнес | `fitness` | noun | `tt/a2/health.json` |
| A2 | `tt:fleshka:noun` | флешка | `fleshka` | noun | `tt/a2/technology.json` |
| A2 | `tt:fotograf:noun` | фотограф | `fotograf` | noun | `tt/a2/work.json` |
| A2 | `tt:fotografiya:noun` | фотография | `fotografiya` | noun | `tt/a2/media.json` |
| A2 | `tt:gadat:noun` | гадәт | `gadat` | noun | `tt/a2/society.json` |
| A2 | `tt:gadel:adjective` | гадел | `gadel` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:gaep:noun` | гаеп | `gaep` | noun | `tt/a2/society.json` |
| A2 | `tt:gafu-itu:verb` | гафу итү | `gafu itu` | verb | `tt/a2/communication.json` |
| A2 | `tt:galam:noun` | галәм | `galam` | noun | `tt/a2/nature.json` |
| A2 | `tt:galereya:noun` | галерея | `galereya` | noun | `tt/a2/arts.json` |
| A2 | `tt:garantiya:noun` | гарантия | `garantiya` | noun | `tt/a2/business.json` |
| A2 | `tt:gaskar:noun` | гаскәр | `gaskar` | noun | `tt/a2/society.json` |
| A2 | `tt:gasyr:noun` | гасыр | `gasyr` | noun | `tt/a2/time.json` |
| A2 | `tt:gaz:noun` | газ | `gaz` | noun | `tt/a2/nature.json` |
| A2 | `tt:gazap:noun` | газап | `gazap` | noun | `tt/a2/emotions.json` |
| A2 | `tt:gazeta:noun` | газета | `gazeta` | noun | `tt/a2/media.json` |
| A2 | `tt:geometrik:adjective` | геометрик | `geometrik` | adjective | `tt/a2/shapes.json` |
| A2 | `tt:germaniya:noun` | Германия | `Germaniya` | noun | `tt/a2/geography.json` |
| A2 | `tt:gid:noun` | гид | `gid` | noun | `tt/a2/travel.json` |
| A2 | `tt:gitara:noun` | гитара | `gitara` | noun | `tt/a2/arts.json` |
| A2 | `tt:globus:noun` | глобус | `globus` | noun | `tt/a2/education.json` |
| A2 | `tt:golosovanie:noun` | голосование | `golosovanie` | noun | `tt/a2/society.json` |
| A2 | `tt:gorurlanu:verb` | горурлану | `gorurlanu` | verb | `tt/a2/emotions.json` |
| A2 | `tt:gorurlyk:noun` | горурлык | `gorurlyk` | noun | `tt/a2/emotions.json` |
| A2 | `tt:gradus:noun` | градус | `gradus` | noun | `tt/a2/weather.json` |
| A2 | `tt:granit:noun` | гранит | `granit` | noun | `tt/a2/nature.json` |
| A2 | `tt:granitsa:noun` | граница | `granitsa` | noun | `tt/a2/travel.json` |
| A2 | `tt:grazhdan:noun` | граждан | `grazhdan` | noun | `tt/a2/society.json` |
| A2 | `tt:grazhdanlyk:noun` | гражданлык | `grazhdanlyk` | noun | `tt/a2/society.json` |
| A2 | `tt:gripp:noun` | грипп | `gripp` | noun | `tt/a2/health.json` |
| A2 | `tt:gruziya:noun` | Грузия | `Gruziya` | noun | `tt/a2/geography.json` |
| A2 | `tt:gubernator:noun` | губернатор | `gubernator` | noun | `tt/a2/society.json` |
| A2 | `tt:gubka:noun` | губка | `gubka` | noun | `tt/a2/housing.json` |
| A2 | `tt:hichvakyt:adverb` | һичвакыт | `hichvakyt` | adverb | `tt/a2/grammar.json` |
| A2 | `tt:honar:noun` | һөнәр | `honar` | noun | `tt/a2/work.json` |
| A2 | `tt:honarche:noun` | һөнәрче | `honarche` | noun | `tt/a2/work.json` |
| A2 | `tt:hushtan-yazu:noun` | һуштан язу | `hushtan yazu` | noun | `tt/a2/health.json` |
| A2 | `tt:igelek:noun` | игелек | `igelek` | noun | `tt/a2/emotions.json` |
| A2 | `tt:igen:noun` | иген | `igen` | noun | `tt/a2/nature.json` |
| A2 | `tt:iglan:noun` | игълан | `iglan` | noun | `tt/a2/communication.json` |
| A2 | `tt:igtibarly:adjective` | игътибарлы | `igtibarly` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:igytibarsyz:adjective` | игътибарсыз | `igytibarsyz` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:ikencheden:adverb` | икенчедән | `ikencheden` | adverb | `tt/a2/grammar.json` |
| A2 | `tt:ikhlas:adjective` | ихлас | `ikhlas` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:ikhlaslyk:noun` | ихласлык | `ikhlaslyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:ikhtyazh:noun` | ихтыяҗ | `ikhtyazh` | noun | `tt/a2/general.json` |
| A2 | `tt:ikmakche:noun` | икмәкче | `ikmakche` | noun | `tt/a2/work.json` |
| A2 | `tt:ilche:noun` | илче | `ilche` | noun | `tt/a2/society.json` |
| A2 | `tt:ilham:noun` | илһам | `ilham` | noun | `tt/a2/emotions.json` |
| A2 | `tt:imam:noun` | имам | `imam` | noun | `tt/a2/society.json` |
| A2 | `tt:imin:adjective` | имин | `imin` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:iminlek:noun` | иминлек | `iminlek` | noun | `tt/a2/general.json` |
| A2 | `tt:imtikhan:noun` | имтихан | `imtikhan` | noun | `tt/a2/education.json` |
| A2 | `tt:imza:noun` | имза | `imza` | noun | `tt/a2/society.json` |
| A2 | `tt:inesh:noun` | инеш | `inesh` | noun | `tt/a2/nature.json` |
| A2 | `tt:infarkt:noun` | инфаркт | `infarkt` | noun | `tt/a2/health.json` |
| A2 | `tt:informatika:noun` | информатика | `informatika` | noun | `tt/a2/education.json` |
| A2 | `tt:insha:noun` | инша | `insha` | noun | `tt/a2/education.json` |
| A2 | `tt:insult:noun` | инсульт | `insult` | noun | `tt/a2/health.json` |
| A2 | `tt:internet:noun` | интернет | `internet` | noun | `tt/a2/technology.json` |
| A2 | `tt:intervyu:noun` | интервью | `intervyu` | noun | `tt/a2/media.json` |
| A2 | `tt:inzhener:noun` | инженер | `inzhener` | noun | `tt/a2/work.json` |
| A2 | `tt:ioga:noun` | йога | `ioga` | noun | `tt/a2/health.json` |
| A2 | `tt:ipoteka:noun` | ипотека | `ipoteka` | noun | `tt/a2/money.json` |
| A2 | `tt:irek:noun` | ирек | `irek` | noun | `tt/a2/general.json` |
| A2 | `tt:is:noun` | ис | `is` | noun | `tt/a2/health.json` |
| A2 | `tt:isaplagech:noun` | исәпләгеч | `isaplagech` | noun | `tt/a2/education.json` |
| A2 | `tt:isaplau:verb` | исәпләү | `isaplau` | verb | `tt/a2/education.json` |
| A2 | `tt:isbatlau:verb` | исбатлау | `isbatlau` | verb | `tt/a2/actions.json` |
| A2 | `tt:isemlek:noun` | исемлек | `isemlek` | noun | `tt/a2/education.json` |
| A2 | `tt:ishkak:noun` | ишкәк | `ishkak` | noun | `tt/a2/transport.json` |
| A2 | `tt:isle:adjective` | исле | `isle` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:israf-itu:verb` | исраф итү | `israf itu` | verb | `tt/a2/actions.json` |
| A2 | `tt:iste-kaldyru:verb` | истә калдыру | `iste kaldyru` | verb | `tt/a2/actions.json` |
| A2 | `tt:it:noun` | ит | `it` | noun | `tt/a2/food.json` |
| A2 | `tt:izhek:noun` | иҗек | `izhek` | noun | `tt/a2/grammar.json` |
| A2 | `tt:kaban:noun` | кабан | `kaban` | noun | `tt/a2/animals.json` |
| A2 | `tt:kabartma:noun` | кабартма | `kabartma` | noun | `tt/a2/food.json` |
| A2 | `tt:kabila:noun` | кабилә | `kabila` | noun | `tt/a2/society.json` |
| A2 | `tt:kabyzu:verb` | кабызу | `kabyzu` | verb | `tt/a2/actions.json` |
| A2 | `tt:kadak:noun` | кадак | `kadak` | noun | `tt/a2/housing.json` |
| A2 | `tt:kaderle:adjective` | кадерле | `kaderle` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:kaderlelek:noun` | кадерлелек | `kaderlelek` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:kaef:noun` | кәеф | `kaef` | noun | `tt/a2/emotions.json` |
| A2 | `tt:kagu:verb` | кагу | `kagu` | verb | `tt/a2/actions.json` |
| A2 | `tt:kahva:noun` | каһвә | `kahva` | noun | `tt/a2/food.json` |
| A2 | `tt:kaigyly:adjective` | кайгылы | `kaigyly` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:kainatu:verb` | кайнату | `kainatu` | verb | `tt/a2/actions.json` |
| A2 | `tt:kaitaru:verb` | кайтару | `kaitaru` | verb | `tt/a2/actions.json` |
| A2 | `tt:kalkulyk:noun` | калкулык | `kalkulyk` | noun | `tt/a2/nature.json` |
| A2 | `tt:kalta:noun` | кәлтә | `kalta` | noun | `tt/a2/animals.json` |
| A2 | `tt:kama:noun` | кама | `kama` | noun | `tt/a2/animals.json` |
| A2 | `tt:kamyr:noun` | камыр | `kamyr` | noun | `tt/a2/food.json` |
| A2 | `tt:kan-kitu:noun` | кан китү | `kan kitu` | noun | `tt/a2/health.json` |
| A2 | `tt:kan:noun` | кан | `kan` | noun | `tt/a2/health.json` |
| A2 | `tt:kanada:noun` | Канада | `Kanada` | noun | `tt/a2/geography.json` |
| A2 | `tt:kanafi:noun` | кәнәфи | `kanafi` | noun | `tt/a2/housing.json` |
| A2 | `tt:kanagat:adjective` | канәгать | `kanagat` | adjective | `tt/a2/emotions.json` |
| A2 | `tt:kanagatlek:noun` | канәгатьлек | `kanagatlek` | noun | `tt/a2/emotions.json` |
| A2 | `tt:kandidat:noun` | кандидат | `kandidat` | noun | `tt/a2/society.json` |
| A2 | `tt:kanikul:noun` | каникул | `kanikul` | noun | `tt/a2/education.json` |
| A2 | `tt:kanun:noun` | канун | `kanun` | noun | `tt/a2/society.json` |
| A2 | `tt:kapchyk:noun` | капчык | `kapchyk` | noun | `tt/a2/objects.json` |
| A2 | `tt:kapkach:noun` | капкач | `kapkach` | noun | `tt/a2/housing.json` |
| A2 | `tt:kaplau:verb` | каплау | `kaplau` | verb | `tt/a2/actions.json` |
| A2 | `tt:kaptyrma:noun` | каптырма | `kaptyrma` | noun | `tt/a2/clothing.json` |
| A2 | `tt:karangylyk:noun` | караңгылык | `karangylyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:karar:noun` | карар | `karar` | noun | `tt/a2/society.json` |
| A2 | `tt:karash:noun` | караш | `karash` | noun | `tt/a2/communication.json` |
| A2 | `tt:karasu:adjective` | карасу | `karasu` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:karaz:noun` | кәрәз | `karaz` | noun | `tt/a2/food.json` |
| A2 | `tt:karchyga:noun` | карчыга | `karchyga` | noun | `tt/a2/animals.json` |
| A2 | `tt:karshy-lau:verb` | каршылау | `karshy lau` | verb | `tt/a2/communication.json` |
| A2 | `tt:karta:noun` | карта | `karta` | noun | `tt/a2/navigation.json` |
| A2 | `tt:kartina:noun` | картина | `kartina` | noun | `tt/a2/housing.json` |
| A2 | `tt:karton:noun` | картон | `karton` | noun | `tt/a2/nature.json` |
| A2 | `tt:karzhin:noun` | кәрҗин | `karzhin` | noun | `tt/a2/housing.json` |
| A2 | `tt:karzin:noun` | кәрзин | `karzin` | noun | `tt/a2/objects.json` |
| A2 | `tt:kasa:noun` | кәсә | `kasa` | noun | `tt/a2/housing.json` |
| A2 | `tt:kassa:noun` | касса | `kassa` | noun | `tt/a2/shopping.json` |
| A2 | `tt:kastryul:noun` | кастрюль | `kastryul` | noun | `tt/a2/food.json` |
| A2 | `tt:kater:noun` | катер | `kater` | noun | `tt/a2/transport.json` |
| A2 | `tt:katlam:noun` | катлам | `katlam` | noun | `tt/a2/general.json` |
| A2 | `tt:kauryi:noun` | каурый | `kauryi` | noun | `tt/a2/animals.json` |
| A2 | `tt:kaychy:noun` | кайчы | `kaychy` | noun | `tt/a2/housing.json` |
| A2 | `tt:kaygy:noun` | кайгы | `kaygy` | noun | `tt/a2/emotions.json` |
| A2 | `tt:kaygyrtu:verb` | кайгырту | `kaygyrtu` | verb | `tt/a2/actions.json` |
| A2 | `tt:kaygyrtuchan:adjective` | кайгыртучан | `kaygyrtuchan` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:kazu:verb` | казу | `kazu` | verb | `tt/a2/actions.json` |
| A2 | `tt:kazyk:noun` | казык | `kazyk` | noun | `tt/a2/housing.json` |
| A2 | `tt:kazylyk:noun` | казылык | `kazylyk` | noun | `tt/a2/food.json` |
| A2 | `tt:kelam:noun` | келәм | `kelam` | noun | `tt/a2/housing.json` |
| A2 | `tt:kelat:noun` | келәт | `kelat` | noun | `tt/a2/housing.json` |
| A2 | `tt:kepka:noun` | кепка | `kepka` | noun | `tt/a2/clothing.json` |
| A2 | `tt:ker:noun` | кер | `ker` | noun | `tt/a2/housing.json` |
| A2 | `tt:kertem:noun` | кертем | `kertem` | noun | `tt/a2/money.json` |
| A2 | `tt:kertu:verb` | кертү | `kertu` | verb | `tt/a2/actions.json` |
| A2 | `tt:kesa:noun` | кесә | `kesa` | noun | `tt/a2/clothing.json` |
| A2 | `tt:keshelek:noun` | кешелек | `keshelek` | noun | `tt/a2/society.json` |
| A2 | `tt:khabarche:noun` | хәбәрче | `khabarche` | noun | `tt/a2/work.json` |
| A2 | `tt:khaklyk:noun` | хаклык | `khaklyk` | noun | `tt/a2/society.json` |
| A2 | `tt:khal:noun` | хәл | `khal` | noun | `tt/a2/general.json` |
| A2 | `tt:khalat-1:noun` | хәләт | `khalat` | noun | `tt/a2/society.json` |
| A2 | `tt:khalsezlek:noun` | хәлсезлек | `khalsezlek` | noun | `tt/a2/health.json` |
| A2 | `tt:kharakat:noun` | хәрәкәт | `kharakat` | noun | `tt/a2/actions.json` |
| A2 | `tt:kharakatlanu:verb` | хәрәкәтләнү | `kharakatlanu` | verb | `tt/a2/actions.json` |
| A2 | `tt:khasrat:noun` | хәсрәт | `khasrat` | noun | `tt/a2/emotions.json` |
| A2 | `tt:khater:noun` | хәтер | `khater` | noun | `tt/a2/general.json` |
| A2 | `tt:khavef:noun` | хәвеф | `khavef` | noun | `tt/a2/society.json` |
| A2 | `tt:khayla:noun` | хәйлә | `khayla` | noun | `tt/a2/society.json` |
| A2 | `tt:khazerge:adjective` | хәзерге | `khazerge` | adjective | `tt/a2/time.json` |
| A2 | `tt:khazina:noun` | хәзинә | `khazina` | noun | `tt/a2/society.json` |
| A2 | `tt:khezmat:noun` | хезмәт | `khezmat` | noun | `tt/a2/work.json` |
| A2 | `tt:khezmatkar:noun` | хезмәткәр | `khezmatkar` | noun | `tt/a2/work.json` |
| A2 | `tt:khezmattashlek:noun` | хезмәттәшлек | `khezmattashlek` | noun | `tt/a2/work.json` |
| A2 | `tt:khirurg:noun` | хирург | `khirurg` | noun | `tt/a2/health.json` |
| A2 | `tt:khis:noun` | хис | `khis` | noun | `tt/a2/general.json` |
| A2 | `tt:khisap:noun` | хисап | `khisap` | noun | `tt/a2/money.json` |
| A2 | `tt:khokem:noun` | хөкем | `khokem` | noun | `tt/a2/crime.json` |
| A2 | `tt:khokkei:noun` | хоккей | `khokkei` | noun | `tt/a2/sports.json` |
| A2 | `tt:khokumat:noun` | хөкүмәт | `khokumat` | noun | `tt/a2/society.json` |
| A2 | `tt:khorma:noun` | хөрмә | `khorma` | noun | `tt/a2/food.json` |
| A2 | `tt:khormat:noun` | хөрмәт | `khormat` | noun | `tt/a2/emotions.json` |
| A2 | `tt:khush:adjective` | хуш | `khush` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:khyyal:noun` | хыял | `khyyal` | noun | `tt/a2/emotions.json` |
| A2 | `tt:khyyallanu:verb` | хыяллану | `khyyallanu` | verb | `tt/a2/actions.json` |
| A2 | `tt:khyyanat:noun` | хыянәт | `khyyanat` | noun | `tt/a2/society.json` |
| A2 | `tt:kibetche:noun` | кибетче | `kibetche` | noun | `tt/a2/work.json` |
| A2 | `tt:kienu:verb` | киенү | `kienu` | verb | `tt/a2/actions.json` |
| A2 | `tt:kiez:noun` | киез | `kiez` | noun | `tt/a2/housing.json` |
| A2 | `tt:kilachakta:adverb` | киләчәктә | `kilachakta` | adverb | `tt/a2/grammar.json` |
| A2 | `tt:kilen:noun` | килен | `kilen` | noun | `tt/a2/family.json` |
| A2 | `tt:kilesh:noun` | килеш | `kilesh` | noun | `tt/a2/grammar.json` |
| A2 | `tt:kinash:noun` | киңәш | `kinash` | noun | `tt/a2/communication.json` |
| A2 | `tt:kinashu:verb` | киңәшү | `kinashu` | verb | `tt/a2/communication.json` |
| A2 | `tt:kingashma:noun` | киңәшмә | `kingashma` | noun | `tt/a2/society.json` |
| A2 | `tt:kinlek:noun` | киңлек | `kinlek` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:kinoteatr:noun` | кинотеатр | `kinoteatr` | noun | `tt/a2/leisure.json` |
| A2 | `tt:kipteru:verb` | киптерү | `kipteru` | verb | `tt/a2/actions.json` |
| A2 | `tt:kiraklelek:noun` | кирәклелек | `kiraklelek` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:kirpech:noun` | кирпеч | `kirpech` | noun | `tt/a2/nature.json` |
| A2 | `tt:kisak:noun` | кисәк | `kisak` | noun | `tt/a2/food.json` |
| A2 | `tt:kisakcha:noun` | кисәкчә | `kisakcha` | noun | `tt/a2/grammar.json` |
| A2 | `tt:kishta:noun` | киштә | `kishta` | noun | `tt/a2/housing.json` |
| A2 | `tt:kit:noun` | кит | `kit` | noun | `tt/a2/animals.json` |
| A2 | `tt:kitapkhana:noun` | китапханә | `kitapkhana` | noun | `tt/a2/leisure.json` |
| A2 | `tt:kitapkhaneche:noun` | китапханәче | `kitapkhaneche` | noun | `tt/a2/work.json` |
| A2 | `tt:kiteruche:noun` | китерүче | `kiteruche` | noun | `tt/a2/work.json` |
| A2 | `tt:kiyau:noun` | кияү | `kiyau` | noun | `tt/a2/family.json` |
| A2 | `tt:klaviatura:noun` | клавиатура | `klaviatura` | noun | `tt/a2/technology.json` |
| A2 | `tt:klient:noun` | клиент | `klient` | noun | `tt/a2/business.json` |
| A2 | `tt:klimat:noun` | климат | `klimat` | noun | `tt/a2/weather.json` |
| A2 | `tt:kochek:noun` | көчек | `kochek` | noun | `tt/a2/animals.json` |
| A2 | `tt:kochka:adverb` | көчкә | `kochka` | adverb | `tt/a2/grammar.json` |
| A2 | `tt:kol:noun` | көл | `kol` | noun | `tt/a2/housing.json` |
| A2 | `tt:kolach:adjective` | көләч | `kolach` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:kolachlek:noun` | көләчлек | `kolachlek` | noun | `tt/a2/emotions.json` |
| A2 | `tt:kolakchyn:noun` | колакчын | `kolakchyn` | noun | `tt/a2/technology.json` |
| A2 | `tt:kolgotki:noun` | колготки | `kolgotki` | noun | `tt/a2/clothing.json` |
| A2 | `tt:kollej:noun` | колледж | `kollej` | noun | `tt/a2/education.json` |
| A2 | `tt:kolonka:noun` | колонка | `kolonka` | noun | `tt/a2/technology.json` |
| A2 | `tt:komesh:adjective` | көмеш | `komesh` | adjective | `tt/a2/colors.json` |
| A2 | `tt:komissiya:noun` | комиссия | `komissiya` | noun | `tt/a2/money.json` |
| A2 | `tt:komlyk:noun` | комлык | `komlyk` | noun | `tt/a2/nature.json` |
| A2 | `tt:kompaniya:noun` | компания | `kompaniya` | noun | `tt/a2/business.json` |
| A2 | `tt:kompas:noun` | компас | `kompas` | noun | `tt/a2/travel.json` |
| A2 | `tt:konbagysh:noun` | көнбагыш | `konbagysh` | noun | `tt/a2/nature.json` |
| A2 | `tt:konchelek:noun` | көнчелек | `konchelek` | noun | `tt/a2/emotions.json` |
| A2 | `tt:kondalek:noun` | көндәлек | `kondalek` | noun | `tt/a2/education.json` |
| A2 | `tt:konduktor:noun` | кондуктор | `konduktor` | noun | `tt/a2/transport.json` |
| A2 | `tt:kondyz:noun` | кондыз | `kondyz` | noun | `tt/a2/animals.json` |
| A2 | `tt:konfet:noun` | конфет | `konfet` | noun | `tt/a2/food.json` |
| A2 | `tt:konlashu:noun` | көнләшү | `konlashu` | noun | `tt/a2/emotions.json` |
| A2 | `tt:konlek:adjective` | көнлек | `konlek` | adjective | `tt/a2/time.json` |
| A2 | `tt:konspekt:noun` | конспект | `konspekt` | noun | `tt/a2/education.json` |
| A2 | `tt:konstitutsiya:noun` | конституция | `konstitutsiya` | noun | `tt/a2/society.json` |
| A2 | `tt:kontrakt:noun` | контракт | `kontrakt` | noun | `tt/a2/work.json` |
| A2 | `tt:kontrol:noun` | контроль | `kontrol` | noun | `tt/a2/education.json` |
| A2 | `tt:konvert:noun` | конверт | `konvert` | noun | `tt/a2/communication.json` |
| A2 | `tt:kopilka:noun` | копилка | `kopilka` | noun | `tt/a2/money.json` |
| A2 | `tt:kopsha:noun` | көпшә | `kopsha` | noun | `tt/a2/housing.json` |
| A2 | `tt:koral:noun` | корал | `koral` | noun | `tt/a2/objects.json` |
| A2 | `tt:koran:adjective` | көрән | `koran` | adjective | `tt/a2/colors.json` |
| A2 | `tt:korek:noun` | көрәк | `korek` | noun | `tt/a2/housing.json` |
| A2 | `tt:koreshche:noun` | көрәшче | `koreshche` | noun | `tt/a2/sports.json` |
| A2 | `tt:korobka:noun` | коробка | `korobka` | noun | `tt/a2/objects.json` |
| A2 | `tt:kort-1:noun` | көрт | `kort` | noun | `tt/a2/nature.json` |
| A2 | `tt:kort:noun` | корт | `kort` | noun | `tt/a2/food.json` |
| A2 | `tt:korych:noun` | корыч | `korych` | noun | `tt/a2/nature.json` |
| A2 | `tt:korylyk:noun` | корылык | `korylyk` | noun | `tt/a2/nature.json` |
| A2 | `tt:koshelek:noun` | кошелёк | `koshelek` | noun | `tt/a2/money.json` |
| A2 | `tt:kostyru:verb` | костыру | `kostyru` | verb | `tt/a2/health.json` |
| A2 | `tt:kostyum:noun` | костюм | `kostyum` | noun | `tt/a2/clothing.json` |
| A2 | `tt:kotlau:verb` | котлау | `kotlau` | verb | `tt/a2/communication.json` |
| A2 | `tt:kotuche:noun` | көтүче | `kotuche` | noun | `tt/a2/work.json` |
| A2 | `tt:koy:noun` | көй | `koy` | noun | `tt/a2/arts.json` |
| A2 | `tt:koyanta:noun` | көянтә | `koyanta` | noun | `tt/a2/housing.json` |
| A2 | `tt:koye:noun` | кое | `koye` | noun | `tt/a2/housing.json` |
| A2 | `tt:koyma:noun` | койма | `koyma` | noun | `tt/a2/housing.json` |
| A2 | `tt:koymache:noun` | көймәче | `koymache` | noun | `tt/a2/work.json` |
| A2 | `tt:krab:noun` | краб | `krab` | noun | `tt/a2/animals.json` |
| A2 | `tt:kredit:noun` | кредит | `kredit` | noun | `tt/a2/money.json` |
| A2 | `tt:krem:noun` | крем | `krem` | noun | `tt/a2/health.json` |
| A2 | `tt:krossovki:noun` | кроссовки | `krossovki` | noun | `tt/a2/clothing.json` |
| A2 | `tt:kuaklyk:noun` | куаклык | `kuaklyk` | noun | `tt/a2/nature.json` |
| A2 | `tt:kuanu:verb` | куану | `kuanu` | verb | `tt/a2/emotions.json` |
| A2 | `tt:kuanych:noun` | куаныч | `kuanych` | noun | `tt/a2/emotions.json` |
| A2 | `tt:kubok:noun` | кубок | `kubok` | noun | `tt/a2/sports.json` |
| A2 | `tt:kubyz:noun` | кубыз | `kubyz` | noun | `tt/a2/arts.json` |
| A2 | `tt:kuchar:noun` | күчәр | `kuchar` | noun | `tt/a2/transport.json` |
| A2 | `tt:kue:adjective` | куе | `kue` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:kukrak:noun` | күкрәк | `kukrak` | noun | `tt/a2/body.json` |
| A2 | `tt:kukuruza:noun` | кукуруза | `kukuruza` | noun | `tt/a2/food.json` |
| A2 | `tt:kulaga:noun` | күләгә | `kulaga` | noun | `tt/a2/nature.json` |
| A2 | `tt:kulam:noun` | күләм | `kulam` | noun | `tt/a2/measurement.json` |
| A2 | `tt:kulbash:noun` | кулбаш | `kulbash` | noun | `tt/a2/body.json` |
| A2 | `tt:kulyaulyk:noun` | кулъяулык | `kulyaulyk` | noun | `tt/a2/clothing.json` |
| A2 | `tt:kumach:noun` | күмәч | `kumach` | noun | `tt/a2/food.json` |
| A2 | `tt:kumer:noun` | күмер | `kumer` | noun | `tt/a2/nature.json` |
| A2 | `tt:kun:noun` | күн | `kun` | noun | `tt/a2/arts.json` |
| A2 | `tt:kunakhana:noun` | кунакханә | `kunakhana` | noun | `tt/a2/travel.json` |
| A2 | `tt:kunche:noun` | күнче | `kunche` | noun | `tt/a2/work.json` |
| A2 | `tt:kundyz:noun` | кундыз | `kundyz` | noun | `tt/a2/animals.json` |
| A2 | `tt:kunegu:noun` | күнегү | `kunegu` | noun | `tt/a2/education.json` |
| A2 | `tt:kungel:noun` | күңел | `kungel` | noun | `tt/a2/general.json` |
| A2 | `tt:kupalnik:noun` | купальник | `kupalnik` | noun | `tt/a2/clothing.json` |
| A2 | `tt:kupyura:noun` | купюра | `kupyura` | noun | `tt/a2/money.json` |
| A2 | `tt:kurai:noun` | курай | `kurai` | noun | `tt/a2/arts.json` |
| A2 | `tt:kurchak:noun` | курчак | `kurchak` | noun | `tt/a2/leisure.json` |
| A2 | `tt:kurgash:noun` | кургаш | `kurgash` | noun | `tt/a2/nature.json` |
| A2 | `tt:kurgazma:noun` | күргәзмә | `kurgazma` | noun | `tt/a2/arts.json` |
| A2 | `tt:kurkaklyk:noun` | куркаклык | `kurkaklyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:kurkynychlyk:noun` | куркынычлык | `kurkynychlyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:kurs:noun` | курс | `kurs` | noun | `tt/a2/education.json` |
| A2 | `tt:kushu:verb` | кушу | `kushu` | verb | `tt/a2/actions.json` |
| A2 | `tt:kushylu:verb` | кушылу | `kushylu` | verb | `tt/a2/actions.json` |
| A2 | `tt:kushymta:noun` | кушымта | `kushymta` | noun | `tt/a2/technology.json` |
| A2 | `tt:kutaru:verb` | күтәрү | `kutaru` | verb | `tt/a2/actions.json` |
| A2 | `tt:kuyk:noun` | куык | `kuyk` | noun | `tt/a2/body.json` |
| A2 | `tt:kuyu:verb` | кую | `kuyu` | verb | `tt/a2/actions.json` |
| A2 | `tt:kuz-karasy:noun` | күз карасы | `kuz karasy` | noun | `tt/a2/body.json` |
| A2 | `tt:kuzgalu:verb` | кузгалу | `kuzgalu` | verb | `tt/a2/actions.json` |
| A2 | `tt:kvalifikatsiya:noun` | квалификация | `kvalifikatsiya` | noun | `tt/a2/work.json` |
| A2 | `tt:kvittantsiya:noun` | квитанция | `kvittantsiya` | noun | `tt/a2/money.json` |
| A2 | `tt:kychkyru:verb` | кычкыру | `kychkyru` | verb | `tt/a2/communication.json` |
| A2 | `tt:kychytkan:noun` | кычыткан | `kychytkan` | noun | `tt/a2/nature.json` |
| A2 | `tt:kyensynu:noun` | кыенсыну | `kyensynu` | noun | `tt/a2/emotions.json` |
| A2 | `tt:kyl:noun` | кыл | `kyl` | noun | `tt/a2/housing.json` |
| A2 | `tt:kylych:noun` | кылыч | `kylych` | noun | `tt/a2/society.json` |
| A2 | `tt:kyskalyk:noun` | кыскалык | `kyskalyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:kyskych:noun` | кыскыч | `kyskych` | noun | `tt/a2/housing.json` |
| A2 | `tt:kytyrshy:adjective` | кытыршы | `kytyrshy` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:kyya:noun` | кыя | `kyya` | noun | `tt/a2/nature.json` |
| A2 | `tt:kyymmatle:adjective` | кыйммәтле | `kyymmatle` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:kyymmatlelek:noun` | кыйммәтлелек | `kyymmatlelek` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:kyyu:adjective` | кыю | `kyyu` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:kyyulyk:noun` | кыюлык | `kyyulyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:kyzdyru:verb` | кыздыру | `kyzdyru` | verb | `tt/a2/actions.json` |
| A2 | `tt:kyzgylt:adjective` | кызгылт | `kyzgylt` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:kyzygu:verb` | кызыгу | `kyzygu` | verb | `tt/a2/emotions.json` |
| A2 | `tt:kyzyksynu:noun` | кызыксыну | `kyzyksynu` | noun | `tt/a2/emotions.json` |
| A2 | `tt:kyzylcha:noun` | кызылча | `kyzylcha` | noun | `tt/a2/nature.json` |
| A2 | `tt:kyzyltush:noun` | кызылтүш | `kyzyltush` | noun | `tt/a2/animals.json` |
| A2 | `tt:lazzat:noun` | ләззәт | `lazzat` | noun | `tt/a2/emotions.json` |
| A2 | `tt:lektsiya:noun` | лекция | `lektsiya` | noun | `tt/a2/education.json` |
| A2 | `tt:limonad:noun` | лимонад | `limonad` | noun | `tt/a2/food.json` |
| A2 | `tt:login:noun` | логин | `login` | noun | `tt/a2/technology.json` |
| A2 | `tt:logotip:noun` | логотип | `logotip` | noun | `tt/a2/business.json` |
| A2 | `tt:lyustra:noun` | люстра | `lyustra` | noun | `tt/a2/housing.json` |
| A2 | `tt:madeniyat:noun` | мәдәният | `madeniyat` | noun | `tt/a2/arts.json` |
| A2 | `tt:magara:noun` | мәгарә | `magara` | noun | `tt/a2/nature.json` |
| A2 | `tt:maglumat:noun` | мәгълүмат | `maglumat` | noun | `tt/a2/general.json` |
| A2 | `tt:magna:noun` | мәгънә | `magna` | noun | `tt/a2/general.json` |
| A2 | `tt:mahkama:noun` | мәхкәмә | `mahkama` | noun | `tt/a2/society.json` |
| A2 | `tt:maidan:noun` | майдан | `maidan` | noun | `tt/a2/sports.json` |
| A2 | `tt:mak:noun` | мак | `mak` | noun | `tt/a2/nature.json` |
| A2 | `tt:makal:noun` | мәкаль | `makal` | noun | `tt/a2/arts.json` |
| A2 | `tt:makhabbat:noun` | мәхәббәт | `makhabbat` | noun | `tt/a2/emotions.json` |
| A2 | `tt:maktau:verb` | мактау | `maktau` | verb | `tt/a2/communication.json` |
| A2 | `tt:mal:noun` | мәл | `mal` | noun | `tt/a2/time.json` |
| A2 | `tt:mangelek:noun` | мәңгелек | `mangelek` | noun | `tt/a2/time.json` |
| A2 | `tt:marka:noun` | марка | `marka` | noun | `tt/a2/communication.json` |
| A2 | `tt:markhamat:noun` | мәрхәмәт | `markhamat` | noun | `tt/a2/emotions.json` |
| A2 | `tt:marmar:noun` | мәрмәр | `marmar` | noun | `tt/a2/nature.json` |
| A2 | `tt:marshrut:noun` | маршрут | `marshrut` | noun | `tt/a2/travel.json` |
| A2 | `tt:marshrutka:noun` | маршрутка | `marshrutka` | noun | `tt/a2/transport.json` |
| A2 | `tt:masala:noun` | мәсьәлә | `masala` | noun | `tt/a2/general.json` |
| A2 | `tt:masalan:adverb` | мәсәлән | `masalan` | adverb | `tt/a2/grammar.json` |
| A2 | `tt:massazh:noun` | массаж | `massazh` | noun | `tt/a2/health.json` |
| A2 | `tt:mat:adjective` | мат | `mat` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:matras:noun` | матрас | `matras` | noun | `tt/a2/housing.json` |
| A2 | `tt:maturlyk:noun` | матурлык | `maturlyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:mavygu:noun` | мавыгу | `mavygu` | noun | `tt/a2/leisure.json` |
| A2 | `tt:mayak:noun` | маяк | `mayak` | noun | `tt/a2/transport.json` |
| A2 | `tt:maz:noun` | мазь | `maz` | noun | `tt/a2/health.json` |
| A2 | `tt:medal:noun` | медаль | `medal` | noun | `tt/a2/sports.json` |
| A2 | `tt:meksika:noun` | Мексика | `Meksika` | noun | `tt/a2/geography.json` |
| A2 | `tt:menedzher:noun` | менеджер | `menedzher` | noun | `tt/a2/work.json` |
| A2 | `tt:menyu:noun` | меню | `menyu` | noun | `tt/a2/food.json` |
| A2 | `tt:mer:noun` | мэр | `mer` | noun | `tt/a2/society.json` |
| A2 | `tt:mi:noun` | ми | `mi` | noun | `tt/a2/body.json` |
| A2 | `tt:mich:noun` | мич | `mich` | noun | `tt/a2/housing.json` |
| A2 | `tt:michka:noun` | мичкә | `michka` | noun | `tt/a2/housing.json` |
| A2 | `tt:mikdar:noun` | микъдар | `mikdar` | noun | `tt/a2/measurement.json` |
| A2 | `tt:mikrofon:noun` | микрофон | `mikrofon` | noun | `tt/a2/technology.json` |
| A2 | `tt:mikrovolnovka:noun` | микроволновка | `mikrovolnovka` | noun | `tt/a2/housing.json` |
| A2 | `tt:milash:noun` | миләш | `milash` | noun | `tt/a2/nature.json` |
| A2 | `tt:milausha:noun` | миләүшә | `milausha` | noun | `tt/a2/nature.json` |
| A2 | `tt:militsiya:noun` | милиция | `militsiya` | noun | `tt/a2/crime.json` |
| A2 | `tt:millat:noun` | милләт | `millat` | noun | `tt/a2/society.json` |
| A2 | `tt:million:number` | миллион | `million` | number | `tt/a2/numbers.json` |
| A2 | `tt:ministr:noun` | министр | `ministr` | noun | `tt/a2/society.json` |
| A2 | `tt:miras:noun` | мирас | `miras` | noun | `tt/a2/society.json` |
| A2 | `tt:misal:noun` | мисал | `misal` | noun | `tt/a2/education.json` |
| A2 | `tt:moher:noun` | мөһер | `moher` | noun | `tt/a2/society.json` |
| A2 | `tt:mohimlek:noun` | мөһимлек | `mohimlek` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:momkinlek:noun` | мөмкинлек | `momkinlek` | noun | `tt/a2/general.json` |
| A2 | `tt:mon:noun` | моң | `mon` | noun | `tt/a2/emotions.json` |
| A2 | `tt:monasabat:noun` | мөнәсәбәт | `monasabat` | noun | `tt/a2/society.json` |
| A2 | `tt:mongsu:adjective` | моңсу | `mongsu` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:monitor:noun` | монитор | `monitor` | noun | `tt/a2/technology.json` |
| A2 | `tt:morzha:noun` | морҗа | `morzha` | noun | `tt/a2/housing.json` |
| A2 | `tt:motor:noun` | мотор | `motor` | noun | `tt/a2/transport.json` |
| A2 | `tt:muensa:noun` | муенса | `muensa` | noun | `tt/a2/clothing.json` |
| A2 | `tt:mugez:noun` | мөгез | `mugez` | noun | `tt/a2/animals.json` |
| A2 | `tt:mulla:noun` | мулла | `mulla` | noun | `tt/a2/society.json` |
| A2 | `tt:murajat:noun` | мөрәҗәгать | `murajat` | noun | `tt/a2/communication.json` |
| A2 | `tt:muskul:noun` | мускул | `muskul` | noun | `tt/a2/body.json` |
| A2 | `tt:muzykant:noun` | музыкант | `muzykant` | noun | `tt/a2/work.json` |
| A2 | `tt:myltyk:noun` | мылтык | `myltyk` | noun | `tt/a2/society.json` |
| A2 | `tt:mysh:noun` | мышь | `mysh` | noun | `tt/a2/technology.json` |
| A2 | `tt:nacharlyk:noun` | начарлык | `nacharlyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:nafrat:noun` | нәфрәт | `nafrat` | noun | `tt/a2/emotions.json` |
| A2 | `tt:nafratlanu:verb` | нәфрәтләнү | `nafratlanu` | verb | `tt/a2/emotions.json` |
| A2 | `tt:nalog:noun` | налог | `nalog` | noun | `tt/a2/money.json` |
| A2 | `tt:namus:noun` | намус | `namus` | noun | `tt/a2/society.json` |
| A2 | `tt:narkotik:noun` | наркотик | `narkotik` | noun | `tt/a2/health.json` |
| A2 | `tt:nasel:noun` | нәсел | `nasel` | noun | `tt/a2/family.json` |
| A2 | `tt:navigator:noun` | навигатор | `navigator` | noun | `tt/a2/technology.json` |
| A2 | `tt:navolochka:noun` | наволочка | `navolochka` | noun | `tt/a2/housing.json` |
| A2 | `tt:nazek:adjective` | нәзек | `nazek` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:neft:noun` | нефть | `neft` | noun | `tt/a2/nature.json` |
| A2 | `tt:nerv:noun` | нерв | `nerv` | noun | `tt/a2/body.json` |
| A2 | `tt:nindider:determiner` | ниндидер | `nindider` | determiner | `tt/a2/grammar.json` |
| A2 | `tt:niyat:noun` | ният | `niyat` | noun | `tt/a2/society.json` |
| A2 | `tt:nokta:noun` | нокта | `nokta` | noun | `tt/a2/grammar.json` |
| A2 | `tt:nomer:noun` | номер | `nomer` | noun | `tt/a2/travel.json` |
| A2 | `tt:noutbuk:noun` | ноутбук | `noutbuk` | noun | `tt/a2/technology.json` |
| A2 | `tt:nur:noun` | нур | `nur` | noun | `tt/a2/nature.json` |
| A2 | `tt:obligatsiya:noun` | облигация | `obligatsiya` | noun | `tt/a2/money.json` |
| A2 | `tt:obnovlenie:noun` | обновление | `obnovlenie` | noun | `tt/a2/technology.json` |
| A2 | `tt:ochkyn:noun` | очкын | `ochkyn` | noun | `tt/a2/nature.json` |
| A2 | `tt:ochrak:noun` | очрак | `ochrak` | noun | `tt/a2/general.json` |
| A2 | `tt:ochuchy:noun` | очучы | `ochuchy` | noun | `tt/a2/work.json` |
| A2 | `tt:ochynu:noun` | очыну | `ochynu` | noun | `tt/a2/emotions.json` |
| A2 | `tt:ochysh:noun` | очыш | `ochysh` | noun | `tt/a2/travel.json` |
| A2 | `tt:odekolon:noun` | одеколон | `odekolon` | noun | `tt/a2/health.json` |
| A2 | `tt:oeshma:noun` | оешма | `oeshma` | noun | `tt/a2/society.json` |
| A2 | `tt:oeshtyru:verb` | оештыру | `oeshtyru` | verb | `tt/a2/work.json` |
| A2 | `tt:ofis:noun` | офис | `ofis` | noun | `tt/a2/work.json` |
| A2 | `tt:ofitsiant:noun` | официант | `ofitsiant` | noun | `tt/a2/work.json` |
| A2 | `tt:ofyk:noun` | офык | `ofyk` | noun | `tt/a2/nature.json` |
| A2 | `tt:oi-eshe:phrase` | өй эше | `oy eshe` | phrase | `tt/a2/education.json` |
| A2 | `tt:oke:noun` | өке | `oke` | noun | `tt/a2/animals.json` |
| A2 | `tt:okean:noun` | океан | `okean` | noun | `tt/a2/nature.json` |
| A2 | `tt:olesh:noun` | өлеш | `olesh` | noun | `tt/a2/general.json` |
| A2 | `tt:omet:noun` | өмет | `omet` | noun | `tt/a2/emotions.json` |
| A2 | `tt:ometsyzlek:noun` | өметсезлек | `ometsyzlek` | noun | `tt/a2/emotions.json` |
| A2 | `tt:ondau:verb` | өндәү | `ondau` | verb | `tt/a2/communication.json` |
| A2 | `tt:operatsiya:noun` | операция | `operatsiya` | noun | `tt/a2/health.json` |
| A2 | `tt:oplata:noun` | оплата | `oplata` | noun | `tt/a2/money.json` |
| A2 | `tt:organizm:noun` | организм | `organizm` | noun | `tt/a2/health.json` |
| A2 | `tt:orkestr:noun` | оркестр | `orkestr` | noun | `tt/a2/arts.json` |
| A2 | `tt:oruk:noun` | өрүк | `oruk` | noun | `tt/a2/food.json` |
| A2 | `tt:oshu:verb` | ошу | `oshu` | verb | `tt/a2/emotions.json` |
| A2 | `tt:ostal-yapkychy:noun` | өстәл япкычы | `ostal yapkychy` | noun | `tt/a2/housing.json` |
| A2 | `tt:otchyot:noun` | отчёт | `otchyot` | noun | `tt/a2/work.json` |
| A2 | `tt:otel:noun` | отель | `otel` | noun | `tt/a2/travel.json` |
| A2 | `tt:oter:noun` | өтер | `oter` | noun | `tt/a2/grammar.json` |
| A2 | `tt:oyat:noun` | оят | `oyat` | noun | `tt/a2/emotions.json` |
| A2 | `tt:oyekbash:noun` | оекбаш | `oyekbash` | noun | `tt/a2/clothing.json` |
| A2 | `tt:oyratu:verb` | өйрәтү | `oyratu` | verb | `tt/a2/actions.json` |
| A2 | `tt:ozatu:verb` | озату | `ozatu` | verb | `tt/a2/communication.json` |
| A2 | `tt:ozynlyk:noun` | озынлык | `ozynlyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:palatka:noun` | палатка | `palatka` | noun | `tt/a2/travel.json` |
| A2 | `tt:palto:noun` | пальто | `palto` | noun | `tt/a2/clothing.json` |
| A2 | `tt:papka:noun` | папка | `papka` | noun | `tt/a2/technology.json` |
| A2 | `tt:parlament:noun` | парламент | `parlament` | noun | `tt/a2/society.json` |
| A2 | `tt:parol:noun` | пароль | `parol` | noun | `tt/a2/technology.json` |
| A2 | `tt:parom:noun` | паром | `parom` | noun | `tt/a2/transport.json` |
| A2 | `tt:partiya:noun` | партия | `partiya` | noun | `tt/a2/society.json` |
| A2 | `tt:pasport:noun` | паспорт | `pasport` | noun | `tt/a2/travel.json` |
| A2 | `tt:patsient:noun` | пациент | `patsient` | noun | `tt/a2/health.json` |
| A2 | `tt:pechan:noun` | печән | `pechan` | noun | `tt/a2/nature.json` |
| A2 | `tt:perchatka:noun` | перчатка | `perchatka` | noun | `tt/a2/clothing.json` |
| A2 | `tt:perevod:noun` | перевод | `perevod` | noun | `tt/a2/money.json` |
| A2 | `tt:perron:noun` | перрон | `perron` | noun | `tt/a2/transport.json` |
| A2 | `tt:peshu:noun` | пешү | `peshu` | noun | `tt/a2/health.json` |
| A2 | `tt:pesnak:noun` | песнәк | `pesnak` | noun | `tt/a2/animals.json` |
| A2 | `tt:pianino:noun` | пианино | `pianino` | noun | `tt/a2/arts.json` |
| A2 | `tt:pidzhak:noun` | пиджак | `pidzhak` | noun | `tt/a2/clothing.json` |
| A2 | `tt:pingvin:noun` | пингвин | `pingvin` | noun | `tt/a2/animals.json` |
| A2 | `tt:pirog:noun` | пирог | `pirog` | noun | `tt/a2/food.json` |
| A2 | `tt:plan:noun` | план | `plan` | noun | `tt/a2/work.json` |
| A2 | `tt:planshet:noun` | планшет | `planshet` | noun | `tt/a2/technology.json` |
| A2 | `tt:plastyr:noun` | пластырь | `plastyr` | noun | `tt/a2/health.json` |
| A2 | `tt:platezh:noun` | платеж | `platezh` | noun | `tt/a2/money.json` |
| A2 | `tt:platforma:noun` | платформа | `platforma` | noun | `tt/a2/transport.json` |
| A2 | `tt:pled:noun` | плед | `pled` | noun | `tt/a2/housing.json` |
| A2 | `tt:plyazh:noun` | пляж | `plyazh` | noun | `tt/a2/travel.json` |
| A2 | `tt:pochmak:noun` | почмак | `pochmak` | noun | `tt/a2/shapes.json` |
| A2 | `tt:pochta:noun` | почта | `pochta` | noun | `tt/a2/communication.json` |
| A2 | `tt:podchinenny:noun` | подчинённый | `podchinenny` | noun | `tt/a2/work.json` |
| A2 | `tt:podval:noun` | подвал | `podval` | noun | `tt/a2/housing.json` |
| A2 | `tt:poliklinika:noun` | поликлиника | `poliklinika` | noun | `tt/a2/health.json` |
| A2 | `tt:politseiskiy:noun` | полицейский | `politseiskiy` | noun | `tt/a2/work.json` |
| A2 | `tt:politsiya:noun` | полиция | `politsiya` | noun | `tt/a2/society.json` |
| A2 | `tt:portugaliya:noun` | Португалия | `Portugaliya` | noun | `tt/a2/geography.json` |
| A2 | `tt:poshi:noun` | поши | `poshi` | noun | `tt/a2/animals.json` |
| A2 | `tt:posylka:noun` | посылка | `posylka` | noun | `tt/a2/communication.json` |
| A2 | `tt:pozharny:noun` | пожарный | `pozharny` | noun | `tt/a2/work.json` |
| A2 | `tt:predmet:noun` | предмет | `predmet` | noun | `tt/a2/general.json` |
| A2 | `tt:premiya:noun` | премия | `premiya` | noun | `tt/a2/money.json` |
| A2 | `tt:prezident:noun` | президент | `prezident` | noun | `tt/a2/society.json` |
| A2 | `tt:privivka:noun` | прививка | `privivka` | noun | `tt/a2/health.json` |
| A2 | `tt:probka:noun` | пробка | `probka` | noun | `tt/a2/transport.json` |
| A2 | `tt:problema:noun` | проблема | `problema` | noun | `tt/a2/general.json` |
| A2 | `tt:produkt:noun` | продукт | `produkt` | noun | `tt/a2/business.json` |
| A2 | `tt:proekt:noun` | проект | `proekt` | noun | `tt/a2/education.json` |
| A2 | `tt:proektor:noun` | проектор | `proektor` | noun | `tt/a2/technology.json` |
| A2 | `tt:profil:noun` | профиль | `profil` | noun | `tt/a2/technology.json` |
| A2 | `tt:prognoz:noun` | прогноз | `prognoz` | noun | `tt/a2/weather.json` |
| A2 | `tt:puls:noun` | пульс | `puls` | noun | `tt/a2/health.json` |
| A2 | `tt:pult:noun` | пульт | `pult` | noun | `tt/a2/technology.json` |
| A2 | `tt:pychky:noun` | пычкы | `pychky` | noun | `tt/a2/housing.json` |
| A2 | `tt:pychraklyk:noun` | пычраклык | `pychraklyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:pylesos:noun` | пылесос | `pylesos` | noun | `tt/a2/housing.json` |
| A2 | `tt:pyyala:noun` | пыяла | `pyyala` | noun | `tt/a2/nature.json` |
| A2 | `tt:radio:noun` | радио | `radio` | noun | `tt/a2/media.json` |
| A2 | `tt:raketka:noun` | ракетка | `raketka` | noun | `tt/a2/sports.json` |
| A2 | `tt:rakhat:noun` | рәхәт | `rakhat` | noun | `tt/a2/emotions.json` |
| A2 | `tt:rakhimle:adjective` | рәхимле | `rakhimle` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:raspisanie:noun` | расписание | `raspisanie` | noun | `tt/a2/education.json` |
| A2 | `tt:ravesh:noun` | рәвеш | `ravesh` | noun | `tt/a2/grammar.json` |
| A2 | `tt:razdevalka:noun` | раздевалка | `razdevalka` | noun | `tt/a2/education.json` |
| A2 | `tt:razmer:noun` | размер | `razmer` | noun | `tt/a2/shopping.json` |
| A2 | `tt:reklama:noun` | реклама | `reklama` | noun | `tt/a2/media.json` |
| A2 | `tt:rekord:noun` | рекорд | `rekord` | noun | `tt/a2/sports.json` |
| A2 | `tt:rels:noun` | рельс | `rels` | noun | `tt/a2/transport.json` |
| A2 | `tt:remont:noun` | ремонт | `remont` | noun | `tt/a2/housing.json` |
| A2 | `tt:reportazh:noun` | репортаж | `reportazh` | noun | `tt/a2/media.json` |
| A2 | `tt:retsept:noun` | рецепт | `retsept` | noun | `tt/a2/health.json` |
| A2 | `tt:rezhisser:noun` | режиссёр | `rezhisser` | noun | `tt/a2/arts.json` |
| A2 | `tt:rezina:noun` | резина | `rezina` | noun | `tt/a2/nature.json` |
| A2 | `tt:rizalashu:verb` | ризалашу | `rizalashu` | verb | `tt/a2/actions.json` |
| A2 | `tt:rizalyk:noun` | ризалык | `rizalyk` | noun | `tt/a2/emotions.json` |
| A2 | `tt:robot:noun` | робот | `robot` | noun | `tt/a2/technology.json` |
| A2 | `tt:roliki:noun` | ролики | `roliki` | noun | `tt/a2/sports.json` |
| A2 | `tt:router:noun` | роутер | `router` | noun | `tt/a2/technology.json` |
| A2 | `tt:ruda:noun` | руда | `ruda` | noun | `tt/a2/nature.json` |
| A2 | `tt:rukhani:noun` | рухани | `rukhani` | noun | `tt/a2/society.json` |
| A2 | `tt:ryukzak:noun` | рюкзак | `ryukzak` | noun | `tt/a2/objects.json` |
| A2 | `tt:sabap:noun` | сәбәп | `sabap` | noun | `tt/a2/general.json` |
| A2 | `tt:sabyr:adjective` | сабыр | `sabyr` | adjective | `tt/a2/personality.json` |
| A2 | `tt:sabyrlyk:noun` | сабырлык | `sabyrlyk` | noun | `tt/a2/emotions.json` |
| A2 | `tt:sabyrsyz:adjective` | сабырсыз | `sabyrsyz` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:saer:adjective` | сәер | `saer` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:saeskan:noun` | саескан | `saeskan` | noun | `tt/a2/animals.json` |
| A2 | `tt:safar:noun` | сәфәр | `safar` | noun | `tt/a2/travel.json` |
| A2 | `tt:saflyk:noun` | сафлык | `saflyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:sakhna:noun` | сәхнә | `sakhna` | noun | `tt/a2/arts.json` |
| A2 | `tt:sal:noun` | сал | `sal` | noun | `tt/a2/transport.json` |
| A2 | `tt:salam:noun` | салам | `salam` | noun | `tt/a2/nature.json` |
| A2 | `tt:salamatlek:noun` | сәламәтлек | `salamatlek` | noun | `tt/a2/health.json` |
| A2 | `tt:salat-1:noun` | сәләт | `salat` | noun | `tt/a2/general.json` |
| A2 | `tt:salfetka:noun` | салфетка | `salfetka` | noun | `tt/a2/housing.json` |
| A2 | `tt:salkyn-tiyu:noun` | салкын тию | `salkyn tiyu` | noun | `tt/a2/health.json` |
| A2 | `tt:salkynlyk:noun` | салкынлык | `salkynlyk` | noun | `tt/a2/weather.json` |
| A2 | `tt:salkynnatu:verb` | салкыннату | `salkynnatu` | verb | `tt/a2/actions.json` |
| A2 | `tt:salma:noun` | салма | `salma` | noun | `tt/a2/food.json` |
| A2 | `tt:salym:noun` | салым | `salym` | noun | `tt/a2/money.json` |
| A2 | `tt:samokat:noun` | самокат | `samokat` | noun | `tt/a2/transport.json` |
| A2 | `tt:samolyot:noun` | самолёт | `samolyot` | noun | `tt/a2/transport.json` |
| A2 | `tt:sanau:verb` | санау | `sanau` | verb | `tt/a2/actions.json` |
| A2 | `tt:sapogi:noun` | сапоги | `sapogi` | noun | `tt/a2/clothing.json` |
| A2 | `tt:saran:adjective` | саран | `saran` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:saranlyk:noun` | саранлык | `saranlyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:sarkatip:noun` | сәркатип | `sarkatip` | noun | `tt/a2/work.json` |
| A2 | `tt:sarymsak:noun` | сарымсак | `sarymsak` | noun | `tt/a2/food.json` |
| A2 | `tt:sarysu:adjective` | сарысу | `sarysu` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:sasy:adjective` | сасы | `sasy` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:satyp-aluchy:noun` | сатып алучы | `satyp aluchy` | noun | `tt/a2/shopping.json` |
| A2 | `tt:saulyk:noun` | саулык | `saulyk` | noun | `tt/a2/health.json` |
| A2 | `tt:savyktyru:verb` | савыктыру | `savyktyru` | verb | `tt/a2/health.json` |
| A2 | `tt:savyt:noun` | савыт | `savyt` | noun | `tt/a2/objects.json` |
| A2 | `tt:sayakhatche:noun` | сәяхәтче | `sayakhatche` | noun | `tt/a2/work.json` |
| A2 | `tt:sazlyk:noun` | сазлык | `sazlyk` | noun | `tt/a2/nature.json` |
| A2 | `tt:sdacha:noun` | сдача | `sdacha` | noun | `tt/a2/money.json` |
| A2 | `tt:seberke:noun` | себерке | `seberke` | noun | `tt/a2/housing.json` |
| A2 | `tt:seberu:verb` | себерү | `seberu` | verb | `tt/a2/actions.json` |
| A2 | `tt:selagay:noun` | селәгәй | `selagay` | noun | `tt/a2/body.json` |
| A2 | `tt:seminar:noun` | семинар | `seminar` | noun | `tt/a2/education.json` |
| A2 | `tt:sener:noun` | сеңер | `sener` | noun | `tt/a2/body.json` |
| A2 | `tt:ser:noun` | сер | `ser` | noun | `tt/a2/communication.json` |
| A2 | `tt:serlashu:verb` | серләшү | `serlashu` | verb | `tt/a2/communication.json` |
| A2 | `tt:serle:adjective` | серле | `serle` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:shafkat-tutashy:noun` | шәфкать туташы | `shafkat tutashy` | noun | `tt/a2/health.json` |
| A2 | `tt:shafkat:noun` | шәфкать | `shafkat` | noun | `tt/a2/emotions.json` |
| A2 | `tt:shafkatle:adjective` | шәфкатьле | `shafkatle` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:shaftalu:noun` | шәфталу | `shaftalu` | noun | `tt/a2/food.json` |
| A2 | `tt:shagyr:noun` | шагыйрь | `shagyr` | noun | `tt/a2/work.json` |
| A2 | `tt:shahes:noun` | шәхес | `shahes` | noun | `tt/a2/society.json` |
| A2 | `tt:shaiba:noun` | шайба | `shaiba` | noun | `tt/a2/sports.json` |
| A2 | `tt:shakhmat:noun` | шахмат | `shakhmat` | noun | `tt/a2/sports.json` |
| A2 | `tt:shakkatu:verb` | шаккату | `shakkatu` | verb | `tt/a2/emotions.json` |
| A2 | `tt:shakmak:noun` | шакмак | `shakmak` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:shalkan:noun` | шалкан | `shalkan` | noun | `tt/a2/food.json` |
| A2 | `tt:shaltyru:noun` | шалтыру | `shaltyru` | noun | `tt/a2/communication.json` |
| A2 | `tt:sham:noun` | шәм | `sham` | noun | `tt/a2/housing.json` |
| A2 | `tt:shamakha:adjective` | шәмәхә | `shamakha` | adjective | `tt/a2/colors.json` |
| A2 | `tt:shamdal:noun` | шәмдәл | `shamdal` | noun | `tt/a2/housing.json` |
| A2 | `tt:sharlavyk:noun` | шарлавык | `sharlavyk` | noun | `tt/a2/nature.json` |
| A2 | `tt:shart:noun` | шарт | `shart` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:shatlyk:noun` | шатлык | `shatlyk` | noun | `tt/a2/emotions.json` |
| A2 | `tt:shauly:adjective` | шаулы | `shauly` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:shchetka:noun` | щётка | `shchetka` | noun | `tt/a2/health.json` |
| A2 | `tt:shesh:noun` | шеш | `shesh` | noun | `tt/a2/health.json` |
| A2 | `tt:shesha:noun` | шешә | `shesha` | noun | `tt/a2/objects.json` |
| A2 | `tt:shik:noun` | шик | `shik` | noun | `tt/a2/emotions.json` |
| A2 | `tt:shiklanu:verb` | шикләнү | `shiklanu` | verb | `tt/a2/actions.json` |
| A2 | `tt:shina:noun` | шина | `shina` | noun | `tt/a2/transport.json` |
| A2 | `tt:shirbat:noun` | ширбәт | `shirbat` | noun | `tt/a2/food.json` |
| A2 | `tt:shirkat:noun` | ширкәт | `shirkat` | noun | `tt/a2/business.json` |
| A2 | `tt:shobha:noun` | шөбһә | `shobha` | noun | `tt/a2/emotions.json` |
| A2 | `tt:shogyl:noun` | шөгыль | `shogyl` | noun | `tt/a2/leisure.json` |
| A2 | `tt:shoma:adjective` | шома | `shoma` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:shomyrt:noun` | шомырт | `shomyrt` | noun | `tt/a2/nature.json` |
| A2 | `tt:shprits:noun` | шприц | `shprits` | noun | `tt/a2/health.json` |
| A2 | `tt:shupsha:noun` | шөпшә | `shupsha` | noun | `tt/a2/animals.json` |
| A2 | `tt:shvabra:noun` | швабра | `shvabra` | noun | `tt/a2/housing.json` |
| A2 | `tt:shyrpy:noun` | шырпы | `shyrpy` | noun | `tt/a2/housing.json` |
| A2 | `tt:signal:noun` | сигнал | `signal` | noun | `tt/a2/technology.json` |
| A2 | `tt:simptom:noun` | симптом | `simptom` | noun | `tt/a2/health.json` |
| A2 | `tt:sizu:verb` | сизү | `sizu` | verb | `tt/a2/actions.json` |
| A2 | `tt:sizyk:noun` | сызык | `sizyk` | noun | `tt/a2/shapes.json` |
| A2 | `tt:skaner:noun` | сканер | `skaner` | noun | `tt/a2/technology.json` |
| A2 | `tt:skidka:noun` | скидка | `skidka` | noun | `tt/a2/shopping.json` |
| A2 | `tt:skripka:noun` | скрипка | `skripka` | noun | `tt/a2/arts.json` |
| A2 | `tt:smartfon:noun` | смартфон | `smartfon` | noun | `tt/a2/technology.json` |
| A2 | `tt:snoubord:noun` | сноуборд | `snoubord` | noun | `tt/a2/sports.json` |
| A2 | `tt:sochinenie:noun` | сочинение | `sochinenie` | noun | `tt/a2/education.json` |
| A2 | `tt:soenech:noun` | сөенеч | `soenech` | noun | `tt/a2/emotions.json` |
| A2 | `tt:soenu:verb` | сөенү | `soenu` | verb | `tt/a2/emotions.json` |
| A2 | `tt:soklanu:verb` | соклану | `soklanu` | verb | `tt/a2/emotions.json` |
| A2 | `tt:soly:noun` | солы | `soly` | noun | `tt/a2/nature.json` |
| A2 | `tt:songynnan:adverb` | соңыннан | `songynnan` | adverb | `tt/a2/grammar.json` |
| A2 | `tt:sornay:noun` | сорнай | `sornay` | noun | `tt/a2/arts.json` |
| A2 | `tt:sortu:verb` | сөртү | `sortu` | verb | `tt/a2/actions.json` |
| A2 | `tt:sorysu:adjective` | сорысу | `sorysu` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:soylam:noun` | сөйләм | `soylam` | noun | `tt/a2/communication.json` |
| A2 | `tt:soyu:verb` | сөю | `soyu` | verb | `tt/a2/emotions.json` |
| A2 | `tt:sputnik:noun` | спутник | `sputnik` | noun | `tt/a2/technology.json` |
| A2 | `tt:stadion:noun` | стадион | `stadion` | noun | `tt/a2/sports.json` |
| A2 | `tt:stakan:noun` | стакан | `stakan` | noun | `tt/a2/food.json` |
| A2 | `tt:sterka:noun` | стерка | `sterka` | noun | `tt/a2/education.json` |
| A2 | `tt:stipendiya:noun` | стипендия | `stipendiya` | noun | `tt/a2/education.json` |
| A2 | `tt:stomatolog:noun` | стоматолог | `stomatolog` | noun | `tt/a2/health.json` |
| A2 | `tt:strakhovka:noun` | страховка | `strakhovka` | noun | `tt/a2/money.json` |
| A2 | `tt:sualchan:noun` | суалчан | `sualchan` | noun | `tt/a2/animals.json` |
| A2 | `tt:sud:noun` | суд | `sud` | noun | `tt/a2/crime.json` |
| A2 | `tt:sudya:noun` | судья | `sudya` | noun | `tt/a2/society.json` |
| A2 | `tt:sugaru:verb` | сугару | `sugaru` | verb | `tt/a2/actions.json` |
| A2 | `tt:sugysh:noun` | сугыш | `sugysh` | noun | `tt/a2/society.json` |
| A2 | `tt:sugyshchy:noun` | сугышчы | `sugyshchy` | noun | `tt/a2/society.json` |
| A2 | `tt:sukmak:noun` | сукмак | `sukmak` | noun | `tt/a2/transport.json` |
| A2 | `tt:sukyr-tychkan:noun` | сукыр тычкан | `sukyr tychkan` | noun | `tt/a2/animals.json` |
| A2 | `tt:sulysh:noun` | сулыш | `sulysh` | noun | `tt/a2/body.json` |
| A2 | `tt:sunarchy:noun` | сунарчы | `sunarchy` | noun | `tt/a2/work.json` |
| A2 | `tt:sunderu:verb` | сүндерү | `sunderu` | verb | `tt/a2/actions.json` |
| A2 | `tt:supermarket:noun` | супермаркет | `supermarket` | noun | `tt/a2/shopping.json` |
| A2 | `tt:surat:noun` | сурәт | `surat` | noun | `tt/a2/arts.json` |
| A2 | `tt:sushilka:noun` | сушилка | `sushilka` | noun | `tt/a2/housing.json` |
| A2 | `tt:susyn:noun` | сусын | `susyn` | noun | `tt/a2/food.json` |
| A2 | `tt:suvenir:noun` | сувенир | `suvenir` | noun | `tt/a2/travel.json` |
| A2 | `tt:suzlek:noun` | сүзлек | `suzlek` | noun | `tt/a2/education.json` |
| A2 | `tt:suzyk:noun` | сузык | `suzyk` | noun | `tt/a2/grammar.json` |
| A2 | `tt:sviter:noun` | свитер | `sviter` | noun | `tt/a2/clothing.json` |
| A2 | `tt:sylau:verb` | сылау | `sylau` | verb | `tt/a2/actions.json` |
| A2 | `tt:syltama:noun` | сылтама | `syltama` | noun | `tt/a2/technology.json` |
| A2 | `tt:syndyru:verb` | сындыру | `syndyru` | verb | `tt/a2/actions.json` |
| A2 | `tt:syrkhau:noun` | сырхау | `syrkhau` | noun | `tt/a2/health.json` |
| A2 | `tt:syyfat:noun` | сыйфат | `syyfat` | noun | `tt/a2/grammar.json` |
| A2 | `tt:syyrchy:noun` | сыерчы | `syyrchy` | noun | `tt/a2/work.json` |
| A2 | `tt:syyrchyk:noun` | сыерчык | `syyrchyk` | noun | `tt/a2/animals.json` |
| A2 | `tt:taba:noun` | таба | `taba` | noun | `tt/a2/food.json` |
| A2 | `tt:tabak:noun` | табак | `tabak` | noun | `tt/a2/housing.json` |
| A2 | `tt:taban:noun` | табан | `taban` | noun | `tt/a2/body.json` |
| A2 | `tt:tabanak:adjective` | тәбәнәк | `tabanak` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:tabletka:noun` | таблетка | `tabletka` | noun | `tt/a2/health.json` |
| A2 | `tt:taburetka:noun` | табуретка | `taburetka` | noun | `tt/a2/housing.json` |
| A2 | `tt:tabysh:noun` | табыш | `tabysh` | noun | `tt/a2/business.json` |
| A2 | `tt:tabyshmak:noun` | табышмак | `tabyshmak` | noun | `tt/a2/arts.json` |
| A2 | `tt:taesir:noun` | тәэсир | `taesir` | noun | `tt/a2/society.json` |
| A2 | `tt:tagarmach:noun` | тәгәрмәч | `tagarmach` | noun | `tt/a2/transport.json` |
| A2 | `tt:takabberlek:noun` | тәкәбберлек | `takabberlek` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:takyidim:noun` | тәкъдим | `takyidim` | noun | `tt/a2/work.json` |
| A2 | `tt:tal:noun` | тал | `tal` | noun | `tt/a2/nature.json` |
| A2 | `tt:tam:noun` | тәм | `tam` | noun | `tt/a2/food.json` |
| A2 | `tt:tamake:noun` | тәмәке | `tamake` | noun | `tt/a2/health.json` |
| A2 | `tt:tamasha:noun` | тамаша | `tamasha` | noun | `tt/a2/arts.json` |
| A2 | `tt:tamchy:noun` | тамчы | `tamchy` | noun | `tt/a2/health.json` |
| A2 | `tt:tamga:noun` | тамга | `tamga` | noun | `tt/a2/grammar.json` |
| A2 | `tt:tamlelek:noun` | тәмлелек | `tamlelek` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:tamozhnya:noun` | таможня | `tamozhnya` | noun | `tt/a2/travel.json` |
| A2 | `tt:tamsez:adjective` | тәмсез | `tamsez` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:tanafes:noun` | тәнәфес | `tanafes` | noun | `tt/a2/education.json` |
| A2 | `tt:tanka:noun` | тәңкә | `tanka` | noun | `tt/a2/money.json` |
| A2 | `tt:tapochki:noun` | тапочки | `tapochki` | noun | `tt/a2/clothing.json` |
| A2 | `tt:tarak:noun` | тарак | `tarak` | noun | `tt/a2/hygiene.json` |
| A2 | `tt:taranu:verb` | тарану | `taranu` | verb | `tt/a2/actions.json` |
| A2 | `tt:tarbiyalau:verb` | тәрбияләү | `tarbiyalau` | verb | `tt/a2/actions.json` |
| A2 | `tt:tarbiyale:adjective` | тәрбияле | `tarbiyale` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:tarihi:adjective` | тарихи | `tarihi` | adjective | `tt/a2/society.json` |
| A2 | `tt:tarlyk:noun` | тарлык | `tarlyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:tartip:noun` | тәртип | `tartip` | noun | `tt/a2/society.json` |
| A2 | `tt:tartiple:adjective` | тәртипле | `tartiple` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:tartipsez:adjective` | тәртипсез | `tartipsez` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:tartyk:noun` | тартык | `tartyk` | noun | `tt/a2/grammar.json` |
| A2 | `tt:tary:noun` | тары | `tary` | noun | `tt/a2/nature.json` |
| A2 | `tt:tarzhemai-khal:noun` | тәрҗемәи хәл | `tarzhemai khal` | noun | `tt/a2/work.json` |
| A2 | `tt:tashlama:noun` | ташлама | `tashlama` | noun | `tt/a2/business.json` |
| A2 | `tt:taulek:noun` | тәүлек | `taulek` | noun | `tt/a2/time.json` |
| A2 | `tt:tava-kosh:noun` | тәвә кош | `tava kosh` | noun | `tt/a2/animals.json` |
| A2 | `tt:tavis:noun` | тавис | `tavis` | noun | `tt/a2/animals.json` |
| A2 | `tt:taz:noun` | таз | `taz` | noun | `tt/a2/housing.json` |
| A2 | `tt:tazhriba:noun` | тәҗрибә | `tazhriba` | noun | `tt/a2/general.json` |
| A2 | `tt:teatr:noun` | театр | `teatr` | noun | `tt/a2/arts.json` |
| A2 | `tt:tegermanche:noun` | тегермәнче | `tegermanche` | noun | `tt/a2/work.json` |
| A2 | `tt:tegu:verb` | тегү | `tegu` | verb | `tt/a2/actions.json` |
| A2 | `tt:teguche:noun` | тегүче | `teguche` | noun | `tt/a2/work.json` |
| A2 | `tt:tekhnologiya:noun` | технология | `tekhnologiya` | noun | `tt/a2/technology.json` |
| A2 | `tt:tekst:noun` | текст | `tekst` | noun | `tt/a2/media.json` |
| A2 | `tt:tel:noun` | тел | `tel` | noun | `tt/a2/body.json` |
| A2 | `tt:temperatura:noun` | температура | `temperatura` | noun | `tt/a2/health.json` |
| A2 | `tt:tennis:noun` | теннис | `tennis` | noun | `tt/a2/sports.json` |
| A2 | `tt:terapevt:noun` | терапевт | `terapevt` | noun | `tt/a2/health.json` |
| A2 | `tt:termometr:noun` | термометр | `termometr` | noun | `tt/a2/health.json` |
| A2 | `tt:tesh-avyrtu:noun` | теш авырту | `tesh avyrtu` | noun | `tt/a2/health.json` |
| A2 | `tt:tigez:adjective` | тигез | `tigez` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:tigezlama:noun` | тигезләмә | `tigezlama` | noun | `tt/a2/education.json` |
| A2 | `tt:tigezlek:noun` | тигезлек | `tigezlek` | noun | `tt/a2/society.json` |
| A2 | `tt:tik:adjective` | тик | `tik` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:timer:noun` | тимер | `timer` | noun | `tt/a2/nature.json` |
| A2 | `tt:timerche:noun` | тимерче | `timerche` | noun | `tt/a2/work.json` |
| A2 | `tt:ting:adjective` | тиң | `ting` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:tinglek:noun` | тиңлек | `tinglek` | noun | `tt/a2/society.json` |
| A2 | `tt:tir:noun` | тир | `tir` | noun | `tt/a2/body.json` |
| A2 | `tt:tira-yun:noun` | тирә-юнь | `tira-yun` | noun | `tt/a2/nature.json` |
| A2 | `tt:tira:noun` | тирә | `tira` | noun | `tt/a2/general.json` |
| A2 | `tt:tirak:noun` | тирәк | `tirak` | noun | `tt/a2/nature.json` |
| A2 | `tt:tiranlek:noun` | тирәнлек | `tiranlek` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:tishek:noun` | тишек | `tishek` | noun | `tt/a2/objects.json` |
| A2 | `tt:toche:adjective` | төче | `toche` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:tochkeru:verb` | төчкерү | `tochkeru` | verb | `tt/a2/health.json` |
| A2 | `tt:toen:noun` | төен | `toen` | noun | `tt/a2/housing.json` |
| A2 | `tt:togallek:noun` | төгәллек | `togallek` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:toima:noun` | төймә | `toima` | noun | `tt/a2/clothing.json` |
| A2 | `tt:tol:noun` | тол | `tol` | noun | `tt/a2/family.json` |
| A2 | `tt:tolke:noun` | төлке | `tolke` | noun | `tt/a2/animals.json` |
| A2 | `tt:tonyk:adjective` | тонык | `tonyk` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:tor:noun` | төр | `tor` | noun | `tt/a2/general.json` |
| A2 | `tt:torkem:noun` | төркем | `torkem` | noun | `tt/a2/general.json` |
| A2 | `tt:torkiya:noun` | Төркия | `Torkiya` | noun | `tt/a2/geography.json` |
| A2 | `tt:torma:noun` | төрмә | `torma` | noun | `tt/a2/crime.json` |
| A2 | `tt:torsher:noun` | торшер | `torsher` | noun | `tt/a2/housing.json` |
| A2 | `tt:torysh:noun` | торыш | `torysh` | noun | `tt/a2/general.json` |
| A2 | `tt:tosheru:verb` | төшерү | `tosheru` | verb | `tt/a2/actions.json` |
| A2 | `tt:tosle:adjective` | төсле | `tosle` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:tossez:adjective` | төссез | `tossez` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:totashtyrgych:noun` | тоташтыргыч | `totashtyrgych` | noun | `tt/a2/technology.json` |
| A2 | `tt:toten:noun` | төтен | `toten` | noun | `tt/a2/nature.json` |
| A2 | `tt:totkyn:noun` | тоткын | `totkyn` | noun | `tt/a2/crime.json` |
| A2 | `tt:tovar:noun` | товар | `tovar` | noun | `tt/a2/business.json` |
| A2 | `tt:toyau:verb` | төяү | `toyau` | verb | `tt/a2/actions.json` |
| A2 | `tt:tozelesh:noun` | төзелеш | `tozelesh` | noun | `tt/a2/housing.json` |
| A2 | `tt:tozlau:verb` | тозлау | `tozlau` | verb | `tt/a2/actions.json` |
| A2 | `tt:tozlylyk:noun` | тозлылык | `tozlylyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:tozuche:noun` | төзүче | `tozuche` | noun | `tt/a2/work.json` |
| A2 | `tt:traditsiya:noun` | традиция | `traditsiya` | noun | `tt/a2/society.json` |
| A2 | `tt:transport:noun` | транспорт | `transport` | noun | `tt/a2/transport.json` |
| A2 | `tt:transportir:noun` | транспортир | `transportir` | noun | `tt/a2/education.json` |
| A2 | `tt:trenazher:noun` | тренажёр | `trenazher` | noun | `tt/a2/sports.json` |
| A2 | `tt:trener:noun` | тренер | `trener` | noun | `tt/a2/sports.json` |
| A2 | `tt:trenirovka:noun` | тренировка | `trenirovka` | noun | `tt/a2/sports.json` |
| A2 | `tt:tsirk:noun` | цирк | `tsirk` | noun | `tt/a2/leisure.json` |
| A2 | `tt:tsirkul:noun` | циркуль | `tsirkul` | noun | `tt/a2/education.json` |
| A2 | `tt:tubanlek:noun` | түбәнлек | `tubanlek` | noun | `tt/a2/nature.json` |
| A2 | `tt:tugan:noun` | туган | `tugan` | noun | `tt/a2/family.json` |
| A2 | `tt:tuganlyk:noun` | туганлык | `tuganlyk` | noun | `tt/a2/family.json` |
| A2 | `tt:tuklanu:noun` | туклану | `tuklanu` | noun | `tt/a2/health.json` |
| A2 | `tt:tuktalysh:noun` | тукталыш | `tuktalysh` | noun | `tt/a2/transport.json` |
| A2 | `tt:tukyma:noun` | тукыма | `tukyma` | noun | `tt/a2/objects.json` |
| A2 | `tt:tulylyk:noun` | тулылык | `tulylyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:tundyrgych:noun` | туңдыргыч | `tundyrgych` | noun | `tt/a2/housing.json` |
| A2 | `tt:tura:adjective` | тура | `tura` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:turgai:noun` | тургай | `turgai` | noun | `tt/a2/animals.json` |
| A2 | `tt:turist:noun` | турист | `turist` | noun | `tt/a2/travel.json` |
| A2 | `tt:tury:adjective` | туры | `tury` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:tutyrma:noun` | тутырма | `tutyrma` | noun | `tt/a2/food.json` |
| A2 | `tt:tutyru:verb` | тутыру | `tutyru` | verb | `tt/a2/actions.json` |
| A2 | `tt:tynglauchy:noun` | тыңлаучы | `tynglauchy` | noun | `tt/a2/leisure.json` |
| A2 | `tt:tynychlyk:noun` | тынычлык | `tynychlyk` | noun | `tt/a2/society.json` |
| A2 | `tt:tyrysh:adjective` | тырыш | `tyrysh` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:tyryshlyk:noun` | тырышлык | `tyryshlyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:tyyu:verb` | тыю | `tyyu` | verb | `tt/a2/actions.json` |
| A2 | `tt:uchak:noun` | учак | `uchak` | noun | `tt/a2/housing.json` |
| A2 | `tt:ugi:adjective` | үги | `ugi` | adjective | `tt/a2/family.json` |
| A2 | `tt:uk:noun` | ук | `uk` | noun | `tt/a2/society.json` |
| A2 | `tt:ukcha:noun` | үкчә | `ukcha` | noun | `tt/a2/body.json` |
| A2 | `tt:ukenech:noun` | үкенеч | `ukenech` | noun | `tt/a2/emotions.json` |
| A2 | `tt:ukenu:verb` | үкенү | `ukenu` | verb | `tt/a2/emotions.json` |
| A2 | `tt:ukol:noun` | укол | `ukol` | noun | `tt/a2/health.json` |
| A2 | `tt:ulcham:noun` | үлчәм | `ulcham` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:ulchau:verb` | үлчәү | `ulchau` | verb | `tt/a2/actions.json` |
| A2 | `tt:ultyrgych:noun` | ултыргыч | `ultyrgych` | noun | `tt/a2/housing.json` |
| A2 | `tt:umarchy:noun` | умарчы | `umarchy` | noun | `tt/a2/work.json` |
| A2 | `tt:umarta:noun` | умарта | `umarta` | noun | `tt/a2/housing.json` |
| A2 | `tt:ungysh:noun` | уңыш | `ungysh` | noun | `tt/a2/general.json` |
| A2 | `tt:universitet:noun` | университет | `universitet` | noun | `tt/a2/education.json` |
| A2 | `tt:upka:noun` | үпкә | `upka` | noun | `tt/a2/health.json` |
| A2 | `tt:urakchy:noun` | уракчы | `urakchy` | noun | `tt/a2/work.json` |
| A2 | `tt:urnak:noun` | үрнәк | `urnak` | noun | `tt/a2/arts.json` |
| A2 | `tt:uru:verb` | уру | `uru` | verb | `tt/a2/actions.json` |
| A2 | `tt:ut-1:noun` | үт | `ut` | noun | `tt/a2/health.json` |
| A2 | `tt:utenech:noun` | үтенеч | `utenech` | noun | `tt/a2/communication.json` |
| A2 | `tt:utenu:verb` | үтенү | `utenu` | verb | `tt/a2/communication.json` |
| A2 | `tt:utkan:adjective` | үткән | `utkan` | adjective | `tt/a2/time.json` |
| A2 | `tt:utkanda:adverb` | үткәндә | `utkanda` | adverb | `tt/a2/grammar.json` |
| A2 | `tt:utkargech:noun` | үткәргеч | `utkargech` | noun | `tt/a2/technology.json` |
| A2 | `tt:utken:adjective` | үткен | `utken` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:utlyk:noun` | утлык | `utlyk` | noun | `tt/a2/housing.json` |
| A2 | `tt:utuk:noun` | үтүк | `utuk` | noun | `tt/a2/housing.json` |
| A2 | `tt:utuklau:verb` | үтүкләү | `utuklau` | verb | `tt/a2/actions.json` |
| A2 | `tt:utyn:noun` | утын | `utyn` | noun | `tt/a2/housing.json` |
| A2 | `tt:utyrtu:verb` | утырту | `utyrtu` | verb | `tt/a2/actions.json` |
| A2 | `tt:utyug:noun` | утюг | `utyug` | noun | `tt/a2/housing.json` |
| A2 | `tt:uvedomlenie:noun` | уведомление | `uvedomlenie` | noun | `tt/a2/technology.json` |
| A2 | `tt:uy:noun` | уй | `uy` | noun | `tt/a2/general.json` |
| A2 | `tt:uyenchy:noun` | уенчы | `uyenchy` | noun | `tt/a2/leisure.json` |
| A2 | `tt:uyenchyk:noun` | уенчык | `uyenchyk` | noun | `tt/a2/leisure.json` |
| A2 | `tt:uzen:noun` | үзән | `uzen` | noun | `tt/a2/nature.json` |
| A2 | `tt:vagda:noun` | вәгъдә | `vagda` | noun | `tt/a2/work.json` |
| A2 | `tt:vakansiya:noun` | вакансия | `vakansiya` | noun | `tt/a2/work.json` |
| A2 | `tt:vaklau:verb` | ваклау | `vaklau` | verb | `tt/a2/actions.json` |
| A2 | `tt:vaktsina:noun` | вакцина | `vaktsina` | noun | `tt/a2/health.json` |
| A2 | `tt:valyuta:noun` | валюта | `valyuta` | noun | `tt/a2/money.json` |
| A2 | `tt:vatu:verb` | вату | `vatu` | verb | `tt/a2/actions.json` |
| A2 | `tt:vaza:noun` | ваза | `vaza` | noun | `tt/a2/objects.json` |
| A2 | `tt:vazgyyat:noun` | вәзгыять | `vazgyyat` | noun | `tt/a2/society.json` |
| A2 | `tt:vazifa:noun` | вазифа | `vazifa` | noun | `tt/a2/work.json` |
| A2 | `tt:vertolet:noun` | вертолёт | `vertolet` | noun | `tt/a2/transport.json` |
| A2 | `tt:video:noun` | видео | `video` | noun | `tt/a2/media.json` |
| A2 | `tt:virus:noun` | вирус | `virus` | noun | `tt/a2/health.json` |
| A2 | `tt:vitamin:noun` | витамин | `vitamin` | noun | `tt/a2/health.json` |
| A2 | `tt:viza:noun` | виза | `viza` | noun | `tt/a2/travel.json` |
| A2 | `tt:voleybol:noun` | волейбол | `voleybol` | noun | `tt/a2/sports.json` |
| A2 | `tt:vozhdan:noun` | вөҗдан | `vozhdan` | noun | `tt/a2/society.json` |
| A2 | `tt:vozvrat:noun` | возврат | `vozvrat` | noun | `tt/a2/business.json` |
| A2 | `tt:yafrak:noun` | яфрак | `yafrak` | noun | `tt/a2/nature.json` |
| A2 | `tt:yagu:verb` | ягу | `yagu` | verb | `tt/a2/actions.json` |
| A2 | `tt:yaka:noun` | яка | `yaka` | noun | `tt/a2/clothing.json` |
| A2 | `tt:yakhshylyk:noun` | яхшылык | `yakhshylyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:yaklauchy:noun` | яклаучы | `yaklauchy` | noun | `tt/a2/sports.json` |
| A2 | `tt:yaktylyk:noun` | яктылык | `yaktylyk` | noun | `tt/a2/nature.json` |
| A2 | `tt:yaktyrtkych:noun` | яктырткыч | `yaktyrtkych` | noun | `tt/a2/housing.json` |
| A2 | `tt:yakynlyk:noun` | якынлык | `yakynlyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:yal:noun` | ял | `yal` | noun | `tt/a2/time.json` |
| A2 | `tt:yalgan:noun` | ялган | `yalgan` | noun | `tt/a2/communication.json` |
| A2 | `tt:yalganchy:noun` | ялганчы | `yalganchy` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:yalkaulyk:noun` | ялкаулык | `yalkaulyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:yalkyn:noun` | ялкын | `yalkyn` | noun | `tt/a2/nature.json` |
| A2 | `tt:yalkynly:adjective` | ялкынлы | `yalkynly` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:yaltyravyk:adjective` | ялтыравык | `yaltyravyk` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:yandyru:verb` | яндыру | `yandyru` | verb | `tt/a2/actions.json` |
| A2 | `tt:yangalyk:noun` | яңалык | `yangalyk` | noun | `tt/a2/media.json` |
| A2 | `tt:yangyn-sunderuche:noun` | янгын сүндерүче | `yangyn sunderuche` | noun | `tt/a2/work.json` |
| A2 | `tt:yanu:verb` | яну | `yanu` | verb | `tt/a2/actions.json` |
| A2 | `tt:yar:noun` | яр | `yar` | noun | `tt/a2/nature.json` |
| A2 | `tt:yara:noun` | яра | `yara` | noun | `tt/a2/health.json` |
| A2 | `tt:yardem:noun` | ярдәм | `yardem` | noun | `tt/a2/society.json` |
| A2 | `tt:yarkanat:noun` | ярканат | `yarkanat` | noun | `tt/a2/animals.json` |
| A2 | `tt:yarly:adjective` | ярлы | `yarly` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:yarlylyk:noun` | ярлылык | `yarlylyk` | noun | `tt/a2/society.json` |
| A2 | `tt:yarma:noun` | ярма | `yarma` | noun | `tt/a2/food.json` |
| A2 | `tt:yarmarka:noun` | ярмарка | `yarmarka` | noun | `tt/a2/shopping.json` |
| A2 | `tt:yarminka:noun` | ярминкә | `yarminka` | noun | `tt/a2/shopping.json` |
| A2 | `tt:yarty:adjective` | ярты | `yarty` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:yarysh:noun` | ярыш | `yarysh` | noun | `tt/a2/sports.json` |
| A2 | `tt:yashchik:noun` | ящик | `yashchik` | noun | `tt/a2/objects.json` |
| A2 | `tt:yashelsu:adjective` | яшелсу | `yashelsu` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:yasmyk:noun` | ясмык | `yasmyk` | noun | `tt/a2/nature.json` |
| A2 | `tt:yatak:noun` | ятак | `yatak` | noun | `tt/a2/education.json` |
| A2 | `tt:yaulyk:noun` | яулык | `yaulyk` | noun | `tt/a2/clothing.json` |
| A2 | `tt:yavyz:adjective` | явыз | `yavyz` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:ymlyk:noun` | ымлык | `ymlyk` | noun | `tt/a2/grammar.json` |
| A2 | `tt:yogeruche:noun` | йөгерүче | `yogeruche` | noun | `tt/a2/sports.json` |
| A2 | `tt:yogyrt:noun` | йогырт | `yogyrt` | noun | `tt/a2/food.json` |
| A2 | `tt:yogyshly-avyru:noun` | йогышлы авыру | `yogyshly avyru` | noun | `tt/a2/health.json` |
| A2 | `tt:yok:noun` | йөк | `yok` | noun | `tt/a2/travel.json` |
| A2 | `tt:yoky:noun` | йокы | `yoky` | noun | `tt/a2/health.json` |
| A2 | `tt:yokysyzlyk:noun` | йокысызлык | `yokysyzlyk` | noun | `tt/a2/health.json` |
| A2 | `tt:yola:noun` | йола | `yola` | noun | `tt/a2/society.json` |
| A2 | `tt:yorek:noun` | йөрәк | `yorek` | noun | `tt/a2/body.json` |
| A2 | `tt:yortuche:noun` | йөртүче | `yortuche` | noun | `tt/a2/transport.json` |
| A2 | `tt:yotkeru:verb` | йөткерү | `yotkeru` | verb | `tt/a2/health.json` |
| A2 | `tt:yozak:noun` | йозак | `yozak` | noun | `tt/a2/housing.json` |
| A2 | `tt:yozuche:noun` | йөзүче | `yozuche` | noun | `tt/a2/sports.json` |
| A2 | `tt:yru:noun` | ыру | `yru` | noun | `tt/a2/society.json` |
| A2 | `tt:yshanych:noun` | ышаныч | `yshanych` | noun | `tt/a2/emotions.json` |
| A2 | `tt:yshanychsyz:adjective` | ышанычсыз | `yshanychsyz` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:yshanychsyzlyk:noun` | ышанычсызлык | `yshanychsyzlyk` | noun | `tt/a2/society.json` |
| A2 | `tt:ysul:noun` | ысул | `ysul` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:yuan:adjective` | юан | `yuan` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:yuanch:noun` | юаныч | `yuanch` | noun | `tt/a2/emotions.json` |
| A2 | `tt:yuashlyk:noun` | юашлык | `yuashlyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:yueshlek:noun` | юешлек | `yueshlek` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:yuklau:verb` | йөкләү | `yuklau` | verb | `tt/a2/actions.json` |
| A2 | `tt:yulchy:noun` | юлчы | `yulchy` | noun | `tt/a2/transport.json` |
| A2 | `tt:yumart:adjective` | юмарт | `yumart` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:yumartlyk:noun` | юмартлык | `yumartlyk` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:yutal:noun` | ютәл | `yutal` | noun | `tt/a2/health.json` |
| A2 | `tt:yuygych:noun` | юйгыч | `yuygych` | noun | `tt/a2/education.json` |
| A2 | `tt:yuynu:verb` | юыну | `yuynu` | verb | `tt/a2/actions.json` |
| A2 | `tt:zagyif:adjective` | зәгыйфь | `zagyif` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:zakaz:noun` | заказ | `zakaz` | noun | `tt/a2/food.json` |
| A2 | `tt:zal:noun` | зал | `zal` | noun | `tt/a2/arts.json` |
| A2 | `tt:zangarsu:adjective` | зәңгәрсу | `zangarsu` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:zarplata:noun` | зарплата | `zarplata` | noun | `tt/a2/money.json` |
| A2 | `tt:zaryadka:noun` | зарядка | `zaryadka` | noun | `tt/a2/technology.json` |
| A2 | `tt:zat:noun` | зат | `zat` | noun | `tt/a2/general.json` |
| A2 | `tt:zavod:noun` | завод | `zavod` | noun | `tt/a2/business.json` |
| A2 | `tt:zhamagat:noun` | җәмәгать | `zhamagat` | noun | `tt/a2/society.json` |
| A2 | `tt:zharakhat:noun` | җәрәхәт | `zharakhat` | noun | `tt/a2/health.json` |
| A2 | `tt:zharima:noun` | җәримә | `zharima` | noun | `tt/a2/crime.json` |
| A2 | `tt:zhavaply:adjective` | җаваплы | `zhavaply` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:zhavaplylyk:noun` | җаваплылык | `zhavaplylyk` | noun | `tt/a2/general.json` |
| A2 | `tt:zhavapsyz:adjective` | җавапсыз | `zhavapsyz` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:zhaya:noun` | җәя | `zhaya` | noun | `tt/a2/society.json` |
| A2 | `tt:zhayaule:noun` | җәяүле | `zhayaule` | noun | `tt/a2/transport.json` |
| A2 | `tt:zhaylanma:noun` | җайланма | `zhaylanma` | noun | `tt/a2/technology.json` |
| A2 | `tt:zhayu:verb` | җәю | `zhayu` | verb | `tt/a2/actions.json` |
| A2 | `tt:zhaza:noun` | җаза | `zhaza` | noun | `tt/a2/society.json` |
| A2 | `tt:zhem:noun` | җем | `zhem` | noun | `tt/a2/food.json` |
| A2 | `tt:zhihaz:noun` | җиһаз | `zhihaz` | noun | `tt/a2/general.json` |
| A2 | `tt:zhil:noun` | җил | `zhil` | noun | `tt/a2/weather.json` |
| A2 | `tt:zhilkan:noun` | җилкән | `zhilkan` | noun | `tt/a2/transport.json` |
| A2 | `tt:zhimeru:verb` | җимерү | `zhimeru` | verb | `tt/a2/actions.json` |
| A2 | `tt:zhinayat:noun` | җинаять | `zhinayat` | noun | `tt/a2/crime.json` |
| A2 | `tt:zhinellek:noun` | җиңеллек | `zhinellek` | noun | `tt/a2/descriptors.json` |
| A2 | `tt:zhinelu:noun` | җиңелү | `zhinelu` | noun | `tt/a2/sports.json` |
| A2 | `tt:zhineluche:noun` | җиңелүче | `zhineluche` | noun | `tt/a2/sports.json` |
| A2 | `tt:zhing:noun` | җиң | `zhing` | noun | `tt/a2/clothing.json` |
| A2 | `tt:zhinuche:noun` | җиңүче | `zhinuche` | noun | `tt/a2/sports.json` |
| A2 | `tt:zhitaklau:verb` | җитәкләү | `zhitaklau` | verb | `tt/a2/work.json` |
| A2 | `tt:zhiten:noun` | җитен | `zhiten` | noun | `tt/a2/nature.json` |
| A2 | `tt:zhitez:adjective` | җитез | `zhitez` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:zhitu:verb` | җитү | `zhitu` | verb | `tt/a2/actions.json` |
| A2 | `tt:zhomla:noun` | җөмлә | `zhomla` | noun | `tt/a2/grammar.json` |
| A2 | `tt:zhoy:noun` | җөй | `zhoy` | noun | `tt/a2/health.json` |
| A2 | `tt:zhurnal:noun` | журнал | `zhurnal` | noun | `tt/a2/media.json` |
| A2 | `tt:zhyen:noun` | җыен | `zhyen` | noun | `tt/a2/society.json` |
| A2 | `tt:zhylylyk:noun` | җылылык | `zhylylyk` | noun | `tt/a2/weather.json` |
| A2 | `tt:zhylytu:verb` | җылыту | `zhylytu` | verb | `tt/a2/actions.json` |
| A2 | `tt:ziyanly:adjective` | зиянлы | `ziyanly` | adjective | `tt/a2/descriptors.json` |
| A2 | `tt:zont:noun` | зонт | `zont` | noun | `tt/a2/objects.json` |
| A2 | `tt:zoopark:noun` | зоопарк | `zoopark` | noun | `tt/a2/leisure.json` |
| A2 | `tt:zyyan:noun` | зыян | `zyyan` | noun | `tt/a2/money.json` |
| B1 | `tt:bergalek:noun` | бергәлек | `bergalek` | noun | `tt/b1/society.json` |
| B1 | `tt:boryngy:adjective` | борынгы | `boryngy` | adjective | `tt/b1/descriptors.json` |
| B1 | `tt:chara:noun` | чара | `chara` | noun | `tt/b1/general.json` |
| B1 | `tt:chygarlysh:noun` | чыгарылыш | `chygarlysh` | noun | `tt/b1/education.json` |
| B1 | `tt:eshchanlek:noun` | эшчәнлек | `eshchanlek` | noun | `tt/b1/work.json` |
| B1 | `tt:fanni:adjective` | фәнни | `fanni` | adjective | `tt/b1/descriptors.json` |
| B1 | `tt:idara:noun` | идарә | `idara` | noun | `tt/b1/work.json` |
| B1 | `tt:idzhtimagy:adjective` | иҗтимагый | `idzhtimagy` | adjective | `tt/b1/society.json` |
| B1 | `tt:igtibar:noun` | игътибар | `igtibar` | noun | `tt/b1/general.json` |
| B1 | `tt:iktyisad:noun` | икътисад | `iktyisad` | noun | `tt/b1/society.json` |
| B1 | `tt:immunitet:noun` | иммунитет | `immunitet` | noun | `tt/b1/health.json` |
| B1 | `tt:inkarlyk:noun` | инкарлык | `inkarlyk` | noun | `tt/b1/grammar.json` |
| B1 | `tt:katlauly:adjective` | катлаулы | `katlauly` | adjective | `tt/b1/descriptors.json` |
| B1 | `tt:mokhit:noun` | мохит | `mokhit` | noun | `tt/b1/general.json` |
| B1 | `tt:mostakyyllek:noun` | мөстәкыйльлек | `mostakyyllek` | noun | `tt/b1/society.json` |
| B1 | `tt:sagysh:noun` | сагыш | `sagysh` | noun | `tt/b1/emotions.json` |
| B1 | `tt:saiasat:noun` | сәясәт | `saiasat` | noun | `tt/b1/society.json` |
| B1 | `tt:sertifikat:noun` | сертификат | `sertifikat` | noun | `tt/b1/education.json` |
| B1 | `tt:taemin-itu:verb` | тәэмин итү | `taemin itu` | verb | `tt/b1/work.json` |
| B1 | `tt:tiksherenu:noun` | тикшеренү | `tiksherenu` | noun | `tt/b1/education.json` |
| B1 | `tt:vakalat:noun` | вәкаләт | `vakalat` | noun | `tt/b1/society.json` |
| B1 | `tt:yashaesh:noun` | яшәеш | `yashaesh` | noun | `tt/b1/general.json` |
| B1 | `tt:yogynty:noun` | йогынты | `yogynty` | noun | `tt/b1/general.json` |
| B1 | `tt:zhiteshteru:verb` | җитештерү | `zhiteshteru` | verb | `tt/b1/work.json` |
| B2 | `tt:achu:noun` | ачу | `achu` | noun | `tt/b2/emotions.json` |
| B2 | `tt:achyk-belem:phrase` | ачык белем | `achyk belem` | phrase | `tt/b2/communication.json` |
| B2 | `tt:achyklykly:adjective` | ачыклыклы | `achyklykly` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:aktivist:noun` | активист | `aktivist` | noun | `tt/b2/general.json` |
| B2 | `tt:analizlau:verb` | анализлау | `analizlau` | verb | `tt/b2/actions.json` |
| B2 | `tt:anonim:adjective` | аноним | `anonim` | adjective | `tt/b2/technology.json` |
| B2 | `tt:arkhitektor:noun` | архитектор | `arkhitektor` | noun | `tt/b2/general.json` |
| B2 | `tt:atmosfera:noun` | атмосфера | `atmosfera` | noun | `tt/b2/general.json` |
| B2 | `tt:avylcha:adjective` | авылча | `avylcha` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:bash-vatu:idiom` | баш вату | `bash vatu` | idiom | `tt/b2/actions.json` |
| B2 | `tt:bastyru:verb` | бастыру | `bastyru` | verb | `tt/b2/media.json` |
| B2 | `tt:bayalau:verb` | бәяләү | `bayalau` | verb | `tt/b2/actions.json` |
| B2 | `tt:baylykny-bulu:phrase` | байлыкны бүлү | `baylykny bulu` | phrase | `tt/b2/communication.json` |
| B2 | `tt:baysez:adjective` | бәйсез | `baysez` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:berdam:adjective` | бердәм | `berdam` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:berlashteru:verb` | берләштерү | `berlashteru` | verb | `tt/b2/actions.json` |
| B2 | `tt:biklau:verb` | бикләү | `biklau` | verb | `tt/b2/actions.json` |
| B2 | `tt:burychka-alu:verb` | бурычка алу | `burychka alu` | verb | `tt/b2/shopping.json` |
| B2 | `tt:chebennen-fil-yasau:idiom` | чебеннән фил ясау | `chebennan fil yasau` | idiom | `tt/b2/communication.json` |
| B2 | `tt:cheltar:noun` | челтәр | `cheltar` | noun | `tt/b2/technology.json` |
| B2 | `tt:chiklangan:adjective` | чикләнгән | `chiklangan` | adjective | `tt/b2/work.json` |
| B2 | `tt:chista-transport:phrase` | чиста транспорт | `chista transport` | phrase | `tt/b2/communication.json` |
| B2 | `tt:daimi:adjective` | даими | `daimi` | adjective | `tt/b2/time.json` |
| B2 | `tt:dalil:noun` | дәлил | `dalil` | noun | `tt/b2/general.json` |
| B2 | `tt:darazha:noun` | дәрәҗә | `darazha` | noun | `tt/b2/work.json` |
| B2 | `tt:donya:noun` | дөнья | `donya` | noun | `tt/b2/time.json` |
| B2 | `tt:elemta:noun` | элемтә | `elemta` | noun | `tt/b2/general.json` |
| B2 | `tt:esh-vakyty-tigezlege:phrase` | эш вакыты тигезлеге | `esh vakyty tigezlege` | phrase | `tt/b2/communication.json` |
| B2 | `tt:eshche:noun` | эшче | `eshche` | noun | `tt/b2/general.json` |
| B2 | `tt:falsafache:noun` | фәлсәфәче | `falsafache` | noun | `tt/b2/general.json` |
| B2 | `tt:fan-ham-iktisad:phrase` | фән һәм икътисад | `fan ham iktisad` | phrase | `tt/b2/communication.json` |
| B2 | `tt:fiker:noun` | фикер | `fiker` | noun | `tt/b2/general.json` |
| B2 | `tt:gadellek:noun` | гаделлек | `gadellek` | noun | `tt/b2/communication.json` |
| B2 | `tt:ike-kuyan-artynnan-kuu:idiom` | ике куян артыннан куу | `ike kuyan artynnan kuu` | idiom | `tt/b2/actions.json` |
| B2 | `tt:iminlekta-yashau:phrase` | иминлектә яшәү | `iminlekta yashau` | phrase | `tt/b2/communication.json` |
| B2 | `tt:istalek:noun` | истәлек | `istalek` | noun | `tt/b2/general.json` |
| B2 | `tt:kaltyrancha:adjective` | калтыранча | `kaltyrancha` | adjective | `tt/b2/emotions.json` |
| B2 | `tt:kamilsez:adjective` | камилсез | `kamilsez` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:kangash-itu:verb` | кәңәш итү | `kangash itu` | verb | `tt/b2/actions.json` |
| B2 | `tt:kangash:noun` | кәңәш | `kangash` | noun | `tt/b2/general.json` |
| B2 | `tt:kangashche:noun` | кәңәшче | `kangashche` | noun | `tt/b2/general.json` |
| B2 | `tt:khabar-itu:verb` | хәбәр итү | `khabar itu` | verb | `tt/b2/media.json` |
| B2 | `tt:khabar:noun` | хәбәр | `khabar` | noun | `tt/b2/general.json` |
| B2 | `tt:khakyykat:noun` | хакыйкать | `khakyykat` | noun | `tt/b2/general.json` |
| B2 | `tt:khalyklar-duslygy:phrase` | халыклар дуслыгы | `khalyklar duslygy` | phrase | `tt/b2/communication.json` |
| B2 | `tt:khezmat-khaky-tigezlege:phrase` | хезмәт хакы тигезлеге | `khezmat khaky tigezlege` | phrase | `tt/b2/communication.json` |
| B2 | `tt:khezmat-khaky:noun` | хезмәт хакы | `khezmat khaky` | noun | `tt/b2/work.json` |
| B2 | `tt:khezmattash:noun` | хезмәттәш | `khezmattash` | noun | `tt/b2/general.json` |
| B2 | `tt:khezmattashlek-itu:verb` | хезмәттәшлек итү | `khezmattashlek itu` | verb | `tt/b2/actions.json` |
| B2 | `tt:khokuk:noun` | хокук | `khokuk` | noun | `tt/b2/general.json` |
| B2 | `tt:kiberkurkynychsyzlyk:noun` | киберкуркынычсызлык | `kiberkurkynychsyzlyk` | noun | `tt/b2/communication.json` |
| B2 | `tt:kilachak-honarlare:phrase` | киләчәк һөнәрләре | `kilachak honarlare` | phrase | `tt/b2/communication.json` |
| B2 | `tt:kilachak:noun` | киләчәк | `kilachak` | noun | `tt/b2/time.json` |
| B2 | `tt:kingaytu:verb` | киңәйтү | `kingaytu` | verb | `tt/b2/work.json` |
| B2 | `tt:klimat-uzgarue:phrase` | климат үзгәрүе | `klimat uzgarue` | phrase | `tt/b2/communication.json` |
| B2 | `tt:korashu:verb` | көрәшү | `korashu` | verb | `tt/b2/actions.json` |
| B2 | `tt:kungelle:adjective` | күңелле | `kungelle` | adjective | `tt/b2/emotions.json` |
| B2 | `tt:kuptorle:adjective` | күптөрле | `kuptorle` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:kvartal:noun` | квартал | `kvartal` | noun | `tt/b2/general.json` |
| B2 | `tt:kyymmat:noun` | кыйммәт | `kyymmat` | noun | `tt/b2/general.json` |
| B2 | `tt:makala:noun` | мәкалә | `makala` | noun | `tt/b2/media.json` |
| B2 | `tt:maksat:noun` | максат | `maksat` | noun | `tt/b2/work.json` |
| B2 | `tt:master:noun` | мастер | `master` | noun | `tt/b2/general.json` |
| B2 | `tt:matbugat-irege:phrase` | матбугат иреге | `matbugat irege` | phrase | `tt/b2/communication.json` |
| B2 | `tt:mostakyyl:adjective` | мөстәкыйль | `mostakyyl` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:natizha:noun` | нәтиҗә | `natizha` | noun | `tt/b2/work.json` |
| B2 | `tt:natizhale:adjective` | нәтиҗәле | `natizhale` | adjective | `tt/b2/work.json` |
| B2 | `tt:nygytu:verb` | ныгыту | `nygytu` | verb | `tt/b2/actions.json` |
| B2 | `tt:nykly:adjective` | ныклы | `nykly` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:okhshatu:noun` | охшату | `okhshatu` | noun | `tt/b2/general.json` |
| B2 | `tt:ostalyk:noun` | осталык | `ostalyk` | noun | `tt/b2/work.json` |
| B2 | `tt:ozata-baru:verb` | озата бару | `ozata baru` | verb | `tt/b2/actions.json` |
| B2 | `tt:ozemta:noun` | өземтә | `ozemta` | noun | `tt/b2/general.json` |
| B2 | `tt:protsent:noun` | процент | `protsent` | noun | `tt/b2/work.json` |
| B2 | `tt:raslau:verb` | раслау | `raslau` | verb | `tt/b2/actions.json` |
| B2 | `tt:rassam:noun` | рәссам | `rassam` | noun | `tt/b2/general.json` |
| B2 | `tt:sagyshly:adjective` | сагышлы | `sagyshly` | adjective | `tt/b2/emotions.json` |
| B2 | `tt:saklap-kalu:verb` | саклап калу | `saklap kalu` | verb | `tt/b2/shopping.json` |
| B2 | `tt:sauda:noun` | сәүдә | `sauda` | noun | `tt/b2/shopping.json` |
| B2 | `tt:sayyakh:noun` | сәйях | `sayyakh` | noun | `tt/b2/general.json` |
| B2 | `tt:shaharle:adjective` | шәһәрле | `shaharle` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:shartnama:noun` | шартнамә | `shartnama` | noun | `tt/b2/work.json` |
| B2 | `tt:sistema:noun` | система | `sistema` | noun | `tt/b2/technology.json` |
| B2 | `tt:struktura:noun` | структура | `struktura` | noun | `tt/b2/general.json` |
| B2 | `tt:strukturaly:adjective` | структуралы | `strukturaly` | adjective | `tt/b2/work.json` |
| B2 | `tt:sygylmaly:adjective` | сыгылмалы | `sygylmaly` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:synalgan:adjective` | сыналган | `synalgan` | adjective | `tt/b2/technology.json` |
| B2 | `tt:synau:noun` | сынау | `synau` | noun | `tt/b2/work.json` |
| B2 | `tt:synau:verb` | сынау | `synau` | verb | `tt/b2/technology.json` |
| B2 | `tt:tamashachy:noun` | тамашачы | `tamashachy` | noun | `tt/b2/general.json` |
| B2 | `tt:tapshyru:verb` | тапшыру | `tapshyru` | verb | `tt/b2/technology.json` |
| B2 | `tt:taratu:verb` | тарату | `taratu` | verb | `tt/b2/technology.json` |
| B2 | `tt:tekhnologiya-ham-ang:phrase` | технология һәм аң | `tekhnologiya ham ang` | phrase | `tt/b2/communication.json` |
| B2 | `tt:tellarne-saklau:phrase` | телләрне саклау | `tellarne saklau` | phrase | `tt/b2/communication.json` |
| B2 | `tt:tigezlaneshle:adjective` | тигезләнешле | `tigezlaneshle` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:tiksherenuche:noun` | тикшеренүче | `tiksherenuche` | noun | `tt/b2/general.json` |
| B2 | `tt:tira-yak-mokhit:noun` | тирә-як мохит | `tira-yak mokhit` | noun | `tt/b2/nature.json` |
| B2 | `tt:tizlatu:verb` | тизләтү | `tizlatu` | verb | `tt/b2/actions.json` |
| B2 | `tt:togal:adjective` | төгәл | `togal` | adjective | `tt/b2/technology.json` |
| B2 | `tt:torle:adjective` | төрле | `torle` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:tormyshka-ashyru:verb` | тормышка ашыру | `tormyshka ashyru` | verb | `tt/b2/work.json` |
| B2 | `tt:totkarlyk:noun` | тоткарлык | `totkarlyk` | noun | `tt/b2/general.json` |
| B2 | `tt:totrykly-energetika:phrase` | тотрыклы энергетика | `totrykly energetika` | phrase | `tt/b2/communication.json` |
| B2 | `tt:totrykly:adjective` | тотрыклы | `totrykly` | adjective | `tt/b2/nature.json` |
| B2 | `tt:tsirkulyar-iktisad:phrase` | циркуляр икътисад | `tsirkulyar iktisad` | phrase | `tt/b2/communication.json` |
| B2 | `tt:tygyz:adjective` | тыгыз | `tygyz` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:usesh:noun` | үсеш | `usesh` | noun | `tt/b2/general.json` |
| B2 | `tt:usteru:verb` | үстерү | `usteru` | verb | `tt/b2/work.json` |
| B2 | `tt:utkan-vakyt:noun` | үткән вакыт | `utkan vakyt` | noun | `tt/b2/time.json` |
| B2 | `tt:vakil:noun` | вәкил | `vakil` | noun | `tt/b2/general.json` |
| B2 | `tt:vakytly:adjective` | вакытлы | `vakytly` | adjective | `tt/b2/time.json` |
| B2 | `tt:vakyyga:noun` | вакыйга | `vakyyga` | noun | `tt/b2/general.json` |
| B2 | `tt:yaklau:verb` | яклау | `yaklau` | verb | `tt/b2/actions.json` |
| B2 | `tt:yakty:adjective` | якты | `yakty` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:yarlylykka-karshy-korash:phrase` | ярлылыкка каршы көрәш | `yarlylykka karshy korash` | phrase | `tt/b2/communication.json` |
| B2 | `tt:yashlar-ham-kilachak:phrase` | яшьләр һәм киләчәк | `yashlar ham kilachak` | phrase | `tt/b2/communication.json` |
| B2 | `tt:yashlekle:adjective` | яшьлекле | `yashlekle` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:yazma:noun` | язма | `yazma` | noun | `tt/b2/media.json` |
| B2 | `tt:yazuchy:noun` | язучы | `yazuchy` | noun | `tt/b2/general.json` |
| B2 | `tt:yoklama:noun` | йөкләмә | `yoklama` | noun | `tt/b2/work.json` |
| B2 | `tt:yshanychly:adjective` | ышанычлы | `yshanychly` | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:yurist:noun` | юрист | `yurist` | noun | `tt/b2/general.json` |
| B2 | `tt:zhamgyyat:noun` | җәмгыять | `zhamgyyat` | noun | `tt/b2/general.json` |
| B2 | `tt:zhirlek-useshe:phrase` | җирлек үсеше | `zhirlek useshe` | phrase | `tt/b2/communication.json` |
| B2 | `tt:zhitakche:noun` | җитәкче | `zhitakche` | noun | `tt/b2/general.json` |
| B2 | `tt:zhurnalist:noun` | журналист | `zhurnalist` | noun | `tt/b2/general.json` |
