# Italian formula dedup, 2026-12-05

`it:restando-a-disposizione:phrase` and `it:resto-a-disposizione:phrase` had
the same definition, theme, emoji and level. They are two inflected
forms of the same courtesy formula, so they were merged into
`it:resto-a-disposizione:phrase`.

## Changes

- Removed `it:restando-a-disposizione:phrase`; added the alias
  `it:restando-a-disposizione:phrase` → `it:resto-a-disposizione:phrase` in
  `shared/id-aliases.json`.
- Kept the first-person formula as the headword: "resto a disposizione".
- Added `usage_note`: "The gerund form «restando a disposizione» is common in
  formal letter closings."
- Corrected the transcription. The old `/ˈrɛsto a disponibiˈta/` transcribed
  *disponibilità*, not *disposizione*. The new transcription is
  `/ˈrɛsto a dispozitˈtsjoːne/`.
- Added `pos: sentence`, `unit_type: formula` and `register: formal` so the
  entry fits the unit model.
- Removed the stale `status: needs_review`; the variant question is resolved.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`: 0 `pos`/`form` mismatches
- quality audit: 5,178 findings, 0 new
- entries: 37,663 (one removed)
