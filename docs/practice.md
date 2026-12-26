# Practice map

The ecosystem has four practice surfaces and one shared engine. This page defines what each
repository owns, how an item is identified, and how progress travels between sites. It is the
contract behind `taxonomy/practice-facets.json`.

## The four questions

| Repository | Question it answers | Surface | Domain |
| --- | --- | --- | --- |
| COSYdictionary | What is this word? | Word Lab | `word.*` |
| COSYtools | How does this word change? | Form Lab | `form.*` |
| COSYpractice | Can I use it? | Practice Studio | `skill.*` |
| COSYgames | Can I play with it? | Games | none; consumes feeds |

Two rules keep the split honest:

1. **The repository that owns the linguistic fact owns the drill generator for that fact.**
2. **The engine is shared, never re-implemented.**

## Three axes

"Practice" is easier to place when three axes are named separately:

- **Knowledge** — the fact being tested: a gender, a plural, a conjugated form, a governed
  preposition. It lives in the repository that owns the data for that facet.
- **Engine** — the scheduler, grading, session shape, progress store and item contract. It is
  COSYpractice's `practice-kit`, vendored by COSYdictionary's Word Lab. COSYtools' existing Form Lab
  still runs its older practice engine and is the next migration. No repository writes a private
  scheduler for a new surface.
- **Surface** — the page a learner opens. It belongs to the repository that owns the facet, and it
  may link to another surface for a facet it does not own.

A repository owns the knowledge and the surface for its own facets. It does not own a private
engine, and it does not publish another repository's facets.

## Surface map

| Surface | Owner | Facets | Where the data comes from |
| --- | --- | --- | --- |
| Word Lab | COSYdictionary | `word.gender`, `word.number`, `word.plural`, `word.article.definite`, `word.article.indefinite`, `word.article.partitive`, `word.agreement`, `word.vocab.recognize`, `word.vocab.recall`, `word.relations` (planned) | `vocabulary/<lang>/` |
| Study Sets | COSYdictionary | `word.vocab.recognize`, `word.vocab.recall` | `vocabulary/<lang>/` |
| Form Lab | COSYtools | `form.conjugation`, `form.verb-preposition`, `form.phrasal-verb`, `form.collocation`; `form.declension` and `form.case-government` are live for Russian; `form.error-correction` is planned | `shared/data/verbs-<lang>.json`, `tools/<lang>/<tool>/data/*.json` |
| Practice Studio | COSYpractice | `skill.speaking`, `skill.writing`, `skill.mixed-review` | COSYpractice prompts plus the published feeds |
| Games | COSYgames | none; it consumes feeds | the published item feeds |

A surface may link to a facet it does not own. It must not build a second item bank for that facet.


## Ownership

`taxonomy/practice-facets.json` is the single ownership table. Every facet has one owner, and the
prefix must match the owner's domain:

- `word.*` belongs to COSYdictionary.
- `form.*` belongs to COSYtools.
- `skill.*` belongs to COSYpractice.

A repository may publish a page for its own facets only. It may link to another repository's
surface, and it may fetch another repository's published item feed as data, but it must not copy
the item bank or load a sibling's script.

The boundary between the two grammar families is deliberate:

| Question | Facet | Owner |
| --- | --- | --- |
| Which form agrees with this noun in the nominative? | `word.agreement` | COSYdictionary |
| What is the genitive feminine of this adjective? | `form.declension` | COSYtools |
| Which number does this noun have? | `word.number` | COSYdictionary |
| Which article does this noun take? | `word.article.definite`, `word.article.indefinite`, `word.article.partitive` | COSYdictionary |
| Which preposition does this verb govern? | `form.verb-preposition` | COSYtools |
| Which particle does this phrasal verb take? | `form.phrasal-verb` | COSYtools |
| Which preposition belongs in this verb + noun pattern? | `form.collocation` | COSYtools |

## Bare lemma rule

A practice item names the unit it tests, not a sentence that happens to contain it.

- `form.conjugation` uses one lexical verb: `parler`, `se lever`, `καταλαβαίνω`. A phrase with its
  own object or adverbial, such as `κάνω σκι` or `кататься на лыжах`, is not a conjugation item.
  The shared practice engine filters these keys out of the conjugation pool.
- `word.gender`, `word.number`, `word.plural` and the article facets use a noun or a noun compound:
  `ciseaux`, `beurre doux`, `apprentissage automatique`. A phrase without a gender, such as a Latin
  maxim, produces no item.
- `form.verb-preposition` uses one verb and the preposition it governs: `dépendre de`, `depend on`.
  It does not use a phrasal verb or a verb + noun collocation.
- `form.phrasal-verb` uses a multiword verb with one particle (`give up`) or two (`put up with`).
  A bare verb + preposition such as `depend on` stays in `form.verb-preposition`.
- `form.collocation` uses a verb + noun or verb + adjective + preposition pattern: `avoir besoin de`,
  `être content de`, `be interested in`. A bare verb + preposition stays in
  `form.verb-preposition`; a phrasal verb stays in `form.phrasal-verb`.

## Item identity

An item id is the vocabulary entry id plus a facet path:

```
fr:chat:noun#gender
fr:content:adjective#agreement:fs
fr:parler:verb#conjugation:indicatif-present
ru:chitat:verb#conjugation:pres
fr:avoir-besoin-de:phrase#collocation
```

The facet path follows the registry facet id (`taxonomy/practice-facets.json`): drop the domain prefix
(`word.`, `form.` or `skill.`) and turn the remaining dots into colons.

| Registry facet | Id suffix |
|---|---|
| `word.gender` | `#gender` |
| `word.article.definite` | `#article:definite` |
| `word.vocab.recognize` | `#vocab:recognize` |
| `word.vocab.recall` | `#vocab:recall` |
| `form.conjugation` | `#conjugation:<tense>` |
| `form.declension` | `#declension:<case>` |

A facet may add a detail after its path. Rules for the details in use:

- Agreement: the gender and number of the form, for example `agreement:fs`.
- Conjugation: the tense key of the language's own verb dataset (`shared/data/verbs-<lang>.json`),
  lower-cased with underscores turned into hyphens: `indicatif_present` becomes `indicatif-present`,
  `pres` stays `pres`. Tense keys belong to one language and are not shared between languages, so the
  same tense can have a different key in French and in Italian. A person is not part of the id: one
  card drills one verb in one tense.
- Declension: the case name.

`scripts/validate-practice.cjs` checks that every published item id follows its registry facet and that
the id's entry part equals `source.entry`.

The entry id is the stable anchor. COSYdictionary already publishes it, and COSYtools' conjugation and
declension data can point at it, so one word has one identity in every surface. The same id is the
key in the shared progress store.

## Lexical metadata

COSYdictionary owns the lexical facts: headword, form, level, definitions, examples, transcription,
synonyms/antonyms, gender, plural, transitivity, valency and governed case. A Form Lab surface may
consume a generated snapshot of those fields, keyed by the COSYdictionary entry id. It must not use the
snapshot to move drill rules out of COSYtools: government patterns, grammar rules, common mistakes,
phrasal flags and collocation patterns stay with the Form Lab owner. Local examples may remain alongside the canonical ones so a drill keeps a sentence that
contains the target form. When COSYdictionary has no entry for a drill key, the Form Lab keeps its
local definition and examples as an explicit fallback.

## Item shape

The machine-readable definition is `schemas/practice-item.schema.json`. A minimal item:

```json
{
  "schema": "cosy.practice.item/1",
  "id": "fr:chat:noun#gender",
  "owner": "COSYdictionary",
  "lang": "fr",
  "level": "A1",
  "facet": "word.gender",
  "format": "classify",
  "prompt": "Masculine or feminine?",
  "stimulus": {
    "text": "chat",
    "emoji": "🐱",
    "transcription": "/ʃa/",
    "definition": "Petit animal domestique qui ronronne.",
    "example": "Le chat dort au soleil près de la fenêtre."
  },
  "options": [
    { "value": "masculine", "label": "Masculine" },
    { "value": "feminine", "label": "Feminine" }
  ],
  "answer": "masculine",
  "explain": "« chat » is masculine (le chat). Example: Le chat dort au soleil près de la fenêtre.",
  "source": { "entry": "fr:chat:noun", "repo": "COSYdictionary", "path": "vocabulary/fr/a1/animals.json" },
  "links": {
    "entry": "vocabulary/fr/index.html?word=chat",
    "tool": "https://cosylanguages.github.io/COSYtools/tools/fr/genre/"
  }
}
```

`format` is the shape of one question: `classify`, `choice`, `type`, `blank`, `order`, `match`,
`conjugate`, `correct`, `speak`, `write`. The session shape (`flashcards`, `learn`, `test`, `match`,
`review`) is a property of the engine, not of the item.

An agreement item uses the same shape with four adjective forms:

```json
{
  "schema": "cosy.practice.item/1",
  "id": "fr:petit:adjective#agreement:fs",
  "owner": "COSYdictionary",
  "lang": "fr",
  "level": "A1",
  "facet": "word.agreement",
  "format": "choice",
  "prompt": "Choose the form that agrees.",
  "stimulus": {
    "text": "l'invitation ___",
    "transcription": "/pə.ti/",
    "definition": "Qui n'est pas grand."
  },
  "options": [
    { "value": "petit", "label": "petit" },
    { "value": "petite", "label": "petite" },
    { "value": "petits", "label": "petits" },
    { "value": "petites", "label": "petites" }
  ],
  "answer": "petite",
  "explain": "« l'invitation » is feminine singular, so « petit » becomes « petite ».",
  "source": { "entry": "fr:petit:adjective", "repo": "COSYdictionary", "path": "vocabulary/fr/a1/descriptors.json" },
  "links": { "entry": "vocabulary/fr/index.html?word=petit" }
}
```

A vocabulary recognition item uses `format: "choice"` with the headword in `stimulus.text` and
three definitions in `options`. The answer is the entry's first definition. The stimulus omits the
definition so the page cannot show the answer before the learner chooses.

A vocabulary recall item uses `format: "type"` with the definition in `stimulus.text` and the
headword in `answer`; it has no `options`. Word Lab renders a text field, and Study Sets uses the
same `#vocab:recall` identity for its Write and In context modes. Both grade the same card in
`cosy_study_v1`, so recognising a word and producing it stay separate but progress travels.

```json
{
  "schema": "cosy.practice.item/1",
  "id": "fr:chat:noun#vocab:recall",
  "owner": "COSYdictionary",
  "lang": "fr",
  "level": "A1",
  "facet": "word.vocab.recall",
  "format": "type",
  "prompt": "Type the word that means this.",
  "stimulus": {
    "text": "Petit animal domestique qui ronronne."
  },
  "answer": "chat",
  "explain": "« chat » means: Petit animal domestique qui ronronne.",
  "source": { "entry": "fr:chat:noun", "repo": "COSYdictionary", "path": "vocabulary/fr/a1/animals.json" },
  "links": { "entry": "vocabulary/fr/index.html?word=chat" }
}
```

## Feed layout

Feeds are static, sharded by language, facet and level, and generated from the owner's data. They
are deterministic: re-running the generator with no data change leaves `git status` clean.

```
practice/
  manifest.json                       what this repository publishes
  items/<lang>/<facet>/index.json     levels, counts, file names
  items/<lang>/<facet>/<level>.json   one feed shard
```

A consumer fetches only the shard it needs. A missing shard degrades to an empty drill, never to a
broken page.

### Coverage

An entry without a grammatical gender produces no gender item. This is deliberate: Latin maxims
such as `nulla poena sine lege` and `non bis in idem` are recorded as compound nouns but have no
French gender, so the generator skips them instead of guessing. The same rule applies to languages
whose nouns do not carry gender.

An adjective produces no agreement item unless it has a distinct feminine and at least three
distinct forms. The context noun is a simple, singular noun from the same level with a definite
article; h-initial nouns are skipped because the entry does not mark mute versus aspirated h.

A vocabulary recognition item needs a headword and a first definition of at least 12 characters.
Its two distractors are definitions from the same level, chosen with a deterministic shuffle; a
distractor is skipped if it repeats the answer or contains the headword. Vocabulary recognition
and recall cover A1–A2 in all 14 languages. Recall uses the same definition threshold and the
headword as its answer; it needs no distractor, so it is published even when a level has too few
distinct definitions for recognition. Number and plural cover every language; gender covers the
languages whose nouns carry masculine, feminine, neuter or common gender (French, Italian, Spanish,
Portuguese, German, Russian, Greek and Breton). Articles and adjective agreement remain French.

## Shared progress

The canonical store is COSYpractice's study store (`cosy_study_v1`), keyed by item id. Every COSY
site is served from `cosylanguages.github.io`, so the same `localStorage` record is visible from
COSYdictionary, COSYtools and COSYpractice. A learner who reviews `fr:chat:noun#gender` in Word Lab
sees that item scheduled in Practice Studio. Word Lab publishes `#vocab:recognize` and
`#vocab:recall` for A1–A2 in all 14 languages; Study Sets writes the same two ids, so a recognition
card reviewed in either surface and a production card reviewed in either surface share one schedule.

The scheduler is COSYpractice's `_engine/study/scheduler.js`: boxes 0–5, four grades (`again`,
`hard`, `good`, `easy`) and the same intervals the progress dashboard already understands. A
consumer vendors a pinned copy; it never loads the sibling script at runtime.

### Legacy stores

Older keys are migration inputs, not a second engine:

| Key | Where it lives now | Status |
| --- | --- | --- |
| `cosy_study_v1` | COSYpractice `_engine/study/store.js`; vendored by COSYdictionary Word Lab | Canonical. Every new item writes here. |
| `cosy_srs_data` | COSYpractice `_engine/core.js` | Legacy SM-2 map. The study store imports it once; `_engine/core.js` still writes it for the old course practice and should be migrated. |
| `cosy-progress-v1` | COSYpractice `_engine/progress.js` | Legacy cross-course dashboard. It records course-level review, not item scheduling; migrate its records before removing the key. |

No surface may add a third key. When a legacy key is migrated, remove its writer as well as its
reader; keeping a writer alive recreates the duplicate engine.

## The shared kit

COSYpractice owns the practice kit: the pure scheduler, the study modes, the progress store and the
optional session UI. A surface that adopts the kit vendors a pinned copy under
`shared/vendor/practice-kit/` and records the source commit and SHA-256, the same way COSYdictionary
already pins COSYlanguages assets. COSYdictionary's Word Lab is the first adopter; COSYtools now vendors
the same scheduler and store as flat `shared/vendor/practice-kit-*.js` files and writes
`cosy_study_v1` through a compatibility adapter. Its cards are tool-namespaced until the tool
datasets carry COSYdictionary entry ids, so mixed review cannot schedule them yet. Its Form Lab session
UI still uses `shared/engines/practice-engine.js`; that is a separate migration.

The kit is a dependency bump, not a fork. A local change to a vendored file fails the hash check.

## Daily practice

The daily calendars already name the owner of each slot. The practice surfaces follow the same
split:

| Daily slot | Drilled in |
| --- | --- |
| `word`, `noun`, `adjective` | COSYdictionary Word Lab |
| `verb`, `verb-prep`, `phrasal-verb` | COSYtools Form Lab |
| `idiom` | COSYdictionary Word Lab (meaning and usage) |
| `speaking`, `writing` | COSYpractice Practice Studio |

## What each repository must not do

- COSYdictionary must not build a second flashcard or SRS engine, and must not drill conjugation or case.
- COSYtools must not own a gender or vocabulary item bank, and must not fetch a sibling's script.
- COSYpractice must not generate its own word facts; it runs the feeds and owns the skills.
- COSYgames must not own a canonical item bank; it builds decks from the feeds.

## Rollout

1. Contract: this page, the facet registry, the item schema and the ownership check.
2. Word Lab: vocabulary recognition for all 14 languages, number and plural for all 14, gender for
   the eight languages with gendered nouns, and French articles and adjective agreement. The
   COSYtools gender tools link to Word Lab and keep lookup, ending and case practice.
3. Word Lab: vocabulary recall is published for A1–A2 in all 14 languages, with a typed answer and
   the same `#vocab:recall` card used by Study Sets. Families, relations and English quantifiers are
   next.
4. Form Lab: declension and case government are live for Russian; error correction is next. The existing conjugation,
   verb + preposition, phrasal verb and collocation drills follow the bare lemma rule above.
5. Practice Studio: mixed review across every facet, plus listening and reading.
6. Directory: a practice directory on the ecosystem hub, like the daily directory.

## Checking

```
npm run build:practice      # regenerate the item feeds
npm run check:practice      # registry, schema, ids and feeds are consistent
npm run test:practice       # the generator and the feed contract
```
