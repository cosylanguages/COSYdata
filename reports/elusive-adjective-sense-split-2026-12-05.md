# Two-sense adjective split, 2026-12-05

Split the last six multi-definition entries into one entry per sense.

| Language | First sense | Second sense |
| --- | --- | --- |
| Russian | `ru:neulovimyy:adjective` | `ru:neulovimyy-ponimanie:adjective` |
| Portuguese | `pt:elusivo:adjective` | `pt:elusivo-compreensao:adjective` |
| Italian | `it:elusivo:adjective` | `it:elusivo-comprensione:adjective` |
| French | `fr:lusif:adjective` | `fr:lusif-comprehension:adjective` |
| German | `de:elusiv:adjective` | `de:elusiv-verstandnis:adjective` |
| Spanish | `es:elusivo:adjective` | `es:elusivo-comprension:adjective` |

Each pair now shares a `sense_group`, carries `sense` and `sense_label`, and
uses `sense_index` 1 and 2. The first sense is "hard to find, catch, or
reach"; the second is "hard to understand or remember". Each entry has its
own definition and example in its own language.

## Counts

- 6 entries changed, 6 added, 0 removed.
- Dictionary: 37,824 -> 37,830 entries.
- Sense groups: 148 -> 154.
- Entries inside sense groups: 319 -> 325.
- Entries with more than one definition: 6 -> 0.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- all 14 test suites pass
