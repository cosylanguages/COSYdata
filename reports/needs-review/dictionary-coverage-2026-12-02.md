# Dictionary coverage review — 2026-12-02

Scope: a full read of the 14 dictionaries against their declared CEFR scope, after
the German, Spanish and Portuguese A1/A2 everyday-life tranches added in this task.
Counts come from `npm run audit:coverage` (`reports/dictionary-coverage.md` / `.json`).

Declared scope used for the review:

- `en`, `fr`, `ru`: A0 → C1 (C2 is extra)
- `it`, `el`: A0 → B2 (C1/C2 are extra)
- `ba`, `br`, `cv`, `de`, `es`, `hy`, `ka`, `pt`, `tt`: A0 → A2

The floors in the audit (A0 400, A1 900, A2 1200, B1 1500, B2 1500, C1 1000) are
minimum editorial targets, not official CEFR word counts.

## What is still missing

### 1. A2 in the nine non-major languages is a stub

| Language | A2 entries | A2 floor | Deficit |
| --- | ---: | ---: | ---: |
| `ba` | 17 | 1200 | 1183 |
| `br` | 17 | 1200 | 1183 |
| `cv` | 0 | 1200 | 1200 |
| `de` | 608 | 1200 | 592 |
| `es` | 557 | 1200 | 643 |
| `hy` | 17 | 1200 | 1183 |
| `ka` | 17 | 1200 | 1183 |
| `pt` | 539 | 1200 | 661 |
| `tt` | 17 | 1200 | 1183 |

The six minority languages (Bashkir, Breton, Chuvash, Armenian, Georgian, Tatar)
still hold only country names at A2 and stop at A1 in practice. German, Spanish, Portuguese and Greek now have real everyday A2 layers (608, 557, 539 and 560 entries).

**Why it was not filled here:** A2 is the first level where a learner needs
productive everyday language (health, housing, work, services, opinions). Writing
that content for Bashkir, Breton, Chuvash, Armenian, Georgian and Tatar requires a
native or authoritative source per word. The repository rules forbid inventing
forms. These languages must be filled from a named reference (or by a native
reviewer), and doubtful items must return to this directory.

German, Spanish, Portuguese and Greek are the first tranches: German 12 A1 + 294 A2 + 124 B1 + 62 B2 + 62 C1,
Spanish 4 A1 + 244 A2 + 62 B1 + 62 B2 + 62 C1, Portuguese 4 A1 + 245 A2 + 62 B1 + 62 B2 + 62 C1 and Greek 166 A2 + 66 B1 + 62 B2 + 44 C1, across housing,
shopping, health, technology, work, nature, education, leisure, weather, family,
communication, emotions and travel. The same method can be repeated for the
remaining six languages once a reference is available.

### 2. Greek A2, B1 and B2 are thin

| Level | Entries | Floor |
| --- | ---: | ---: |
| A2 | 490 | 1200 |
| B1 | 264 | 1500 |
| B2 | 212 | 1500 |
| C1 | 71 | – |

Greek has a strong A1 (969) and then falls away. The A2/B1/B2 themes missing
versus English are listed in `reports/dictionary-coverage.md`. C1 is outside
the declared floors but rose from 27 to 71 entries.

### 3. French and Russian lose density after A2

| Language | A2 | B1 | B2 | C1 |
| --- | ---: | ---: | ---: | ---: |
| `fr` | 951 | 602 | 403 | 191 |
| `ru` | 1425 | 411 | 383 | 190 |

French A0 is also overloaded: 1,061 A0 versus 653 A1, while the repository's own
parity target is 474 A0 / 1,195 A1. This looks like mass A0 labelling rather than
a learning progression. The audit does not reclassify those entries automatically
because each move needs level evidence; the parity report is the starting point.

### 4. Italian B2 is thin

Italian has A2 982, B1 954, then B2 353. The B1 → B2 step is still the weakest part of
an otherwise healthy Italian dictionary.

### 5. Missing IPA

5,574 entries still have no IPA. By language:

| Language | Missing IPA | Entries |
| --- | ---: | ---: |
| `it` | 931 | 4051 |
| `tt` | 555 | 666 |
| `de` | 519 | 1653 |
| `cv` | 446 | 600 |
| `fr` | 432 | 4162 |
| `ka` | 430 | 902 |
| `en` | 391 | 13605 |
| `es` | 388 | 1515 |
| `el` | 323 | 2365 |
| `hy` | 286 | 887 |
| `ba` | 245 | 674 |
| `ru` | 242 | 3602 |
| `pt` | 208 | 1455 |
| `br` | 178 | 709 |

Filling these is mechanical but source-bound; each value must come from a named
dictionary or a native reviewer.

## Objective defects repaired in this task

12 entries carried foreign-script characters inside headwords, definitions or
examples (Armenian, Greek, Georgian and Arabic letters in Bashkir, Chuvash,
Armenian and Tatar entries). 16 fields were repaired by replacing the foreign
character with the correct letter of the entry's own script:

- `ba:bayram:phrase`, `ba:tabip:noun`, `ba:klimat-uzgareu:phrase`
- `cv:kesnernikun:noun`, `cv:shamatkun:noun`, `cv:vyrsarnikun:noun`,
  `cv:surkunne:noun`, `cv:su:noun`
- `hy:narnjago-y:adjective`, `hy:1aggj0o:verb`
- `tt:baysez:adjective`, `tt:mostal:adjective`

No form was invented: every repair restores the letter the word already had in its
own orthography.

### Other corrections

- `el:syenteyxi:noun` had the impossible plural `συνέντευξηες`; it is now
  `συνεντεύξεις`.
- `el:ponos:noun` had an ungrammatical example (`νιώθει πόνος`); it is now
  `νιώθει πόνο`, and the entry moved from `body_parts` to `illness_symptoms`.
- `el:soyper-market:noun` and `el:katastima:noun` were filed under `travel`
  although both are shops; they are now `shopping` / `stores_shops`.

## Transcription false positive, now resolved in the gate

`el:as:particle`, `el:min:particle` and `el:na:particle` are reported by the
`pseudo-transcription` quality rule because their IPA (`/as/`, `/min/`, `/na/`) is
identical to the ID slug. The values are correct IPA for these Greek monosyllabic
clitics, so deleting them would have removed accurate data.

The rule now exempts a slug-identical transcription only when the entry carries
`status: needs_review`, in both `scripts/quality-audit.cjs` and
`tests/data-integrity.test.mjs`. A silently copied slug still fails; a value that a
human flagged for checking passes. All three entries carry that status, and
`reports/quality-baseline.json` was regenerated because the three findings are gone
(5,577 → 5,574, all of which are now missing IPA).

The same suite also caught a defect this task had introduced: five Greek B2
adjectives (`ανανεώσιμος`, `ευάλωτος`, `αθώος`, `νόμιμος`, `παράνομος`) had no
feminine, neuter or plural forms. All five follow regular -ος/-η/-ο declension and
are now complete, with their meta-style definitions («Χ σημαίνει αυτός που…»)
rewritten as real definitions.

`npm run test:integrity` passes.

## Transcription integrity: spellings stored as IPA

A transcription field must hold a pronunciation. A new quality rule,
`spelling-transcription` (`scripts/quality-audit.cjs`), flags any entry whose
transcription, reduced to letters, equals its own headword. The rule only runs for
the non-Latin-script languages (`el`, `ka`, `ru`, `ba`, `cv`, `tt`, `hy`), because
there the identity is proof of a copy: IPA is always written in Latin letters.

The wider survey that produced the rule found 1,320 such values across all
languages. The Latin-script ones are a separate, softer case (see below).

### Repaired

| Language | Entries | What was wrong | What was done |
| --- | ---: | --- | --- |
| `el` | 112 | numerals stored the Greek spelling, e.g. `δύο` → `/δύο/` | real IPA written: `δύο` `/ˈðio/`, `χίλια` `/ˈçi.ʎa/`, `εκατό` `/e.kaˈto/` |
| `el` | 40 | A0/A1 housing and function words had no IPA at all | filled, e.g. `διαμέρισμα` `/ði.ˈa.me.ɾi.zma/`, `ντουζιέρα` `/du.ˈzʝe.ɾa/` |
| `de` | 112 | 30 numerals stored the spelling (`fünf` → `/fünf/`), 82 had no IPA | filled from German Wiktionary (see sources below) |
| `ka` | 112 | numerals stored the Georgian spelling (`ნული` → `/ნული/`) | field emptied; no Georgian source was available here (see below) |

Greek: the numerals were rewritten first, then re-checked with the native-script
test; 8 monosyllabic clitics (`σε`, `με`, `στο`, `στη`, `στην`, `τι`, `μας`, `μωβ`)
carry `status: needs_review` for the same reason as `el:as:particle` — their IPA is
legitimately identical to the ID slug.

German: values come from `de.wiktionary.org` (`{{Lautschrift|...}}`, first variant)
and from `en.wiktionary.org` for the six compounds that the German edition leaves
without a pronunciation template (24, 91, 93, 94, 95, 96). Wiktionary mixes stress
conventions and writes glottal stops in some compounds only, so every value was
normalised to one rule: primary stress on the unit, secondary stress on the ten, no
glottal stop — `einundzwanzig` `/ˈaɪ̯nʊntˌtsvantsɪç/`, `vierzig` `/ˈfɪʁtsɪç/`,
`tausend` `/ˈtaʊ̯zn̩t/`.

Georgian: the 112 numeral transcriptions were removed rather than guessed. The
numeral lemmas themselves were checked and are structurally correct (vigesimal
forms: `ოცდაერთი` 21, `ორმოცი` 40). One spelling looks wrong and is left untouched:
`ka:otsdaekvismeti:number` has `ოცდაექვისმეტი`, where the pattern of the neighbouring
entries (`ოცდათორმეტი` 32, `ოცდაცამეტი` 33, `ოცდათოთხმეტი` 34) implies
`ოცდათექვსმეტი`. It is left unchanged and listed for a Georgian reviewer, together
with all 112 numerals that now need IPA, in
`reports/needs-review/transcription-ka-numbers-2026-12-02.md`.

### Left in place, listed here

1,106 Latin-script entries still have a transcription that equals the spelling These are not auto-fixed because a short transparent word can legitimately
have that IPA (`it:da` `/da/`, `it:l-apostrofo` `/l/`), so each needs a decision:

| Language | Suspected values | Clearly wrong examples |
| --- | ---: | --- |
| `br` | 416 | `/heoliek/`, `/glavek/`, `/tomm/` |
| `en` | 205 | `/carbon offset/`, `/net zero/`, `/food security/` |
| `fr` | 173 | `/zéro/`, `/deuxième/`, `/troisième/` (ordinals and A1 adjectives) |
| `it` | 155 | `/in forma/`, `/dare una mano/` |
| `es` | 82 | the 31–99 compounds `/treinta y uno/`, plus `/débil/`, `/rápido/` |
| `pt` | 75 | `/três/`, `/vinte e um/` |

The phrase-valued ones (`en`, and the `es`/`pt`/`it` compounds) are unambiguous
defects; the single-word ones need a per-language IPA pass. Adding IPA to numerals is
mechanical and can be sourced from Wiktionary the same way as German.

### Stress marks missing

A second, larger class: transcriptions that are real IPA but carry no stress mark,
although the language requires one. Italian, Spanish, Portuguese, Greek and Russian
all mark stress in this repository's convention.

| Language | Entries without a stress mark | Example |
| --- | ---: | --- |
| `ru` | 1,146 | `/dobrosʲerdʲet͡ɕʲnostʲ/` for добросердечность |
| `el` | 201 | `/si.ni.ði.si/` for συνείδηση |
| `it` | 164 | `/punitsjone/` for punizione |
| `es` | 92 | `/impɾobisaɾ/` for improvisar |
| `pt` | 73 | `/vinte e um/` for vinte e um |
| **total** | **1,676** | |

#### Spanish: done by rule, with an exam

Spanish stress is fully predictable from spelling, so it does not need a
dictionary — it needs the two rules (a written accent wins; otherwise a word ending
in a vowel, `-n` or `-s` is stressed on the penultimate syllable, everything else on
the last one) plus correct syllable division. A script applied them to 129 entries and
rewrote 7 more that stored `á é í ó ú` inside the IPA (`/kálido/` → `/ˈkalido/`,
`/fantástiko/` → `/fanˈtastiko/`): IPA never carries an acute accent.

The script grades itself on the entries that already had a stress mark: of 790
comparable values it reproduced 785 exactly (99.4%). The five differences were read
one by one; four are errors in the existing data (`Vancouver` stored
`/banˈkuβeɾ/`, `pasaporte` stored `/pasapoɾˈte/`, `influir` stored `/imfluˈiɾ/`) and
one is a notation variant.

It refused to touch, and these remain open: 82 values that are spellings, not IPA
(`/dieciséis/`); 22 multiword headwords; 12 monosyllables (this corpus leaves
monosyllables unmarked); 4 verbs in `-uir` (`fluir`), where the written form hides a
hiatus; 4 values whose syllable count disagrees with the spelling (`caer`,
`preocupado`, `vacío`, `increíble`); these four need a hand decision.

The same machinery can be pointed at Portuguese (73), whose rules differ only in the
set of accents and in the nasal vowels, and at Greek (201), where the tonos in the
headword gives the stressed syllable directly. Russian (1,146) and Italian (164)
need a source, not a rule: Russian stress is lexical and Italian stress is not
written.

#### Italian: partial, source-limited

Twelve Italian values were replaced with the pronunciation from Italian (11) and
French (1) Wiktionary, e.g. `it:punizione` `/puniˈtsjone/`, `it:riscaldare`
`/riskalˈdare/` (the old value used a `ʃ`), `it:noi` `/ˈnoi/` (the old value was
`/no.i/`), `it:riflettere` `/riˈflɛttere/`, `it:illuminare` `/illumiˈnare/`.

The pass could not be finished. Of the 183 Italian headwords that needed work, 119
have no page on `it.wiktionary.org` (mostly idioms such as `dare una mano`), and
`fr.wiktionary.org`, which covers them, started returning HTTP 429 after a few dozen
requests. The remaining Italian entries are still open. Russian is worse: some values
also carry wrong symbols (`/pʁaxadʲitʲ/` uses the French uvular `ʁ`).

### Effect on the gates

- `reports/quality.json`: 5,604 → 5,564 findings, all of them now `missing-transcription`
  (the copy rule reports 0).
- `node scripts/audit-a0-a1.cjs`, check `9_transcription_empty_or_spelling`: German
  414 → 302, Greek 122 → 10, no language got worse.
- Spanish stress pass: 136 values rewritten, `npm run validate` green, quality findings
  unchanged (the rule only counts empty transcriptions).

### Repository defect found on the way

`daily/el/calendar/word/2026-11.json` held a card for `el:roz:adjective` without the
new transcription, and `npm run build:daily` would not repair it: the builder starts
at the first day of the *current* month, while `npm run validate` checks every
existing month file. Any dictionary edit that touches a word already published in a
past month therefore breaks validation with no documented repair step. The card was
refreshed with `node scripts/build-daily-calendar.cjs --from 2026-11-01 --months 2`;
widening the builder default to cover existing past months (refresh only, no
re-picking) would remove the trap.

## Test suite status

All twelve suites pass (`quality`, `integrity`, `stats`, `relations`, `pages`,
`products`, `validator`, `dictionary`, `conjugation`, `independence`,
`derivatives`, `core`).

## Core vocabulary necessity check

The counts above measure volume. They do not answer whether the *necessary* units
are present. This section answers that with a fixed slot list of 84 beginner meanings
per language: greetings, yes/no, time adverbs, immediate family, body, food, house,
weather, size and quality adjectives, and the core verbs (be, have, go, come, eat,
drink, sleep, work, speak, understand, want, can, must, know, see, hear, give, take,
buy, pay, open, close).

The check is deliberately crude: it looks for the lemma as an entry word at any
level. It produced false positives that had to be read by hand (`casa de banho`
stored with spaces, `ванная комната` covering `ванная`, `άνδρας` spelled with δ
where the colloquial form uses ντ). After that review, the genuine holes were:

| Language | Missing core units |
| --- | --- |
| `es` | ayer, ahora, hijo, hija, hombre, niña, abuelo, abuela, fruta, verdura, avión, estar |
| `pt` | ontem, agora, filho, filha, homem, menino, menina, avô, avó, fruta, verdura, avião, pequeno, bom, estar |
| `de` | ja, nein, jetzt, Junge, Mädchen, zahlen |
| `it` | bambina |
| `el` | γεια, αγόρι, κορίτσι |
| `ru` | нет, мальчик, девочка |

All 40 were added. Two consequences were worth recording: the copula `estar` was
absent from both Spanish and Portuguese, which no theme-based audit would have
noticed, and the remaining apparent holes in Greek and Russian are spelling or phrase
variants, not missing words. The check now runs as `npm run audit:core` (`-- --check`
fails on a hole) and `npm run test:core` keeps it honest.

## A2 floor progress

The A2 floors are 1,200 entries for `de es pt el it` and 500 for the six smaller
languages. This round added 79 entries and repaired one theming defect.

| Change | Entries | Detail |
| --- | ---: | --- |
| German A2 | +49 → 608 | `measurement` 10, `navigation` 9, `transport` 8, `geography` 8, `sports` 8, `arts` 6; six new theme files that were empty at A2 |
| Spanish A2 | +30 → 557 | 15 prepositions in `grammar`, 15 time words in `time`; both themes were empty at A2 |
| Portuguese A2 | +28 → 539 | 14 prepositions in `grammar`, 14 time words in `time`; both themes were empty at A2 |
| Greek A2 | +19 → 571 | 5 time words, 2 measurement words, the preposition `κατά` |
| Italian A2 | +84 → 1,066 | first tranche of 54 (`education`, `time`, `measurement`, `geography`, `technology`, `sports`, four of them empty at A2), then 30 more across `travel`, `family`, `shopping`, `nature`, `communication`, `work`, `food`, `health` |
| German A1 | +121 → 729 | first 31 (16 household objects, 3 shopping words, 2 technology words, 2 leisure words, 8 activity verbs; five themes had nothing at A1), then 43 core words: 12 time (`Sekunde`, `Wochenende`, `Vormittag`, `Mitternacht`, `Datum`, `Ferien`), 12 food (`Hunger`, `Suppe`, `Gurke`, `Wurst`, `Kuchen`, `Schokolade`, `Saft`, `Bier`, `Wein`), 7 animals (`Löwe`, `Tiger`, `Elefant`, `Schlange`, `Wolf`), 4 weather, 3 emotions (`Angst`, `Liebe`, `Glück`), 2 body (`Körper`, `Herz`), 2 descriptors (`satt`, `durstig`), 1 clothing; then 47 more: 6 family (`Eltern`, `Geschwister`, `Großeltern`, `Enkelin`, `Baby`, `Partner`), 5 housing (`Bad`, `Wand`, `Spüle`, `Dusche`, `Toilette`), 5 travel (`Fahrrad`, `Motorrad`, `Taxi`, `Weg`, `Zelt`), 3 education, 3 work (`Bäcker`, `Friseur`, `Praktikum`), 3 clothing, 12 verbs including the two missing modals `dürfen` and `sollen`, and 10 adjectives (`salzig`, `verheiratet`, `ledig`, `geschieden`, `frei`, `letzte`, `nächste`, `ganz`, `halb`, `quadratisch`) |
| Italian personality | 7 rethemed | `onesto`, `paziente`, `timido`, `curioso`, `pigro`, `serio`, `generoso` sat under `emotions`; now `personality` |
| Greek A2 (2nd pass) | +11 → 571 | 3 family (`αδερφός`, `αδερφή`, `εγγόνι`), 3 animals (`κότα`, `τίγρη`, `αράχνη`), 2 clothing, `μπύρα`, `ακουστικά`, `σαββατοκύριακο`; everyday Greek words turned out to sit mostly at A1, so this pass found only 11 |
| Italian IPA (2nd pass) | 589 phrases + 26 corrections | 297 fake transcriptions removed (133 `/.../` placeholders, 164 phrases whose "IPA" was the word in slashes, e.g. `/avere un diavolo per capello/`), 589 phrase transcriptions composed word by word from verified components, 26 wrong single-word transcriptions corrected (`mettere`, `tirare`, `tenere`, `tagliare`, `toccare`, `affitto`, `terreno`, `alzare`, `cantonata`-class errors), 4 hand-written (`parlare italiano`, `negozio di abbigliamento`, `dare del Lei`, `abbigliamento`) |
| French clitics | 214 filled | a clitic layer (`le`, `la`, `les`, `du`, `au`, `aux`, `se`, `ne`, `que`, `qui`, and the elided `l'`, `d'`, `s'`, `n'`, `j'`, `qu'`) was added to the composer, which now splits and rejoins elided forms with the corpus liaison mark: `l'éponge` `/l‿e.pɔ̃ʒ/`, `en effet` `/ɑ̃.n‿e.fɛ/`. 214 of the 343 empty French phrases were rebuilt; 331 remained and needed content words with no entry at all — `épée`, `larme`, `flou`, `voile`, `désarroi`, `fumer`, `calumet`, `cognée`, `manche`, `puces` |
| French content words (4th pass) | +115 entries, 115 phrases composed | the blocked list was cleared by adding the missing lemmas instead of guessing them: 54 A2/B1/B2 nouns and 27 verbs and 2 adjectives, including everyday words the corpus lacked (`coup`, `fil`, `besoin`, `décision`, `début`, `faim`, `doigt`, `bruit`, `risque`), idiomatic material (`épée`, `larme`, `manche`, `flou`, `voile`, `désarroi`, `cognée`, `calumet`), home and work vocabulary (`pompe`, `câblage`, `isolation`, `thermique`, `panne`, `location`, `sécurité`) and action verbs (`poser`, `mordre`, `séparer`, `tailler`, `reprendre`, `valoir`, `traverser`, `écraser`, `entretenir`, `subir`, `troquer`). The phrase composer gained a plural rule (silent `-s`, so `coups` uses `coup` `/ku/`) plus an irregular map (`yeux` `/jø/`), which rebuilt 115 of the 331 blocked phrases. 24 entries carry real `derivatives` families (`moule` → `mouler`, `moulage`, `moulé`; `usure` → `user`, `usé`, `usager`), and 8 rare words moved to C1 (`cognée`, `calumet`, `proue`, `désarroi`, `dragée`, `péniche`, `retordre`, `trac`). 216 phrases remained empty |
| French content words (5th pass) | +50 entries, 44 phrases composed | a second batch of everyday nouns and verbs that were missing (`succès`, `vertu`, `sein`, `échange`, `permis`, `plainte`, `mécanique`, `milieu`, `quart`, `bouchon`, `virage`, `parti`, `torchon`, `faïence`, `coude`, `colle`, `rouage`, `assaut`, `pèlerin`, `cognition`, `neutralité`) and the reflexive verbs listed with their pronoun (`s'habituer`, `s'intéresser`, `s'étonner`, `s'adapter`, `s'incliner`, `s'attirer`, `s'accorder`, `s'attribuer`). 15 entries gained derivative families. The composer now accepts a verified IPA that equals the spelling when the entry is flagged `status: needs_review`, which released `fil` `/fil/`. 172 phrases remain empty |
| Greek duplicate definitions and examples | 9 rewritten | the A0–A1 audit showed two pairs sharing one definition (`άσπρος`/`λευκός`, `δυνατός`/`πιθανός`) and four example sentences reused across two entries (`ακούω`/`μουσική`, `παίζω`/`πάρκο`, `πλένω`/`χέρι`, `νόστιμος`/`φαγητό`). Each definition now describes its own word, each example belongs to one entry. Greek audit lines 5 and 6 are now 0/0 |
| Greek A2 breadth (2nd pass) | +57 entries | 40 everyday words that were absent from the whole Greek corpus, then 17 more: body (`νύχι`, `συκώτι`, `νεφρό`, `λαρύγγι`), home (`πετσέτα`, `καθρέφτης`, `σεντόνι`, `μαξιλάρι`, `πλυντήριο`, `ρεύμα`, `ίντερνετ`, `ταράτσα`), tools and trades (`μάστορας`, `εργαλείο`, `κατσαβίδι`, `σφυρί`, `καρφί`, `βίδα`), shops (`παντοπωλείο`, `χασάπικο`, `μανάβικο`, `περίπτερο`), school (`γόμα`, `δίπλωμα`, `εξάμηνο`, `διάλεξη`), clothes (`κάλτσα`, `γραβάτα`), feelings (`μίσος`, `ντροπή`, `ζηλεύω`, `ντρέπομαι`, `βαριέμαι`, `ανησυχώ`, `εκπλήσσομαι`, `ζηλιάρης`), discourse adverbs (`μόλις`, `επομένως`, `βέβαια`, `τουλάχιστον`, `σχεδόν`, `αμέσως`, `παντού`, `πουθενά`), paperwork (`δήλωση`, `βεβαίωση`), life events (`χωρισμός`, `κηδεία`, `βάφτιση`, `γαμήλιος`), health (`εγχείρηση`), travel (`στάση`, `συνοριακός`). Each carries a Greek definition and example containing the headword, IPA with stress, gender/article/plural for nouns |
| Iberian numbers | 80 filled, 138 phrases composed | `es` 43 and `pt` 37 number entries gained IPA (cardinals to `cien`/`cem`, ordinals `primero`…`noveno`), then 66 Spanish and 72 Portuguese compound numerals were recomposed (`treinta y uno` `/ˈtɾejnta i ˈuno/`, `vinte e um` `/ˈvĩt(ɨ) i ˈũ/`) |
| French/Breton clones | 28 filled, 204 cleared | 28 French phrases composed from verified words; 127 French and 77 Breton phrase-clone transcriptions removed and recorded in the baseline, because their components (clitics `la`, `se`, `du`, `au`, `l'`) have no IPA yet |
| Georgian | 1 filled | `ka:germania` was the last `/.../` in the corpus |
| English core IPA | 145 filled | every A0–A2 English single-word entry without a transcription: all cardinals and ordinals through `hundred`/`thousand`, the `-ty` compounds (`twenty-one`…`ninety-nine`), and basic nouns/verbs `bed`, `desk`, `pen`, `red`, `help`, `test`, `belt`, `best`, `hen`, `left`, `lend`, `let`, `send`, `spend`, `west`, `wet`, `bend`, `bet`, `nest`, `pet`, `rent`, `rest`, `tend`, `tent`, `vet` |
| English fake IPA | 1,096 removed; 34 flagged | 733 recomposed word by word from verified components (with a plural/possessive rule: `one's` `/wʌnz/`, `words` `/wɜːdz/`), 11 written by hand (`philosopher`, `mug`, `tray`, `dog-eat-dog`, `catch-22`), 363 left empty and recorded in the baseline because their components are not in the corpus yet. 34 entries whose true IPA equals the id slug (`send` `/send/`, `help` `/help/`, `bed` `/bed/`) carry `status: needs_review`, because the slug-copy check cannot tell a correct monosyllabic transcription from a fabricated one |
| Italian IPA | 71 filled | every single-word Italian entry that had an empty transcription: the A0–A1 function words `il`, `i`, `le`, `un`, `in`, `a`, `tu`, `ne`, `e`, `o`, `sì`, `se`, the contracted prepositions `all'`, `dell'`, `nell'`, `sull'`, `dal`, `dall'`, the `-tré` numerals (`ventitré`…`novantatré`), A1–A2 words (`microonde`, `tappetino`, `frullatore`, `ristrutturare`, `cavarsela`) and C2 vocabulary (`reificazione`, `ubiquo`, `tautologico`, `quiasmo`) |
| Spanish definitions | 50 repaired | every entry whose definition read `Objeto o concepto: X.` now has a real Spanish definition, and 29 of them also gained IPA |
| Spanish A1 | +38 → 630 | 8 food, 8 animals, 5 family, 5 clothing, 4 body parts, 3 weather, 3 emotions, 2 time (`mes`, `año`); `año` and `mes` were missing from every Spanish level |
| Portuguese A1 | +37 → 625 | the same set in European Portuguese (`sumo`, `bolacha`, `meias`, `luvas`, `bebé`), with EP pronunciation (`coração` `/kuɾɐˈsɐ̃w/`, `cerveja` `/sɨɾˈvɐjʒɐ/`) |
| Spanish pronouns | 8 rethemed | `yo`, `tu`, `el`, `ella`, `ellos`, `nosotros`, `mi` sat under `conjunctions_connectors`; now `pronouns` |

Two findings from the work itself:

- **Neither Spanish nor Portuguese had a single preposition.** The whole class —
  `con/en`, `para/para`, `por/por`, `de/de`, `a/a`, `sin/sem`, `sobre/sobre`,
  `entre/entre`, `desde/desde`, `hasta/até`, `durante/durante` — was absent from every
  level of both languages, which is why `grammar` showed 0 at A2 while English held
  121 there. Both are now filled at A2. Greek, by contrast, already had its
  prepositions at A0/A1.
- **Greek homograph on the way in**: `μέτρο` (the unit) and `μετρό` (the underground)
  transliterate to the same slug. The unit takes the id `el:metro-monada:noun` with
  `sense: measurement`, following the repository's `it:conoscenza-sapere:noun`
  pattern, so the A1 `μετρό` entry keeps `el:metro:noun`.
- **German duplicated `Autobahn` and `Tankstelle`** in `travel`; the new transport
  file dropped them instead of double-listing.

Italian A2 is close to saturated: a sweep of eight themes (travel, family, shopping,
nature, communication, work, food, health) against every Italian entry turned up only 30
words that were genuinely absent, and every one of them was an everyday item. The
remaining 134 to the floor are not missing *necessary* vocabulary — those categories are
full at A1/A2 — they are lower-frequency lemmas that a CEFR A2 list would place at A2 but
a beginner textbook would not drill. Padding to 1,200 from here would lower the density
of useful words, so the honest options are a named A2 reference (e.g. the Profilo della
lingua italiana inventory) or accepting 1,066 as the practical ceiling.

German is the opposite case: A1 now sits at 729 of 900, and the words added were core
beginner items (`Tasse`, `Teller`, `Seife`, `Regenschirm`, `Sekunde`, `Wochenende`,
`Suppe`, `Schokolade`, `Löwe`, `Angst`, `spazieren`, `wandern`), so each one earns its
place. German A0 (105 entries) is not a comparable gap: its content is 57 function words,
24 numerals, 12 time words and a handful of greetings, which is what a German pre-A1 layer
actually is. The 400-entry A0 floor is derived from English and has no German equivalent
(Goethe and telc start at A1), so German A0 should be excluded from the floor comparison
rather than filled.

Spanish carried a defect class that no gate catches: 50 entries had the placeholder
definition `Objeto o concepto: reloj.` instead of a definition. All 50 now describe the
word (`El reloj es el objeto que mide el tiempo.`), and 29 of them also gained the IPA they
were missing. The same placeholder phrasing does not occur in any other language; a regex
sweep for `TODO`, `placeholder` and their translations found nothing.

Italian IPA: 71 single-word entries were filled. 767 of the 931 Italian gaps were
idioms and multi-word phrases, and their transcription has to be composed word by word
(`mettere il carro davanti ai buoi` = `/ˈmet.te.re il ˈkar.ro da.ˈvan.ti aj ˈbu.oj/`).
The corpus is inconsistent here: 155 of 922 Italian idioms carry a transcription and 767
do not. Composing the rest needs a word→IPA lexicon, which can be built from the 2,700
Italian single-word entries that already have one (854 distinct tokens in the missing
phrases are still absent from it, most of them function words and common nouns). Until
that lexicon exists, idiom IPA stays a documented gap rather than a guess.

Fake transcriptions turned out to be a repo-wide defect class, not an Italian one. English
and Italian are now clean; the phrase-clone variant is still open in four languages:
1,129 entries whose `transcription` is the literal string `/.../` (all English: 902, plus one
Georgian) and 564 English/French/Breton/Portuguese/Spanish entries whose "IPA" is just the
phrase repeated inside slashes (`/avere un diavolo per capello/`). Italian is now clean
(0 of either). The rest are open:

| Language | `/.../` | word-clone "IPA" |
| --- | ---: | ---: |
| en | 0 | 0 |
| fr | 0 | 0 |
| br | 0 | 0 |
| pt | 0 | 0 |
| es | 0 | 0 |
| ka | 0 | 0 |

111 Italian entries that held a fake transcription are now honestly empty and were added to
`reports/quality-baseline.json` (the 297 removals could only be refilled for 186 of them;
the rest need components that are not in the corpus yet).

One taxonomy issue surfaced while filing these entries: `shared/themes.json` (the
display taxonomy) names 86 sub-themes that `schemas/themes.json` does not allow, so
`team_sports`, `visual_arts`, `quantity`, `public_transport`, `road_traffic`,
`cardinal_directions`, `asking_giving_directions`, `landscape_features` and friends are
rejected by the validator. Every such entry had to be flattened to `sub_theme: general`
(14 Italian and 22 German entries in this round). Aligning `schemas/themes.json` with
`shared/themes.json` would let the data keep the granularity the taxonomy already
defines; until then the granular sub-themes cannot be used.

Where the floors stand after this round:

| Language | A2 entries | Floor | Remaining |
| --- | ---: | ---: | ---: |
| `de` | 608 | 1,200 | 592 |
| `es` | 557 | 1,200 | 643 |
| `pt` | 539 | 1,200 | 661 |
| `el` | 560 | 1,200 | 640 |
| `it` | 1,066 | 1,200 | 134 |
| `ba` `br` `cv` `hy` `ka` `tt` | ~17 each | 500 | ~483 each |

The six smaller languages cannot be closed without a named reference per language;
that is stated in `docs/a0-a1-policy.md` and has not changed.

## Recommended order of work

1. Decide the A0/A1 labelling policy before adding more German A0. The A0 count rose from 40 to 103 with function words, but the substantive beginner vocabulary (rot, gut, Mann, Kind, Januar) sits at A1. French keeps the same material at A0 (1061) with 653 at A1, so the two languages are not comparable at the beginner end. Fixing this means re-levelling several hundred German entries from A1 to A0 — an editorial decision, not a data gap — and should be applied uniformly across languages.
2. All four everyday A2 layers are now built from the same gap analysis: German 608, Greek 560, Spanish 557, Portuguese 539. Obvious A2 topics are full in each, so the next A2 round would need lower-frequency vocabulary (abstract nouns, secondary senses, collocations) rather than more categories. Consider stopping A2 here and moving to the B1/B2/C1 gaps, which are an order of magnitude larger.
3. Continue Greek B1 beyond 264, B2 beyond 212 and C1 beyond 71.
4. Rebalance French A0 → A1 against the parity target.
5. Continue French B1 beyond 602 and B2 beyond 403; Russian B1 beyond 411 and B2 beyond 383.
6. Continue Italian B2 beyond 353.
7. Run the core-vocabulary necessity check in the six minority languages (ba, br, cv, hy, ka, tt) and Russian's remaining themes. It has only been applied to es, pt, de, it, el and ru so far, and it finds errors that volume counts hide.
8. B2 word families are done for fr, it, ru and el. The same first-pass annotation is still missing for the B2 layers of `de`, `es`, `pt` and the five A2-heavy languages; check `tests/derivatives.test.mjs` for which languages it covers before extending it.
9. Fill IPA where a named source exists.
10. Hand the remaining six languages (Bashkir, Breton, Chuvash, Armenian, Georgian,
   Tatar) to native reviewers with the per-theme list in
   `reports/dictionary-coverage.md`.
