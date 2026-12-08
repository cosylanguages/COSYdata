# Breton follow-up cleanup, 2026-12-08

Follow-up to the merged Breton dictionary pass and structural cleanup.

## Resolved

- Cleared `status: needs_review` from 103 entries whose IPA was verified from English, French or Breton Wiktionary but had kept an older review flag.
- `br:strollat-1:adjective` was not a confirmed Breton word. Replaced with verified `br:sammet-1:adjective` (`sammet`, `/ˈsãmːet/`, Breton Wiktionary `{{dist|ˈsãmːet|br}}`), definition "Gant kalz labour.", example "Sammet on ar sizhun-mañ."; the old ID is aliased.
- `hizio` is now a `usage_note` on `br:hiziv:adverb` ("Variant spelling: hizio."), with the old ID still aliased.
- Added transcriptions to 8 of the 20 B2 multiword phrases, composed from verified component IPA: `morañ ar skiant`, `deskadurezh digor`, `bevañ e surentez`, `micherioù an dazont`, `rannañ ar madoù`, `gwareziñ ar yezhoù`, `treuzdougen glan`, `amzer-labour kempouez`.

## Remaining

- 150 entries carry `status: needs_review`: 136 best-effort IPA (80 A1, 4 A2, 49 B2, 3 C1), plus `br:a:interjection` and `br:o:interjection` (the IPA equals the word, so the pseudo-transcription rule requires the flag) and the 12 untranscribed phrases below.
- 12 B2 phrases still have no transcription because at least one component is not yet a dictionary entry: `kemmoù hin`, `surentez urzhiataerel`, `iaouankiz ha dazed`, `ingalded ar goproù`, `frankiz an embann`, `energietlezh padus`, `diorren lec'hel`, `stourm ouzh ar baourentez`, `ekonomiezh kelc'hiek`, `reizhidigezh an havoù`, `teknologiezh ha spered`, `kenstaget ar pobloù`.
- Missing component entries identified while composing the phrases include `amzer`, `spered`, `yezh`, `mad`, `glan`, `skiant`, `pobl`, `hav`, `lec'hel`, `hin`, `kelc'hiek`, `urzhiataer`, `frankiz`, `baourentez`, `energietlezh`, `teknologiezh`, `ekonomiezh`, `reizhidigezh`, `kenstaget`, `surentez`, `deskadurezh`, `treuzdougen`, `rannañ` and `micher`. These are a separate content-gap task.

## Sources

- Breton Wiktionary `{{dist|…}}` for `sammet`, `amzer`, `spered`, `yezh`, `mad`, `glan`, `skiant`, `pobl`, `hin`, `ouzh`, `kemm`, `rannañ`, `treuzdougen`, `surentez`, `deskadurezh`, `micher`, `urzhiataer`, `madoù`, `yezhoù`, `micherioù`, `pobloù` and `gopr`.
- French Wiktionary and English Wiktionary for the verified IPA cleared from the stale flags.
