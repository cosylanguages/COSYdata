# Days, months, seasons and core time nouns — 13-language A1 consolidation (2026-12-17)

Scope: promote `calendar`, `date`, `month`, `season`, `time`, `day`, `weekend`, `week`,
`past`, `future` and `present` to A1 and move them into
`vocabulary/<lang>/a1/days_months_seasons.json` for `ba, br, cv, de, el, es, fr, hy, it,
ka, pt, ru, tt`. English was completed separately.

All 14 languages now carry all 11 concepts at A1 in their dedicated file. The moon
senses of Bashkir `ай`, Chuvash `уйӑх` and Tatar `ай` were restored to `nature`/`weather`;
the month senses were added as separate entries (`ba:ay-1:noun`, `cv:uiakh-1:noun`,
`tt:ai-1:noun`, `sense_index: 2`).

## Items to review

### Breton (highest risk)

| entry | what to check |
| --- | --- |
| `br:deiziadur:noun` | IPA `/dɛjˈzjɑːdyr/`; plural `deiziadurioù`; example mutations |
| `br:deiziad:noun` | IPA `/ˈdɛjzjat/`; plural `deiziadoù`; example mutations |
| `br:miz:noun` | IPA `/ˈmiːs/`; plural `mizioù`; example `Peder sizhun a zo en ur miz.` |
| `br:mare:noun` | sense of `mare` for “season”; IPA `/ˈmɑːre/`; plural `mareoù` |
| `br:dibenn-sizhun:noun` | compound plural `dibennoù-sizhun`; example mutations |
| `br:tremened:noun` | definition “an amzer a zo aet hebiou”; IPA `/treˈmeːnɛt/` |
| `br:dazont:noun` | IPA `/ˈdɑːzɔnt/`; examples |
| `br:amzer-vreman:noun` | the noun phrase `amzer-vremañ` for “the present”; IPA; whether a different phrase is preferred |

All eight Breton entries carry `status: needs_review`.

### Bashkir

| entry | what to check |
| --- | --- |
| `ba:kalendar:noun` | loan spelling and transliteration `kalendar`; plural `календарҙар` |
| `ba:data:noun` | plural `даталар`; examples |
| `ba:yal-kondare:noun` | `ял көндәре` as the weekend term; `countability: pluralia_tantum` |
| `ba:utkan-1:noun` | noun sense of `үткән` (the adjective remains at A2); definition “әлегә тиклем булған ваҡыт” |
| `ba:khazerge-vaqyt:noun` | `хәҙерге ваҡыт` as “the present”; transliteration `xäźerge waqıt` |
| `ba:ay-1:noun` | month sense of `ай`; plural `айҙар`; the moon entry `ba:ay:noun` is back in `nature/general` |

### Chuvash

| entry | what to check |
| --- | --- |
| `cv:kalendar:noun` | loan spelling and transliteration `kalendar`; plural `календарсем` |
| `cv:data:noun` | plural `датасем` |
| `cv:sezon:noun` | whether `сезон` is preferred to the native phrase `ҫулталӑк вӑхӑчӗ`; plural `сезонсем` |
| `cv:erne-vece:noun` | `эрне вӗҫӗ` as the weekend term; transliteration `erne vĕśĕ` |
| `cv:irtne-vakhat:noun` | `иртнӗ вӑхӑт` as “the past”; transliteration |
| `cv:pulas-vakhat:noun` | `пулас вӑхӑт` as “the future”; example `ҫул ҫӳресшӗн` |
| `cv:khalkhi-vakhat:noun` | `хальхи вӑхӑт` as “the present”; transliteration |
| `cv:uiakh-1:noun` | month sense of `уйӑх`; plural `уйӑхсем`; the moon entry is back in `nature/general` |

### Tatar

| entry | what to check |
| --- | --- |
| `tt:kalendar:noun` | loan spelling and transliteration `kalendar`; plural `календарьлар` |
| `tt:data:noun` | plural `даталар` |
| `tt:yal-konnare:noun` | `ял көннәре` as the weekend term; transliteration `yal konnare` (ASCII) |
| `tt:utkan-1:noun` | noun sense of `үткән` (the adjective remains at A2); definition “элек булган вакыт” |
| `tt:kilachak:noun` | `киләчәк` as “the future”; transliteration `kilachak` |
| `tt:khazerge-zaman:noun` | `хәзерге заман` as “the present”; transliteration `khazerge zaman` |
| `tt:ai-1:noun` | month sense of `ай`; plural `айлар`; the moon entry is back in `weather/general` |

### Armenian

| entry | what to check |
| --- | --- |
| `hy:zhamanak:noun` | `ժամանակ` as “time”; transliteration `zhamanak` |
| `hy:shabat-1:noun` | week sense of `շաբաթ` (the Saturday entry keeps `hy:shabat:noun`); plural `շաբաթներ`; examples use `շաբաթը`, `շաբաթ`, `շաբաթ` |
| `hy:yeghanak-1:noun` | season sense of `եղանակ` (the weather entry keeps `hy:yeghanak:noun`); plural `եղանակներ` |
| `hy:hangstyan-orer:noun` | `հանգստյան օրեր` as the weekend term; `countability: pluralia_tantum` |
| `hy:antsyal:noun` | `անցյալ` as “the past”; case forms in `անցյալից`, `անցյալում`, `անցյալի` |
| `hy:apaga:noun` | `ապագա` as “the future”; case forms in `ապագան`, `ապագայում`, `ապագան` |
| `hy:nerka:noun` | `ներկա` as “the present”; case forms in `ներկայում`, `ներկան`, `ներկայի` |

### Georgian

| entry | what to check |
| --- | --- |
| `ka:tarigi:noun` | `თარიღი` as “date”; transliteration `tarighi`; plural `თარიღები` |
| `ka:kvira-1:noun` | week sense of `კვირა` (the Sunday entry keeps `ka:kvira:noun`); plural `კვირები`; examples use `კვირაში` |

## Standard-language additions (spot-check only)

These are common words with standard grammar; a native spot-check is still useful.

- German: `de:jahreszeit:noun`, `de:gegenwart:noun`
- Greek: `el:paron:noun`; `el:epochi:noun` was moved out of the nested `a1/time/time_periods.json` and its definition/examples were refreshed
- Spanish: `es:estacion-1:noun` (season, separate from the station sense), `es:fin-de-semana:noun`, `es:pasado:noun`, `es:futuro:noun`, `es:presente:noun`
- French: `fr:passe:noun`
- Italian: `it:tempo-1:noun` (time, separate from the weather sense), `it:presente:noun`
- Portuguese: `pt:estacao-1:noun` (season, separate from the station sense), `pt:fim-de-semana:noun`, `pt:presente-1:noun` (time, separate from the gift sense)
- Russian: `ru:kalendar:noun`, `ru:data:noun`, `ru:sezon:noun`, `ru:proshloe:noun`, `ru:budushchee:noun`, `ru:nastoyashchee:noun`

## Notes

- `npm run normalize:sense-groups` added `sense_index: 1` to the existing homographs
  (`es:estacion`, `it:tempo`, `pt:estacao`, `pt:presente`, `hy:shabat`, `hy:yeghanak`,
  `ka:kvira`, `ba:ay`, `cv:uiakh`, `tt:ai`).
- All lower-resource additions carry `status: needs_review`.
- No entry was removed. The moon entries were moved out and restored to their original
  files and themes.

## Time units: `second`, `minute`, `hour`, `year`

All 14 languages now have all four at A1 in `vocabulary/<lang>/a1/time.json` (Georgian
`minute`/`hour` stay in `a1/measurement.json`, where they already were).

### New entries to review

| language | entries | what to check |
| --- | --- | --- |
| Breton | `br:eilenn:noun`, `br:munutenn:noun`, `br:eur:noun`, `br:bloaz:noun` | IPA, plural forms (`eilennoù`, `munutennoù`, `eurioù`, `bloazioù`), article/gender, mutations in examples |
| Bashkir | `ba:sekund:noun`, `ba:sagat-1:noun` | plural `секундтар` / `сәғәттәр`; transliteration `sekund` / `säğät`; the hour sense is separate from the clock entry `ba:sagat:noun` in `objects.json` |
| Chuvash | `cv:sekund:noun`, `cv:minut:noun`, `cv:sehet:noun` | plural `ҫеккунтсем` / `минутсем` / `сехетсем`; transliteration; `сехет` also means clock |
| Russian | `ru:sekunda:noun` | plural `секунды`; transliteration `sekunda` |
| Spanish | `es:segundo:noun` | noun sense; the numeral `es:segundo:number` remains |
| Portuguese | `pt:segundo:noun` | noun sense; the numeral `pt:segundo:number` remains |
| Georgian | `ka:tseli-1:noun` | year sense; the waist entry `ka:tseli:noun` remains; plural `წლები`; transliteration `tseli` |

### Promotions to A1 (standard)

Greek `el:etos:noun`; Spanish `es:minuto:noun`, `es:hora:noun`; Portuguese
`pt:minuto:noun`, `pt:hora:noun`; Bashkir `ba:minut:noun`.

All new lower-resource entries carry `status: needs_review`.
