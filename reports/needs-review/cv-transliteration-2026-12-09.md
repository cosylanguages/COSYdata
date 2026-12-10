# Chuvash transliteration pass

Date: 2026-12-09
Scope: all 598 Chuvash entries in 22 files.

## Result

Before: 167 entries carried IPA `transcription`, 431 carried neither field, and none carried `transliteration`.

After: **598 / 598 carry `transliteration`, 0 carry `transcription`.**

The 431 entries that were counted as missing pronunciation are now filled. The 167 IPA values were replaced, not kept alongside the new field.

## Scheme

CăvashLat 1.1 (CVLat), the de facto Latin alphabet for Chuvash. The mapping used here is the one shown in the Chuvash Latin alphabet examples and the CVLat column of the Wikipedia transliteration table.

| Cyrillic | Latin | Cyrillic | Latin |
| --- | --- | --- | --- |
| а | a | х | h |
| ӑ | ă | ц | c |
| б | b | ч | ç |
| в | v | ш | š |
| г | g | щ | šč |
| д | d | ъ | `"` |
| е | e | ы | y |
| ё | jo | ь | `'` |
| ӗ | ĕ | э | e |
| ж | ž | ю | ju |
| з | z | я | ja |
| и | i | й | j |
| к | k | л | l |
| м | m | н | n |
| о | o | п | p |
| р | r | с | s |
| ҫ | ş | т | t |
| у | u | ӳ | ü |
| ф | f | | |

Spaces and hyphens are preserved. Case is preserved. The result is a transliteration, not IPA, so it does not mark stress or vowel reduction.

Examples:

- `Чӑваш` → `Çăvaš`
- `Ҫӗмӗрт` → `Şĕmĕrt`
- `Шурӑ` → `Šură`
- `Ӳпӗте` → `Üpĕte`
- `Юман` → `Juman`
- `Ялав` → `Jalav`
- `Ёмкӑҫ` → `Jomkăş`

## Items checked by hand

- Eight entries contain the soft sign `ь`: `ҫемье`, `тедрать`, `халь`, `хальхи`, `кукӑль`, `учитель`, `ҫемьепе чупма`, `ноль`. They are rendered with `'`, for example `ҫемье` → `şem'e`.
- Russian loanwords keep the CVLat spelling of the loan: `учитель` → `uçitel'`, `ноль` → `nol'`.
- No entry uses `ё`, `щ` or `ъ` in the current Chuvash data.

## Sources

- Wikipedia, [Chuvash language](https://en.wikipedia.org/wiki/Chuvash_language), section “Latin alphabet” and the “Transliteration of the Chuvash alphabet” table.
- [Chuvash Latin Script](https://en.chuvash.org/e/43687576617368204c6174696e20536372697074), chuvash.org.
- [Chuvash – CăvashLat transliteration system](https://www.translitteration.com/transliteration/en/chuvash/cavashlat).

## Verification

- `npm run build`
- `npm run validate`
- `npm run audit:coverage`
- `npm run audit:content`
- `npm run audit:units`
- `npm run audit:valency`
- `node scripts/audit-a1.cjs`
- All 22 test scripts, including the new `Chuvash entries carry transliteration and no IPA transcription` integrity test
