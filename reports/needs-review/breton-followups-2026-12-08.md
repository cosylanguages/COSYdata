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

## Numeral and phrase IPA pass (2026-12-08)

- Added IPA to all 112 A1 numerals and the 4 A1 phrases that had no transcription.
- 80 numerals use exact IPA from Breton or French Wiktionary.
- 32 compound numerals and 4 phrases are derived from attested components and marked `status: needs_review`.
- Replaced six placeholder transcriptions with sourced IPA: `c'hwec'h` `/ˈxweːx/`, `c'hwezek` `/ˈxweːzek/`, `seitek` `/ˈsɛj.tɛk/`, `triwec'h` `/ˈtriɥːex/`, `kentañ` `/ˈkẽn.tã/`, `c'hwec'hvet` `/ˈxweɣvet/`.
- Corrected 16 stale numeral IDs and added aliases: `boul`→`mann`, `douzek`→`daouzek`, `pempzek`→`pemzek`, `daouugent`→`daou-ugent` (ten IDs), `mille`→`mil`, `sechteiz`→`seitek`, `degvet`→`dekvet` (headword corrected to `dekvet`).
- `reports/quality.json` now has 0 Breton findings; the dictionary-wide missing-transcription count fell by 110.

## Remaining

- 124 entries carry `status: needs_review`: 80 best-effort IPA, 2 single-letter entries (`a`, `o`), 6 new component entries, and 36 derived numeral/phrase transcriptions.
- A native-review checklist for all 124 entries is in `breton-native-review-2026-12-08.md`.

## Sources

- Breton Wiktionary `{{dist|…}}` for `sammet`, `amzer`, `spered`, `yezh`, `mad`, `glan`, `skiant`, `pobl`, `hin`, `kemm`, `rannañ`, `treuzdougen`, `surentez`, `deskadurezh`, `micher`, `urzhiataer`, `madoù`, `yezhoù`, `micherioù`, `pobloù`, `gopr`, `kelc'hiek` and `hañv`.
- French Wiktionary for `lec'hel`, `frankiz`, `baourentez`, `Polonia`, `roched`, `aergelc'h`, `nac'hañ`, `walc'hiñ` and `ingalded`; English and French Wiktionary for the verified IPA cleared from the stale flags.
- Numeral and phrase IPA: Breton Wiktionary (`mann`, `unan`, `daou`, `tri`, `pevar`, `pemp`, `c'hwec'h`, `seizh`, `eizh`, `nav`, `dek`, `ugent`, `tregont`, `kant`, `mil`, `bezañ`, `kaout`, `noz`, `mat`, `ezhomm`, `rankout`, `gouest`) and French Wiktionary Breton sections for the other base numerals and compound patterns.
- Best-effort IPA for the remaining 80 A1/A2 entries is listed in `breton-native-review-2026-12-08.md`; no source was found. The B1/B2/C1 entries and their sources were removed with the level scope change.
