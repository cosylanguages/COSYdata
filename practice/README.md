# practice/

Generated practice data. Do not edit these files by hand.

- `manifest.json` — the facets, languages and levels this repository publishes.
- `items/<lang>/<facet>/index.json` — the shard index for one facet.
- `items/<lang>/<facet>/<level>.json` — the items for one CEFR level.

Regenerate with `npm run build:practice` and validate with `npm run check:practice`.
The contract, including the facet registry and the item ID scheme, is in
[`docs/practice.md`](../docs/practice.md).
