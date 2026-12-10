# French level/folder repair

Date: 2026-12-09
Scope: `vocabulary/fr/b1/` only.

## Problem

`reports/dictionary-coverage.md` listed 100 entries in `vocabulary/fr/b1/` whose `level` was not B1. The folder was wrong, not the CEFR label: for example `fr:tarte:noun` is A1, `fr:email:noun` is B2 (enamel), and `fr:ardeur:noun` is C1.

## Move

Every entry was moved to the existing file with the same name under its recorded level folder. No new files were created and no entry IDs changed.

| Level | Entries moved | Target files |
| --- | ---: | --- |
| A1 | 3 | `a1/general.json` |
| A2 | 24 | `a2/general.json` (12), `a2/descriptors.json` (8), `a2/actions.json` (4) |
| B2 | 52 | `b2/general.json` (31), `b2/descriptors.json` (21) |
| C1 | 19 | `c1/general.json` |
| C2 | 2 | `c2/general.json` |
| **Total** | **100** | |

Source files:

- `b1/general.json`: 67 moved
- `b1/descriptors.json`: 29 moved
- `b1/actions.json`: 4 moved

## Checks before moving

- Every target file already existed and was a JSON array.
- No target file already contained the same `word` + `form` + `sense` combination.
- No target file already contained the same ID.
- Entry order inside each source file was preserved for the entries that stayed.

All moved entries have `updated` set to 2026-12-09.

## Result

- Direct folder scan: **0 mismatches**
- `npm run audit:coverage`: `levelFolderMismatch` **100 → 0**
- Per-level French counts unchanged, because only the folder changed
- `npm run build`, `npm run validate`, all audits and all 22 test scripts pass
