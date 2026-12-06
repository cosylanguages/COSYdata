# English verb display cleanup — 2026-12-05

## Summary

- 66 entries changed, 0 added, 12 removed.
- English lexical verbs keep the bare infinitive in `word` and `id`. The dictionary UI adds
  `to` for `form: verb` and `form: phrasal_verb`.
- The optional `verb_form` field marks entries that must not receive `to`: `finite`,
  `modal`, `participle`, `gerund` or `imperative`.
- 43 old IDs were added to `shared/id-aliases.json`.
- `vocabulary/en/search-index.json` now carries `verb_form` so the UI can apply the rule
  without loading the full entry.

## Renamed to the bare lemma (16)

| Old ID | New ID |
| --- | --- |
| `en:to-backpedal:verb` | `en:backpedal:verb` |
| `en:to-sugarcoat:verb` | `en:sugarcoat:verb` |
| `en:to-acclimatize-to:verb` | `en:acclimatize-to:verb` |
| `en:to-chip-away-at:verb` | `en:chip-away-at:verb` |
| `en:to-culminate-in:verb` | `en:culminate-in:verb` |
| `en:to-encroach-upon:verb` | `en:encroach-upon:verb` |
| `en:to-hone-in-on:verb` | `en:hone-in-on:verb` |
| `en:to-piece-together:verb` | `en:piece-together:verb` |
| `en:to-sift-through:verb` | `en:sift-through:verb` |
| `en:to-thrash-out:verb` | `en:thrash-out:verb` |
| `en:to-broach-a-subject:verb` | `en:broach-a-subject:verb` |
| `en:to-circle-back:verb` | `en:circle-back:verb` |
| `en:to-defuse-tension:verb` | `en:defuse-tension:verb` |
| `en:to-gauge-someone-s-reaction:verb` | `en:gauge-someone-s-reaction:verb` |
| `en:to-stonewall:verb` | `en:stonewall:verb` |
| `en:to-unpack-an-issue:verb` | `en:unpack-an-issue:verb` |

Transcriptions lost the leading `/tə/` marker.

## Merged duplicates (12)

Each source entry was merged into the existing bare entry, then removed. The old source
ID points to the surviving entry.

| Removed ID | Surviving ID |
| --- | --- |
| `en:to-come-to-grips-with:verb` | `en:come-to-grips-with:verb` |
| `en:to-delve-into:verb` | `en:delve-into:verb` |
| `en:to-flesh-out:verb` | `en:flesh-out:verb` |
| `en:to-gloss-over:verb` | `en:gloss-over:verb` |
| `en:to-grapple-with:verb` | `en:grapple-with:verb` |
| `en:to-hinge-on:verb` | `en:hinge-on:verb` |
| `en:to-home-in-on:verb` | `en:home-in-on:verb` |
| `en:to-mull-over:verb` | `en:mull-over:verb` |
| `en:to-size-up:verb` | `en:size-up:verb` |
| `en:to-wade-through:verb` | `en:wade-through:verb` |
| `en:to-weigh-in-on:verb` | `en:weigh-in-on:verb` |
| `en:to-zero-in-on:verb` | `en:zero-in-on:verb` |

Levels were merged into `level` plus `levels`, examples were combined up to three,
synonyms and antonyms were unioned without conflicts, and domains were merged with
`general` first. `en:gloss-over:verb` moved from `c2/actions.json` to `c1/actions.json`
because its merged `level` is C1.

## Reclassified sentence patterns (14)

These were `form: verb`, so the UI produced `to Can I`, `to You should`, and similar.
They are now `form: phrase`, `pos: sentence`, `unit_type: formula`, with `register`.

| Old ID | New ID |
| --- | --- |
| `en:can-i:verb` | `en:can-i:phrase` |
| `en:could-you:verb` | `en:could-you:phrase` |
| `en:may-i:verb` | `en:may-i:phrase` |
| `en:would-you-mind:verb` | `en:would-you-mind:phrase` |
| `en:do-you-mind-if:verb` | `en:do-you-mind-if:phrase` |
| `en:i-d-rather-not:verb` | `en:i-d-rather-not:phrase` |
| `en:you-should:verb` | `en:you-should:phrase` |
| `en:you-shouldn-t:verb` | `en:you-shouldn-t:phrase` |
| `en:you-must:verb` | `en:you-must:phrase` |
| `en:you-mustn-t:verb` | `en:you-mustn-t:phrase` |
| `en:it-s-necessary:verb` | `en:it-s-necessary:phrase` |
| `en:it-s-not-necessary:verb` | `en:it-s-not-necessary:phrase` |
| `en:it-s-possible:verb` | `en:it-s-possible:phrase` |
| `en:it-s-impossible:verb` | `en:it-s-impossible:phrase` |

Examples were changed to contain the contracted headword where the old example used the
expanded form (`It is` → `It's`, `You should not` → `You shouldn't`).

## Gerund fix

`en:brushing-off:phrasal_verb` → `en:brush-off:phrasal_verb`, headword `brush off`,
transcription `/brʌʃ ɒf/`. The old ID is aliased.

## `verb_form` entries (23)

`modal`:

`en:can:verb`, `en:could:verb`, `en:may:verb`, `en:might:verb`, `en:must:verb`,
`en:shall:verb`, `en:should:verb`, `en:will:verb`, `en:would:verb`,
`en:had-better:verb`, `en:would-like:verb`, `en:would-rather:verb`.

`finite`:

`en:am:verb`, `en:are:verb`, `en:did:verb`, `en:does:verb`, `en:had:verb`,
`en:has:verb`, `en:is:verb`, `en:was:verb`, `en:were:verb`.

`participle`:

`en:been:verb`, `en:born:verb`.

## Verification

Run from the repository root:

```sh
npm run build
npm run build:daily -- --from 2026-09-01 --months 20
npm run validate
node scripts/audit-unit-model.cjs
npm run test:quality
npm run test:content
npm run test:units
npm run test:core
npm run test:integrity
npm run test:parity
npm run test:independence
npm run test:stats
npm run test:pages
npm run test:dictionary
npm run test:derivatives
npm run test:relations
npm run test:validator
npm run test:exporter
```

The dictionary UI test covers `to gainsay`, `to stand out`, `to excel at`, `to brush off`,
`to backpedal`, `Can I`, `can`, and `would like`.

## Related forms

Self-referential `related_forms` such as `to can`, `to is` and `to been` were removed from
the affected entries. The `would like` entry keeps its useful `I would like` form.

## Sources

No new headwords were added. The classifications follow standard English grammar:
modal auxiliaries (`can`, `could`, `may`, `might`, `must`, `shall`, `should`, `will`,
`would`), finite forms of `be`/`have`/`do`, and the modal expressions `had better`,
`would like`, `would rather`. The repository conventions are in `docs/unit-model.md` and
`schemas/vocabulary.schema.json`.
