# English non-verbal duplicate cleanup, 2026-12-05

Removed **51** entries that were tagged `form: verb` but duplicated an
existing entry with the correct part of speech. Each old id is recorded in
`shared/id-aliases.json` and points to the surviving entry.

The dictionary fell from **37,878** to **37,827** entries. The validator's
`transitivity missing` count fell from 1,180 to **1,129**.

## Removed duplicates

| Old id | Surviving id |
| --- | --- |
| `en:forward:verb` | `en:forward:adverb` |
| `en:of:verb` | `en:of:preposition` |
| `en:other:verb` | `en:other:determiner` |
| `en:that:verb` | `en:that:conjunction` |
| `en:similar:verb` | `en:similar:adjective` |
| `en:sure:verb` | `en:sure:adjective` |
| `en:certain:verb` | `en:certain:adjective` |
| `en:unsure:verb` | `en:unsure:adjective` |
| `en:i:verb` | `en:i:pronoun` |
| `en:such:verb` | `en:such:determiner` |
| `en:balance:verb` | `en:balance:noun` |
| `en:gradually:verb` | `en:gradually:adverb` |
| `en:research:verb` | `en:research:noun` |
| `en:conflict:verb` | `en:conflict:noun` |
| `en:loyalty:verb` | `en:loyalty:noun` |
| `en:empathy:verb` | `en:empathy:noun` |
| `en:tolerance:verb` | `en:tolerance:noun` |
| `en:communication:verb` | `en:communication:noun` |
| `en:misunderstanding:verb` | `en:misunderstanding:noun` |
| `en:commitment:verb` | `en:commitment:noun` |
| `en:volunteer:verb` | `en:volunteer:noun` |
| `en:campaign:verb` | `en:campaign:noun` |
| `en:behind:verb` | `en:behind:preposition` |
| `en:stress:verb` | `en:stress:noun` |
| `en:cure:verb` | `en:cure:noun` |
| `en:debate:verb` | `en:debate:noun` |
| `en:vote:verb` | `en:vote:noun` |
| `en:evidence:verb` | `en:evidence:noun` |
| `en:conclusion:verb` | `en:conclusion:noun` |
| `en:whole:verb` | `en:whole:noun` |
| `en:proof:verb` | `en:proof:noun` |
| `en:general:verb` | `en:general:adjective` |
| `en:overall:verb` | `en:overall:noun` |
| `en:experiment:verb` | `en:experiment:noun` |
| `en:result:verb` | `en:result:noun` |
| `en:cause:verb` | `en:cause:noun` |
| `en:premise:verb` | `en:premise:noun` |
| `en:fallacy:verb` | `en:fallacy:noun` |
| `en:skepticism:verb` | `en:skepticism:noun` |
| `en:credibility:verb` | `en:credibility:noun` |
| `en:rationale:verb` | `en:rationale:noun` |
| `en:being:verb` | `en:be:verb` |
| `en:chose:verb` | `en:choose:verb` |
| `en:facing:verb` | `en:face-confront:verb` |
| `en:to-branch-out:verb` | `en:branch-out:verb` |
| `en:to-iron-out:verb` | `en:iron-out:verb` |
| `en:to-scale-back:verb` | `en:scale-back:verb` |
| `en:to-spell-out:verb` | `en:spell-out:verb` |
| `en:to-stem-from:verb` | `en:stem-from:verb` |
| `en:to-tone-down:verb` | `en:tone-down:verb` |
| `en:to-weigh-up:verb` | `en:weigh-up:verb` |

## Reference repairs

- Derivative links to the removed ids were dropped.
- Other references were rewritten to the surviving id.
- Self-references created by the rewrite were removed.
- `taxonomy/vocab-confusion-pairs.json` now marks `choose-vs-chose` as
  not covered.
- `npm run build:daily -- --from 2026-09-01 --months 20` re-pointed 37
  daily-calendar entries and rewrote five month files.

## Remaining

The other 56 entries from the A2, B1 and B2 needs-review files still need
a real form change or removal. They are not duplicates.
