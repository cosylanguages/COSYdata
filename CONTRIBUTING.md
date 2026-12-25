# Contributing to COSYdictionary

COSYdictionary is the canonical vocabulary and phrase dataset for the COSYlanguages
ecosystem: 14 languages, CEFR levels A1 to C2, themes, concepts, examples,
transcriptions and generated dictionary pages.

## What to contribute

- Corrections to a word, definition, example, IPA transcription, gender,
  plural form, theme or sub-theme.
- New entries that fill a real gap, with a definition, at least one natural
  example and the correct CEFR level.
- Cross-language concept links that point at an existing canonical English
  entry ID.
- Removal of empty stubs and stale generated artifacts.
- Tests and validator improvements that catch a real data defect.

Open an issue first for schema changes, ID retirements, level moves, bulk
migrations, or anything that changes a public entry ID.

## Data rules

- **No standalone beginner level.** The entry band is A1; beginner descriptors
  are part of A1. Do not add a separate beginner level, folder, schema value or
  label.
- **IDs are stable.** If an entry is reclassified, retire the old ID in
  `shared/id-aliases.json` and point references at the new ID. Do not re-add a
  retired ID.
- **Concepts are canonical English IDs.** A concept such as
  `en:move-in:phrasal_verb` must exist in `vocabulary/en/`. The validator
  resolves concepts and reports unresolved ones.
- **No duplicate entries.** Run the validator before opening a pull request.
- **Generated files are not source.** `index.json`, `flat-index.json`,
  `search-index.json`, `stats.json`, `exports/`, `reports/quality.json` and the
  generated dictionary pages are rebuilt by scripts.

## Local checks

```bash
npm ci
npm run validate
npm run audit
npm run parity
npm run test:integrity
npm run test:derivatives
npm run test:core
npm run test:emoji
npm run test:quality
npm run test:relations
npm run test:stats
npm run test:pages
npm run check:relations
npm run check:stats
```

Browser tests need Chromium once:

```bash
npx playwright install chromium
npm run test:independence
npm run test:conjugation
npm run test:dictionary
npm run test:exporter
npm run test:validator
```

## Rebuilding generated artifacts

After changing vocabulary, themes, schemas or scripts:

```bash
npm run build
npm run validate
```

Commit the regenerated artifacts with the source change. CI fails when an
index, statistics file, quality report, definition index or export is stale.

## Pull requests

1. Fork the repository and create a focused branch.
2. Keep data, schema and generated-artifact changes in the same pull request.
3. Describe the language, level and entry IDs affected.
4. Confirm the local checks above pass.
5. Do not include secrets, personal data or paid lesson content.

By contributing, you agree that your contributions are licensed under the
repository [LICENSE](LICENSE).
