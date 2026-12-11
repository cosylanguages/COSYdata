# English verb gap report — 2026-12-10

> Final totals after the modern-usage batch: 15,043 English entries, 2,874 `form: verb` entries, 60 phrasal verbs. See `reports/english-verb-coverage-2026-12-10.md`.

Scope: English (`vocabulary/en`), `form: verb`. Goal: close the gap between the
verbs the dictionary contains and the verbs in authoritative CEFR word lists,
then keep every entry inside the repository's schema and quality gates.

## Sources

| Source | Use |
| --- | --- |
| Oxford 3000 / Oxford 5000 (PDF word lists, CEFR level per entry) | Primary level authority for A1–C1 |
| CEFR-J Wordlist Version 1.5 | Secondary A1–B2 coverage, adds verbs Oxford omits |
| Octanove C1/C2 vocabulary list | C1–C2 coverage |
| English Wiktionary (via the MediaWiki API) | IPA for every new headword |
| `shared/cosytools-verbs.json` | Irregular-verb and governance membership for `related_forms` |
| `shared/valency-patterns.json`, `schemas/themes.json` | Allowed valency labels and theme/sub-theme keys |

## Method

1. Parsed the Oxford 3000/5000 PDFs (5,325 entries, 1,267 verb rows, 1,265
   unique lemmas) and the CEFR-J + Octanove rows (1,809 verb rows, 1,768 unique,
   419 C1/C2).
2. Normalised headwords (`word/word`, `word (n)`, trailing digits, spelling
   variants) and merged the sources, keeping the lowest level any source assigns.
3. Walked **every** English JSON file, including the nested
   `vocabulary/en/<level>/housing/...` trees. The first pass missed those and
   wrongly reported `light`, `tidy` and `rent` as gaps; the three duplicate
   entries it created were removed.
4. Split the gap into two groups: **new lemmas** (no entry at any part of
   speech) and **new verb senses** (the word exists as a noun/adjective).
5. Fetched IPA from Wiktionary; 30 rare forms were filled from the existing
   dictionary entry or a standard transcription and are listed below.
6. Authored each entry with a monolingual definition that does **not** contain
   the headword and an example that **does**, a valid theme/sub-theme, real
   transitivity, valency from the allowed list, and `related_forms` pointing at
   the COSYtools tool when the verb is in the irregular or governance dataset.

## Result

| Level | New lemmas | New verb senses | Total added | Verbs now |
| --- | ---: | ---: | ---: | ---: |
| A1 | 0 | 9 | 9 | 256 |
| A2 | 11 | 35 | 46 | 464 |
| B1 | 88 | 84 | 172 | 630 |
| B2 | 226 | 110 | 336 | 734 |
| C1 | 176 | 46 | 222 | 438 |
| C2 | 136 | 5 | 141 | 326 |
| **Total** | **637** | **289** | **926** | **2,848** |
| **Follow-up** | **4** | **6** | **10** | **2,852** |

English entries 14,074 → 15,010 (`form: verb` 1,922 → 2,852, plus 6 new phrasal
verbs, 54 → 60). All levels now contain every verb that the merged Oxford
3000/5000 + CEFR-J + Octanove lists assign to them. The follow-up row covers the
phrasal verbs and the remaining verb-shaped items, described in “Phrasal verbs
and the remaining verb-shaped items” below.

### A1/A2 (55 net)

A1 adds the verb senses of `colour`, `color`, `interest`, `match`, `name`,
`note`, `step`, `telephone` and `welcome`. A2 adds the lemmas `advertise`,
`criticise`, `hike`, `invade`, `organise`, `satisfy`, `ski`, `splash`, `surf`,
`sweat`, `terrify` and the verb senses of `bank`, `camp`, `cause`, `chat`,
`cheer`, `circle`, `clone`, `cycle`, `dry`, `farm`, `film`, `function`, `guide`,
`hand`, `harm`, `head`, `heat`, `joke`, `land`, `lecture`, `license`, `link`,
`mail`, `number`, `own`, `please`, `race`, `research`, `smoke`, `star`, `storm`,
`stress`, `suit`, `surprise`, `tie`.

### B1 (172)

88 lemmas, including `abandon`, `accustom`, `barbecue`, `cherish`, `choke`,
`commit`, `compose`, `conquer`, `dedicate`, `define`, `deprive`, `devastate`,
`dial`, `disable`, `drown`, `educate`, `embarrass`, `enclose`, `endanger`,
`enrich`, `fascinate`, `fax`, `flunk`, `format`, `horrify`, `illuminate`,
`imitate`, `impair`, `inject`, `inscribe`, `interact`, `irritate`, `jog`,
`lessen`, `liberate`, `limit`, `limp`, `mash`, `meditate`, `mend`, `minimise`,
`murder`, `narrate`, `ought`, `overwhelm`, `paralyse`, `paralyze`, `pardon`,
`poison`, `proceed`, `punish`, `purify`, `rap`, `rearrange`, `recite`, `regain`,
`repay`, `retell`, `reunify`, `riddle`, `scatter`, `seize`, `skate`, `soothe`,
`specialise`, `specialize`, `stumble`, `stun`, `sunbathe`, `tempt`, `thirst`,
`thump`, `tighten`, `toss`, `tremble`, `tumble`, `uncover`, `unfold`, `unify`,
`unite`, `wax` and `wither`; 84 verb senses, including `access`, `address`,
`age`, `aid`, `alarm`, `arm`, `attempt`, `average`, `award`, `balance`, `bar`,
`bat`, `bill`, `bomb`, `bowl`, `branch`, `brand`, `calm`, `campaign`, `centre`,
`coast`, `construct`, `cool`, `cough`, `crash`, `defeat`, `delay`, `direct`,
`display`, `empty`, `equal`, `exchange`, `exit`, `experience`, `experiment`,
`fancy`, `finance`, `flood`, `frame`, `fund`, `grant`, `group`, `guard`, `key`,
`kid`, `label`, `march`, `market`, `model`, `nurse`, `occasion`, `pin`, `place`,
`program`, `programme`, `protest`, `queue`, `remark`, `rescue`, `result`,
`room`, `rule`, `separate`, `service`, `shadow`, `shape`, `signal`, `slow`,
`soil`, `stream`, `supply`, `tape`, `tax`, `tip`, `tour`, `trade`, `transport`,
`trick`, `trouble`, `twist`, `view`, `volunteer`, `vote` and `warm`.

### B2 (336)

226 lemmas, including `ache`, `activate`, `adorn`, `alternate`, `amplify`,
`animate`, `arouse`, `aspire`, `assemble`, `astonish`, `await`, `bankrupt`,
`beautify`, `bestow`, `bewilder`, `blast`, `blaze`, `blur`, `blush`, `bolt`,
`bookmark`, `brake`, `broaden`, `bully`, `burgle`, `buzz`, `caption`, `carve`,
`certify`, `cite`, `clog`, `commemorate`, `compensate`, `compile`, `compute`,
`condemn`, `confess`, `console`, `dash`, `deem`, `defy`, `demolish`, `descend`,
`despise`, `detach`, `detect`, `dignify`, `dip`, `disapprove`, `disillusion`,
`disqualify`, `distract`, `divert`, `dread`, `ease`, `edit`, `elect`, `engulf`,
`entitle`, `equip`, `exalt`, `excel`, `exclaim`, `execute`, `extract`, `falter`,
`flap`, `flip`, `grieve`, `haunt`, `hijack`, `hover`, `humiliate`, `hush`,
`immerse`, `imprison`, `indent`, `indulge`, `inflate`, `inhabit`, `inspect`,
`instruct`, `interfere`, `intrude`, `itch`, `legislate`, `lengthen`, `lick`,
`lighten`, `linger`, `lower`, `magnify`, `merge`, `mistreat`, `mortify`,
`mumble`, `obsess`, `offend`, `outdistance`, `outlive`, `outshine`, `overbook`,
`overstep`, `overturn`, `pace`, `pave`, `pee`, `penetrate`, `persist`,
`personify`, `plead`, `prejudge`, `preoccupy`, `prescribe`, `preview`,
`prosecute`, `prosper`, `quantify`, `quarrel`, `radiate`, `rape`, `rebel`,
`recollect`, `reconsider`, `recruit`, `rejoin`, `relieve`, `retard`, `retreat`,
`retrieve`, `revive`, `revolve`, `rhyme`, `rip`, `roar`, `scramble`, `secure`,
`shatter`, `shoplift`, `shrug`, `sigh`, `sketch`, `skim`, `slam`, `slap`,
`snap`, `sneak`, `sniff`, `snore`, `soak`, `sob`, `span`, `squash`, `stab`,
`stain`, `stammer`, `startle`, `starve`, `straighten`, `strangle`, `sue`,
`tack`, `tease`, `testify`, `toil`, `torture`, `track`, `untie`, `usher`,
`utter`, `vaccinate`, `vanish`, `vibrate`, `wed`, `whip`, `widen`, `yearn` and
`yell`, plus the British/American pairs `agonise/agonize`,
`crystallise/crystallize`, `dehumanise/dehumanize`,
`familiarise/familiarize`, `fulfil/fulfill`, `generalise/generalize`,
`hospitalise/hospitalize`, `humanise/humanize`, `idolise/idolize`,
`industrialise/industrialize`, `instil/instill`, `italicise/italicize`,
`mechanise/mechanize`, `modernise` (British), `overemphasise/overemphasize`,
`penalise/penalize`, `popularise/popularize`, `publicise/publicize`,
`reorganise/reorganize`, `socialise/socialize`, `sympathise` (British),
`revolutionise` (British) and `honour`/`honor`. 110 verb senses, including
`alert`, `amount`, `bare`, `bargain`, `battle`, `border`, `bottle`, `burden`,
`butcher`, `chain`, `chair`, `chart`, `concern`, `conduct`, `conflict`,
`credit`, `cruise`, `cure`, `curve`, `debate`, `debit`, `delight`, `desert`,
`desire`, `detail`, `discount`, `disguise`, `divorce`, `document`, `downsize`,
`drain`, `exhibit`, `file`, `fine`, `found`, `freak`, `free`, `fuel`, `grade`,
`guarantee`, `hail`, `hammer`, `heap`, `hook`, `house`, `inch`, `insult`,
`jail`, `jam`, `leak`, `line`, `load`, `map`, `mate`, `mess`, `narrow`,
`object`, `package`, `panic`, `part`, `picture`, `pile`, `plot`, `position`,
`pound`, `powder`, `power`, `price`, `progress`, `range`, `rate`, `refund`,
`resume`, `reward`, `rock`, `round`, `row`, `safeguard`, `screen`, `screw`,
`seat`, `sense`, `shell`, `shelter`, `shock`, `slope`, `spare`, `sponsor`,
`spot`, `stage`, `stamp`, `strain`, `structure`, `stuff`, `surrender`,
`suspect`, `target`, `tattoo`, `term`, `time`, `title`, `trail`, `trap`,
`trip`, `upgrade`, `urge`, `value`, `wire` and `wound`.

### C1 (222)

176 lemmas, including `abound`, `adjoin`, `administer`, `anchor`, `appal`,
`appall`, `assault`, `batter`, `blister`, `brainwash`, `bribe`, `bypass`,
`cater`, `charter`, `chill`, `chisel`, `churn`, `circulate`, `clench`,
`clutch`, `clutter`, `combat`, `commend`, `con`, `concur`, `confide`,
`congregate`, `conjure`, `crumble`, `daunt`, `daydream`, `debut`, `degrade`,
`depict`, `deploy`, `detain`, `detest`, `devise`, `discharge`, `dislodge`,
`dismay`, `dispense`, `dispose`, `dissect`, `dither`, `domesticate`, `drift`,
`dub`, `elevate`, `elongate`, `elude`, `embark`, `enact`, `engross`, `erect`,
`evoke`, `exhaust`, `exhilarate`, `fiddle`, `filter`, `flatter`, `flick`,
`forge`, `fuse`, `gape`, `glean`, `gnaw`, `graft`, `grasp`, `grumble`, `gush`,
`halt`, `harass`, `harbour`, `heighten`, `hint`, `honk`, `impersonate`,
`implicate`, `induct`, `inflict`, `inhibit`, `innovate`, `interject`, `intuit`,
`kidnap`, `lapse`, `levy`, `lobby`, `lodge`, `loom`, `maneuver`, `manicure`,
`manoeuvre`, `marvel`, `mingle`, `mobilize`, `munch`, `neutralise`,
`neutralize`, `nominate`, `opt`, `oversee`, `paddle`, `persecute`,
`personalise`, `personalize`, `pioneer`, `plague`, `pledge`, `plunge`,
`portray`, `pounce`, `preach`, `preside`, `profess`, `prop`, `prowl`, `pump`,
`query`, `quip`, `rally`, `reap`, `recount`, `rediscover`, `reenact`,
`refresh`, `refurbish`, `render`, `repel`, `resonate`, `retrace`, `revere`,
`rotate`, `rumble`, `rustle`, `salivate`, `salvage`, `scoff`, `scrap`,
`sedate`, `shortlist`, `slack`, `slash`, `snooze`, `somersault`, `splatter`,
`sprout`, `squander`, `stagger`, `stiffen`, `stoke`, `strap`, `stray`,
`suffice`, `surpass`, `swap`, `tailor`, `tangle`, `thrive`, `tinker`,
`torment`, `transfix`, `twitch`, `unsettle`, `untangle`, `unveil`, `uphold`,
`ventilate`, `warrant`, `woo`, `wrangle` and `wrench`; 46 verb senses,
including `abuse`, `angle`, `apprentice`, `awe`, `bloom`, `breach`, `brief`,
`buffer`, `class`, `complement`, `condition`, `consent`, `craft`, `echo`,
`engineer`, `firm`, `frost`, `gaze`, `ground`, `harbor`, `harvest`, `humble`,
`institute`, `landscape`, `man`, `numb`, `obscure`, `orphan`, `perfect`,
`plaster`, `puzzle`, `recharge`, `relapse`, `resort`, `sacrifice`, `scam`,
`spark`, `sprawl`, `stock`, `supplement`, `tone`, `top`, `total`, `tune`,
`voice` and `vow`.

### C2 (141)

135 lemmas, including `abhor`, `accrue`, `ad-lib`, `adulterate`, `allot`,
`allude`, `ally`, `annex`, `apprehend`, `automate`, `babble`, `banish`,
`blight`, `blitz`, `brandish`, `brim`, `brood`, `buccaneer`, `caffeinate`,
`cascade`, `circumnavigate`, `clinch`, `coax`, `cocoon`, `collide`,
`confabulate`, `connote`, `consign`, `contrive`, `cordon`, `cosset`, `cull`,
`curate`, `dampen`, `deaden`, `demystify`, `deprecate`, `detract`, `disperse`,
`dribble`, `dwarf`, `ebb`, `echolocate`, `edify`, `emulate`, `emulsify`,
`encumber`, `enthuse`, `etch`, `exude`, `fabulate`, `feign`, `flit`, `frolic`,
`glint`, `herald`, `hitch`, `hoist`, `huddle`, `idle`, `incise`,
`intersperse`, `leaven`, `liaise`, `loiter`, `mangle`, `merit`, `mesh`,
`ordain`, `overlay`, `perch`, `poise`, `posture`, `presuppose`, `prolong`,
`prostrate`, `protrude`, `quiver`, `ravish`, `rebound`, `reissue`, `remit`,
`repose`, `reproach`, `resound`, `resuscitate`, `revile`, `romp`, `shamble`,
`shimmer`, `side-step`, `singe`, `slither`, `solicit`, `soliloquize`,
`splinter`, `squint`, `squirm`, `stipulate`, `stultify`, `subsist`, `succumb`,
`suffuse`, `swivel`, `teem`, `topple`, `totter`, `trifle`, `unnerve`,
`unravel`, `wallow`, `wane`, `wheeze` and `whir`, plus the pairs
`carbonise/carbonize`, `computerise/computerize`, `decentralise/decentralize`,
`economise/economize`, `mold/mould`, `patronise/patronize`, `tantalise/tantalize`
and `tranquilise/tranquilize`; 5 verb senses: `deliberate`, `diffuse`,
`hazard`, `ruminate`, `temper`.

## Level adaptation of definitions and examples

Every entry was authored for the level it sits at, then checked against the
dictionary and the Oxford 3000/5000 lexicon: content words above the entry level
were flagged, definitions longer than the level budget were flagged, and
compound "A or B" definitions were flagged because they merge two senses.

Rules applied:

| Level | Definition | Example |
| --- | --- | --- |
| A1 | one short clause, at most 10 words, concrete | one clause, simple present or `will`, no perfect or passive |
| A2 | at most 13 words, one sense per definition | one clause, simple tenses, no perfect or passive |
| B1 | at most 17 words, at most one B2 word | simple or `will`, a subordinate clause is allowed |
| B2 | at most 21 words, at most one C1 word | any simple tense, passive allowed when natural |
| C1 | at most 25 words, abstract vocabulary allowed | full range |
| C2 | at most 32 words, technical or literary vocabulary allowed | full range |

75 entries were rewritten after the first pass:

- A1/A2 (29): `note`, `step`, `colour`, `color`, `telephone`, `welcome`,
  `splash`, `circle`, `tie`, `stress`, `license`, `smoke`, `bank`, `number`,
  `clone`, `ski`, `surf`, `race`, `farm`, `advertise`, `invade`, `suit`,
  `star`, `satisfy`, `interest`, `sweat`, `name`, `match`, `research`
  (definitions shortened and above-level words removed: `attention` B2,
  `hue` C2, `particular` A2, `genetic` B2, `sequence` B1, `contest` C1,
  `wheat` B2, `fumes` C1, `institution` B1, `council` B1).
- B1 (21): `thump`, `tighten`, `balance`, `shadow`, `meditate`, `sunbathe`,
  `rap`, `brand`, `recite`, `bore`, `calm`, `tax`, `tip`, `exit`, `conquer`,
  `march`, `purify`, `award`, `rescue`, `volunteer`, `crash`.
- B2 (17): `pace`, `broaden`, `dignify`, `overturn`, `descend`, `spot`,
  `sigh`, `falter`, `blush`, `tease`, `revive`, `outlive`, `fuel`, `found`,
  `secure`, `plot`, `hint`.
- C1 (8): `clench`, `grasp`, `repel`, `stoke`, `preach`, `harbour`, `harbor`,
  `resonate` — the compound definitions were reduced to one sense each.

Where a verb genuinely has two CEFR-distinct senses (for example `suit` =
"look good on" and "be convenient for"), the entry keeps the sense that the
source list assigns to the level and does not fold a higher-level sense into the
same definition.

## Phrasal verbs and the remaining verb-shaped items

The first pass left out 21 rows because they were phrasal, non-verbal or
archaic. The user asked for every verb-shaped item, phrasal verbs included, so
the remaining verb entries were added:

| Entry | Level | Form | Transitivity | Valency | Theme |
| --- | --- | --- | --- | --- | --- |
| `turn to` | B1 | phrasal_verb | prepositional | `to sb` | actions/social_interaction |
| `sum up` | B2 | phrasal_verb | transitive, separable | `sth` | communication/general |
| `bulk up` | B2 | phrasal_verb | intransitive | — | health/fitness_hygiene |
| `dole out` | C1 | phrasal_verb | transitive, separable | `sth` | society/social_structures |
| `eke out` | C1 | phrasal_verb | transitive, separable | `sth` | money/finance |
| `glory in` | C2 | phrasal_verb | prepositional | `in sth` | emotions/positive_feelings |
| `chauffeur` | C1 | verb | transitive | `sb` | travel/vehicles_transportation |
| `repute` | C2 | verb | transitive | `sb/sth` | actions/mental_cognition |
| `wrack` | C2 | verb | transitive | `sb/sth` | emotions/negative_feelings |
| `instal` | A2 | verb | transitive | `sth` | technology/devices_hardware |

Notes:

- `instal` is a British spelling variant. It carries `region: ["UK"]` and
  `variant_type: "spelling"`, a `usage_note` pointing at `install`, and the same
  definition structure as the other spelling variants.
- `repute` and `wrack` are marked in `usage_note` because they are normally
  passive ("be reputed to be", "wracked by/with").
- `glory in` and `wrack` are literary; their `usage_note` says so, and both use
  `domain: general` because `literary` is not a valid domain tag.
- `account for` (B2), `used to` (A2 phrase) and `install` (A2) already existed,
  so no duplicate was created.

Still excluded, with the reason:

| Item | Reason |
| --- | --- |
| `apt to` | adjective phrase, not a verb |
| `automatic` | adjective/noun |
| `bald` | adjective |
| `licence` | British noun; the verb `license` is already an entry |
| `minster` | noun (church) |
| `overdraft` | noun |
| `quirk` | noun; the verb use is archaic |
| `verse` | noun; the verb use is archaic |
| `chauffer` | typo in the CEFR-J list for `chauffeur`, which is now an entry |

## Level decisions

Levels follow the lowest level any source assigns. Where modern usage differs
from the printed list, the entry keeps the source level and the divergence is
recorded here rather than silently re-levelled:

- `interest`, `match`, `note`, `step` (A1 in Oxford) are used mostly at A2 in
  speech; kept at A1.
- `telephone` (A1) is largely formal in modern English; `phone` is the everyday
  verb.
- `surf` (A2) covers waves only; the internet sense is B1 and is not duplicated.
- `flunk`, `bust`, `kid`, `pee`, `row`, `scam`, `slack` carry `usage_note:
  Informal`.
- `toil`, `yearn` and `repose` carry `usage_note: Literary`.
- `deem`, `bestow`, `profess`, `suffice`, `ordain`, `edify`, `deprecate`,
  `feign`, `revile`, `confabulate` carry `usage_note: Formal`.
- `light`, `tidy` and `rent` already existed at A1/A2 in nested
  `housing/...` files. The duplicate A2 copies created in the first pass were
  removed; the existing entries were left in place.

## Left out (21)

| Item | Reason |
| --- | --- |
| `account`, `apt to`, `bulk up`, `dole out`, `eke out`, `glory in`, `sum`, `turn to` | Multi-word or prepositional/phrasal verbs; they need `phrasal_verb`/`prepositional_verb` units, not `form: verb` |
| `chauffer` | CEFR-J typo for `chauffeur`; not an English headword |
| `minster` | Noun (cathedral), not a verb |
| `automatic`, `bald`, `overdraft`, `licence` | Noun/adjective only in standard English |
| `used to` | Already an A2 `phrase` entry |
| `instal` | Rare British variant of `install`, which already exists at A2 |
| `quirk`, `repute`, `verse`, `wrack` | Verb use is archaic or non-standard |

## COSYtools follow-up

`related_forms` now links every new verb that COSYtools already covers
(`COSYtools:en-irregular-verbs:*` for the irregular list,
`COSYtools:en-verb-prep:*` for the governance list). The remaining new verbs are
regular and are not yet in the COSYtools conjugation dataset, so their
conjugation tables must be added in the **COSYtools** repository, not here.
After that, refresh the snapshot with `npm run sync:cosytools-catalog ../COSYtools`
and add the matching `related_forms` links.

Irregular forms added: `light` (lit/lit, existing entry), `wed` (wed/wed),
`outshine` (outshone/outshone). All other new verbs are regular and carry no
`past_tense`, matching the 1,540 existing English verbs that omit it.

## Transcription note

IPA came from English Wiktionary for 894 of the 926 new headwords. The
following were filled from the existing dictionary entry or a standard
transcription because Wiktionary has no English IPA block or only a bare
`enPR`: `ad-lib`, `appal`, `broaden`, `colour`, `computerise`, `computerize`,
`distil`, `distill`, `echolocate`, `enrol`, `fabulate`, `favour`, `harbour`,
`instal`, `outdistance`, `overbook`, `overemphasise`, `overemphasize`,
`paralyse`, `popularize`, `prejudge`, `rediscover`, `reissue`, `reorganise`,
`reorganize`, `reunify`, `shortlist`, `side-step`, `soliloquize`,
`sympathise`, `transfix`.

## Commands run

```
npm run build
npm run build:pwa
npm run validate
npm run audit:coverage
npm run audit:core
npm run audit:content
npm run audit:units
npm run audit:valency
npm run test:<all 24 test scripts>
```

All pass. `npm run validate` reports 0 errors; `quality-audit` reports 0
findings; `audit-valency` reports 0 problems; `audit-unit-model` reports no new
gated findings. The only initial failure was environmental: Playwright browsers
were missing, so `npx playwright install chromium` was run once.
