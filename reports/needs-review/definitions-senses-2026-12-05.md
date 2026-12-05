# Definition and sense items needing review

## Circular definitions in low-resource languages

331 entries still have `definition-contains-word` findings. They are baselined
and are not new.

- Bashkir: 45
- Breton: 103
- Chuvash: 139
- Tatar: 44

The full list and the original definitions are in
`reports/needs-review/definitions-containing-headword-2026-12-02.md`. These need
a native speaker because a pattern rewrite would invent language.

## Remaining English form/definition mismatches

The A1-B2 mismatch set was fixed in `reports/english-pos-definition-batch-2026-12-05.md`.
The C2 descriptor set still contains noun phrases typed as adjectives:

- `en:a-stroke-of-luck:adjective`
- `en:a-twist-of-fate:adjective`
- `en:tangible-tension:adjective`
- `en:an-undercurrent-of:adjective`
- `en:a-veneer-of:adjective`
- `en:a-patina-of:adjective`
- `en:a-thin-veneer-of-civility:adjective`
- `en:the-underbelly-of:adjective`
- `en:the-soft-underbelly:adjective`
- `en:a-house-of-cards:adjective`
- `en:a-poisoned-chalice:adjective`
- `en:a-gordian-knot:adjective`
- `en:a-sisyphean-task:adjective`
- `en:a-pyrrhic-victory:adjective`
- `en:a-faustian-bargain:adjective`
- `en:an-inflection-point:adjective`
- `en:a-crucible:adjective`
- `en:a-reckoning:adjective`
- `en:a-tipping-point-long-foreseen:adjective`
- `en:ironic-detachment:adjective`

They need a coordinated C2 `form`/`id` migration with aliases.

## Other definition checks

- `br:dedennus-1:adjective` and `br:pouezus-1:adjective` share
  "Gant kalz talvoudegezh." `pouezus` means important/weighty; `dedennus`
  means interesting. A Breton reviewer should separate them.
- `it:restando-a-disposizione:phrase` and `it:resto-a-disposizione:phrase`
  share one definition. They may be duplicate formula variants and should be
  merged or given distinct usage labels.
- Generic definitions for groups of countries, directions and cities remain
  (German cardinal directions, French Nordic countries, Russian North American
  countries). They are accurate but could name the distinguishing feature.
