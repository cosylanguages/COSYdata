# Armenian transliteration pass

Date: 2026-12-09
Scope: all 938 Armenian entries in 57 files.

## Result

Before: 654 entries carried IPA `transcription`, 284 carried neither field, and none carried `transliteration`.

After: **938 / 938 carry `transliteration`, 0 carry `transcription`.**

The 284 entries that were counted as missing pronunciation are now filled. The 654 IPA values were replaced, not kept alongside the new field.

## Scheme

An ASCII transliteration derived from BGN/PCGN 1981 for Eastern Armenian. The positional rules for `ե`, `ո` and `և` are applied. Aspirated and ejective pairs are deliberately collapsed, as the existing Armenian IDs already do.

| Armenian | Latin | Armenian | Latin |
| --- | --- | --- | --- |
| ա | a | մ | m |
| բ | b | յ | y |
| գ | g | ն | n |
| դ | d | շ | sh |
| ե | e / ye | ո | o / vo |
| զ | z | չ | ch |
| է | e | պ | p |
| ը | y | ջ | j |
| թ | t | ռ | r |
| ժ | zh | ս | s |
| ի | i | վ | v |
| լ | l | տ | t |
| խ | kh | ր | r |
| ծ | ts | ց | ts |
| կ | k | ու | u |
| հ | h | փ | p |
| ձ | dz | ք | k |
| ղ | gh | օ | o |
| ճ | ch | ֆ | f |
| և | ev / yev | ւ | v |

Positional rules:

- Word-initial `ե` → `ye`; after a vowel → `ye`; otherwise → `e`.
- Word-initial `ո` → `vo`; otherwise → `o`.
- Word-initial or post-vocalic `և` / `եւ` → `yev`; otherwise → `ev`.
- `ու` → `u`.
- A standalone `ւ` → `v`.

Examples:

- `երեխա` → `yerekha`
- `որդի` → `vordi`
- `ուսուցիչ` → `usutsich`
- `ամուսին` → `amusin`
- `առեւտուր` → `arevtur`
- `արժեւորել` → `arzhevorel`
- `Ուկրաինա` → `Ukraina`

## Deliberate simplifications

- `թ` / `տ` → `t`; `ք` / `կ` → `k`; `փ` / `պ` → `p`; `ց` / `ծ` → `ts`; `չ` / `ճ` → `ch`. The BGN/PCGN apostrophe for aspiration is omitted, matching the repository's collapsed-pair convention.
- `ռ` and `ր` both become `r`.
- `ը` and `յ` both become `y`.
- `ե` and `է` both become `e`; `ո` and `օ` both become `o`.

## Items checked by hand

- 25 entries begin with a capital letter. Their transliterations preserve the capital: `Ֆրանսիա` → `Fransia`, `Իտալիա` → `Italia`, `Հայաստան` → `Hayastan`.
- `Ուկրաինա` was initially produced as `ukraina` because the uppercase `Ու` digraph was not case-aware. It is now `Ukraina`.
- The acronym `ԱՄՆ` is transliterated `AMN`.
- The ligature `և` and the two-character spelling `եւ` are handled the same way. This affects 14 entries.

## Sources

- BGN/PCGN 1981 System, [Romanization of Armenian](https://geonames.nga.mil/geonames/GNSSearch/GNSDocs/romanization/ROMANIZATION_OF_ARMENIAN.pdf), National Geospatial-Intelligence Agency.
- Wikipedia, [Romanization of Armenian](https://en.wikipedia.org/wiki/Romanization_of_Armenian).
- Eesti Keele Instituut, [Romanization of Armenian for Geographical Names](https://www.eki.ee/wgrs/rom2_hy.htm).

## Verification

- `npm run build`
- `npm run validate`
- `npm run audit:coverage`
- `npm run audit:content`
- `npm run audit:units`
- `npm run audit:valency`
- `node scripts/audit-a1.cjs`
- All 22 test scripts, including the new `Armenian entries carry an ASCII Latin transliteration and no IPA transcription` integrity test
