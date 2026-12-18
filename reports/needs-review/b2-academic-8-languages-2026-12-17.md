# B2 academic list — eight-language check

Date: 2026-12-17

Scope: de, el, en, es, fr, it, pt, ru. Breton, Tatar, Bashkir, Chuvash,
Armenian and Georgian are excluded as requested.

## Result

All eight languages now cover the requested B2 academic list, including the
derived adjectives, at B2 or lower. No requested word is left only at C1 or C2.

## Changes

### New B2 entries — 93

| Language | Entries | Words |
| --- | ---: | --- |
| Greek | 10 | `σχετικός`, `άσχετος`, `επίτευγμα`, `προσαρμόζω`, `καταναλώνω`, `καινοτόμος`, `μετασχηματίζω`, `μετασχηματισμός`, `σε κάποιο βαθμό`, `είναι πιθανό να` |
| Spanish | 12 | `irrelevante`, `contribución`, `desigualdad`, `adaptar`, `consumir`, `emisión`, `renovable`, `transformar`, `a pesar de`, `además`, `sin embargo`, `es probable que` |
| Italian | 12 | `analizzare`, `irrilevante`, `significativo`, `raggiungibile`, `contributo`, `negoziazione`, `adattare`, `consumare`, `innovativo`, `mantenere`, `trasformazione`, `tendere a` |
| Portuguese | 32 | `supor`, `evidência`, `avaliação`, `perspetiva`, `relevante`, `irrelevante`, `significativo`, `conquista`, `alcançável`, `contribuição`, `desigualdade`, `negociação`, `oportunidade`, `requisito`, `adaptar`, `adaptação`, `consumir`, `consumo`, `emissão`, `inovação`, `inovador`, `manutenção`, `renovável`, `sustentável`, `transformar`, `transformação`, `apesar de`, `além disso`, `no entanto`, `tender a`, `até certo ponto`, `é provável que` |
| Russian | 27 | `анализировать`, `вносить вклад`, `предположение`, `релевантный`, `нерелевантный`, `значительный`, `достижение`, `достижимый`, `вклад`, `занятость`, `возможность`, `требование`, `адаптировать`, `потреблять`, `потребление`, `инновационный`, `обслуживание`, `возобновляемый`, `преобразовывать`, `преобразование`, `несмотря на`, `кроме того`, `тем не менее`, `иметь тенденцию`, `в некоторой степени`, `тогда как`, `вероятно` |

### Derived adjectives — 27

- German: `adaptiv`
- Greek: `διαπραγματεύσιμος`, `προσαρμοστικός`, `προσαρμόσιμος`, `συντηρήσιμος`, `μετασχηματίσιμος`, `τείνω`
- Spanish: `negociable`, `adaptativo`, `adaptable`, `mantenible`, `transformable`
- Italian: `negoziabile`, `adattivo`, `adattabile`, `mantenibile`, `trasformabile`
- Portuguese: `negociável`, `adaptativo`, `adaptável`, `mantível`, `transformável`
- Russian: `обсуждаемый`, `адаптивный`, `адаптируемый`, `поддерживаемый`, `преобразуемый`

### German and French — 7

- German: `Leistung`, `Anforderung`, `konsumieren`, `nichtsdestotrotz`,
  `neigen zu`, `wohingegen`
- French: `adapter`

### C1 → B2 moves — 5

- Greek `υπονοώ`, `εφικτός`
- Italian `implicare`, `implicazione`
- Russian `подразумевать`

### English

Every requested word is present at B2 or lower, and
`vocabulary/en/b2/collocations.json` contains all nine requested collocations:
`address an issue`, `draw a conclusion`, `gain experience`,
`have an impact on`, `meet a requirement`, `pose a threat`,
`raise awareness`, `take into account`, `play a role`.

The other seven languages now each have `b2/collocations.json` with the same nine collocations.

## Review note

The new entries carry `status` only where the source was not a native check.
The Greek, Spanish, Italian, Portuguese and Russian batches should be read by
a native speaker before they are treated as settled.

## Checks

- `npm run build` — pass
- `npm run build:pwa` — pass
- `npm run validate` — pass
- All five audits — pass
- All 25 `test:*` suites — pass
