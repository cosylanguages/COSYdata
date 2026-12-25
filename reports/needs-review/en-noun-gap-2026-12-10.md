# Needs review: English noun gap batch (2026-12-10)

Items where a second check is worth more than a missing field. All entries pass the schema,
quality and content gates; these are confidence notes, not known errors.

## 1. Multiword IPA written manually

Wiktionary does not lemmatise these phrases as one entry, so the transcription was written by
joining the confirmed word IPA and applying the compound stress. Check against a pronouncing
dictionary before treating them as final.

- `en:mobile-phone:noun` `/ˈməʊ.baɪl fəʊn/`
- `en:cd-player:noun` `/ˌsiːˈdiː ˌpleɪ.ə/`
- `en:sports-centre:noun` `/ˈspɔːts ˌsen.tə/`
- `en:swimming-costume:noun` `/ˈswɪm.ɪŋ ˌkɒs.tjuːm/`
- `en:table-tennis:noun` `/ˈteɪ.bəl ˌten.ɪs/`
- `en:text-message:noun` `/ˈtekst ˌmes.ɪdʒ/`
- `en:web-page:noun` `/ˈweb ˌpeɪdʒ/`
- `en:washing-up:noun` `/ˌwɒʃ.ɪŋˈʌp/`
- `en:capital-letter:noun` `/ˌkæp.ɪ.təl ˈlet.ə/`
- `en:classical-music:noun` `/ˌklæs.ɪ.kəl ˈmjuː.zɪk/`
- `en:digital-camera:noun` `/ˌdɪdʒ.ɪ.təl ˈkæm.ər.ə/`
- `en:driving-licence:noun` `/ˈdraɪ.vɪŋ ˌlaɪ.səns/`
- `en:hip-hop:noun` `/ˈhɪp ˌhɒp/`
- `en:mineral-water:noun` `/ˈmɪn.ər.əl ˌwɔː.tə/`
- `en:mp3-player:noun` `/ˌem.piːˈθriː ˌpleɪ.ə/`
- `en:olive-oil:noun` `/ˈɒl.ɪv ˌɔɪl/`
- `en:sitting-room:noun` `/ˈsɪt.ɪŋ ˌruːm/`

## 2. Regional and spelling classification

The pair is stored with `region`, `variant_type`, reciprocal `regional_equivalents` and
`regional_notes`. `aeroplane`/`airplane` is treated as a spelling pair, but it is arguably lexical.
`cheque`/`check` is a spelling pair for the bank-payment sense only; `check` also has restaurant-bill
and inspection senses.

- aeroplane / airplane
- jewellery / jewelry
- yoghurt / yogurt
- mobile phone / cell phone (and the existing `mobile`)
- chilli / chili
- gramme / gram
- kilogramme / kilogram
- cheque / check (payment)
- labour / labor
- traveller / traveler
- driving licence / driver's license

## 3. Level decisions that could move

- A1 `people`, `Olympics`, `Dr`: high-frequency but semantically broad or abbreviation-like.
- A2 grammar terms (`adjective`, `adverb`, `antonym`, `comparative`, `consonant`, `plural`, `prefix`,
  `preposition`, `pronoun`, `punctuation`, `singular`, `suffix`, `superlative`, `verb`, `vowel`,
  `comma`, `capital letter`): the EVP lists them at A2, but a school curriculum may introduce them
  earlier or later.
- B1 technical nouns (`electron`, `nucleus`, `oxygen`, `diameter`, `republic`, `dynasty`, `emperor`):
  kept at B1 because the EVP lists them there, but the definitions use simple language.
- `en:cod:noun` and `en:shrimp:noun` use invariant plurals (`cod`, `shrimp`). `en:cattle:noun`,
  `en:people:noun`, `en:olympics:noun`, `en:tights:noun` and `en:pence:noun` are pluralia tantum with
  a `singular_workaround`. `en:dr:noun` is `countability: invariable`.

## 4. Definitions and examples rewritten for level fit

The first pass used some above-level wording. These were simplified after the batch:

- `apron`, `fairy`, `haircut`, `interviewer`, `lily`, `opera`, `paragraph`, `picnic`, `ribbon`,
  `rose`, `spy`, `contest`, `fight`, `hurry`, `mind`, `move`, `saw`, `worry`, `east`, `north`,
  `south`, `west`, `olympics`, `cd-player`, `jewellery`, `dinosaur`, `cheque`, `check-payment`.

No entry was left with a definition containing its own headword; the content audit reports zero
such findings.

## 5. Not added

- `mommie` (variant of `mommy`) and `tee-shirt` (variant of `T-shirt`) are spelling variants, not
  separate lemmas.
- `max` and `pro` are informal abbreviations; `pen friend` is a spacing variant of the added
  `penfriend`.
- The continuation pass added many of the multiword B1 terms listed earlier (`air force`,
  `check-in desk`, `common sense`, `first floor`, `full stop`, `chat show`, `central heating`,
  `chewing gum`, `disc jockey`, `frying pan`, `film-maker`). The remaining multiword phrases are
  tracked in the gap report rather than forced into weak entries.

## 7. Continuation pass (2026-12-10)

### 7.1 Multiword IPA written manually

These were written by joining the confirmed word IPA and applying compound stress. They are the
highest-value items for a pronouncing-dictionary check:

- `en:air-force:noun` `/ˈeə ˌfɔːs/`
- `en:central-heating:noun` `/ˌsen.trəl ˈhiː.tɪŋ/`
- `en:chat-show:noun` `/ˈtʃæt ˌʃəʊ/`
- `en:check-in-desk:noun` `/ˈtʃek.ɪn ˌdesk/`
- `en:chewing-gum:noun` `/ˈtʃuː.ɪŋ ˌɡʌm/`
- `en:common-sense:noun` `/ˌkɒm.ən ˈsens/`
- `en:disc-jockey:noun` `/ˈdɪsk ˌdʒɒk.i/`
- `en:film-maker:noun` `/ˈfɪlmˌmeɪ.kə/`
- `en:first-floor:noun` `/ˌfɜːst ˈflɔː/`
- `en:frying-pan:noun` `/ˈfraɪ.ɪŋ ˌpæn/`
- `en:full-stop:noun` `/ˌfʊl ˈstɒp/`
- `en:content-creator:noun` `/ˈkɒn.tent kriˌeɪ.tə/`
- `en:community-manager:noun` `/kəˈmjuː.nə.ti ˌmæn.ɪ.dʒə/`
- `en:electric-vehicle:noun` `/ɪˌlek.trɪk ˈviː.ə.kəl/`
- `en:charging-station:noun` `/ˈtʃɑː.dʒɪŋ ˌsteɪ.ʃən/`
- `en:qr-code:noun` `/ˌkjuːˈɑː ˌkəʊd/`
- `en:big-data:noun` `/ˌbɪɡ ˈdeɪ.tə/`

### 7.2 Level decisions for noun senses

The noun sense level follows the EVP noun row, not the existing verb/adjective level. The clearest
cases where the two differ:

- `brake` noun A2, verb B2.
- `murder` noun A2, verb B1.
- `track` noun A2, verb B2.
- `favour` and `honour` noun A2, verb B2.
- `scream`, `skate`, `fool`, `handle`, `reply`, `roll` noun A2, verb B1.
- `design`, `dig`, `fix`, `pack`, `return`, `use` noun A1/A2, verb A1/A2 or B1.

Each sense has its own level-adapted definition and example. Where a word has multiple noun senses,
the entries use separate IDs and `sense_group`/`sense_index` metadata.

### 7.3 Modern-usage levels

Modern nouns are placed at the level where a learner is likely to meet the concept, not by
frequency alone: `streamer`, `avatar`, `emoji`, `vlogger`, `content creator`, `lockdown`, `drone`,
`dashboard`, `QR code`, `smartwatch`, `audiobook`, `gamer`, `server`, `bot`, `GIF`, `follower`,
`warehouse`, `mask` and `sanitizer` at B1; `ransomware`, `cryptocurrency`, `NFT`, `metaverse`,
`meme`, `webinar`, `paywall`, `API`, `community manager`, `coworking`, `booster`, `electric vehicle`,
`charging station`, `robotics`, `analytics`, `roadmap`, `workflow`, `fintech`, `cache`, `metric`,
`beta`, `patch`, `workspace`, `wearable`, `troll`, `esports`, `big data`, `semiconductor`,
`contractor` and `variant` at B2. Acronyms keep their capitalisation (`NFT`, `API`, `GIF`, `QR code`).

### 7.4 Sense split for `period`

The existing `en:period:noun` is the time/lesson sense. The punctuation sense is a separate
`en:period-punctuation:noun` entry with `sense_group: en:period-noun`, `sense_index: 2`, linked
reciprocally to the British `en:full-stop:noun`. This avoids adding a punctuation definition to the
time entry and keeps the regional pair clean.

### 7.5 Deliberate omissions

- `bitcoin` is a proper name/brand-like currency; the generic `cryptocurrency` entry covers the
  concept.
- `unicorn` is omitted in its figurative startup sense because the primary sense is the animal.
- `cloud computing` is covered by the existing `cloud` computing sense, so no duplicate entry was
  created.
- The remaining modern compounds (vehicle charging, pandemic, fashion/sustainability) are listed in
  the gap report and left for a later batch rather than given weak definitions.

## 8. COSYtools

No verbs were added, so no conjugation registry, valency or COSYtools catalog change was needed.
Noun entries remain eligible for the existing English noun tool links; no new `related_forms` links
were created in this batch.

## 9. Third pass: B1/B2 new lemmas (2026-12-10)

### 9.1 Multiword IPA written manually

- `en:check-in-counter:noun` `/ˈtʃek.ɪn ˌkaʊn.tə/`
- `en:definite-article:noun` `/ˌdef.ɪ.nət ˈɑː.tɪ.kəl/`
- `en:extreme-sports:noun` `/ɪkˌstriːm ˈspɔːts/`
- `en:first-lady:noun` `/ˌfɜːst ˈleɪ.di/`
- `en:ground-floor:noun` `/ˌɡraʊnd ˈflɔː/`
- `en:heart-attack:noun` `/ˈhɑːt əˌtæk/`
- `en:ice-hockey:noun` `/ˈaɪs ˌhɒk.i/`
- `en:indefinite-article:noun` `/ˌɪn.def.ɪ.nət ˈɑː.tɪ.kəl/`
- `en:carbon-dioxide:noun` `/ˌkɑː.bən daɪˈɒk.saɪd/`
- `en:carbon-monoxide:noun` `/ˌkɑː.bən məˈnɒk.saɪd/`

### 9.2 Level and usage decisions

- `dude` is marked `general, spoken`; it is informal and may be regional.
- `graphics` and `extreme sports` are `pluralia_tantum` with a `singular_workaround`.
- `captive` uses the new ID `en:captive-prisoner:noun` because `en:captive:noun` is a retired ID
  pointing to `en:captive-breeding:noun`. The entry carries `sense: prisoner`.
- `HIV`, `CD-ROM` and `Englishman` keep their conventional capitalisation.
- `heart attack`, `HIV`, `chemotherapy` and `carbon monoxide` are health/science terms with neutral,
  factual definitions.

### 9.3 Deliberate omissions

- Spelling variants already represented by another entry were not duplicated: `acknowledgment` /
  `acknowledgement`, `advisor` / `adviser`, `connexion` / `connection`, `encyclopaedia` /
  `encyclopedia`, `gaol` / `jail`, `judgement` / `judgment`, `organisation` / `organization`.
- `eco` was left out because it is an informal prefix/abbreviation rather than a stable countable noun;
  the B1 slot was filled with `grouping` instead.
- `suicide`, `racist`, `slaughter` and similar sensitive or derogatory items were left out of this
  batch rather than given weak or insensitive definitions.
- No verbs were added, so no COSYtools conjugation or valency data was required.

## 10. Fourth pass: B1/B2 new lemmas (2026-12-10)

### 10.1 Multiword IPA written manually

- `en:message-board:noun` `/ˈmes.ɪdʒ ˌbɔːd/`
- `en:mixing-bowl:noun` `/ˈmɪk.sɪŋ ˌbəʊl/`
- `en:modal-verb:noun` `/ˈməʊ.dəl ˌvɜːb/`
- `en:phrasal-verb:noun` `/ˌfreɪ.zəl ˈvɜːb/`
- `en:pocket-money:noun` `/ˈpɒk.ɪt ˌmʌn.i/`
- `en:public-transport:noun` `/ˌpʌb.lɪk ˈtræn.spɔːt/`
- `en:question-mark:noun` `/ˈkwes.tʃən ˌmɑːk/`

### 10.2 Level and usage decisions

- `refreshments` is `pluralia_tantum` with the workaround `a refreshment`.
- `deer` has an invariable plural (`deer`).
- `DNA` keeps its capitalisation; the ID is lowercase (`en:dna:noun`).
- `doc` is marked `general, spoken`; it is an informal shortening of `doctor`.
- `mixing bowl` and `public transport` are treated as single compound headwords.

### 10.3 Deliberate omissions

- Spelling variants already represented by another entry were not duplicated: `acknowledgment` /
  `acknowledgement`, `advisor` / `adviser`, `connexion` / `connection`, `encyclopaedia` /
  `encyclopedia`, `enquiry` / `inquiry`, `gaol` / `jail`, `judgement` / `judgment`,
  `organisation` / `organization`.
- Sensitive or derogatory items (`suicide`, `racist`, `slaughter`, `massacre`, `holocaust`,
  `gook`, `cripple`) were left out rather than given weak or insensitive definitions.
- No verbs were added, so no COSYtools conjugation or valency data was required.

## 11. Fifth pass: B1 clean-up and B2 lemmas (2026-12-10)

### 11.1 Multiword IPA written manually

- `en:disk-jockey:noun` `/ˈdɪsk ˌdʒɒk.i/`
- `en:science-fiction:noun` `/ˌsaɪ.əns ˈfɪk.ʃən/`
- `en:social-networking:noun` `/ˌsəʊ.ʃəl ˈnet.wɜː.kɪŋ/`
- `en:vice-president:noun` `/ˌvaɪs ˈprez.ɪ.dənt/`
- `en:video-clip:noun` `/ˈvɪd.i.əʊ ˌklɪp/`

### 11.2 Level and usage decisions

- `underpants` and `earnings` are `pluralia_tantum`; `earnings` uses the workaround `an earning`.
- `DJ` and `disk jockey` are separate headwords; `modal` is separate from the earlier `modal verb`.
- `vice president`, `video clip` and `science fiction` keep their multiword form.
- `slavery`, `terror` and `sheriff` use neutral, factual definitions.

### 11.3 Remaining B1 new lemmas

The remaining 15 B1 new lemmas are deliberately left for a later decision:

- spelling variants already represented by another entry: `acknowledgment` / `acknowledgement`,
  `advisor` / `adviser`, `connexion` / `connection`, `encyclopaedia` / `encyclopedia`,
  `enquiry` / `inquiry`, `gaol` / `jail`, `judgement` / `judgment`,
  `organisation` / `organization`;
- `aborigine` (ethnic term needing careful capitalisation and usage guidance);
- `eco` (informal prefix/abbreviation rather than a stable countable noun);
- `Mediterranean` (proper geographic name);
- `ness` (rare headland sense);
- `suicide` and `terrorist` (sensitive terms requiring careful definitions).

No verbs were added, so no COSYtools conjugation or valency data was required.

## 12. Sixth pass: B1 noun senses (2026-12-10)

### 12.1 Retired IDs and new semantic IDs

Three unsuffixed noun IDs are retired aliases, so the new noun senses use semantic IDs:

- `en:lie-falsehood:noun` (`sense: falsehood`)
- `en:reserve-supply:noun` (`sense: supply`)
- `en:whisper-quiet-voice:noun` (`sense: quiet-voice`)

The retired aliases stay in place and still point to the existing verb entries.

### 12.2 Polysemy decisions

Where a word has several noun senses, this pass added the most common B1 sense only:

- `setting` = the place and time of a story, not a control setting;
- `score` = the number of points in a game, not written music;
- `slip` = a small mistake, not a piece of paper;
- `tick` = a correct mark, not the insect;
- `single` = an unmarried person, not a record;
- `take` = one filmed recording, not an opinion;
- `while` = a period of time, not the conjunction.

Other senses can be added later as separate entries if the EVP list or learner demand requires them.

### 12.3 Level and usage notes

- `nonsense`, `praise`, `print`, `reach`, `refuse`, `steam`, `sweat`, `upstairs`, `wax` and `worst`
  are uncountable in the senses added here.
- `compound`, `orbit`, `poison`, `scan` and `steam` are marked `general, exam`.
- `general`, `representative` and `take` are marked `general, professional`.
- No verbs were added, so no COSYtools conjugation or valency data was required.

## 13. Seventh pass: B2 new lemmas (2026-12-10)

### 13.1 Multiword IPA written manually

- `en:exclamation-mark:noun` `/ˌek.skləˈmeɪ.ʃən ˌmɑːk/`
- `en:fire-brigade:noun` `/ˈfaɪə brɪˌɡeɪd/`
- `en:first-language:noun` `/ˌfɜːst ˈlæŋ.ɡwɪdʒ/`
- `en:first-person:noun` `/ˌfɜːst ˈpɜː.sən/`
- `en:hard-drive:noun` `/ˌhɑːd ˈdraɪv/`

### 13.2 Level and usage decisions

- `elite` is treated as an uncountable collective noun.
- `gum`, `hunting`, `identification`, `impressionism`, `imprisonment`, `influenza`, `judo`,
  `kerosene`, `lighting`, `linen` and `malaria` are uncountable in the senses added.
- `fire brigade`, `exclamation mark`, `first language`, `first person` and `hard drive` keep their
  multiword form.
- `germ` is the everyday “microbe” sense, not the botanical seed sense.
- `exile` is the person, not the state of being exiled.

### 13.3 Sources checked

- English Vocabulary Profile / Oxford 3000–5000 B2 noun rows.
- Wiktionary English entries for IPA and spelling.
- Existing COSYdictionary themes and sub-themes for classification.

No verbs were added, so no COSYtools conjugation or valency data was required.

## 14. Eighth pass: further B2 lemmas (2026-12-10)

### 14.1 Multiword IPA written manually

- `en:martial-art:noun` `/ˌmɑː.ʃəl ˈɑːt/`
- `en:polar-bear:noun` `/ˈpəʊ.lə ˌbeə/`
- `en:prime-minister:noun` `/ˌpraɪm ˈmɪn.ɪ.stə/`

### 14.2 Irregular plurals and countability

- `nerves` is `pluralia_tantum` with the workaround `a nerve`.
- `means` has the invariable plural `means`.
- `ox` has the plural `oxen`.
- `bourbon`, `mint`, `mortar`, `mutton`, `ozone`, `paperwork`, `penicillin`, `pneumonia` and
  `piracy` are uncountable in the senses added.

### 14.3 Level and usage decisions

- `compress` is the medical cloth sense, not the verb.
- `corona` is the solar-atmosphere sense.
- `mint` is the herb/flavouring sense, not the coin factory.
- `mill` is the grain-building sense.
- `pad` is the soft-material sense.
- `polar bear` uses a definition that avoids repeating either headword token.

### 14.4 Sources checked

- English Vocabulary Profile / Oxford 3000–5000 B2 noun rows.
- Wiktionary English entries for IPA and spelling.
- Existing COSYdictionary themes and sub-themes for classification.

No verbs were added, so no COSYtools conjugation or valency data was required.

## 15. Ninth and tenth passes: B2 completion (2026-12-10)

### 15.1 Multiword IPA written manually

- `en:inverted-commas:noun` `/ɪnˌvɜː.tɪd ˈkɒm.əz/`
- `en:last-minute:noun` `/ˌlɑːst ˈmɪn.ɪt/`
- `en:real-estate:noun` `/ˌrɪəl ɪˈsteɪt/`
- `en:getaway:noun` `/ˈɡet.ə.weɪ/`
- `en:giveaway:noun` `/ˈɡɪv.ə.weɪ/`

### 15.2 Irregular plurals and countability

- `guts` is `pluralia_tantum` with the workaround `a gut`.
- `inverted commas` is `pluralia_tantum` with the workaround `an inverted comma`.
- `remains` is `pluralia_tantum` with the workaround `a remnant`.
- `means` has the invariable plural `means`; `ox` has `oxen`; `madame` has `mesdames`.

### 15.3 B2 noun senses

- 89 noun senses were added for words that already had another part of speech.
- `getaway` and `giveaway` are the only new lemmas in the tenth pass.
- `narrator` was corrected from `en:narrator:adverb` to `en:narrator:noun`; the old ID is in
  `shared/id-aliases.json`.
- `exaggerate` remains a source false positive: the EVP export tags it as a noun, but it is a verb.

### 15.4 Sources checked

- English Vocabulary Profile / Oxford 3000–5000 B2 noun rows.
- Wiktionary English entries for IPA and spelling.
- Existing COSYdictionary themes and sub-themes for classification.

No verbs were added, so no COSYtools conjugation or valency data was required.

## 16. Eleventh and twelfth passes: C1 (2026-12-10)

### 16.1 Irregular plurals and countability

- `overalls`, `grounds`, `premises` and `antics` are `pluralia_tantum` with singular workarounds.
- `goose` has the plural `geese`.
- `ecstasy`, `respite`, `purity`, `continuity`, `shambles`, `simplicity`, `cleverness`,
  `persecution`, `closeness`, `deceit`, `confinement`, `professionalism`, `plausibility`,
  `toughness`, `amplification`, `domination`, `gusto`, `salvation`, `verve`, `outset`, `detritus`
  and `detriment` are uncountable in the senses added.

### 16.2 C1 noun senses and corrections

- 53 noun senses were added for words that already had another part of speech.
- `tact`, `flashback`, `climax` and `gig` were corrected from mislabelled parts of speech to nouns;
  their old IDs are in `shared/id-aliases.json`.
- `quirky` remains a source false positive: the EVP export tags it as a noun, but it is an adjective.

### 16.3 Sources checked

- English Vocabulary Profile / Oxford 3000–5000 C1 noun rows.
- Wiktionary English entries for IPA and spelling.
- Existing COSYdictionary themes and sub-themes for classification.

No verbs were added, so no COSYtools conjugation or valency data was required.

## 17. Thirteenth pass: C2 (2026-12-10)

### 17.1 Irregular plurals and countability

- `sheaf` has the plural `sheaves`; `chrysalis` has `chrysalises`.
- `paralysis`, `resin`, `tedium`, `timidity`, `concurrence`, `belligerence`, `zoology`, `plumage`,
  `ferocity`, `stratosphere`, `glitz`, `athleticism`, `acreage`, `forfeiture`, `utilization`,
  `portraiture`, `articulation`, `voracity`, `domesticity`, `proliferation`, `midwifery`,
  `malleability`, `ore`, `habitation`, `modernism`, `dispersal`, `notoriety`, `posturing`,
  `treachery`, `eminence`, `drudgery`, `profitability`, `combustion`, `recuperation` are
  uncountable in the senses added.

### 17.2 Sources checked

- English Vocabulary Profile / Oxford 3000–5000 C2 noun rows.
- Wiktionary English entries for IPA and spelling.
- Existing COSYdictionary themes and sub-themes for classification.

No verbs were added, so no COSYtools conjugation or valency data was required.

## 18. Fourteenth pass: C2 noun senses (2026-12-10)

- 31 C2 noun senses were added for words that already had another part of speech.
- `hindsight` was corrected from `en:hindsight:adverb` to `en:hindsight:noun`; the old ID is in
  `shared/id-aliases.json`.
- `maneuver` and `manoeuvre` were both added because the EVP export lists both spellings.
- C2 now has no remaining noun-sense gap.

No verbs were added, so no COSYtools conjugation or valency data was required.

## 19. Fifteenth pass: A1/A2 noun senses (2026-12-10)

- Added `underline` (line under a word) at B1, `wake` (funeral gathering) and `short` (small
  strong drink) at B2, `dig` (archaeology site) and `weep` (period of crying) at C1, and `bye`
  (sports advance) and `fry` (young fish, pluralia tantum) at C2. These were placed by real usage
  rather than by the EVP row level.
- After this pass the only remaining noun-sense rows are `exaggerate` (a verb) and `quirky`
  (an adjective), both EVP source false positives.

No verbs were added, so no COSYtools conjugation or valency data was required.
