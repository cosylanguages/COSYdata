# C2 descriptor form cleanup, 2026-12-05

The C2 descriptor file had 19 noun phrases typed as `adjective`. This batch
renamed them to `noun` or `phrase`, added `pos: noun`, and gave each noun a
`countability` value. Four B2 article-led noun phrases and two C1 nouns of the
same class were fixed in the same pass. The vocabulary count is unchanged at
37,664.

## C2 entries renamed

| Old ID | New ID | Form | Countability |
| --- | --- | --- | --- |
| `en:tangible-tension:adjective` | `en:tangible-tension:noun` | noun | uncountable |
| `en:an-undercurrent-of:adjective` | `en:an-undercurrent-of:phrase` | phrase | — |
| `en:a-veneer-of:adjective` | `en:a-veneer-of:phrase` | phrase | — |
| `en:a-patina-of:adjective` | `en:a-patina-of:phrase` | phrase | — |
| `en:a-thin-veneer-of-civility:adjective` | `en:a-thin-veneer-of-civility:noun` | noun | countable |
| `en:the-underbelly-of:adjective` | `en:the-underbelly-of:phrase` | phrase | — |
| `en:the-soft-underbelly:adjective` | `en:the-soft-underbelly:noun` | noun | countable |
| `en:a-house-of-cards:adjective` | `en:a-house-of-cards:noun` | noun | countable |
| `en:a-trojan-horse:adjective` | `en:a-trojan-horse:noun` | noun | countable |
| `en:a-poisoned-chalice:adjective` | `en:a-poisoned-chalice:noun` | noun | countable |
| `en:a-gordian-knot:adjective` | `en:a-gordian-knot:noun` | noun | countable |
| `en:a-sisyphean-task:adjective` | `en:a-sisyphean-task:noun` | noun | countable |
| `en:a-pyrrhic-victory:adjective` | `en:a-pyrrhic-victory:noun` | noun | countable |
| `en:a-faustian-bargain:adjective` | `en:a-faustian-bargain:noun` | noun | countable |
| `en:a-watershed:adjective` | `en:a-watershed:noun` | noun | countable |
| `en:an-inflection-point:adjective` | `en:an-inflection-point:noun` | noun | countable |
| `en:a-crucible:adjective` | `en:a-crucible:noun` | noun | countable |
| `en:a-reckoning:adjective` | `en:a-reckoning:noun` | noun | countable |
| `en:a-tipping-point-long-foreseen:adjective` | `en:a-tipping-point-long-foreseen:noun` | noun | countable |

The four `phrase` entries are noun phrases that need a complement introduced by
`of`; the complete noun phrases use `form: noun`, matching the existing
`a-category-error:noun` and `the-human-condition:noun` conventions.

## B2 entries fixed in the same pass

| Old ID | New ID | Form | Countability |
| --- | --- | --- | --- |
| `en:a-jack-of-all-trades:adjective` | `en:a-jack-of-all-trades:noun` | noun | countable |
| `en:a-natural:adjective` | `en:a-natural:noun` | noun | countable |
| `en:a-stroke-of-luck:adjective` | `en:a-stroke-of-luck:noun` | noun | countable |
| `en:a-twist-of-fate:adjective` | `en:a-twist-of-fate:noun` | noun | countable |

`en:a-natural` also gained a noun definition: "A person with an innate,
effortless talent or aptitude for a specific skill or activity."

## C1 follow-up

The same noun-definition check found two C1 entries typed as adjectives:

| Old ID | New ID | Form | Countability |
| --- | --- | --- | --- |
| `en:verifiability:adjective` | `en:verifiability:noun` | noun | uncountable |
| `en:ironic-detachment:adjective` | `en:ironic-detachment:noun` | noun | uncountable |

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`: 0 `pos`/`form` mismatches
- quality audit: 5,178 findings, 0 new
- article-led English `adjective` entries: 0

## Remaining

The 331 circular definitions in Bashkir, Breton, Chuvash and Tatar still need
native review. No article-led English noun phrase or C1/C2 adjective with a
noun-like definition remains.
