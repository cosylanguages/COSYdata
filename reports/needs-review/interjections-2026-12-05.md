# Interjections and single-token formulas — 2026-12-05

## What changed

- Migrated **80 single-token formula entries** from `form: phrase` to `form: interjection`,
  `pos: interjection`, `unit_type: word`. Old IDs (`:phrase`) are aliased to the new
  `:interjection` IDs in `shared/id-aliases.json`.
- Converted **13 answer/greeting words** that were noun, verb, particle, adverb or pronoun
  to `form: interjection`: Georgian `გამარჯობა`, `ნახვამდის`, `მადლობა`, `გმადლობთ`;
  Tatar `исәнмесез`; German `ja`, `nein`; English `no`; French `non`; Italian `no`;
  Spanish `no`; Portuguese `não`; Armenian `ոչ`. Old IDs are aliased.
- Reclassified two multiword greetings as formulas: Georgian `დილა მშვიდობისა` and Tatar
  `хәерле иртә` are now `phrase` + `pos: interjection` + `unit_type: formula`.
- Added **105 interjections**: 72 in the first batch, 32 in the expansion, and one Tatar
  interjection sense beside the noun `рәхмәт`.
- Added `register`, `transcription`, `emoji` and `usage_note` to every interjection. The two
  pre-existing interjections (`el:geia`, `it:figurati`) were brought up to the same model.
- Current total: **200 interjections**. The per-language list is
  `reports/interjection-inventory.md`.

## What remains a separate lexical entry

Tatar `рәхмәт` keeps its noun entry ("gratitude", with plural `рәхмәтләр`) beside the new
interjection entry. `d'accordo` / `d'accord` remain `phrase` because they are contractions of
two words. The four Italian adverbial phrases (`all'inizio`, `all'improvviso`, `all'aperto`,
`all'angolo`) remain `phrase` + `pos: adverb` + `unit_type: collocation`.

## Items marked `needs_review`

Thirty-two interjections carry `status: needs_review`. The 24 smaller-language additions need
a native-speaker check of definition, example and IPA:

- Armenian: `hy:oh`, `hy:akh`, `hy:vay`, `hy:hey`
- Georgian: `ka:oh`, `ka:akh`, `ka:vai`, `ka:hei`
- Bashkir: `ba:ah`, `ba:ay`, `ba:uy`, `ba:hay`
- Breton: `br:o`, `br:a`, `br:aiou`, `br:siwazh`
- Chuvash: `cv:akh`, `cv:ay`, `cv:ey`, `cv:fu`
- Tatar: `tt:akh`, `tt:ay`, `tt:ey`, `tt:uf`, `tt:rakhmat`

Seven more carry the flag because the real IPA equals the slug, which the quality audit
treats as a pseudo-transcription: `el:a`, `el:ei`, `el:o`, `es:no`, `es:uf`, `ru:fu` and
`it:si` (the latter was already flagged before this batch).

## Sources checked

- Wiktionary entries and language categories for the 14 languages, especially
  [Bashkir interjections](https://en.wiktionary.org/wiki/Category:Bashkir_interjections),
  [Chuvash interjections](https://en.wiktionary.org/wiki/Category:Chuvash_interjections),
  [Tatar interjections](https://en.wiktionary.org/wiki/Category:Tatar_interjections) and
  [Breton interjections](https://en.wiktionary.org/wiki/Category:Breton_interjections).
- Cambridge Dictionary, Oxford Learner's Dictionaries and Merriam-Webster for the
  major-language headwords, register and IPA conventions.
- [Tatarica encyclopedia, “Междометие”](https://tatarica.org/ru/razdely/narody/tatary/tatarskij-yazyk/sovremennyj-tatarskij-literaturnyj-yazyk/mezhdometie)
  for Tatar forms such as `абау`, `әбәү`, `ай`, `ах`, `эх`, `һай`, `уф`, `әһә`, `һем`, `чү`.
- [Azatliq’s Tatar interjection list](https://www.azatliq.org/a/33732792.html) for usage
  examples and register.
- [Jouitteau’s Breton grammar material / HAL paper on Breton expressives](https://hal.science/hal-03831093/document)
  for `aiou` and `siwazh`.
- Existing COSYdata language conventions for level, theme, ID slugs and definitions.

## Remaining work

- Native-speaker review of the 32 flagged interjections, especially the 24 smaller-language
  additions and the pseudo-IPA answer words.
- Expand beyond the current 4–27 entries per language. The next useful batch is hesitation,
  agreement/disagreement, disgust and sympathy interjections.
- Audit multiword greetings and politeness formulas for `pos` and `unit_type`; many are still
  plain `phrase` entries even when their definition is formula-like.
