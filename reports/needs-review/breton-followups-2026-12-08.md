# Breton follow-up cleanup, 2026-12-08

Follow-up to the merged Breton dictionary pass and structural cleanup.

## Scope change (2026-12-08)

The Breton B1, B2, C1 and C2 levels were removed because they are not yet part of the Breton programme. 169 entries were deleted, every removed ID is aliased to `null` in `shared/id-aliases.json`, and all generated artifacts were rebuilt. The remaining dictionary is A1 (572) and A2 (12): 584 entries.

## Resolved

- Cleared `status: needs_review` from 103 entries whose IPA was verified from English, French or Breton Wiktionary but had kept an older review flag.
- `br:strollat-1:adjective` was not a confirmed Breton word. Replaced with verified `br:sammet-1:adjective` (`sammet`, `/ˈsãmːet/`, Breton Wiktionary `{{dist|ˈsãmːet|br}}`), definition "Gant kalz labour.", example "Sammet on ar sizhun-mañ."; the old ID is aliased.
- `hizio` is now a `usage_note` on `br:hiziv:adverb` ("Variant spelling: hizio."), with the old ID still aliased.
- Added transcriptions to 8 of the 20 B2 multiword phrases from verified component IPA: `morañ ar skiant`, `deskadurezh digor`, `bevañ e surentez`, `micherioù an dazont`, `rannañ ar madoù`, `gwareziñ ar yezhoù`, `treuzdougen glan`, `amzer-labour kempouez`.
- Added the 27 missing component entries and completed the remaining 12 phrases: `amzer`, `spered`, `yezh`, `mad`, `glan`, `skiant`, `pobl`, `hin`, `lec'hel`, `kelc'hiek`, `urzhiataer`, `frankiz`, `baourentez`, `energietlezh`, `teknologiezh`, `ekonomiezh`, `reizhidigezh`, `kenstaget`, `surentez`, `deskadurezh`, `treuzdougen`, `rannañ`, `micher`, `kemm`, `urzhiataerel`, `iaouankiz`, `ingalded`.
- Corrected two phrase headwords: `reizhidigezh an havoù` → `reizhidigezh an hañvoù` and `iaouankiz ha dazed` → `iaouankiz ha dazont`, with aliases for the old IDs.
- Verified IPA for `Polonia` (`/po.lɔ.ˈnja/`), `roched` (`/ˈroʃːɛt/`), `aergelc'h` (`/ˈɛr.ɡɛlx/`), `nac'hañ` (`/ˈnɑːɣã/`) and `walc'hiñ` (`/ˈwalɣĩ/`) from French Wiktionary and cleared their `needs_review` flags. Also replaced the best-effort `ingalded` IPA with `/ĩŋˈɡal.det/`; that entry remains flagged for definition review.

## Remaining

- 88 entries carry `status: needs_review`: 80 best-effort IPA, 2 single-letter entries (`a`, `o`), and 6 new component entries (`amzer`, `glan`, `yezh`, `hin`, `micher`, `pobl`).
- A native-review checklist for all 88 entries is in `breton-native-review-2026-12-08.md`.

## Sources

- Breton Wiktionary `{{dist|…}}` for `sammet`, `amzer`, `spered`, `yezh`, `mad`, `glan`, `skiant`, `pobl`, `hin`, `kemm`, `rannañ`, `treuzdougen`, `surentez`, `deskadurezh`, `micher`, `urzhiataer`, `madoù`, `yezhoù`, `micherioù`, `pobloù`, `gopr`, `kelc'hiek` and `hañv`.
- French Wiktionary for `lec'hel`, `frankiz`, `baourentez`, `Polonia`, `roched`, `aergelc'h`, `nac'hañ`, `walc'hiñ` and `ingalded`; English and French Wiktionary for the verified IPA cleared from the stale flags.
- Best-effort IPA for the remaining 80 A1/A2 entries is listed in `breton-native-review-2026-12-08.md`; no source was found. The B1/B2/C1 entries and their sources were removed with the level scope change.
