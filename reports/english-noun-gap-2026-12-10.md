# English noun coverage against the CEFR word lists (2026-12-10)

## Scope

Close the English **noun** gap against the English Vocabulary Profile (EVP) / Oxford 3000–5000
noun rows, starting with A1 and A2 and extending into B1. The batch adds dictionary entries only;
no verbs were added, so no COSYtools conjugation data was required.

## Method

1. Read the EVP export at `/tmp/evp_words.csv` (9,984 rows; `word,type,CEFR`) and kept rows with
   `type = noun` (4,955 unique noun rows).
2. Normalised both sides (lowercase, strip punctuation and spaces) and compared the EVP lemma with
   every English `word` and with every English `form: noun` entry across A1–C2.
3. Separated real new lemmas from noun senses of existing words, regional/spelling variants,
   multiword phrases and false positives (for example `bottom` was already stored as an adverb,
   `check` already had a restaurant-bill noun sense).
4. Wrote each entry with the repository schema and conventions: `id` `<lang>:<slug>:noun`, real IPA,
   a monolingual definition that does not contain the headword, an example that does, a valid
   theme/sub-theme, `countability`, `article`/`plural_form` for countable nouns, `no_emoji` or an
   emoji, `no_antonym` or antonyms, and `updated: 2026-12-10`.
5. Adapted definitions and examples to the level: shorter clauses and concrete vocabulary at A1,
   everyday abstract and grammar vocabulary at A2, more technical and derivative vocabulary at B1.
6. Rebuilt indexes, search index, themes index, relations, definition index, daily calendars, stats,
   quality report, exports, practice items, emoji map and the 14 PWA shells.

## Sources

- English Vocabulary Profile (EVP), the CEFR word list published by English Profile / Cambridge
  University Press: <https://www.englishprofile.org/english-vocabulary-profile>. The export used here
  is the merged EVP/Oxford 3000–5000 list already used for the English verb batch.
- Wiktionary and the `dictionaryapi.dev` English API for IPA. Manual IPA was written for multiword
  phrases that Wiktionary does not lemmatise as a single entry; those are listed in
  `reports/needs-review/en-noun-gap-2026-12-10.md`.
- Repository sources of truth: `schemas/vocabulary.schema.json`, `schemas/themes.json`,
  `shared/regional-forms.json`, `shared/metadata-aliases.json`, and `docs/a1-policy.md`.

## Result

English entries: **15,043 → 15,290 (+247)**.

| Level | Entries before | Entries after | Added |
| --- | ---: | ---: | ---: |
| A1 | 1,789 | 1,828 | +39 |
| A2 | 3,135 | 3,232 | +97 |
| B1 | 3,496 | 3,607 | +111 |
| B2 | 3,289 | 3,289 | 0 |
| C1 | 2,210 | 2,210 | 0 |
| C2 | 1,124 | 1,124 | 0 |

English noun entries: **7,370** after the batch. The earlier scan reported 7,092; the difference
includes 31 nested `housing/` entries that the earlier scan did not walk, plus the 247 additions.

The batch is 247 noun entries: 217 new lemmas, 17 new noun senses of existing words, and 13
regional/spelling variant entries. The main groups are:

- **A1 everyday concrete nouns:** `apron`, `cop`, `fairy`, `haircut`, `interviewer`, `lily`, `opera`,
  `paragraph`, `people`, `picnic`, `ribbon`, `rose`, `spy`, `Olympics`, `mobile phone`, `CD player`,
  `Dr`, `aeroplane`, `jewellery`, `yoghurt`, `smith`, `smoking`.
- **A1 noun senses of existing words:** `contest`, `excuse`, `fight`, `hurry`, `mind`, `move`, `saw`,
  `sum`, `try`, `worry`, `bottom`, `gold`, `silver`, `east`, `north`, `south`, `west`.
- **A2 grammar and everyday abstract nouns:** `adjective`, `adverb`, `antonym`, `comparative`,
  `consonant`, `plural`, `prefix`, `preposition`, `pronoun`, `punctuation`, `singular`, `suffix`,
  `superlative`, `verb`, `vowel`, `comma`, `capital letter`, `being`, `certainty`, `sake`.
- **A2 concrete and regional nouns:** `agent`, `barber`, `belly`, `bra`, `cassette`, `champagne`,
  `chilli`/`chili`, `clown`, `composer`, `curry`, `dinosaur`, `disco`, `escalator`, `flea`,
  `footballer`, `gramme`, `headphone`, `headteacher`, `hunter`, `junk`, `killer`, `kit`, `kilogramme`,
  `laziness`, `learner`, `leisure`, `lunchtime`, `maker`, `oak`, `omelette`, `pal`, `pence`,
  `penfriend`, `perfume`, `pilgrim`, `policewoman`, `racket`, `robin`, `schoolchild`, `schoolwork`,
  `shore`, `skateboarding`, `skating`, `slave`, `spaceship`, `spaghetti`, `sports centre`,
  `sunflower`, `sunlight`, `superstar`, `supper`, `sweetheart`, `swimming costume`, `symphony`,
  `table tennis`, `tablespoon`, `text message`, `thunderstorm`, `tights`, `treasure`, `washing-up`,
  `web page`, `wisdom`, `writing`, `cheque`, `labour`, `traveller`, `driving licence`,
  `digital camera`, `climbing`, `classical music`, `hip hop`, `mineral water`,
  `MP3 player`, `olive oil`, `PC`, `sitting room`.
- **B1 nouns and derivatives:** `academy`, `accessory`, `accuracy`, `airline`, `animation`,
  `applause`, `arithmetic`, `aspirin`, `barrel`, `beast`, `beaver`, `biography`, `bishop`, `blog`,
  `blogger`, `boxing`, `bracelet`, `brass`, `bronze`, `bull`, `carriage`, `cashpoint`, `cattle`,
  `charm`, `circus`, `climber`, `cod`, `collar`, `creator`, `crow`, `daisy`, `dealer`, `diameter`,
  `diver`, `diving`, `dynasty`, `electron`, `emperor`, `encyclopedia`, `era`, `examiner`, `farming`,
  `forehead`, `fortnight`, `fragment`, `frequency`, `giraffe`, `goalkeeper`, `gorilla`, `gown`,
  `guitarist`, `gymnastics`, `hairdryer`, `handkerchief`, `handshake`, `herd`, `hut`, `jazz`,
  `kitten`, `lamb`, `liar`, `loaf`, `logo`, `lottery`, `loudspeaker`, `magician`, `maple`, `marble`,
  `merchant`, `miracle`, `monk`, `moss`, `mule`, `nucleus`, `oxygen`, `parachute`, `parrot`, `poet`,
  `popcorn`, `pottery`, `publisher`, `puppy`, `questionnaire`, `raspberry`, `recording`, `republic`,
  `salesman`, `saucer`, `scholar`, `seaweed`, `shrimp`, `snowboard`, `sphere`, `submarine`, `sword`,
  `teaching`, `trumpet`, `wagon`, `webcam`, `wristwatch`.

## Regional and spelling variants

Each pair carries `region`, `variant_type`, reciprocal `regional_equivalents` and `regional_notes`
on the other variety. Existing entries were patched rather than duplicated.

| UK | US |
| --- | --- |
| aeroplane | airplane |
| jewellery | jewelry |
| yoghurt | yogurt |
| mobile phone | cell phone |
| chilli | chili |
| gramme | gram |
| kilogramme | kilogram |
| cheque | check (payment sense) |
| labour | labor |
| traveller | traveler |
| driving licence | driver's license |

`mobile phone` also links to the existing `mobile` entry. `check` already had two noun senses, so
the payment sense uses `sense_group: en:check`, `sense_index: 3`.

## Continuation: noun senses, B1–C2 and modern usage

A second pass on the same day added **271 more entries**. The key change is that the audit now
counts noun senses of words already stored as verbs or adjectives, not only new lemmas.

| Level | Entries before | Entries after | Added |
| --- | ---: | ---: | ---: |
| A1 | 1,828 | 1,857 | +29 |
| A2 | 3,232 | 3,275 | +43 |
| B1 | 3,607 | 3,701 | +94 |
| B2 | 3,289 | 3,374 | +85 |
| C1 | 2,210 | 2,220 | +10 |
| C2 | 1,124 | 1,134 | +10 |

English entries: **15,290 → 15,561 (+271)**. English noun entries: **7,370 → 7,641**.

The continuation is made up of:

- **72 A1/A2 noun senses** of words already stored as verbs or adjectives: colour nouns (`black`,
  `blue`, `brown`, `green`, `grey`/`gray`, `pink`, `purple`, `red`, `white`, `yellow`), everyday
  nouns (`catch`, `climb`, `cry`, `design`, `ghost`, `hold`, `shake`, `spell`, `stand`, `throw`,
  `wash`, `act`, `bite`, `blow`, `brake`, `burn`, `cross`, `dust`, `fix`, `force`, `front`,
  `handle`, `hike`, `knock`, `lead`, `mention`, `pack`, `patient`, `reply`, `return`, `roll`,
  `scream`, `shout`, `skate`, `ski`, `track`, `use`) and the punctuation sense `period` beside
  the existing `full stop`.
- **94 B1 entries**: 50 new lemmas (`adviser`, `air force`, `barman`, `bedside`, `blessing`,
  `boom`, `brainstorming`, `buddy`, `caller`, `capsule`, `caution`, `central heating`, `chat show`,
  `check-in desk`, `chewing gum`, `civilisation`, `columnist`, `comedian`, `common sense`,
  `consideration`, `consumption`, `debris`, `deed`, `defender`, `dialog`, `disc jockey`,
  `disturbance`, `economics`, `enjoyment`, `enthusiast`, `environmentalist`, `establishment`,
  `excellence`, `excess`, `exploration`, `eyesight`, `farmland`, `feast`, `film-maker`, `finding`,
  `firework`, `first floor`, `fondness`, `friendliness`, `fright`, `frying pan`, `full stop`,
  `garment`, `genetics`), 25 noun senses (`ache`, `bang`, `bark`, `blame`, `bond`, `bother`, `bow`,
  `capture`, `chase`, `click`, `collapse`, `count`, `crush`, `edge`, `encounter`, `filter`, `flow`,
  `gain`, `gossip`, `guess`, `hate`, `hit`, `hunt`, `limit`, `measure`) and 19 modern nouns
  (`streamer`, `avatar`, `emoji`, `vlogger`, `content creator`, `lockdown`, `drone`, `dashboard`,
  `QR code`, `smartwatch`, `audiobook`, `gamer`, `server`, `bot`, `GIF`, `follower`, `warehouse`,
  `mask`, `sanitizer`).
- **85 B2 entries**: 30 new lemmas (`accusation`, `addict`, `ambassador`, `arena`, `artery`,
  `assembly`, `assurance`, `audition`, `axis`, `backyard`, `badge`, `ballet`, `ballot`, `banker`,
  `barn`, `belongings`, `blindness`, `bloodstream`, `booklet`, `booth`, `broadcaster`, `broadband`,
  `burglary`, `capability`, `caravan`, `carnival`, `catastrophe`, `cemetery`, `chunk`, `collector`),
  25 noun senses (`advance`, `anchor`, `beam`, `beat`, `bend`, `blast`, `blend`, `bolt`, `boost`,
  `bounce`, `breed`, `buzz`, `caption`, `classic`, `concrete`, `counter`, `dash`, `delegate`,
  `discharge`, `download`, `ease`, `edit`, `embrace`, `exhaust`, `export`) and 30 modern nouns
  (`ransomware`, `cryptocurrency`, `NFT`, `metaverse`, `meme`, `webinar`, `paywall`, `API`,
  `community manager`, `coworking`, `booster`, `electric vehicle`, `charging station`, `robotics`,
  `analytics`, `roadmap`, `workflow`, `fintech`, `cache`, `metric`, `beta`, `patch`, `workspace`,
  `wearable`, `troll`, `esports`, `big data`, `semiconductor`, `contractor`, `variant`).
  `cloud computing` is covered by the existing `cloud` computing sense, so no duplicate was added.
- **10 C1 and 10 C2 nouns**: `allegation`, `recollection`, `tomb`, `exterior`, `cloak`, `corps`,
  `juvenile`, `quirk`, `oddity`, `vegetation`; `attainment`, `barometer`, `haven`, `outpatient`,
  `punctuality`, `retrospect`, `locomotive`, `antidote`, `philanthropy`, `philanthropist`.

Every definition and example was written at the entry's own level. A1/A2 senses use short clauses
and concrete vocabulary; B1 senses use everyday abstract and work vocabulary; B2 senses use more
technical and evaluative vocabulary; C1/C2 definitions use the more formal register of those levels.
Where a word has more than one noun sense, the senses use separate entries and `sense_group` /
`sense_index` metadata (for example `period` time sense and `period` punctuation sense).

## Third pass: B1 and B2 new lemmas

A third pass added **100 new lemmas**: 50 at B1 and 50 at B2. These are words that had no English
entry at any part of speech, not noun senses of existing words.

| Level | Entries before | Entries after | Added |
| --- | ---: | ---: | ---: |
| A1 | 1,857 | 1,857 | 0 |
| A2 | 3,275 | 3,275 | 0 |
| B1 | 3,701 | 3,751 | +50 |
| B2 | 3,374 | 3,424 | +50 |
| C1 | 2,220 | 2,220 | 0 |
| C2 | 1,134 | 1,134 | 0 |

English entries: **15,561 → 15,661 (+100)**. English nouns: **7,641 → 7,741**.

The B1 batch covers everyday concrete and abstract nouns: `addressee`, `aerobics`, `biochemistry`,
`brotherhood`, `CD-ROM`, `chariot`, `check-in counter`, `chuckle`, `coffin`, `definite article`,
`doze`, `dude`, `eagerness`, `earache`, `Englishman`, `eternity`, `extreme sports`,
`filling`, `first lady`, `freshman`, `fuss`, `geology`, `giggle`, `glimpse`, `goddess`, `golfer`,
`graphics`, `ground floor`, `grouping`, `handball`, `hardship`, `heart attack`, `HIV`, `humour`, `ice hockey`,
`idol`, `indefinite article`, `infinitive`, `inhabitant`, `innovator`, `inscription`,
`intermission`, `interviewee`, `invasion`, `isle`, `ivory`, `jade`, `killing`, `latecomer` and
`likeness`.

The B2 batch covers more technical, social and academic nouns: `absentee`, `advancement`, `advent`,
`agony`, `aircrew`, `altar`, `amazement`, `ammonia`, `amplifier`, `anguish`, `arch`,
`archaeologist`, `aristocracy`, `armful`, `astonishment`, `attractiveness`, `ballad`, `barbershop`,
`barley`, `battlefield`, `bearing`, `benevolence`, `bewilderment`, `bidding`, `birthplace`,
`bomber`, `botany`, `boxer`, `bracket`, `bravery`, `brewery`, `bud`, `bumper`, `bun`, `burial`,
`captive` (prisoner sense), `carbon dioxide`, `carbon monoxide`, `cardigan`, `catering`, `cellist`,
`cello`, `centigrade`, `chancellor`, `cheerfulness`, `chemotherapy`, `circuitry`, `clam`,
`classification` and `coaching`.

Every definition and example was written at its level. B1 entries use short, concrete clauses;
B2 entries use the more formal and technical register of that level. `captive` uses a separate
`en:captive-prisoner:noun` entry because the old `en:captive:noun` ID is retired.

## Fourth pass: B1 and B2 new lemmas

A fourth pass added another **100 new lemmas**: 50 at B1 and 50 at B2.

| Level | Entries before | Entries after | Added |
| --- | ---: | ---: | ---: |
| A1 | 1,857 | 1,857 | 0 |
| A2 | 3,275 | 3,275 | 0 |
| B1 | 3,751 | 3,801 | +50 |
| B2 | 3,424 | 3,474 | +50 |
| C1 | 2,220 | 2,220 | 0 |
| C2 | 1,134 | 1,134 | 0 |

English entries: **15,661 → 15,761 (+100)**. English nouns: **7,741 → 7,841**.

The B1 batch covers: `daze`, `doc`, `glide`, `hatch`, `log`, `mankind`, `mathematician`,
`message board`, `mischief`, `misery`, `mission`, `mixing bowl`, `modal verb`, `modem`, `moisture`,
`motherland`, `motive`, `motto`, `mountaintop`, `nationalist`, `nectar`, `nervousness`, `northwest`,
`opening`, `oral`, `outlaw`, `overwork`, `packing`, `participant`, `participle`, `patrol`, `phoenix`,
`phrasal verb`, `piety`, `pit`, `pocket money`, `pollutant`, `preservation`, `prohibition`,
`public transport`, `quake`, `question mark`, `rainfall`, `ration`, `reduction`, `refreshments`,
`remainder`, `remedy`, `remembrance` and `retail`.

The B2 batch covers: `commander`, `commerce`, `commonwealth`, `completion`, `complexion`,
`compression`, `conception`, `concession`, `cone`, `conjunction`, `conquest`, `conversion`, `copper`,
`cornerstone`, `correspondence`, `courtesy`, `coward`, `crab`, `craftsman`, `crater`, `creation`,
`cruelty`, `cube`, `cuff`, `cursor`, `cyberspace`, `darling`, `daytime`, `deck`, `deer`, `denim`,
`deputy`, `desktop`, `devil`, `dictator`, `digest`, `dime`, `disappearance`, `disciple`, `disgrace`,
`dishonesty`, `displeasure`, `disposal`, `dissatisfaction`, `dissident`, `distributor`, `DNA`,
`donkey`, `doom` and `doorway`.

As before, B1 definitions use short, concrete clauses and B2 definitions use the more formal and
technical register of that level. `refreshments` is `pluralia_tantum`; `deer` has an invariable
plural; `DNA` keeps its capitalisation.

## Fifth pass: B1 clean-up and B2 lemmas

A fifth pass added **100 entries**: 65 B1 new lemmas and 35 B2 new lemmas. The B1 part clears
almost every remaining clean B1 lemma; what is left is mostly spelling variants, sensitive items
and a few rare nouns.

| Level | Entries before | Entries after | Added |
| --- | ---: | ---: | ---: |
| A1 | 1,857 | 1,857 | 0 |
| A2 | 3,275 | 3,275 | 0 |
| B1 | 3,801 | 3,866 | +65 |
| B2 | 3,474 | 3,509 | +35 |
| C1 | 2,220 | 2,220 | 0 |
| C2 | 1,134 | 1,134 | 0 |

English entries: **15,761 → 15,861 (+100)**. English nouns: **7,841 → 7,941**.

B1 adds: `dazzle`, `disk jockey`, `DJ`, `gall`, `modal`, `reunification`, `roadside`, `runaway`,
`safari`, `sandal`, `saucepan`, `schoolmate`, `schoolteacher`, `science fiction`, `seawater`,
`settlement`, `settler`, `sheriff`, `shopper`, `sickness`, `signpost`, `slavery`, `slot`, `smoker`,
`snowstorm`, `social networking`, `sophomore`, `southeast`, `sparkle`, `spirit`, `sportsmanship`,
`storyteller`, `sundial`, `supporter`, `swarm`, `sweatshirt`, `swimmer`, `syndrome`, `teammate`,
`teen`, `telecommunications`, `telegram`, `teller`, `tense`, `terror`, `thriller`, `tile`, `tissue`,
`tobacco`, `tornado`, `tracksuit`, `trash`, `trim`, `underpants`, `usage`, `vein`, `vessel`,
`vice president`, `video clip`, `vision`, `ward`, `warrior`, `washbowl`, `weakness` and `wrapping`.

B2 adds: `anchorage`, `bathhouse`, `beagle`, `birdcage`, `cannonball`, `clearness`, `collocation`,
`colon`, `coma`, `conceit`, `conferencing`, `cornet`, `correctness`, `countryman`, `crease`,
`cubism`, `culmination`, `cyberpet`, `decomposition`, `desolation`, `determiner`, `doorkeeper`,
`dorm`, `dose`, `dove`, `downfall`, `dowry`, `draught`, `drapery`, `duel`, `duplicate`,
`duplication`, `dye`, `eagle` and `earnings`.

`underpants` and `earnings` are `pluralia_tantum`; `modal`, `DJ` and `disk jockey` are treated as
separate headwords; `vice president`, `video clip` and `science fiction` keep their multiword
form. No verbs were added, so no COSYtools changes were needed.

## Sixth pass: B1 noun senses

A sixth pass added **73 B1 noun senses**. These are existing B1 words that had another part of
speech but no noun entry. The B1 noun-sense gap is now **closed**; the only B1 gap left is the 15
variant/sensitive lemmas listed below.

| Level | Entries before | Entries after | Added |
| --- | ---: | ---: | ---: |
| A1 | 1,857 | 1,857 | 0 |
| A2 | 3,275 | 3,275 | 0 |
| B1 | 3,866 | 3,939 | +73 |
| B2 | 3,509 | 3,509 | 0 |
| C1 | 2,220 | 2,220 | 0 |
| C2 | 1,134 | 1,134 | 0 |

English entries: **15,861 → 15,934 (+73)**. English nouns: **7,941 → 8,014**.

The noun senses added are: `blush`, `compound`, `dial`, `divide`, `dump`, `extra`, `fair`, `fancy`,
`fax`, `fifth`, `fold`, `format`, `general`, `go`, `grill`, `harbour`, `haunt`, `hop`, `initial`,
`lie` (falsehood), `lodge`, `nod`, `nonsense`, `opposite`, `orbit`, `pace`, `paddle`, `pause`,
`photocopy`, `pick`, `plug`, `poison`, `praise`, `print`, `pullover`, `pump`, `push`, `reach`,
`refuse`, `representative`, `reserve` (supply), `ruin`, `scan`, `score`, `scratch`, `sequence`,
`setting`, `sigh`, `single`, `slight`, `slip`, `sneeze`, `sort`, `split`, `stay`, `steam`,
`struggle`, `substitute`, `sweat`, `switch`, `take`, `tease`, `tick`, `turning`, `twist`, `upstairs`,
`wax`, `while`, `whisper` (quiet voice), `whistle`, `worst`, `wrap` and `yell`.

`lie`, `reserve` and `whisper` use new semantic IDs (`en:lie-falsehood:noun`,
`en:reserve-supply:noun`, `en:whisper-quiet-voice:noun`) because the unsuffixed noun IDs are retired
aliases. `nonsense` and `print` are uncountable; `single` is the “unmarried person” sense.

## Seventh pass: B2 new lemmas

A seventh pass added **100 B2 new lemmas**, taking B2 past 3,600 entries.

| Level | Entries before | Entries after | Added |
| --- | ---: | ---: | ---: |
| A1 | 1,857 | 1,857 | 0 |
| A2 | 3,275 | 3,275 | 0 |
| B1 | 3,939 | 3,939 | 0 |
| B2 | 3,509 | 3,609 | +100 |
| C1 | 2,220 | 2,220 | 0 |
| C2 | 1,134 | 1,134 | 0 |

English entries: **15,934 → 16,034 (+100)**. English nouns: **8,014 → 8,114**.

B2 adds: `ecologist`, `educator`, `effectiveness`, `electronics`, `elegance`, `elite`, `emergence`,
`equation`, `essayist`, `examinee`, `exclamation mark`, `exhaustion`, `exile`, `explorer`,
`eyebrow`, `eyelash`, `eyelid`, `fabric`, `fascination`, `feat`, `ferryboat`, `fingernail`,
`fire brigade`, `fireplace`, `first language`, `first person`, `fleet`, `footnote`, `foreman`,
`forestry`, `formation`, `fox`, `fragrance`, `frontier`, `gang`, `gangster`, `gateway`,
`generosity`, `germ`, `ghetto`, `glare`, `gleam`, `glow`, `goodwill`, `gorge`, `gravestone`,
`grin`, `guerrilla`, `gulp`, `gum`, `handrail`, `hard drive`, `haste`, `hay`, `helper`,
`hesitation`, `holder`, `hood`, `housekeeper`, `housewife`, `hunting`, `hyphen`, `icon`,
`identification`, `idiot`, `ignorance`, `impressionism`, `impressionist`, `imprisonment`,
`inflammation`, `influenza`, `input`, `inspector`, `inventor`, `investigator`, `investor`,
`islander`, `judo`, `juror`, `kangaroo`, `kerosene`, `keystroke`, `landlady`, `lawn`, `leaflet`,
`leash`, `leek`, `legislator`, `leopard`, `lifetime`, `lighting`, `limb`, `linen`, `listener`,
`lowland`, `madness`, `maestro`, `malaria`, `marathon` and `massage`.

`gum`, `hunting`, `identification`, `impressionism`, `imprisonment`, `influenza`, `judo`,
`kerosene`, `lighting`, `linen` and `malaria` are uncountable in the senses added. No verbs were
added, so no COSYtools changes were needed.

## Eighth pass: further B2 lemmas

An eighth pass added another **100 B2 new lemmas**, taking B2 past 3,700 entries.

| Level | Entries before | Entries after | Added |
| --- | ---: | ---: | ---: |
| A1 | 1,857 | 1,857 | 0 |
| A2 | 3,275 | 3,275 | 0 |
| B1 | 3,939 | 3,939 | 0 |
| B2 | 3,609 | 3,709 | +100 |
| C1 | 2,220 | 2,220 | 0 |
| C2 | 1,134 | 1,134 | 0 |

English entries: **16,034 → 16,134 (+100)**. English nouns: **8,114 → 8,214**.

B2 adds: `archeologist`, `alcoholism`, `bourbon`, `compress`, `corona`, `cybercafe`, `diphtheria`,
`manufacturing`, `martial art`, `mastery`, `mausoleum`, `means`, `merchandise`, `mercy`,
`messenger`, `microbe`, `microcomputer`, `microorganism`, `microphone`, `microscopy`, `midst`,
`mill`, `millionaire`, `mint`, `misfortune`, `missile`, `modification`, `monastery`, `moonlight`,
`mortar`, `motorist`, `mover`, `murmur`, `mutton`, `necessity`, `nerves`, `newscaster`,
`nightclub`, `nightmare`, `nobility`, `nobleman`, `nomination`, `nominee`, `nostril`,
`nourishment`, `nuisance`, `nursery`, `nutshell`, `oath`, `obedience`, `obituary`, `observer`,
`offender`, `ointment`, `operator`, `optimist`, `orator`, `orchid`, `outback`, `outing`, `outlook`,
`outrage`, `outsider`, `overcoat`, `overlap`, `owl`, `ox`, `ozone`, `pad`, `paintbrush`,
`paperwork`, `paratrooper`, `pastor`, `patriot`, `patron`, `pearl`, `pebble`, `pedal`,
`pedestrian`, `penguin`, `penicillin`, `pentagon`, `persistence`, `perspiration`, `pessimist`,
`pickle`, `pine`, `piracy`, `pirate`, `playwright`, `pneumonia`, `polar bear`, `politeness`,
`popularity`, `porch`, `predicament`, `presenter`, `presidency`, `prime minister` and
`programmer`.

`nerves` is `pluralia_tantum`; `means` has an invariable plural; `bourbon`, `mint`, `mortar`,
`mutton`, `ozone`, `paperwork`, `penicillin`, `pneumonia` and `piracy` are uncountable. No verbs
were added, so no COSYtools changes were needed.

## Ninth pass: further B2 lemmas

A ninth pass added **100 B2 new lemmas**, taking B2 to 3,809 entries. It added `bombing`,
`bulimia`, `cyberaddict`, `cyberschool`, `exactness`, `execution`, `firearm`, `firmness`, `flax`,
`flutter`, `frigate`, `fume`, `funk`, `gaiety`, `gasp`, `glee`, `gracefulness`, `gravitation`,
`gunshot`, `guts`, `handicap`, `handicraft`, `hatching`, `hemp`, `housemaster`, `humanist`,
`humbug`, `iceman`, `immortality`, `impossibility`, `incense`, `indignity`, `intrusion`,
`inverted commas`, `lance`, `lawmaker`, `layabout`, `liner`, `madame`, `malady`, `mamma`,
`massacre`, `masseur`, `mogul`, `moonscape`, `mutability`, `nano`, `nought`, `pa`, `pallet`,
`papaya`, `pawnbroker`, `pawnshop`, `peep`, `peg`, `pH`, `pi`, `playmate`, `polio`, `polity`,
`polo`, `practicality`, `predictor`, `prefect`, `prick`, `probe`, `programming`, `prom`,
`prominence`, `proximity`, `pudding`, `pumpkin`, `rack`, `radar`, `radium`, `rafter`, `rag`,
`rainbow`, `rainstorm`, `ram`, `ramp`, `ranger`, `rattle`, `ravage`, `real estate`, `recognition`,
`recreation`, `reed`, `refinery`, `refrain`, `refuge`, `reggae`, `relativity`, `relay`, `relic`,
`remains`, `repertoire`, `repetition`, `replica` and `residence`.

English entries: **16,134 → 16,234 (+100)**. English nouns: **8,214 → 8,314**.

## Tenth pass: B2 noun senses

A tenth pass added **91 B2 noun senses** for words that already had another part of speech. It also
corrected `en:narrator:adverb`, which was defined as a person but stored as an adverb; the entry is
now `en:narrator:noun`, with the old ID aliased.

B2 entries: **3,809 → 3,900 (+91)**. English entries: **16,234 → 16,325**. English nouns:
**8,314 → 8,405**. The two new lemmas in this batch are `getaway` and `giveaway`; the other 89 are
noun senses.

B2 is now complete except `exaggerate`, which the EVP export tags as a noun but which is a verb.
It is recorded as a source false positive rather than given an invented noun entry.

## Eleventh pass: C1 lemmas

An eleventh pass added **100 C1 new lemmas**, taking C1 to 2,320 entries. It added `ecstasy`,
`lap`, `hostess`, `respite`, `purity`, `specimen`, `gem`, `continuity`, `shambles`, `saloon`,
`carrier`, `portable`, `elaboration`, `peacock`, `collaborator`, `parasite`, `depiction`,
`upheaval`, `simplicity`, `suitor`, `deceit`, `confinement`, `peasant`, `pigeon`, `cleverness`,
`persecution`, `clan`, `crumb`, `closeness`, `rarity`, `citation`, `trampoline`, `ploy`,
`overalls`, `unison`, `snail`, `bliss`, `acre`, `heifer`, `ewe`, `professionalism`, `pendulum`,
`intellect`, `descent`, `exodus`, `faction`, `physique`, `utensil`, `otter`, `dispensary`,
`divergence`, `plausibility`, `goose`, `abstraction`, `tantrum`, `fatality`, `elevation`,
`formality`, `mountaineer`, `quest`, `lavatory`, `pinnacle`, `overseer`, `estimation`, `liaison`,
`consultation`, `consultancy`, `quarry`, `specification`, `possessor`, `buzzer`, `toughness`,
`dissection`, `flicker`, `pedicure`, `facial`, `bouquet`, `refurbishment`, `grounds`,
`conservatory`, `flask`, `sauna`, `premises`, `waterfront`, `amplification`, `domination`,
`interjection`, `sketchbook`, `gusto`, `antics`, `impediment`, `jersey`, `devotee`, `salvation`,
`verve`, `sentiment`, `outset`, `tycoon`, `detritus` and `detriment`.

English entries: **16,325 → 16,425 (+100)**. English nouns: **8,405 → 8,505**.

## Twelfth pass: C1 noun senses

A twelfth pass added **53 C1 noun senses**. It also corrected four entries that were defined as nouns
but stored under another part of speech: `tact`, `flashback`, `climax` and `gig`. Their old IDs are
aliased to the new noun IDs.

C1 entries: **2,320 → 2,373 (+53)**. English entries: **16,425 → 16,478**. English nouns:
**8,505 → 8,558**. C1 is now complete except `quirky`, which the EVP export tags as a noun but which
is an adjective. It is recorded as a source false positive.

## Thirteenth pass: C2 lemmas

A thirteenth pass added **99 C2 new lemmas**, taking C2 to 1,233 entries. It added `converse`,
`lark`, `paralysis`, `soliloquy`, `strait`, `vocalist`, `resin`, `tedium`, `predecessor`,
`headmistress`, `mien`, `timidity`, `concurrence`, `corpse`, `eccentricity`, `belligerence`,
`recluse`, `facsimile`, `zoologist`, `zoology`, `plumage`, `parable`, `derelict`, `ferocity`,
`recitation`, `denunciation`, `requisition`, `stratosphere`, `indulgence`, `glitz`, `athleticism`,
`acreage`, `affectation`, `imposition`, `stipulation`, `allotment`, `forfeiture`, `utilization`,
`provocation`, `portraiture`, `circumnavigation`, `sheaf`, `articulation`, `octogenarian`,
`voracity`, `domesticity`, `proliferation`, `midwifery`, `adornment`, `malleability`, `ore`,
`gale`, `promenade`, `testimonial`, `distillation`, `informant`, `residue`, `habitation`,
`modernism`, `presupposition`, `transmitter`, `egalitarian`, `dispersal`, `notoriety`, `posturing`,
`delicatessen`, `chrysalis`, `treachery`, `maggot`, `palate`, `hermit`, `mariner`, `rift`, `helm`,
`autopilot`, `eminence`, `preoccupation`, `drudgery`, `intermediary`, `hotelier`, `profitability`,
`minefield`, `slab`, `gambit`, `bauble`, `combustion`, `contraption`, `enabler`, `lyricist`,
`wordsmith`, `inducement`, `anthology`, `conduit`, `chronology`, `proposition`, `electrode`,
`interlude`, `recuperation` and `protrusion`.

English entries: **16,478 → 16,577 (+99)**. English nouns: **8,558 → 8,657**.

## Fourteenth pass: C2 noun senses

A fourteenth pass added **31 C2 noun senses** and corrected `hindsight` from a mislabelled adverb to a
noun. C2 entries: **1,233 → 1,264 (+31)**. English entries: **16,577 → 16,608**. English nouns:
**8,657 → 8,688**. C2 now has no remaining noun-sense gap.

## Fifteenth pass: A1 and A2 noun senses

A fifteenth pass added **seven noun senses** for `bye`, `dig`, `underline`, `wake`, `fry`, `short`
and `weep`. They were placed at their real CEFR levels rather than the EVP row level: `underline`
at B1, `wake` and `short` at B2, `dig` and `weep` at C1, and `bye` and `fry` at C2. Final counts after merging the concurrent English idiom batch:
A1 1,860; A2 3,376; B1 4,320; B2 4,289; C1 2,498; C2 1,281. English entries: **17,624**. English
nouns: **8,721**. The noun-gap numbers in the table below are unchanged by the idiom batch.

## Remaining gap

After all fifteen passes the normalised EVP noun diff reports:

| Level | EVP noun lemmas still without a noun entry | Of which new lemmas | Of which noun senses |
| --- | ---: | ---: | ---: |
| A1 | 2 | 2 | 0 |
| A2 | 2 | 2 | 0 |
| B1 | 15 | 15 | 0 |
| B2 | 226 | 225 | 1 |
| C1 | 113 | 112 | 1 |
| C2 | 171 | 171 | 0 |
| **Total** | **529** | **527** | **2** |

The two remaining noun senses are `exaggerate` (B2) and `quirky` (C1), both source false positives:
the EVP export tags them as nouns, but they are a verb and an adjective. No genuine noun-sense gap
remains. The remaining 527 rows are new lemmas, concentrated in B2 (225), C1 (112) and C2 (171),
with 15 B1 lemmas and 4 A1/A2 lemmas.

The remaining A1/A2 rows are spelling variants (`mommie`, `tee-shirt`), informal abbreviations
(`max`, `pro`) and rare noun senses (`bye`, `dig`, `underline`, `wake`, `fry`, `short`, `weep`).
The B1–C2 backlog is now mostly low-frequency, technical and specialist vocabulary plus a large
number of noun senses of existing verbs and adjectives. The modern-usage supplement still has 50
missing items, mostly multiword or technical compounds (vehicle and charging terms, pandemic terms,
fashion and sustainability terms); the coverage check is in the next section.

## Modern-usage supplement

The modern list is a curated 230-item supplement, not a CEFR list. After both passes 180 items are
covered and 50 remain missing. The missing items are mostly compounds and specialised terms:
`social distancing`, `contact tracing`, `antigen`, `food delivery`, `e-scooter`, `data science`,
`offboarding`, `neobank`, `contactless`, `crypto wallet`, `smart home`, `fitness tracker`, `e-reader`,
`unfollow`, `VR headset`, `smart contract`, `DAO`, `web3`, `cloud computing` (covered by `cloud`),
`GPU`, `last mile`, `antigen test`, `herd immunity`, `ride-hailing`, `e-bike`, `drone delivery`,
`robotaxi`, `autonomous vehicle`, `self-driving car`, `EV`, `charging point`, `battery-electric`,
`hybrid vehicle`, `car-sharing`, `bike-sharing`, `micro-mobility`, `last-mile delivery`, `dark store`,
`ghost kitchen`, `cloud kitchen`, `meal kit`, `upcycling`, `circular fashion`, `fast fashion`,
`slow fashion`, `sustainable fashion`, `resale` and `unicorn`/`bitcoin` (proper-name or figurative
uses). These are deliberately left for a later batch rather than padded with weak definitions.

## Commands run

```
npm ci
npm run build
npm run build:emoji
npm run build:pwa
npm run validate
node scripts/quality-audit.cjs --check
npm run audit:content
npm run test:verb-inventory ... npm run test:practice   # all 24 test:* scripts
```

`npm run validate` passes, the quality audit reports 0 findings and 0 new findings, and all 24
`test:*` scripts pass after the final rebuild.

## Review items

See `reports/needs-review/en-noun-gap-2026-12-10.md` for the multiword IPA, variant classification
and level decisions that deserve a second look.
