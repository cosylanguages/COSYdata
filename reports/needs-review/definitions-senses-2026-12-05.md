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

## English form/definition mismatches

A heuristic pass found English entries whose `form` does not match the
definition. These are not part of the current batch because changing `form`
also changes the ID and needs a coordinated migration with aliases.

Examples:

- `en:salty:noun`, `en:sour:noun` — definitions are adjectives
- `en:feeling:adjective`, `en:mood:adjective` — definitions are nouns
- `en:suburb:adjective`, `en:outskirts:adjective`, `en:skyline:adjective`,
  `en:landmark:adjective`, `en:monument:adjective`, `en:density:adjective` —
  definitions are nouns
- `en:difference:verb`, `en:argument:verb`, `en:example:verb`,
  `en:choice:verb` — definitions are nouns
- `en:favourite:verb`, `en:favorite:verb` — definitions are adjectives
- `en:moustache:adjective`, `en:mustache:adjective` — definitions are nouns
- `en:organizational:noun`, `en:organisational:noun` — definitions are adjectives
- `en:generalization:verb`, `en:generalisation:verb` — definitions are nouns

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
