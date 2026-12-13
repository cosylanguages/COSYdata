# Retired English `_canonical` staging tree (2026-12-13)

`vocabulary/_canonical/` was a staging tree excluded from validation, stats,
coverage and integrity checks. It was retired because it was stale and
unconsumed.

## What was there

- `en/A1_master.json` — a five-string header
  (`["language","level","topic","description","words"]`), not the 1,262-word
  list claimed by `RECONCILIATION_REPORT.md`.
- `en/B1_idioms_candidates.json` — 899 idiom candidates with `word`, `pos`,
  `legacy_id`, `source_file` and `definitions`; no `id` or `language`, and
  generic definitions such as `"Idiomatic expression: 'Piece of cake'"`.
- `en/RECONCILIATION_REPORT.md` and `en/TAXONOMY_MAPPING.md` — historical
  documents that reference the non-existent
  `vocabulary/_schema/vocab.schema.json` and the 1,262-word A1 list that is
  not in the tree.
- `flat-index.json` (`{}`) and `search-index.json` (`[]`) — empty placeholders.

## Candidate coverage

All 899 candidates were checked against the live English dictionary by
normalized headword:

- 895 exact matches (for example `Piece of cake` → `en:piece-of-cake:idiom`,
  `Break a leg` → `en:break-a-leg:idiom`).
- 3 variant matches:
  - `Keep something at bay` → `en:keep-at-bay:idiom`
  - `Behind the 8-ball` → `en:behind-the-eight-ball:idiom`
  - `Hobson choice` → `en:hobsons-choice:idiom`
- 1 genuine gap, now resolved: **`All roads lead to Rome`**
  (`legacy_id: en_proficiency_idioms_022`, source
  `vocabulary/en/C2/idioms.js`), added as
  `en:all-roads-lead-to-rome:proverb` (B1) on 2026-12-13.

## Action

The six staging files were deleted. The one uncovered candidate was added as
`en:all-roads-lead-to-rome:proverb` (B1) with a new monolingual definition and
example; the generic candidate text was not reused. The other 898 candidates
already exist in the live dictionary.
