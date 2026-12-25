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

## Review update (2026-12-05)

The first review resolved 15 of the 32 flags:

- Wiktionary language categories confirm `hy:akh`, `hy:vay`, `hy:oh`, `ka:vai`, `tt:rakhmat`,
  `el:a` and `el:o`.
- [Tatarica](https://tatarica.org/ru/razdely/narody/tatary/tatarskij-yazyk/sovremennyj-tatarskij-literaturnyj-yazyk/mezhdometie)
  confirms `tt:ay`, `tt:akh` and `tt:uf`.
- Six pseudo-IPA flags were corrected with stress or phonetic brackets: `el:a`, `el:o`,
  `es:no`, `es:uf`, `it:si` and `ru:fu`. Three more (`hy:oh`, `ka:vai`, `tt:uf`) moved to
  phonetic brackets after their review flags were removed. `el:ei` keeps its review flag for
  the headword itself.
- Breton `siwazh` is an adverb, not an interjection; it is now `br:siwazh:adverb`, and the old
  ID is aliased.
- French `salut` and Italian `ciao` are split into greeting and farewell sense entries with
  shared `sense_group` values.

## Items still marked `needs_review` (17)

These need a native-speaker check of definition, example or IPA:

- Bashkir: `ba:ah`, `ba:ay`, `ba:uy`, `ba:hay`
- Breton: `br:o`, `br:a`, `br:aiou`
- Chuvash: `cv:akh`, `cv:ay`, `cv:ey`, `cv:fu`
- Armenian: `hy:hey`
- Georgian: `ka:oh`, `ka:akh`, `ka:hei`
- Tatar: `tt:ey`
- Greek: `el:ei`

## Sources checked

- Wiktionary entries and language categories for the 14 languages, especially
  [Bashkir interjections](https://en.wiktionary.org/wiki/Category:Bashkir_interjections),
  [Chuvash interjections](https://en.wiktionary.org/wiki/Category:Chuvash_interjections),
  [Tatar interjections](https://en.wiktionary.org/wiki/Category:Tatar_interjections),
  [Breton interjections](https://en.wiktionary.org/wiki/Category:Breton_interjections),
  [Armenian interjections](https://en.wiktionary.org/wiki/Category:Armenian_interjections),
  [Georgian interjections](https://en.wiktionary.org/wiki/Category:Georgian_interjections)
  and [Greek interjections](https://en.wiktionary.org/wiki/Category:Greek_interjections).
- Cambridge Dictionary, Oxford Learner's Dictionaries and Merriam-Webster for the
  major-language headwords, register and IPA conventions.
- [Tatarica encyclopedia, “Междометие”](https://tatarica.org/ru/razdely/narody/tatary/tatarskij-yazyk/sovremennyj-tatarskij-literaturnyj-yazyk/mezhdometie)
  for Tatar forms such as `абау`, `әбәү`, `ай`, `ах`, `эх`, `һай`, `уф`, `әһә`, `һем`, `чү`.
- [Azatliq’s Tatar interjection list](https://www.azatliq.org/a/33732792.html) for usage
  examples and register.
- [Jouitteau’s Breton grammar material / HAL paper on Breton expressives](https://hal.science/hal-03831093/document)
  for `aiou` and `siwazh`.
- Existing COSYdictionary language conventions for level, theme, ID slugs and definitions.

## Remaining work

- Native-speaker review of the 17 flagged interjections listed above.
- Expand beyond the current 4–28 entries per language. The next useful batch is hesitation,
  agreement/disagreement, disgust and sympathy interjections.
- Audit multiword greetings and politeness formulas for `pos` and `unit_type`; many are still
  plain `phrase` entries even when their definition is formula-like.
- Review the remaining single-entry interjections whose usage note covers two functions
  (`en:cheers`, `de:bitte`, `it:prego`, `en:sorry`) and split a second sense only when a
  dictionary lists it as a separate lexical sense.
