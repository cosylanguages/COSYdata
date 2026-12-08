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
- **Corrupted idiom slug.** `fr:passer-du-coq-lne:idiom` is now
  `fr:passer-du-coq-a-l-ane:idiom`; the old ID is an alias.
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

## Accepted limitation

The 791 French idiom levels are split almost exactly into fifths. That is a quota,
not a CEFR judgement. No authoritative CEFR list of French idioms exists: the
Beacco reference vocabularies cover words, and PolylexFLE is partial and internally
inconsistent (it labels `mener par le bout du nez` A1 and `donner le change` A1).
Re-levelling from those sources would replace one guess with another, which the
repository's linguistic-accuracy rule forbids. The uniform split is therefore
retained as a documented provisional convention and is not presented as a CEFR
judgement. A future pass with a published, idiom-specific CEFR source can replace
it.

## Verification

`npm run build`, `npm run validate`, all `audit:*` scripts and all `test:*` scripts
pass with this state.
