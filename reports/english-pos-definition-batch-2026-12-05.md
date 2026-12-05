# English form and definition cleanup, 2026-12-05

This batch removed 19 English entries whose `form` contradicted their definition
and duplicated an existing correct-form entry, renamed 22 entries that had no
correct-form counterpart, and corrected 6 definitions. It also linked the
`moustache` / `mustache` spelling pair. The vocabulary count is now 37,664.

## Wrong-form duplicates removed

Each removed ID is an alias in `shared/id-aliases.json`.

| Removed | Kept | Definition was |
| --- | --- | --- |
| `en:social:noun` | `en:social:adjective` | adjective |
| `en:humid:noun` | `en:humid:adjective` | adjective |
| `en:allergic:noun` | `en:allergic:adjective` | adjective |
| `en:suburb:adjective` | `en:suburb:noun` | noun |
| `en:landmark:adjective` | `en:landmark:noun` | noun |
| `en:monument:adjective` | `en:monument:noun` | noun |
| `en:engaged:noun` | `en:engaged:adjective` | adjective |
| `en:national:noun` | `en:national:adjective` | adjective |
| `en:solar:noun` | `en:solar:adjective` | adjective |
| `en:difference:verb` | `en:difference:noun` | noun |
| `en:argument:verb` | `en:argument:noun` | noun |
| `en:example:verb` | `en:example:noun` | noun |
| `en:appearance:adjective` | `en:appearance:noun` | noun |
| `en:favourite:verb` | `en:favourite:adjective` | adjective |
| `en:favorite:verb` | `en:favorite:adjective` | adjective |
| `en:mustache:adjective` | `en:mustache:noun` | noun |
| `en:local:noun` | `en:local:adjective` | adjective |
| `en:fossil:adjective` | `en:fossil:noun` | noun |
| `en:paradigm-shift:verb` | `en:paradigm-shift:noun` | noun |

Two derivative self-links created by the merge were removed from
`en:national:adjective` and `en:social:adjective`.

## Form and ID corrected

| Old ID | New ID | New noun fields |
| --- | --- | --- |
| `en:salty:noun` | `en:salty:adjective` | — |
| `en:sour:noun` | `en:sour:adjective` | — |
| `en:feeling:adjective` | `en:feeling:noun` | countable, `feelings`, `a` |
| `en:mood:adjective` | `en:mood:noun` | countable, `moods`, `a` |
| `en:outskirts:adjective` | `en:outskirts:noun` | pluralia tantum |
| `en:skyline:adjective` | `en:skyline:noun` | countable, `skylines`, `a` |
| `en:density:adjective` | `en:density:noun` | countable, `densities`, `a` |
| `en:pregnant:noun` | `en:pregnant:adjective` | — |
| `en:choice:verb` | `en:choice:noun` | countable, `choices`, `a` |
| `en:solo:adjective` | `en:solo:noun` | countable, `solos`, `a` |
| `en:tattoo:adjective` | `en:tattoo:noun` | countable, `tattoos`, `a` |
| `en:moustache:adjective` | `en:moustache:noun` | countable, `moustaches`, `a` |
| `en:organizational:noun` | `en:organizational:adjective` | — |
| `en:organisational:noun` | `en:organisational:adjective` | — |
| `en:generalization:verb` | `en:generalization:noun` | countable, `generalizations`, `a` |
| `en:generalisation:verb` | `en:generalisation:noun` | countable, `generalisations`, `a` |
| `en:compatible:noun` | `en:compatible:adjective` | — |
| `en:communication-skills:adjective` | `en:communication-skills:noun` | pluralia tantum |
| `en:interpersonal-skills:adjective` | `en:interpersonal-skills:noun` | pluralia tantum |
| `en:emotional-intelligence:adjective` | `en:emotional-intelligence:noun` | uncountable |
| `en:token-gesture:adjective` | `en:token-gesture:noun` | countable, `token gestures`, `a` |
| `en:comorbidity:adjective` | `en:comorbidity:noun` | countable, `comorbidities`, `a` |

Noun-only fields were removed from the new adjectives; adjective-only and
verb-only fields were removed from the new nouns. Every renamed entry gained
`pos` matching its new form.

## Definitions corrected without changing form

- `en:human:noun`: "relating to people" -> "A person, especially as a member of the species Homo sapiens."
- `en:postgraduate:noun`: "Relating to study done after..." -> "A student who has completed a first degree and is studying for a higher one."
- `en:capitalist:adjective`: now "Supporting capitalism or based on private ownership of property and business."
- `en:blended:adjective`: now "Formed by mixing different things, especially a family with children from previous relationships."
- `en:hand-me-down:adjective`: now "Passed on from one person to another, especially clothing."
- `en:recessive:adjective`: now "Relating to a gene that only expresses a characteristic when two copies are present."

## Regional link

`en:moustache:noun` and `en:mustache:noun` are now a reciprocal UK/US spelling
pair with `variant_type: spelling`, region tags and learner notes.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`: 0 `pos`/`form` mismatches
- quality audit: 5,178 findings, 0 new
- all key test suites pass

## Remaining

The C2 descriptor set still contains noun phrases typed as adjectives, for
example `en:a-stroke-of-luck:adjective`, `en:a-house-of-cards:adjective`,
`en:a-poisoned-chalice:adjective`, `en:a-gordian-knot:adjective`,
`en:tangible-tension:adjective`, `en:ironic-detachment:adjective`. These need a
coordinated C2 `form`/`id` batch. The 331 circular definitions in Bashkir,
Breton, Chuvash and Tatar still need native review.
