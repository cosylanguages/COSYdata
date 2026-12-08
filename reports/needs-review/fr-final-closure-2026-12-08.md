# French final closure — 2026-12-08

This file records the state of every French review item at the end of the French
audit. It is the index for the French work, not a list of new tasks.

## Data state

| Check | Result |
| --- | --- |
| French entries | 5,779 |
| French idioms | 791 |
| Entries with a definition and an example | 5,779 |
| Entries with a transcription | 5,779 |
| `status: needs_review` | 12 |
| `definitionContainsHeadword` | 0 |
| `wrongScript` | 0 |
| `englishInNonEnglish` | 0 |
| `aboveLevel` | 0 |
| `unknownWords` | 0 |
| `longSentences` | 0 |
| Legacy singular `definition` / `example` fields | 0 |
| Idiom levels A2 / B1 / B2 / C1 / C2 | 89 / 114 / 225 / 274 / 89 |

The 12 `needs_review` entries are the deliberate short forms whose genuine IPA
equals the spelling: `à`, `il`, `la`, `sa`, `là`, `mal`, `ta`, `film`, `ma`,
`fil`, `vif`, `bal`. The pseudo-transcription gate requires the flag; removing it
would make the audit report a false positive.

## Closed items

- **Transcriptions.** All French entries have real IPA. The P63 idiom pass and the
  later Wiktionary verification are recorded in `p63-fr-transcription.md` and
  `fr-ipa-verification-2026-12-08.md`.
- **Legal Latin.** `fr:in-dubio-pro-reo:noun` was removed; the remaining five
  phrases and three maxims are in `vocabulary/fr/c2/law.json`. The retired ID has a
  `null` alias.
- **Idiom IDs.** 176 French idiom IDs were rebuilt from the headword with the
  repository slug rules (`œ` → `oe`, accents folded, apostrophes as hyphens,
  prepositions kept). Examples: `fr:passer-du-coq-lne:idiom` →
  `fr:passer-du-coq-a-l-ane:idiom`, `fr:tenir-tte:idiom` →
  `fr:tenir-tete-a:idiom`, `fr:mettre-la-main-la-pte:idiom` →
  `fr:mettre-la-main-a-la-pate:idiom`. Every old ID has an alias in
  `shared/id-aliases.json`.
- **Cross-level pairs.** The 12 entries in six pairs (`glace`, `attendre`,
  `se lever`, `porter`, `bureau`, `sol`) are six legitimate sense pairs. See
  `fr-cross-level-2026-12-08.md`.
- **Sense labels.** All French `sense_label` values are in French; no English label
  remains.
- **Legacy fields.** The 101 singular `definition` / `example` fields were removed;
  every entry already had the current arrays.
- **Collocation.** `fr:nourriture` keeps `nourriture pour bébé`; both it and
  `aliments pour bébé` are idiomatic, and the general term is the better dictionary
  example.
- **Single-token phrases.** No French entry with `form: phrase` is a single token
  under the audit tokenizer.
- **Missing examples.** All 5,779 French entries have an example.
- **Regional varieties.** The 15 French FR/QC pairs are reciprocal and validated.
  Quebec `liqueur` and `char` remain deliberately unadded: the first is a false
  friend, the second is colloquial and has no stable headword pair. No `regional_notes`
  entry was invented to force a pair.
- **Proverb classification.** `fr:les-actes-valent-mieux-que-les-paroles:proverb`
  is correctly typed `form: proverb`, `pos: sentence`, `unit_type: proverb`.
- **Derivatives.** `fr:bretagne` carries `breton` / `Breton`; `fr:ephemere` carries
  `éphémérité`; the old `fr:bnvole` ID is aliased to `fr:benevole`.

## Idiom levels

The 791 French idioms were re-levelled individually on 2026-12-08. The old
near-uniform fifth split is gone. The new distribution is:

| Level | Entries | Share |
| --- | ---: | ---: |
| A2 | 89 | 11.3% |
| B1 | 114 | 14.4% |
| B2 | 225 | 28.4% |
| C1 | 274 | 34.6% |
| C2 | 89 | 11.3% |

The method, the sources and the borderline cases are recorded in
`fr-idiom-levels-2026-12-08.md`. In short: Google Books Ngram frequency
(2000–2019), French word frequency (`wordfreq`), definition/headword overlap as a
transparency proxy, component CEFR level, register and length, followed by a
manual review of every idiom. Bonin et al. (2013) familiarity norms were used as a
sanity check for the 57 idioms they cover. PolylexFLE was not used to override the
review: it is partial and internally inconsistent.

## Verification

`npm run build`, `npm run validate`, all `audit:*` scripts and all `test:*` scripts
pass with this state.
