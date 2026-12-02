# Georgian numerals — transcription needed (2026-12-02)

`vocabulary/ka/a0_a1/numbers.json` has 112 numeral entries. Every one of them stored the
Georgian spelling in `transcription` (`ნული` → `/ნული/`), which is not a pronunciation:
IPA for Georgian is written in Latin letters. The values were emptied rather than
invented, so the factor is visible in `reports/quality.json` (`missing-transcription`).

What is needed, per entry:

1. a real IPA transcription (`transcription`), from a Georgian source (a dictionary with
   pronunciation, a native speaker, or Wiktionary if it covers the numeral);
2. review of the one suspected spelling: `ka:otsdaekvismeti:number` (`ოცდაექვისმეტი`, 36)
   is expected to be `ოცდათექვსმეტი` by analogy with `ოცდათორმეტი` 32, `ოცდაცამეტი` 33,
   `ოცდათოთხმეტი` 34. Do not change it without a source; if it is renamed, add the pair to
   `shared/id-aliases.json` and fix every reference.

Set `updated` to the day of the change and keep the JSON formatting of the file.

| value | id | word |
| ---: | --- | --- |
| 0 | `ka:nuli:number` | ნული |
| 1 | `ka:erti:number` | ერთი |
| 1 | `ka:pirveli:number` | პირველი |
| 2 | `ka:ori:number` | ორი |
| 2 | `ka:meore:number` | მეორე |
| 3 | `ka:sami:number` | სამი |
| 3 | `ka:mesame:number` | მესამე |
| 4 | `ka:otkhi:number` | ოთხი |
| 4 | `ka:meotkhe:number` | მეოთხე |
| 5 | `ka:khuti:number` | ხუთი |
| 5 | `ka:mekhute:number` | მეხუთე |
| 6 | `ka:ekvsi:number` | ექვსი |
| 6 | `ka:meekvse:number` | მეექვსე |
| 7 | `ka:shvidi:number` | შვიდი |
| 7 | `ka:meshvide:number` | მეშვიდე |
| 8 | `ka:rva:number` | რვა |
| 8 | `ka:merve:number` | მერვე |
| 9 | `ka:tskhra:number` | ცხრა |
| 9 | `ka:metskhre:number` | მეცხრე |
| 10 | `ka:ati:number` | ათი |
| 10 | `ka:meate:number` | მეათე |
| 11 | `ka:tertmeti:number` | თერთმეტი |
| 12 | `ka:tormeti:number` | თორმეტი |
| 13 | `ka:tsameti:number` | ცამეტი |
| 14 | `ka:totkhmeti:number` | თოთხმეტი |
| 15 | `ka:tkhutmeti:number` | თხუთმეტი |
| 16 | `ka:ekvismeti:number` | ექვისმეტი |
| 17 | `ka:chvidmeti:number` | ჩვიდმეტი |
| 18 | `ka:tvrameti:number` | თვრამეტი |
| 19 | `ka:tskhrameti:number` | ცხრამეტი |
| 20 | `ka:otsi:number` | ოცი |
| 21 | `ka:otsdaerti:number` | ოცდაერთი |
| 22 | `ka:otsdaori:number` | ოცდაორი |
| 23 | `ka:otsdasami:number` | ოცდასამი |
| 24 | `ka:otsdaotkhi:number` | ოცდაოთხი |
| 25 | `ka:otsdakhuti:number` | ოცდახუთი |
| 26 | `ka:otsdaekvsi:number` | ოცდაექვსი |
| 27 | `ka:otsdashvidi:number` | ოცდაშვიდი |
| 28 | `ka:otsdarva:number` | ოცდარვა |
| 29 | `ka:otsdatskhra:number` | ოცდაცხრა |
| 30 | `ka:otsdaati:number` | ოცდაათი |
| 31 | `ka:otsdatertmeti:number` | ოცდათერთმეტი |
| 32 | `ka:otsdatormeti:number` | ოცდათორმეტი |
| 33 | `ka:otsdatsameti:number` | ოცდაცამეტი |
| 34 | `ka:otsdatotkhmeti:number` | ოცდათოთხმეტი |
| 35 | `ka:otsdatkhutmeti:number` | ოცდათხუთმეტი |
| 36 | `ka:otsdaekvismeti:number` | ოცდაექვისმეტი |
| 37 | `ka:otsdachvidmeti:number` | ოცდაჩვიდმეტი |
| 38 | `ka:otsdatvrameti:number` | ოცდათვრამეტი |
| 39 | `ka:otsdatskhrameti:number` | ოცდაცხრამეტი |
| 40 | `ka:ormotsi:number` | ორმოცი |
| 41 | `ka:ormotsdaerti:number` | ორმოცდაერთი |
| 42 | `ka:ormotsdaori:number` | ორმოცდაორი |
| 43 | `ka:ormotsdasami:number` | ორმოცდასამი |
| 44 | `ka:ormotsdaotkhi:number` | ორმოცდაოთხი |
| 45 | `ka:ormotsdakhuti:number` | ორმოცდახუთი |
| 46 | `ka:ormotsdaekvsi:number` | ორმოცდაექვსი |
| 47 | `ka:ormotsdashvidi:number` | ორმოცდაშვიდი |
| 48 | `ka:ormotsdarva:number` | ორმოცდარვა |
| 49 | `ka:ormotsdatskhra:number` | ორმოცდაცხრა |
| 50 | `ka:ormotsdaati:number` | ორმოცდაათი |
| 51 | `ka:ormotsdatertmeti:number` | ორმოცდათერთმეტი |
| 52 | `ka:ormotsdatormeti:number` | ორმოცდათორმეტი |
| 53 | `ka:ormotsdatsameti:number` | ორმოცდაცამეტი |
| 54 | `ka:ormotsdatotkhmeti:number` | ორმოცდათოთხმეტი |
| 55 | `ka:ormotsdatkhutmeti:number` | ორმოცდათხუთმეტი |
| 56 | `ka:ormotsdaekvismeti:number` | ორმოცდაექვისმეტი |
| 57 | `ka:ormotsdachvidmeti:number` | ორმოცდაჩვიდმეტი |
| 58 | `ka:ormotsdatvrameti:number` | ორმოცდათვრამეტი |
| 59 | `ka:ormotsdatskhrameti:number` | ორმოცდაცხრამეტი |
| 60 | `ka:samotsi:number` | სამოცი |
| 61 | `ka:samotsdaerti:number` | სამოცდაერთი |
| 62 | `ka:samotsdaori:number` | სამოცდაორი |
| 63 | `ka:samotsdasami:number` | სამოცდასამი |
| 64 | `ka:samotsdaotkhi:number` | სამოცდაოთხი |
| 65 | `ka:samotsdakhuti:number` | სამოცდახუთი |
| 66 | `ka:samotsdaekvsi:number` | სამოცდაექვსი |
| 67 | `ka:samotsdashvidi:number` | სამოცდაშვიდი |
| 68 | `ka:samotsdarva:number` | სამოცდარვა |
| 69 | `ka:samotsdatskhra:number` | სამოცდაცხრა |
| 70 | `ka:samotsdaati:number` | სამოცდაათი |
| 71 | `ka:samotsdatertmeti:number` | სამოცდათერთმეტი |
| 72 | `ka:samotsdatormeti:number` | სამოცდათორმეტი |
| 73 | `ka:samotsdatsameti:number` | სამოცდაცამეტი |
| 74 | `ka:samotsdatotkhmeti:number` | სამოცდათოთხმეტი |
| 75 | `ka:samotsdatkhutmeti:number` | სამოცდათხუთმეტი |
| 76 | `ka:samotsdaekvismeti:number` | სამოცდაექვისმეტი |
| 77 | `ka:samotsdachvidmeti:number` | სამოცდაჩვიდმეტი |
| 78 | `ka:samotsdatvrameti:number` | სამოცდათვრამეტი |
| 79 | `ka:samotsdatskhrameti:number` | სამოცდაცხრამეტი |
| 80 | `ka:otkhmotsi:number` | ოთხმოცი |
| 81 | `ka:otkhmotsdaerti:number` | ოთხმოცდაერთი |
| 82 | `ka:otkhmotsdaori:number` | ოთხმოცდაორი |
| 83 | `ka:otkhmotsdasami:number` | ოთხმოცდასამი |
| 84 | `ka:otkhmotsdaotkhi:number` | ოთხმოცდაოთხი |
| 85 | `ka:otkhmotsdakhuti:number` | ოთხმოცდახუთი |
| 86 | `ka:otkhmotsdaekvsi:number` | ოთხმოცდაექვსი |
| 87 | `ka:otkhmotsdashvidi:number` | ოთხმოცდაშვიდი |
| 88 | `ka:otkhmotsdarva:number` | ოთხმოცდარვა |
| 89 | `ka:otkhmotsdatskhra:number` | ოთხმოცდაცხრა |
| 90 | `ka:otkhmotsdaati:number` | ოთხმოცდაათი |
| 91 | `ka:otkhmotsdatertmeti:number` | ოთხმოცდათერთმეტი |
| 92 | `ka:otkhmotsdatormeti:number` | ოთხმოცდათორმეტი |
| 93 | `ka:otkhmotsdatsameti:number` | ოთხმოცდაცამეტი |
| 94 | `ka:otkhmotsdatotkhmeti:number` | ოთხმოცდათოთხმეტი |
| 95 | `ka:otkhmotsdatkhutmeti:number` | ოთხმოცდათხუთმეტი |
| 96 | `ka:otkhmotsdaekvismeti:number` | ოთხმოცდაექვისმეტი |
| 97 | `ka:otkhmotsdachvidmeti:number` | ოთხმოცდაჩვიდმეტი |
| 98 | `ka:otkhmotsdatvrameti:number` | ოთხმოცდათვრამეტი |
| 99 | `ka:otkhmotsdatskhrameti:number` | ოთხმოცდაცხრამეტი |
| 100 | `ka:asi:number` | ასი |
| 1000 | `ka:atasi:number` | ათასი |
