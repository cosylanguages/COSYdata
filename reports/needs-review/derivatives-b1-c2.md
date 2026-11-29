# Derivatives B1-C2: merge review notes

## What this pass adds

The upstream `derivatives` field (`term`, `form`, optional `meaning_shift`)
stays canonical. This pass adds:

- optional `entry` links to existing dictionary entries;
- verified forms from the earlier curated set where upstream had no term of
  that part of speech;
- families for entries that upstream left without a `derivatives` field.

Final data: 4,581 entries, 8,640 terms, 2,353 entry links.

| Language | Entries | Terms | Linked |
| --- | ---: | ---: | ---: |
| en | 3,149 | 5,701 | 1,914 |
| fr | 375 | 749 | 109 |
| it | 519 | 1,123 | 198 |
| ru | 300 | 598 | 66 |
| el | 238 | 469 | 66 |

## Merge rules

- A term is linked only when exactly one entry in the same language has the
  same surface word and form.
- A form from the curated set is added when it is linked, when upstream has no
  term of that part of speech, or when upstream has no derivatives at all.
- Unlinked forms that duplicate an upstream part of speech were skipped (317).
- Multiword derivative terms were skipped (5), and multiword headwords that
  inherited curated derivatives were cleared (18) to keep the first-pass scope
  to single words.

## Items to review

- 30 ids from the earlier branch are absent from current `main` (renamed or
  removed upstream). Their curated families were not carried over.
- Five forms were considered but not added earlier: `it:subversivo` ->
  `sovversione` (standard spelling is `sovversivo`), `fr:infrastructure` ->
  `infrastructurel` (rare), `ru:превентивный` -> `превенция` (rare noun; only
  the adverb was kept), `el:θάνατος` -> `θανατικός` (rare adjective) and
  `el:μεταιχμιακός` -> `μεταιχμιακότητα` (rare abstract noun).
- A language-lead pass over the added links and the remaining unannotated
  English entries is still recommended before treating the field as
  exam-ready.
