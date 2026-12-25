# Security Policy: COSYdictionary

COSYdictionary is the canonical static vocabulary and phrase dataset for the
COSYlanguages ecosystem. It ships JSON data, generated indexes and static
dictionary pages. There is no backend, authentication, user account or visitor
data collection in this repository.

## Reporting a vulnerability

Please email **cosylanguages@gmail.com** or contact
[@jamesyork](https://t.me/jamesyork) on Telegram. Do not open a public issue for
a security exploit. We aim to review reports within 48 hours.

## Repository and data rules

- Never commit service-role keys, private API keys, tokens or personal data.
  Public anonymous keys are the only credentials that may appear.
- Treat every JSON file as data, not executable content. Do not add scripts,
  HTML payloads or remote code to vocabulary, phrase or taxonomy files.
- Keep the repository independent: no runtime assets may be loaded from a
  sibling repository. `npm run check:independence` enforces this.
- Generated artifacts (`index.json`, `flat-index.json`, `search-index.json`,
  `stats.json`, `exports/`, `reports/quality.json`, dictionary pages) must be
  rebuilt with `npm run build`, never hand-edited.
- Retired entry IDs belong in `shared/id-aliases.json`; do not resurrect them
  in vocabulary files.
- Report a suspected data-poisoning or supply-chain issue through the private
  channels above rather than a public issue.

## Dependency hygiene

The repository has no runtime npm dependencies. Development dependencies are
limited to `ajv`, `ajv-formats` and `playwright`. Install them with `npm ci`.
Dependabot checks GitHub Actions and npm weekly.

## Scope

This policy covers the COSYdictionary repository and the static pages generated from
it. Hosted products in the wider ecosystem have their own security policies.
