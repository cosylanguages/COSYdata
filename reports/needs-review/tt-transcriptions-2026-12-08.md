# Tatar missing transcriptions

Generated: 2026-12-08. Scope: all Tatar entries with no `transcription` field.

Total missing: **542** of 656 entries (A1 421, B2 121).

## Why they were not filled

The repository requires real IPA. The available sources did not provide Tatar IPA for these words:

- English Wiktionary Tatar entries usually give only the Cyrillic form and the Latin transliteration; the Tatar entries checked for `зур`, `дус`, `ир`, `эшче`, `язучы` and `кыйммәт` had no Tatar IPA. The IPA shown on those pages belongs to Bashkir, Tuvan, Klingon or other languages.
- The archived `scripts/archive/migrations/migrate_tt_a1_gap.cjs` IPA map is an internal, unverified list. It covers 95 words, but only 6 current entries still lack a transcription. Those 6 are listed under “Candidates” below and were deliberately not applied without external confirmation.
- Tatar stress is not marked in the orthography. A rule-based transcription would guess the stress position and would create more false data than it removes.

Adding guessed IPA would violate the repository rule that a missing field is better than a wrong one. These entries therefore stay without `transcription` until a native speaker or an authoritative Tatar dictionary with IPA is available.

## Candidates from the archived map (not applied)

| Entry | Word | Archived IPA | Status |
| --- | --- | --- | --- |
| `tt:kyymmat:noun` | кыйммәт | `/qɯjˈmæt/` | Needs external confirmation |
| `tt:zur:adjective` | зур | `/zur/` | Needs external confirmation |
| `tt:dus:noun` | дус | `/dus/` | Needs external confirmation |
| `tt:ir:noun` | ир | `/ir/` | Needs external confirmation |
| `tt:eshche:noun` | эшче | `/eʃˈtʃe/` | Needs external confirmation |
| `tt:yazuchy:noun` | язучы | `/jazuˈtʃɯ/` | Needs external confirmation |

## Full list

| Level | ID | Word | Form | File |
| --- | --- | --- | --- | --- |
| A1 | `tt:abi:noun` | әби | noun | `tt/a1/family.json` |
| A1 | `tt:achkych:noun` | ачкыч | noun | `tt/a1/housing/furniture/general.json` |
| A1 | `tt:achu:verb` | ачу | verb | `tt/a1/actions.json` |
| A1 | `tt:achuly:adjective` | ачулы | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:achyk:adjective` | ачык | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:adaple:adjective` | әдәпле | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:agach:noun` | агач | noun | `tt/a1/weather.json` |
| A1 | `tt:ai:noun` | ай | noun | `tt/a1/weather.json` |
| A1 | `tt:aitu:verb` | әйтү | verb | `tt/a1/actions.json` |
| A1 | `tt:ak:adjective` | ак | adjective | `tt/a1/colors.json` |
| A1 | `tt:akcha:noun` | акча | noun | `tt/a1/clothing.json` |
| A1 | `tt:al:adjective` | ал | adjective | `tt/a1/colors.json` |
| A1 | `tt:alma:noun` | алма | noun | `tt/a1/food.json` |
| A1 | `tt:altmysh-alty:number` | алтмыш алты | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-ber:number` | алтмыш бер | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-bish:number` | алтмыш биш | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-durt:number` | алтмыш дүрт | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-ike:number` | алтмыш ике | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-och:number` | алтмыш өч | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-sigez:number` | алтмыш сигез | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-tugyz:number` | алтмыш тугыз | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh-zhide:number` | алтмыш җиде | number | `tt/a1/numbers.json` |
| A1 | `tt:altmysh:number` | алтмыш | number | `tt/a1/numbers.json` |
| A1 | `tt:alty:number` | алты | number | `tt/a1/numbers.json` |
| A1 | `tt:altynchy:number` | алтынчы | number | `tt/a1/numbers.json` |
| A1 | `tt:alu:verb` | алу | verb | `tt/a1/actions.json` |
| A1 | `tt:amma:conjunction` | амма | conjunction | `tt/a1/grammar.json` |
| A1 | `tt:anglatu-1:verb` | аңлату | verb | `tt/a1/actions.json` |
| A1 | `tt:anglatu:verb` | аңлату | verb | `tt/a1/actions.json` |
| A1 | `tt:anglau:verb` | аңлау | verb | `tt/a1/actions.json` |
| A1 | `tt:arygan:adjective` | арыган | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:ash-pesheru:verb` | аш пешерү | verb | `tt/a1/actions.json` |
| A1 | `tt:ashau:verb` | ашау | verb | `tt/a1/actions.json` |
| A1 | `tt:ashchy:noun` | ашчы | noun | `tt/a1/work.json` |
| A1 | `tt:at:noun` | ат | noun | `tt/a1/animals.json` |
| A1 | `tt:atna:noun` | атна | noun | `tt/a1/time.json` |
| A1 | `tt:avyrtu:verb` | авырту | verb | `tt/a1/actions.json` |
| A1 | `tt:avyz:noun` | авыз | noun | `tt/a1/health.json` |
| A1 | `tt:ayak-kieme:noun` | аяк киеме | noun | `tt/a1/clothing.json` |
| A1 | `tt:ayak:noun` | аяк | noun | `tt/a1/health.json` |
| A1 | `tt:babai:noun` | бабай | noun | `tt/a1/family.json` |
| A1 | `tt:bairam-itu:verb` | бәйрәм итү | verb | `tt/a1/actions.json` |
| A1 | `tt:bairam:noun` | бәйрәм | noun | `tt/a1/communication.json` |
| A1 | `tt:bakhetle:adjective` | бәхетле | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:bakhetsez:adjective` | бәхетсез | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:balyk:noun` | балык | noun | `tt/a1/animals.json` |
| A1 | `tt:banan:noun` | банан | noun | `tt/a1/food.json` |
| A1 | `tt:baru:verb` | бару | verb | `tt/a1/actions.json` |
| A1 | `tt:bash-kieme:noun` | баш киеме | noun | `tt/a1/clothing.json` |
| A1 | `tt:bash:noun` | баш | noun | `tt/a1/health.json` |
| A1 | `tt:bashka:adjective` | башка | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:bashlau:verb` | башлау | verb | `tt/a1/actions.json` |
| A1 | `tt:bashlyk:noun` | башлык | noun | `tt/a1/clothing.json` |
| A1 | `tt:baya:noun` | бәя | noun | `tt/a1/clothing.json` |
| A1 | `tt:belan:postposition` | белән | postposition | `tt/a1/grammar.json` |
| A1 | `tt:belu:verb` | белү | verb | `tt/a1/actions.json` |
| A1 | `tt:ber-uk:adjective` | бер үк | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:ber:number` | бер | number | `tt/a1/numbers.json` |
| A1 | `tt:berenche:number` | беренче | number | `tt/a1/numbers.json` |
| A1 | `tt:beteru:verb` | бетерү | verb | `tt/a1/actions.json` |
| A1 | `tt:bik-nachar:adjective` | бик начар | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:bik-yakhshy:adjective` | бик яхшы | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:biru:verb` | бирү | verb | `tt/a1/actions.json` |
| A1 | `tt:bish:number` | биш | number | `tt/a1/numbers.json` |
| A1 | `tt:bishenche:number` | бишенче | number | `tt/a1/numbers.json` |
| A1 | `tt:biyu:verb` | бию | verb | `tt/a1/actions.json` |
| A1 | `tt:boek:adjective` | бөек | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:borchuly:adjective` | борчулы | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:boru:verb` | бору | verb | `tt/a1/actions.json` |
| A1 | `tt:boryn:noun` | борын | noun | `tt/a1/health.json` |
| A1 | `tt:bu:determiner` | бу | determiner | `tt/a1/grammar.json` |
| A1 | `tt:bugen:adverb` | бүген | adverb | `tt/a1/grammar.json` |
| A1 | `tt:buldyra-alu:verb` | булдыра алу | verb | `tt/a1/actions.json` |
| A1 | `tt:buleshu:verb` | бүлешү | verb | `tt/a1/actions.json` |
| A1 | `tt:bulu:verb` | булу | verb | `tt/a1/actions.json` |
| A1 | `tt:bure:noun` | бүре | noun | `tt/a1/animals.json` |
| A1 | `tt:burychly-bulu:verb` | бурычлы булу | verb | `tt/a1/actions.json` |
| A1 | `tt:bush:adjective` | буш | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:chai:noun` | чәй | noun | `tt/a1/food.json` |
| A1 | `tt:chak-chak:noun` | чәк-чәк | noun | `tt/a1/food.json` |
| A1 | `tt:chakyru:verb` | чакыру | verb | `tt/a1/actions.json` |
| A1 | `tt:chalbar:noun` | чалбар | noun | `tt/a1/clothing.json` |
| A1 | `tt:chonki:conjunction` | чөнки | conjunction | `tt/a1/grammar.json` |
| A1 | `tt:daftar:noun` | дәфтәр | noun | `tt/a1/education.json` |
| A1 | `tt:dares:noun` | дәрес | noun | `tt/a1/education.json` |
| A1 | `tt:davam-itu:verb` | дәвам итү | verb | `tt/a1/actions.json` |
| A1 | `tt:dinggez:noun` | диңгез | noun | `tt/a1/weather.json` |
| A1 | `tt:dores:adjective` | дөрес | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:dulkynlangan:adjective` | дулкынланган | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:durt:number` | дүрт | number | `tt/a1/numbers.json` |
| A1 | `tt:durtenche:number` | дүртенче | number | `tt/a1/numbers.json` |
| A1 | `tt:dus:noun` | дус | noun | `tt/a1/communication.json` |
| A1 | `tt:duslarcha:adjective` | дусларча | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:echu:verb` | эчү | verb | `tt/a1/actions.json` |
| A1 | `tt:egerme-alty:number` | егерме алты | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-ber:number` | егерме бер | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-bish:number` | егерме биш | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-durt:number` | егерме дүрт | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-ike:number` | егерме ике | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-och:number` | егерме өч | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-sigez:number` | егерме сигез | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-tugyz:number` | егерме тугыз | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme-zhide:number` | егерме җиде | number | `tt/a1/numbers.json` |
| A1 | `tt:egerme:number` | егерме | number | `tt/a1/numbers.json` |
| A1 | `tt:egylu:verb` | егылу | verb | `tt/a1/actions.json` |
| A1 | `tt:elau:verb` | елау | verb | `tt/a1/actions.json` |
| A1 | `tt:elga:noun` | елга | noun | `tt/a1/weather.json` |
| A1 | `tt:elmayu:verb` | елмаю | verb | `tt/a1/actions.json` |
| A1 | `tt:eshka-ioru:verb` | эшкә йөрү | verb | `tt/a1/actions.json` |
| A1 | `tt:eshlap-alu:verb` | эшләп алу | verb | `tt/a1/actions.json` |
| A1 | `tt:eshlau:verb` | эшләү | verb | `tt/a1/actions.json` |
| A1 | `tt:et:noun` | эт | noun | `tt/a1/animals.json` |
| A1 | `tt:etaru:verb` | этәрү | verb | `tt/a1/actions.json` |
| A1 | `tt:faidaly:adjective` | файдалы | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:fantastik:adjective` | фантастик | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:futbolka:noun` | футболка | noun | `tt/a1/clothing.json` |
| A1 | `tt:gazhap:adjective` | гаҗәп | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:gazhaplangan:adjective` | гаҗәпләнгән | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:gorur:adjective` | горур | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:ham:conjunction` | һәм | conjunction | `tt/a1/grammar.json` |
| A1 | `tt:harvakyt:adverb` | һәрвакыт | adverb | `tt/a1/grammar.json` |
| A1 | `tt:idara-itu:verb` | идарә итү | verb | `tt/a1/actions.json` |
| A1 | `tt:ike:number` | ике | number | `tt/a1/numbers.json` |
| A1 | `tt:ikenche:number` | икенче | number | `tt/a1/numbers.json` |
| A1 | `tt:ikmak:noun` | икмәк | noun | `tt/a1/food.json` |
| A1 | `tt:ille-alty:number` | илле алты | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-ber:number` | илле бер | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-bish:number` | илле биш | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-durt:number` | илле дүрт | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-ike:number` | илле ике | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-och:number` | илле өч | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-sigez:number` | илле сигез | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-tugyz:number` | илле тугыз | number | `tt/a1/numbers.json` |
| A1 | `tt:ille-zhide:number` | илле җиде | number | `tt/a1/numbers.json` |
| A1 | `tt:ille:number` | илле | number | `tt/a1/numbers.json` |
| A1 | `tt:iogeru:verb` | йөгерү | verb | `tt/a1/actions.json` |
| A1 | `tt:ioklarga-yatu:verb` | йокларга яту | verb | `tt/a1/actions.json` |
| A1 | `tt:ioklau:verb` | йоклау | verb | `tt/a1/actions.json` |
| A1 | `tt:iomshak:adjective` | йомшак | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:iomyrka:noun` | йомырка | noun | `tt/a1/food.json` |
| A1 | `tt:iozu:verb` | йөзү | verb | `tt/a1/actions.json` |
| A1 | `tt:ir-at:noun` | ир-ат | noun | `tt/a1/family.json` |
| A1 | `tt:ir:noun` | ир | noun | `tt/a1/family.json` |
| A1 | `tt:irta:noun` | иртә | noun | `tt/a1/time.json` |
| A1 | `tt:irtaga:adverb` | иртәгә | adverb | `tt/a1/grammar.json` |
| A1 | `tt:irtange-ash:noun` | иртәнге аш | noun | `tt/a1/food.json` |
| A1 | `tt:irtange-ashny-ashau:verb` | иртәнге ашны ашау | verb | `tt/a1/actions.json` |
| A1 | `tt:ishetu:verb` | ишетү | verb | `tt/a1/actions.json` |
| A1 | `tt:iskitkech-yakhshy:adjective` | искиткеч яхшы | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:iya-bulu:verb` | ия булу | verb | `tt/a1/actions.json` |
| A1 | `tt:iyaru:verb` | иярү | verb | `tt/a1/actions.json` |
| A1 | `tt:kabatlau:verb` | кабатлау | verb | `tt/a1/actions.json` |
| A1 | `tt:kaitu:verb` | кайту | verb | `tt/a1/actions.json` |
| A1 | `tt:kalu:verb` | калу | verb | `tt/a1/actions.json` |
| A1 | `tt:kamil:adjective` | камил | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kara:adjective` | кара | adjective | `tt/a1/colors.json` |
| A1 | `tt:karar-itu:verb` | карар итү | verb | `tt/a1/actions.json` |
| A1 | `tt:karau:verb` | карау | verb | `tt/a1/actions.json` |
| A1 | `tt:karavat:noun` | карават | noun | `tt/a1/housing/furniture/bedroom.json` |
| A1 | `tt:katnashu:verb` | катнашу | verb | `tt/a1/actions.json` |
| A1 | `tt:katy:adjective` | каты | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kechkena:adjective` | кечкенә | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:keshe:noun` | кеше | noun | `tt/a1/family.json` |
| A1 | `tt:khata:adjective` | хата | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:khaterlau:verb` | хәтерләү | verb | `tt/a1/actions.json` |
| A1 | `tt:khatyn-kyz:noun` | хатын-кыз | noun | `tt/a1/family.json` |
| A1 | `tt:khazer:adverb` | хәзер | adverb | `tt/a1/grammar.json` |
| A1 | `tt:kich:noun` | кич | noun | `tt/a1/time.json` |
| A1 | `tt:kicha:adverb` | кичә | adverb | `tt/a1/grammar.json` |
| A1 | `tt:kichke-ash:noun` | кичке аш | noun | `tt/a1/food.json` |
| A1 | `tt:kilep-zhitu:verb` | килеп җитү | verb | `tt/a1/actions.json` |
| A1 | `tt:kilu:verb` | килү | verb | `tt/a1/actions.json` |
| A1 | `tt:kirak-bulu:verb` | кирәк булу | verb | `tt/a1/actions.json` |
| A1 | `tt:kirakle:adjective` | кирәкле | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kiraksez:adjective` | кирәксез | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kisu:verb` | кисү | verb | `tt/a1/actions.json` |
| A1 | `tt:kitap:noun` | китап | noun | `tt/a1/education.json` |
| A1 | `tt:kiteru:verb` | китерү | verb | `tt/a1/actions.json` |
| A1 | `tt:kitu:verb` | китү | verb | `tt/a1/actions.json` |
| A1 | `tt:kiyu:verb` | кию | verb | `tt/a1/actions.json` |
| A1 | `tt:kofe:noun` | кофе | noun | `tt/a1/food.json` |
| A1 | `tt:kolak:noun` | колак | noun | `tt/a1/health.json` |
| A1 | `tt:kolkele:adjective` | көлкеле | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kompyuter:noun` | компьютер | noun | `tt/a1/education.json` |
| A1 | `tt:kon:noun` | көн | noun | `tt/a1/time.json` |
| A1 | `tt:konggyrt:adjective` | коңгырт | adjective | `tt/a1/colors.json` |
| A1 | `tt:kory:adjective` | коры | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kosh:noun` | кош | noun | `tt/a1/animals.json` |
| A1 | `tt:kotu:verb` | көтү | verb | `tt/a1/actions.json` |
| A1 | `tt:koyash:noun` | кояш | noun | `tt/a1/weather.json` |
| A1 | `tt:kuchu:verb` | күчү | verb | `tt/a1/actions.json` |
| A1 | `tt:kul:noun` | кул | noun | `tt/a1/health.json` |
| A1 | `tt:kullanu:verb` | куллану | verb | `tt/a1/actions.json` |
| A1 | `tt:kulmak:noun` | күлмәк | noun | `tt/a1/clothing.json` |
| A1 | `tt:kunegular-yasau:verb` | күнегүләр ясау | verb | `tt/a1/actions.json` |
| A1 | `tt:kungele-kaitkan:adjective` | күңеле кайткан | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kurkam:adjective` | күркәм | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kurkynych:adjective` | куркыныч | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kurkynychsyz:adjective` | куркынычсыз | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kursatu:verb` | күрсәтү | verb | `tt/a1/actions.json` |
| A1 | `tt:kurtka:noun` | куртка | noun | `tt/a1/clothing.json` |
| A1 | `tt:kuru:verb` | күрү | verb | `tt/a1/actions.json` |
| A1 | `tt:kuyan:noun` | куян | noun | `tt/a1/animals.json` |
| A1 | `tt:kuz:noun` | күз | noun | `tt/a1/health.json` |
| A1 | `tt:kyiyn:adjective` | кыйын | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kyryk-alty:number` | кырык алты | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-ber:number` | кырык бер | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-bish:number` | кырык биш | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-durt:number` | кырык дүрт | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-ike:number` | кырык ике | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-och:number` | кырык өч | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-sigez:number` | кырык сигез | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-tugyz:number` | кырык тугыз | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk-zhide:number` | кырык җиде | number | `tt/a1/numbers.json` |
| A1 | `tt:kyryk:number` | кырык | number | `tt/a1/numbers.json` |
| A1 | `tt:kystybyi:noun` | кыстыбый | noun | `tt/a1/food.json` |
| A1 | `tt:kyzgylt-sary:adjective` | кызгылт сары | adjective | `tt/a1/colors.json` |
| A1 | `tt:kyzykly:adjective` | кызыклы | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kyzyksyz:adjective` | кызыксыз | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:kyzyl:adjective` | кызыл | adjective | `tt/a1/colors.json` |
| A1 | `tt:lazzat-alu:verb` | ләззәт алу | verb | `tt/a1/actions.json` |
| A1 | `tt:mache:noun` | мәче | noun | `tt/a1/animals.json` |
| A1 | `tt:mai:noun` | май | noun | `tt/a1/food.json` |
| A1 | `tt:markhamatle:adjective` | мәрхәмәтле | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:mashgul:adjective` | мәшгуль | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:mashina-iortu:verb` | машина йөртү | verb | `tt/a1/actions.json` |
| A1 | `tt:meng:number` | мең | number | `tt/a1/numbers.json` |
| A1 | `tt:mohim:adjective` | мөһим | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:momkin-tugel:adjective` | мөмкин түгел | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:momkin:adjective` | мөмкин | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:mongly:adjective` | моңлы | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:nachar:adjective` | начар | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:nafrat-itu:verb` | нәфрәт итү | verb | `tt/a1/actions.json` |
| A1 | `tt:namusly:adjective` | намуслы | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:nol:number` | ноль | number | `tt/a1/numbers.json` |
| A1 | `tt:och:number` | өч | number | `tt/a1/numbers.json` |
| A1 | `tt:ochen:postposition` | өчен | postposition | `tt/a1/grammar.json` |
| A1 | `tt:ochenche:number` | өченче | number | `tt/a1/numbers.json` |
| A1 | `tt:ochpochmak:noun` | өчпочмак | noun | `tt/a1/food.json` |
| A1 | `tt:ochrashu:verb` | очрашу | verb | `tt/a1/actions.json` |
| A1 | `tt:ochu:verb` | очу | verb | `tt/a1/actions.json` |
| A1 | `tt:oiranu:verb` | өйрәнү | verb | `tt/a1/actions.json` |
| A1 | `tt:omet-itu:verb` | өмет итү | verb | `tt/a1/actions.json` |
| A1 | `tt:onlain:adjective` | онлайн | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:onytu:verb` | оныту | verb | `tt/a1/actions.json` |
| A1 | `tt:oshash:adjective` | ошаш | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:oshatu:verb` | ошату | verb | `tt/a1/actions.json` |
| A1 | `tt:ostal:noun` | өстәл | noun | `tt/a1/housing/furniture/general.json` |
| A1 | `tt:ostau:verb` | өстәү | verb | `tt/a1/actions.json` |
| A1 | `tt:pasta:noun` | паста | noun | `tt/a1/food.json` |
| A1 | `tt:pitstsa:noun` | пицца | noun | `tt/a1/food.json` |
| A1 | `tt:populyar:adjective` | популяр | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:pychrak:adjective` | пычрак | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:rakhmat-aitu:verb` | рәхмәт әйтү | verb | `tt/a1/actions.json` |
| A1 | `tt:rakhmat:noun` | рәхмәт | noun | `tt/a1/communication.json` |
| A1 | `tt:rasem-yasau:verb` | рәсем ясау | verb | `tt/a1/actions.json` |
| A1 | `tt:riza-bulu:verb` | риза булу | verb | `tt/a1/actions.json` |
| A1 | `tt:rizyk:noun` | ризык | noun | `tt/a1/food.json` |
| A1 | `tt:ruchka:noun` | ручка | noun | `tt/a1/education.json` |
| A1 | `tt:saf:adjective` | саф | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:sagynu:verb` | сагыну | verb | `tt/a1/actions.json` |
| A1 | `tt:sailau:verb` | сайлау | verb | `tt/a1/actions.json` |
| A1 | `tt:saklau:verb` | саклау | verb | `tt/a1/actions.json` |
| A1 | `tt:salu:verb` | салу | verb | `tt/a1/actions.json` |
| A1 | `tt:sary:adjective` | сары | adjective | `tt/a1/colors.json` |
| A1 | `tt:satu:verb` | сату | verb | `tt/a1/actions.json` |
| A1 | `tt:satyp-alu:verb` | сатып алу | verb | `tt/a1/actions.json` |
| A1 | `tt:sau-bulygyz:phrase` | сау булыгыз | phrase | `tt/a1/communication.json` |
| A1 | `tt:savygu:verb` | савыгу | verb | `tt/a1/actions.json` |
| A1 | `tt:sayakhat-itu:verb` | сәяхәт итү | verb | `tt/a1/actions.json` |
| A1 | `tt:shaltyratu:verb` | шалтырату | verb | `tt/a1/actions.json` |
| A1 | `tt:shau-shuly:adjective` | шау-шулы | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:shkaf:noun` | шкаф | noun | `tt/a1/housing/furniture/general.json` |
| A1 | `tt:shul:determiner` | шул | determiner | `tt/a1/grammar.json` |
| A1 | `tt:sigez:number` | сигез | number | `tt/a1/numbers.json` |
| A1 | `tt:sigezenche:number` | сигезенче | number | `tt/a1/numbers.json` |
| A1 | `tt:sikeru:verb` | сикерү | verb | `tt/a1/actions.json` |
| A1 | `tt:siksan-alty:number` | сиксән алты | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-ber:number` | сиксән бер | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-bish:number` | сиксән биш | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-durt:number` | сиксән дүрт | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-ike:number` | сиксән ике | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-och:number` | сиксән өч | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-sigez:number` | сиксән сигез | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-tugyz:number` | сиксән тугыз | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan-zhide:number` | сиксән җиде | number | `tt/a1/numbers.json` |
| A1 | `tt:siksan:number` | сиксән | number | `tt/a1/numbers.json` |
| A1 | `tt:soilashu:noun` | сөйләшү | noun | `tt/a1/communication.json` |
| A1 | `tt:soilau:verb` | сөйләү | verb | `tt/a1/actions.json` |
| A1 | `tt:song:postposition` | соң | postposition | `tt/a1/grammar.json` |
| A1 | `tt:sorau:verb` | сорау | verb | `tt/a1/actions.json` |
| A1 | `tt:sory:adjective` | соры | adjective | `tt/a1/colors.json` |
| A1 | `tt:sot:noun` | сөт | noun | `tt/a1/food.json` |
| A1 | `tt:stressly:adjective` | стресслы | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:su:noun` | су | noun | `tt/a1/food.json` |
| A1 | `tt:sumka:noun` | сумка | noun | `tt/a1/housing/furniture/general.json` |
| A1 | `tt:syer:noun` | сыер | noun | `tt/a1/animals.json` |
| A1 | `tt:synu:verb` | сыну | verb | `tt/a1/actions.json` |
| A1 | `tt:tabu:verb` | табу | verb | `tt/a1/actions.json` |
| A1 | `tt:takdim-itu:verb` | тәкъдим итү | verb | `tt/a1/actions.json` |
| A1 | `tt:tamamlau:verb` | тәмамлау | verb | `tt/a1/actions.json` |
| A1 | `tt:tanyshtyru:verb` | таныштыру | verb | `tt/a1/actions.json` |
| A1 | `tt:tartu:verb` | тарту | verb | `tt/a1/actions.json` |
| A1 | `tt:tashu:verb` | ташу | verb | `tt/a1/actions.json` |
| A1 | `tt:taza:adjective` | таза | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tazartu:verb` | тазарту | verb | `tt/a1/actions.json` |
| A1 | `tt:telau:verb` | теләү | verb | `tt/a1/actions.json` |
| A1 | `tt:telefon:noun` | телефон | noun | `tt/a1/education.json` |
| A1 | `tt:tiksheru:verb` | тикшерү | verb | `tt/a1/actions.json` |
| A1 | `tt:tiz:adjective` | тиз | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:toelu:verb` | тоелу | verb | `tt/a1/actions.json` |
| A1 | `tt:ton:noun` | төн | noun | `tt/a1/time.json` |
| A1 | `tt:toru-1:verb` | тору | verb | `tt/a1/actions.json` |
| A1 | `tt:toru:verb` | тору | verb | `tt/a1/actions.json` |
| A1 | `tt:toshke-ash:noun` | төшке аш | noun | `tt/a1/food.json` |
| A1 | `tt:totonu:verb` | тотону | verb | `tt/a1/actions.json` |
| A1 | `tt:toyu:verb` | тою | verb | `tt/a1/actions.json` |
| A1 | `tt:tozatu:verb` | төзәтү | verb | `tt/a1/actions.json` |
| A1 | `tt:tozu:verb` | төзү | verb | `tt/a1/actions.json` |
| A1 | `tt:tuban:adjective` | түбән | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tugel:particle` | түгел | particle | `tt/a1/grammar.json` |
| A1 | `tt:tugyz:number` | тугыз | number | `tt/a1/numbers.json` |
| A1 | `tt:tugyzynchy:number` | тугызынчы | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-alty:number` | туксан алты | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-ber:number` | туксан бер | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-bish:number` | туксан биш | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-durt:number` | туксан дүрт | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-ike:number` | туксан ике | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-och:number` | туксан өч | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-sigez:number` | туксан сигез | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-tugyz:number` | туксан тугыз | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan-zhide:number` | туксан җиде | number | `tt/a1/numbers.json` |
| A1 | `tt:tuksan:number` | туксан | number | `tt/a1/numbers.json` |
| A1 | `tt:tuktau:verb` | туктау | verb | `tt/a1/actions.json` |
| A1 | `tt:tulau-alu:verb` | түләү алу | verb | `tt/a1/actions.json` |
| A1 | `tt:tulau:verb` | түләү | verb | `tt/a1/shopping.json` |
| A1 | `tt:tuly-bulmagan-kon:adjective` | тулы булмаган көн | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tuly-kon:adjective` | тулы көн | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tuly:adjective` | тулы | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:tupas:adjective` | тупас | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:turynda:postposition` | турында | postposition | `tt/a1/grammar.json` |
| A1 | `tt:tynglau:verb` | тыңлау | verb | `tt/a1/actions.json` |
| A1 | `tt:tyryshu:verb` | тырышу | verb | `tt/a1/actions.json` |
| A1 | `tt:uilau:verb` | уйлау | verb | `tt/a1/actions.json` |
| A1 | `tt:uinau:verb` | уйнау | verb | `tt/a1/leisure.json` |
| A1 | `tt:ukenechle:adjective` | үкенечле | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:uku:verb` | уку | verb | `tt/a1/actions.json` |
| A1 | `tt:ukytu:verb` | укыту | verb | `tt/a1/actions.json` |
| A1 | `tt:ulu:verb` | үлү | verb | `tt/a1/actions.json` |
| A1 | `tt:un-alty:number` | ун алты | number | `tt/a1/numbers.json` |
| A1 | `tt:un-ber:number` | ун бер | number | `tt/a1/numbers.json` |
| A1 | `tt:un-bish:number` | ун биш | number | `tt/a1/numbers.json` |
| A1 | `tt:un-durt:number` | ун дүрт | number | `tt/a1/numbers.json` |
| A1 | `tt:un-ike:number` | ун ике | number | `tt/a1/numbers.json` |
| A1 | `tt:un-och:number` | ун өч | number | `tt/a1/numbers.json` |
| A1 | `tt:un-sigez:number` | ун сигез | number | `tt/a1/numbers.json` |
| A1 | `tt:un-tugyz:number` | ун тугыз | number | `tt/a1/numbers.json` |
| A1 | `tt:un-zhide:number` | ун җиде | number | `tt/a1/numbers.json` |
| A1 | `tt:un:number` | ун | number | `tt/a1/numbers.json` |
| A1 | `tt:unynchy:number` | унынчы | number | `tt/a1/numbers.json` |
| A1 | `tt:urnashu:verb` | урнашу | verb | `tt/a1/actions.json` |
| A1 | `tt:uryndyk:noun` | урындык | noun | `tt/a1/housing/furniture/general.json` |
| A1 | `tt:usu:verb` | үсү | verb | `tt/a1/actions.json` |
| A1 | `tt:utu:verb` | үтү | verb | `tt/a1/actions.json` |
| A1 | `tt:utyru:verb` | утыру | verb | `tt/a1/actions.json` |
| A1 | `tt:utyz-alty:number` | утыз алты | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-ber:number` | утыз бер | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-bish:number` | утыз биш | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-durt:number` | утыз дүрт | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-ike:number` | утыз ике | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-och:number` | утыз өч | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-sigez:number` | утыз сигез | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-tugyz:number` | утыз тугыз | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz-zhide:number` | утыз җиде | number | `tt/a1/numbers.json` |
| A1 | `tt:utyz:number` | утыз | number | `tt/a1/numbers.json` |
| A1 | `tt:uyanu:verb` | уяну | verb | `tt/a1/actions.json` |
| A1 | `tt:uz-echena-alu:verb` | үз эченә алу | verb | `tt/a1/actions.json` |
| A1 | `tt:uzena-yshangan:adjective` | үзенә ышанган | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:uzenchalekle:adjective` | үзенчәлекле | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:uzgartu:verb` | үзгәртү | verb | `tt/a1/actions.json` |
| A1 | `tt:vrach:noun` | врач | noun | `tt/a1/work.json` |
| A1 | `tt:yabu:verb` | ябу | verb | `tt/a1/actions.json` |
| A1 | `tt:yabyk:adjective` | ябык | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yakhshy:adjective` | яхшы | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yaki:conjunction` | яки | conjunction | `tt/a1/grammar.json` |
| A1 | `tt:yal-itu:verb` | ял итү | verb | `tt/a1/actions.json` |
| A1 | `tt:yalgyz:adjective` | ялгыз | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yalkau:adjective` | ялкау | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yalykkan:adjective` | ялыккан | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:yanggyr:noun` | яңгыр | noun | `tt/a1/weather.json` |
| A1 | `tt:yaratu:verb` | ярату | verb | `tt/a1/actions.json` |
| A1 | `tt:yardam-itu:verb` | ярдәм итү | verb | `tt/a1/actions.json` |
| A1 | `tt:yashau:verb` | яшәү | verb | `tt/a1/actions.json` |
| A1 | `tt:yashel:adjective` | яшел | adjective | `tt/a1/colors.json` |
| A1 | `tt:yazyu:verb` | языу | verb | `tt/a1/actions.json` |
| A1 | `tt:yoz:number` | йөз | number | `tt/a1/numbers.json` |
| A1 | `tt:yshtan:noun` | ыштан | noun | `tt/a1/clothing.json` |
| A1 | `tt:yugaltu:verb` | югалту | verb | `tt/a1/actions.json` |
| A1 | `tt:yuu:verb` | юу | verb | `tt/a1/actions.json` |
| A1 | `tt:zakaz-biru:verb` | заказ бирү | verb | `tt/a1/actions.json` |
| A1 | `tt:zanggar:adjective` | зәңгәр | adjective | `tt/a1/colors.json` |
| A1 | `tt:zhavap-biru:verb` | җавап бирү | verb | `tt/a1/actions.json` |
| A1 | `tt:zhayau-ioru:verb` | җәяү йөрү | verb | `tt/a1/actions.json` |
| A1 | `tt:zhibaru:verb` | җибәрү | verb | `tt/a1/actions.json` |
| A1 | `tt:zhide:number` | җиде | number | `tt/a1/numbers.json` |
| A1 | `tt:zhidenche:number` | җиденче | number | `tt/a1/numbers.json` |
| A1 | `tt:zhingel:adjective` | җиңел | adjective | `tt/a1/descriptors.json` |
| A1 | `tt:zhingu:verb` | җиңү | verb | `tt/a1/actions.json` |
| A1 | `tt:zhitmesh-alty:number` | җитмеш алты | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-ber:number` | җитмеш бер | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-bish:number` | җитмеш биш | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-durt:number` | җитмеш дүрт | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-ike:number` | җитмеш ике | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-och:number` | җитмеш өч | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-sigez:number` | җитмеш сигез | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-tugyz:number` | җитмеш тугыз | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh-zhide:number` | җитмеш җиде | number | `tt/a1/numbers.json` |
| A1 | `tt:zhitmesh:number` | җитмеш | number | `tt/a1/numbers.json` |
| A1 | `tt:zhyrlau:verb` | җырлау | verb | `tt/a1/actions.json` |
| A1 | `tt:zhyyu:verb` | җыю | verb | `tt/a1/actions.json` |
| A1 | `tt:zur:adjective` | зур | adjective | `tt/a1/descriptors.json` |
| B2 | `tt:achu:noun` | ачу | noun | `tt/b2/emotions.json` |
| B2 | `tt:achyk-belem:phrase` | ачык белем | phrase | `tt/b2/communication.json` |
| B2 | `tt:achyklykly:adjective` | ачыклыклы | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:aktivist:noun` | активист | noun | `tt/b2/general.json` |
| B2 | `tt:analizlau:verb` | анализлау | verb | `tt/b2/actions.json` |
| B2 | `tt:anonim:adjective` | аноним | adjective | `tt/b2/technology.json` |
| B2 | `tt:arkhitektor:noun` | архитектор | noun | `tt/b2/general.json` |
| B2 | `tt:atmosfera:noun` | атмосфера | noun | `tt/b2/general.json` |
| B2 | `tt:avylcha:adjective` | авылча | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:bastyru:verb` | бастыру | verb | `tt/b2/media.json` |
| B2 | `tt:bayalau:verb` | бәяләү | verb | `tt/b2/actions.json` |
| B2 | `tt:baylykny-bulu:phrase` | байлыкны бүлү | phrase | `tt/b2/communication.json` |
| B2 | `tt:baysez:adjective` | бәйсез | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:berdam:adjective` | бердәм | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:berlashteru:verb` | берләштерү | verb | `tt/b2/actions.json` |
| B2 | `tt:biklau:verb` | бикләү | verb | `tt/b2/actions.json` |
| B2 | `tt:burychka-alu:verb` | бурычка алу | verb | `tt/b2/shopping.json` |
| B2 | `tt:cheltar:noun` | челтәр | noun | `tt/b2/technology.json` |
| B2 | `tt:chiklangan:adjective` | чикләнгән | adjective | `tt/b2/work.json` |
| B2 | `tt:chista-transport:phrase` | чиста транспорт | phrase | `tt/b2/communication.json` |
| B2 | `tt:daimi:adjective` | даими | adjective | `tt/b2/time.json` |
| B2 | `tt:dalil:noun` | дәлил | noun | `tt/b2/general.json` |
| B2 | `tt:darazha:noun` | дәрәҗә | noun | `tt/b2/work.json` |
| B2 | `tt:donya:noun` | дөнья | noun | `tt/b2/time.json` |
| B2 | `tt:elemta:noun` | элемтә | noun | `tt/b2/general.json` |
| B2 | `tt:esh-vakyty-tigezlege:phrase` | эш вакыты тигезлеге | phrase | `tt/b2/communication.json` |
| B2 | `tt:eshche:noun` | эшче | noun | `tt/b2/general.json` |
| B2 | `tt:falsafache:noun` | фәлсәфәче | noun | `tt/b2/general.json` |
| B2 | `tt:fan-ham-iktisad:phrase` | фән һәм икътисад | phrase | `tt/b2/communication.json` |
| B2 | `tt:fiker:noun` | фикер | noun | `tt/b2/general.json` |
| B2 | `tt:iminlekta-yashau:phrase` | иминлектә яшәү | phrase | `tt/b2/communication.json` |
| B2 | `tt:istalek:noun` | истәлек | noun | `tt/b2/general.json` |
| B2 | `tt:kaltyrancha:adjective` | калтыранча | adjective | `tt/b2/emotions.json` |
| B2 | `tt:kamilsez:adjective` | камилсез | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:kangash-itu:verb` | кәңәш итү | verb | `tt/b2/actions.json` |
| B2 | `tt:kangash:noun` | кәңәш | noun | `tt/b2/general.json` |
| B2 | `tt:kangashche:noun` | кәңәшче | noun | `tt/b2/general.json` |
| B2 | `tt:khabar-itu:verb` | хәбәр итү | verb | `tt/b2/media.json` |
| B2 | `tt:khabar:noun` | хәбәр | noun | `tt/b2/general.json` |
| B2 | `tt:khakyykat:noun` | хакыйкать | noun | `tt/b2/general.json` |
| B2 | `tt:khalyklar-duslygy:phrase` | халыклар дуслыгы | phrase | `tt/b2/communication.json` |
| B2 | `tt:khezmat-khaky-tigezlege:phrase` | хезмәт хакы тигезлеге | phrase | `tt/b2/communication.json` |
| B2 | `tt:khezmat-khaky:noun` | хезмәт хакы | noun | `tt/b2/work.json` |
| B2 | `tt:khezmattash:noun` | хезмәттәш | noun | `tt/b2/general.json` |
| B2 | `tt:khezmattashlek-itu:verb` | хезмәттәшлек итү | verb | `tt/b2/actions.json` |
| B2 | `tt:khokuk:noun` | хокук | noun | `tt/b2/general.json` |
| B2 | `tt:kilachak-honarlare:phrase` | киләчәк һөнәрләре | phrase | `tt/b2/communication.json` |
| B2 | `tt:kilachak:noun` | киләчәк | noun | `tt/b2/time.json` |
| B2 | `tt:kingaytu:verb` | киңәйтү | verb | `tt/b2/work.json` |
| B2 | `tt:klimat-uzgarue:phrase` | климат үзгәрүе | phrase | `tt/b2/communication.json` |
| B2 | `tt:korashu:verb` | көрәшү | verb | `tt/b2/actions.json` |
| B2 | `tt:kungelle:adjective` | күңелле | adjective | `tt/b2/emotions.json` |
| B2 | `tt:kuptorle:adjective` | күптөрле | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:kvartal:noun` | квартал | noun | `tt/b2/general.json` |
| B2 | `tt:kyymmat:noun` | кыйммәт | noun | `tt/b2/general.json` |
| B2 | `tt:makala:noun` | мәкалә | noun | `tt/b2/media.json` |
| B2 | `tt:maksat:noun` | максат | noun | `tt/b2/work.json` |
| B2 | `tt:master:noun` | мастер | noun | `tt/b2/general.json` |
| B2 | `tt:matbugat-irege:phrase` | матбугат иреге | phrase | `tt/b2/communication.json` |
| B2 | `tt:mostakyyl:adjective` | мөстәкыйль | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:natizha:noun` | нәтиҗә | noun | `tt/b2/work.json` |
| B2 | `tt:natizhale:adjective` | нәтиҗәле | adjective | `tt/b2/work.json` |
| B2 | `tt:nygytu:verb` | ныгыту | verb | `tt/b2/actions.json` |
| B2 | `tt:nykly:adjective` | ныклы | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:okhshatu:noun` | охшату | noun | `tt/b2/general.json` |
| B2 | `tt:ostalyk:noun` | осталык | noun | `tt/b2/work.json` |
| B2 | `tt:ozata-baru:verb` | озата бару | verb | `tt/b2/actions.json` |
| B2 | `tt:ozemta:noun` | өземтә | noun | `tt/b2/general.json` |
| B2 | `tt:protsent:noun` | процент | noun | `tt/b2/work.json` |
| B2 | `tt:raslau:verb` | раслау | verb | `tt/b2/actions.json` |
| B2 | `tt:rassam:noun` | рәссам | noun | `tt/b2/general.json` |
| B2 | `tt:sagyshly:adjective` | сагышлы | adjective | `tt/b2/emotions.json` |
| B2 | `tt:saklap-kalu:verb` | саклап калу | verb | `tt/b2/shopping.json` |
| B2 | `tt:sauda:noun` | сәүдә | noun | `tt/b2/shopping.json` |
| B2 | `tt:sayyakh:noun` | сәйях | noun | `tt/b2/general.json` |
| B2 | `tt:shaharle:adjective` | шәһәрле | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:shartnama:noun` | шартнамә | noun | `tt/b2/work.json` |
| B2 | `tt:sistema:noun` | система | noun | `tt/b2/technology.json` |
| B2 | `tt:struktura:noun` | структура | noun | `tt/b2/general.json` |
| B2 | `tt:strukturaly:adjective` | структуралы | adjective | `tt/b2/work.json` |
| B2 | `tt:sygylmaly:adjective` | сыгылмалы | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:synalgan:adjective` | сыналган | adjective | `tt/b2/technology.json` |
| B2 | `tt:synau:noun` | сынау | noun | `tt/b2/work.json` |
| B2 | `tt:synau:verb` | сынау | verb | `tt/b2/technology.json` |
| B2 | `tt:tamashachy:noun` | тамашачы | noun | `tt/b2/general.json` |
| B2 | `tt:tapshyru:verb` | тапшыру | verb | `tt/b2/technology.json` |
| B2 | `tt:taratu:verb` | тарату | verb | `tt/b2/technology.json` |
| B2 | `tt:tekhnologiya-ham-ang:phrase` | технология һәм аң | phrase | `tt/b2/communication.json` |
| B2 | `tt:tellarne-saklau:phrase` | телләрне саклау | phrase | `tt/b2/communication.json` |
| B2 | `tt:tigezlaneshle:adjective` | тигезләнешле | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:tiksherenuche:noun` | тикшеренүче | noun | `tt/b2/general.json` |
| B2 | `tt:tira-yak-mokhit:noun` | тирә-як мохит | noun | `tt/b2/nature.json` |
| B2 | `tt:tizlatu:verb` | тизләтү | verb | `tt/b2/actions.json` |
| B2 | `tt:togal:adjective` | төгәл | adjective | `tt/b2/technology.json` |
| B2 | `tt:torle:adjective` | төрле | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:tormyshka-ashyru:verb` | тормышка ашыру | verb | `tt/b2/work.json` |
| B2 | `tt:totkarlyk:noun` | тоткарлык | noun | `tt/b2/general.json` |
| B2 | `tt:totrykly-energetika:phrase` | тотрыклы энергетика | phrase | `tt/b2/communication.json` |
| B2 | `tt:totrykly:adjective` | тотрыклы | adjective | `tt/b2/nature.json` |
| B2 | `tt:tsirkulyar-iktisad:phrase` | циркуляр икътисад | phrase | `tt/b2/communication.json` |
| B2 | `tt:tygyz:adjective` | тыгыз | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:usesh:noun` | үсеш | noun | `tt/b2/general.json` |
| B2 | `tt:usteru:verb` | үстерү | verb | `tt/b2/work.json` |
| B2 | `tt:utkan-vakyt:noun` | үткән вакыт | noun | `tt/b2/time.json` |
| B2 | `tt:vakil:noun` | вәкил | noun | `tt/b2/general.json` |
| B2 | `tt:vakytly:adjective` | вакытлы | adjective | `tt/b2/time.json` |
| B2 | `tt:vakyyga:noun` | вакыйга | noun | `tt/b2/general.json` |
| B2 | `tt:yaklau:verb` | яклау | verb | `tt/b2/actions.json` |
| B2 | `tt:yakty:adjective` | якты | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:yarlylykka-karshy-korash:phrase` | ярлылыкка каршы көрәш | phrase | `tt/b2/communication.json` |
| B2 | `tt:yashlar-ham-kilachak:phrase` | яшьләр һәм киләчәк | phrase | `tt/b2/communication.json` |
| B2 | `tt:yashlekle:adjective` | яшьлекле | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:yazma:noun` | язма | noun | `tt/b2/media.json` |
| B2 | `tt:yazuchy:noun` | язучы | noun | `tt/b2/general.json` |
| B2 | `tt:yoklama:noun` | йөкләмә | noun | `tt/b2/work.json` |
| B2 | `tt:yshanychly:adjective` | ышанычлы | adjective | `tt/b2/descriptors.json` |
| B2 | `tt:yurist:noun` | юрист | noun | `tt/b2/general.json` |
| B2 | `tt:zhamgyyat:noun` | җәмгыять | noun | `tt/b2/general.json` |
| B2 | `tt:zhirlek-useshe:phrase` | җирлек үсеше | phrase | `tt/b2/communication.json` |
| B2 | `tt:zhitakche:noun` | җитәкче | noun | `tt/b2/general.json` |
| B2 | `tt:zhurnalist:noun` | журналист | noun | `tt/b2/general.json` |
