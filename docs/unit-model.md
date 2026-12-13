# Unit model

This page defines how a vocabulary entry describes its grammatical category, its structure,
its senses, and its verb and noun grammar. The model is additive: existing entries keep
working, and the new fields become required for new and changed entries first.

The machine-readable definition is `schemas/vocabulary.schema.json`. The report-only audit is
`npm run audit:units`; it writes `reports/unit-model.md` and `reports/unit-model.json`.

## Core distinction: `form`, `pos`, `unit_type`

- `form` is the entry kind used by the UI, indexes and IDs. It stays the primary field for ordinary words. A formula may omit `form`, set `unit_type: "formula"` and use `pos` as its syntactic anchor.
- `pos` is the grammatical category of the whole unit.
- `unit_type` is the structural type of a multiword unit.
- Formless determiners use `pos: "determiner"`, `unit_type: "word"`, no `form`, and `morphology` (`determiner_type`, `definiteness`, `gender`, `number`, `case`, optional `contraction`).
- Formless particles use `pos: "particle"`, `unit_type: "word"`, no `form`, and `morphology: {}`. The particle's scope goes in `cefr_views[level].usage_note`.

For a single word, `pos` normally equals `form`. Formless function units (determiners,
postpositions and particles) omit `form`. The exception is `form: number`, whose `pos`
is `numeral`.

| Entry | `form` | `pos` | `unit_type` |
| --- | --- | --- | --- |
| `en:build:verb` | `verb` | `verb` | `word` |
| `en:give-up:phrasal_verb` | `phrasal_verb` | `verb` | `phrasal_verb` |
| `en:spill-the-beans:idiom` | `idiom` | `verb` | `idiom` |
| `en:better-late-than-never:proverb` | `proverb` | `clause` | `proverb` |
| `en:thank-you:phrase` | `phrase` | `interjection` | `formula` |
| `en:let-s:expression` | — | `verb` | `formula` |
| `en:however:adverb` | `adverb` | `adverb` | `connector` |
| `en:ouch:interjection` | `interjection` | `interjection` | `word` |

Rules:

- `pos` is required for `phrase`, `idiom`, `proverb`, `phrasal_verb`, `interjection`,
  for any multiword unit, and for any formless formula.
- `unit_type` is required for any multiword unit.
- Do not use `form: idiom` for a phrasal verb, a proverb, a formula or a plain collocation.
- Single-word interjections use `form: interjection`, `pos: interjection` and
  `unit_type: word`. The 2026-12-05 migration moved all single-token formulas to this model.
  Only contractions such as `d'accordo`/`d'accord` remain `form: phrase` with
  `unit_type: formula`, and adverbial phrases such as `all'angolo` remain `form: phrase`
  with `pos: adverb` and `unit_type: collocation`.
- Add `proverb` to `form` when the unit is a proverb; use `unit_type: proverb` and `pos: clause` as well.
- A formula may omit `form`; use `unit_type: "formula"` and `pos` as the syntactic anchor. For `let's`, `pos` is `verb` and the active `cefr_views[level]` carries `valency: ["+ bare infinitive"]`.

## Verbs

| Field | Values | Notes |
| --- | --- | --- |
| `transitivity` | `intransitive`, `transitive`, `ditransitive`, `ambitransitive`, `impersonal`, `copular`, `complex_transitive`, `prepositional` | Required for verbs at A1-B2 and for verb idioms. |
| `valency` | array of strings | Canonical complement patterns from `shared/valency-patterns.json`: `sth`, `sb`, `to sb`, `that-clause`, `to-infinitive`, `gerund`, `on sb/sth`. |
| `governs_case` | string or array | Case government for languages that need it. |
| `reflexive` | boolean | Citation form includes a reflexive pronoun, or the verb is inherently reflexive. |
| `separable` | boolean | Separable verb, for example German `aufstehen`. |
| `aktionsart` | `state`, `activity`, `accomplishment`, `achievement`, `semelfactive`, `iterative`, `causative` | Lexical aspect. Keep `aspect` for grammatical aspect. |
| `object_position` | `before_particle`, `after_particle`, `either` | For separable phrasal verbs. |

Example:

```json
{
  "id": "en:depend:verb",
  "form": "verb",
  "pos": "verb",
  "transitivity": "prepositional",
  "prepositions": [
    {
      "preposition": "on",
      "example": "It depends on the weather."
    }
  ],
  "valency": ["on sb/sth"]
}
```

English phrasal and prepositional verbs use `form: phrasal_verb`, `pos: verb`, and
`unit_type: phrasal_verb` or `prepositional_verb`, together with `transitivity`,
`valency`, `separable` and, when separable, `object_position`. Do not leave them as
`form: idiom`. If an idiom duplicates an existing verb entry, merge it into that entry
and alias the old ID; if it carries a different sense, split it into a separate entry
with `sense` and `sense_label`.

English lexical verbs store the bare infinitive (`go`, `take off`). The dictionary UI
adds `to` at display time for `form: verb` and `form: phrasal_verb`, so IDs, search,
examples and exports keep the bare form. Do not store a leading `to` in `word` or `id`.
Set `verb_form` to `finite`, `modal`, `participle`, `gerund` or `imperative` when the
entry is not a citation infinitive; the UI then leaves it unchanged. Fixed sentence patterns such as
`Can I`, `You should` or `It's necessary` are `form: phrase`, `pos: sentence`,
`unit_type: formula`; they never receive `to`.

## Postpositions

Postpositions are formless units: `pos: "postposition"`, `unit_type: "word"` for a single word and `unit_type: "phrase"` for a multiword postposition. Do not set `form`.

Case government and verified paradigms belong in `morphology`, not at the top level:

| Field | Values | Notes |
| --- | --- | --- |
| `governs_case` | string or array | Case(s) selected by the postposition. |
| `case_forms` | object | Verified case forms only; map case names such as `locative`, `dative` and `ablative` to forms. Never fill a paradigm by analogy. |
| `person_forms` | object | Verified person forms for relational postpositions; omit unverified slots. |

Relational nouns used as postpositions, such as Tatar `өстендә`, carry only the spatial forms that a source attests. Missing paradigm slots go in `reports/needs-review/`, not into the entry.

## Nouns

| Field | Values | Notes |
| --- | --- | --- |
| `animacy` | `animate`, `inanimate` | Grammatical animacy. Required for Russian nouns at A1-B2; optional elsewhere. |
| `semantic_class` | `person`, `animal`, `plant`, `object`, `place`, `abstract`, `collective`, `substance`, `event`, `other` | Teaching aid, not a grammatical category. |

Rules:

- `animacy` must agree with `semantic_class`: `person` and `animal` are animate; `object`,
  `place`, `abstract` and `substance` are inanimate.
- Do not add grammatical `animacy` to languages where it is not grammatical. Use
  `semantic_class` if a teaching classification is useful.

Example:

```json
{
  "id": "ru:ryba-anim:noun",
  "word": "рыба",
  "form": "noun",
  "sense": "animal",
  "sense_label": "fish (animal)",
  "animacy": "animate",
  "semantic_class": "animal"
}
```

## Senses

Keep one entry per sense. Do not add a `senses` array: it would break stable IDs,
level-per-sense, examples and UI filters.

| Field | Notes |
| --- | --- |
| `sense` | Short slug that distinguishes homographs, for example `finance` or `river`. |
| `sense_label` | Short English gloss. Required when `sense` is present. |
| `sense_group` | Stable string shared by all senses of the same word and part of speech, for example `en:bank:noun`. The slug preserves the headword’s script and diacritics. |
| `sense_index` | Integer order inside `sense_group`, starting at 1. |
| `sense_register` | `neutral`, `formal`, `informal`, `slang`, `vulgar`, `dated`, `literary`. |
| `sense_frequency` | `common`, `uncommon`, `rare`, `technical`. |

If two entries share `(language, word, form)`, each must have a distinct `sense` and a
non-empty `sense_label`. `cefr_views[level].definitions` should contain one definition for the sense. Split a
true second sense; merge paraphrases.

## Numbers

`form: number` entries should carry `number_type`:

- `cardinal`
- `ordinal`
- `multiplicative`
- `fractional`
- `collective`

## Idioms, proverbs and interjections

- `transcription` is optional for idioms and proverbs. They are long units, mostly taught at
  B1 and above, and learners at those levels already read the headword. Existing IPA may stay;
  new idiom and proverb entries do not need it. The coverage audit excludes idioms and proverbs
  from `missingTranscription`; do not fill phrase IPA by joining the transcriptions of the
  individual words.
- `literal_terms` is optional. It lists vocabulary entry IDs for content words in the literal
  reading, so the learner can practise those words separately. Use it for the colour in
  `once in a blue moon`, the body parts in `cost an arm and a leg`, or the animal in
  `let the cat out of the bag`.
- Keep `theme` as the idiom's real topic. If the idiom should also appear on a literal-word
  theme page, add that theme to `secondary_themes` (for example `colors` for
  `once in a blue moon`, `animals` for `let the cat out of the bag`, `body` for
  `cost an arm and a leg`). Never change `theme` to the literal word's theme.
- `register` is required for idioms, proverbs, interjections and formulas.
- `cefr_views[level].usage_note` is required when the unit is restricted: negative, question, formal, dated,
  regional or taboo.
- `head_word` is optional, but useful for search and for `pos` validation.
- A single-word interjection uses `form: interjection`, `pos: interjection`,
  `unit_type: word`.
- A multiword formula keeps `form: phrase`, but uses `pos: interjection` and
  `unit_type: formula`.
- Single-token formulas now use `form: interjection` and their IDs end in `:interjection`.
  Only contractions (`d'accordo`, `d'accord`) remain `form: phrase`; adverbial phrases keep
  `pos: adverb` and `unit_type: collocation`.

Example:

```json
{
  "id": "en:bear-in-mind:idiom",
  "word": "bear in mind",
  "form": "idiom",
  "pos": "verb",
  "unit_type": "idiom",
  "transitivity": "transitive",
  "valency": ["sth"],
  "register": "neutral"
}
```

## Yes/no words

Pick one convention per language and apply it consistently. Do not leave the same word split
across `particle`, `interjection` and `adverb`.

| Language | Recommended `pos` |
| --- | --- |
| German | `particle` |
| Russian | `particle` |
| Greek | `particle` |
| Armenian | `particle` |
| Georgian | `particle` |
| English | `interjection` or `particle` (choose one) |
| French, Italian, Spanish, Portuguese | `adverb` or `interjection` (choose one) |

## Migration status

The new fields are optional for existing entries. The high-volume fields stay report-only;
`npm run check:units` gates new structural defects (single-token phrase/idiom,
`pos`/`form` mismatch, `sense_label` and `sense_group`) against
`reports/unit-model-baseline.json`. Make the other fields required for new and changed
entries first, then backfill by priority:

1. `pos` and `unit_type` for single-token phrases and idioms.
2. `transitivity` and `valency` for verbs.
3. `animacy` for Russian nouns.
4. `sense_label` and `sense_group`/`sense_index` for polysemy.
5. `number_type`, then `register` for idioms, proverbs and
   interjections.

Current transitivity coverage: every lexical verb and every verb idiom now carries
`transitivity` in all fourteen languages. `valency` is the next layer. The canonical
pattern set lives in `shared/valency-patterns.json`; English A1-C2 lexical verbs,
the English phrasal verbs and the A1-C2 verb idioms now carry `valency`.
German is complete A1-B2 (C1/C2 are intentionally absent) and carries `valency` and
`governs_case`; Spanish is complete A1-B2 after C1/C2 were removed on 2026-12-08 and
carries `valency` and `governs_case`; French is complete A1-C2 and carries `valency`.
Italian is complete A1-C2, and Portuguese A1-A2 also carries
`valency`. The remaining work is the eight other languages, using the same
labels and recording language-specific case government in `governs_case`.

Do not make a field required for all entries until the backfill is complete.
