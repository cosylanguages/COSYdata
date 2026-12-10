# Practice map

The ecosystem has four practice surfaces and one shared engine. This page defines what each
repository owns, how an item is identified, and how progress travels between sites. It is the
contract behind `taxonomy/practice-facets.json`.

## The four questions

| Repository | Question it answers | Surface | Domain |
| --- | --- | --- | --- |
| COSYdata | What is this word? | Word Lab | `word.*` |
| COSYtools | How does this word change? | Form Lab | `form.*` |
| COSYpractice | Can I use it? | Practice Studio | `skill.*` |
| COSYgames | Can I play with it? | Games | none; consumes feeds |

Two rules keep the split honest:

1. **The repository that owns the linguistic fact owns the drill generator for that fact.**
2. **The engine is shared, never re-implemented.**

## Ownership

`taxonomy/practice-facets.json` is the single ownership table. Every facet has one owner, and the
prefix must match the owner's domain:

- `word.*` belongs to COSYdata.
- `form.*` belongs to COSYtools.
- `skill.*` belongs to COSYpractice.

A repository may publish a page for its own facets only. It may link to another repository's
surface, and it may fetch another repository's published item feed as data, but it must not copy
the item bank or load a sibling's script.

The boundary between the two grammar families is deliberate:

| Question | Facet | Owner |
| --- | --- | --- |
| Which form agrees with this noun in the nominative? | `word.agreement` | COSYdata |
| What is the genitive feminine of this adjective? | `form.declension` | COSYtools |
| Which article does this noun take? | `word.gender` | COSYdata |
| Which preposition does this verb govern? | `form.collocation` | COSYtools |

## Item identity

An item id is the vocabulary entry id plus a facet path:

```
fr:chat:noun#gender
fr:content:adjective#agreement:fs
fr:avoir:verb#conjugation:present:1s
fr:avoir-besoin:phrase#collocation:de
```

The entry id is the stable anchor. COSYdata already publishes it, and COSYtools' conjugation and
declension data can point at it, so one word has one identity in every surface. The same id is the
key in the shared progress store.

## Item shape

The machine-readable definition is `schemas/practice-item.schema.json`. A minimal item:

```json
{
  "schema": "cosy.practice.item/1",
  "id": "fr:chat:noun#gender",
  "owner": "COSYdata",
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
  "source": { "entry": "fr:chat:noun", "repo": "COSYdata", "path": "vocabulary/fr/a1/animals.json" },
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
  "owner": "COSYdata",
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
  "source": { "entry": "fr:petit:adjective", "repo": "COSYdata", "path": "vocabulary/fr/a1/descriptors.json" },
  "links": { "entry": "vocabulary/fr/index.html?word=petit" }
}
```

A vocabulary recognition item uses `format: "choice"` with the headword in `stimulus.text` and
three definitions in `options`. The answer is the entry's first definition. The stimulus omits the
definition so the page cannot show the answer before the learner chooses.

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
distractor is skipped if it repeats the answer or contains the headword. The first pilot covers
French A1–A2.

## Shared progress

The canonical store is COSYpractice's study store (`cosy_study_v1`), keyed by item id. Every COSY
site is served from `cosylanguages.github.io`, so the same `localStorage` record is visible from
COSYdata, COSYtools and COSYpractice. A learner who reviews `fr:chat:noun#gender` in Word Lab sees
that item scheduled in Practice Studio.

The scheduler is COSYpractice's `_engine/study/scheduler.js`: boxes 0–5, four grades (`again`,
`hard`, `good`, `easy`) and the same intervals the progress dashboard already understands. A
consumer vendors a pinned copy; it never loads the sibling script at runtime.

## The shared kit

COSYpractice owns the practice kit: the pure scheduler, the study modes, the progress store and the
optional session UI. The other repositories vendor a pinned copy under `shared/vendor/practice-kit/`
and record the source commit and SHA-256, the same way COSYdata already pins COSYlanguages assets.

The kit is a dependency bump, not a fork. A local change to a vendored file fails the hash check.

## Daily practice

The daily calendars already name the owner of each slot. The practice surfaces follow the same
split:

| Daily slot | Drilled in |
| --- | --- |
| `word`, `noun`, `adjective` | COSYdata Word Lab |
| `verb`, `verb-prep`, `phrasal-verb` | COSYtools Form Lab |
| `idiom` | COSYdata Word Lab (meaning and usage) |
| `speaking`, `writing` | COSYpractice Practice Studio |

## What each repository must not do

- COSYdata must not build a second flashcard or SRS engine, and must not drill conjugation or case.
- COSYtools must not own a gender or vocabulary item bank, and must not fetch a sibling's script.
- COSYpractice must not generate its own word facts; it runs the feeds and owns the skills.
- COSYgames must not own a canonical item bank; it builds decks from the feeds.

## Rollout

1. Contract: this page, the facet registry, the item schema and the ownership check.
2. Pilot: French noun gender, adjective agreement and vocabulary recognition in COSYdata Word Lab, linked from the COSYtools reference tool.
3. Word Lab: plural, vocabulary recall, families, relations.
4. Form Lab: declension, case government, error correction, and the existing conjugation and
   collocation drills.
5. Practice Studio: mixed review across every facet, plus listening and reading.
6. Directory: a practice directory on the ecosystem hub, like the daily directory.

## Checking

```
npm run build:practice      # regenerate the item feeds
npm run check:practice      # registry, schema, ids and feeds are consistent
npm run test:practice       # the generator and the feed contract
```
