# COSYdictionary Daily Strip Datasets

This directory contains standardized, static daily content strips for language learning, designed to be fetched directly by the **COSYlanguages** web application and other ecosystem clients via GitHub Pages.

## Overview

COSYdictionary holds **vocabulary only**, so what lives here is what the dictionary generates or still backs:

- `calendar/<slot>/YYYY-MM.json`: the dictionary-backed word, noun, adjective, verb, verb + preposition,
  phrasal verb and idiom of the day (see below). This is the current source.
- `idioms.json` (legacy): the original hand-written idiom lists. The strip uses them only for languages that have no idiom
  calendar yet; they will go once those languages have reviewed calendars.
- `manifest.json`: the generated link from every calendar slot to its owner, URL template, languages, levels
  and render host (see [Repository links](#repository-links)).

Moved out in 2026-11 (the strip reads the new locations first):

| Content | New home |
|---|---|
| Speaking and writing prompts | COSYpractice: `data/daily/<lang>/speaking.json`, `writing.json` |
| Fun facts | COSYlanguages: `data/daily/<lang>/facts.json` |

`/daily/index.json` lists the languages and the legacy idiom counts, and points at `manifest.json` and the
owning repository.

## Repository links

Every calendar slot stays in the repository that owns its data and is rendered by the repository that
owns its surface. `daily/manifest.json` (written by `npm run build:daily`) is the machine-readable link:

| Slot | Data owner | Rendered in |
|---|---|---|
| `word`, `noun`, `adjective`, `idiom` | [COSYdictionary](https://github.com/cosylanguages/COSYdictionary) | COSYdictionary homepage (`https://cosylanguages.github.io/COSYdictionary/`) |
| `verb`, `verb-prep`, `phrasal-verb` | [COSYdictionary](https://github.com/cosylanguages/COSYdictionary) | [COSYtools](https://github.com/cosylanguages/COSYtools) daily drills (`https://cosylanguages.github.io/COSYtools/#daily`) |

Each element carries `owner: "COSYdictionary"`, the URL template
`https://cosylanguages.github.io/COSYdictionary/daily/{lang}/calendar/<slot>/{month}.json`, the published
`languages` and `levels`, the `months` range, and `render.host` (`COSYdictionary` or `COSYtools`). The
ecosystem-wide registry that the daily directory and board read is
[`COSYtools/shared/js/daily-manifest.json`](https://github.com/cosylanguages/COSYtools/blob/main/shared/js/daily-manifest.json);
adding a slot or language here also needs the matching element and directory slot there. Consumers fetch
the calendars by URL; no repository copies another one's data.

---

## Front-End Entry Selection Logic

To present a consistent "Card of the Day" to users without requiring a backend server or database, front-end applications calculate the current Day of the Year (1–366) and select the card index using the modulo operator over the array length:

```javascript
/**
 * Computes the 1-based day of the year for a given date. The timezone offset is part of the
 * calculation so a daylight-saving change does not shift the result by a day.
 */
function getDayOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start + (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000;
  return Math.floor(diff / 86400000);
}

/**
 * Selects the daily entry for today from a fetched array.
 */
function getDailyEntry(items) {
  if (!Array.isArray(items) || items.length === 0) return null;
  const dayOfYear = getDayOfYear();
  const index = dayOfYear % items.length;
  return items[index];
}
```

---

## Dictionary-backed calendar (idiom, word, phrasal verb and verb of the day)

`daily/<lang>/calendar/<slot>/YYYY-MM.json` holds one entry per CEFR level per day, picked from the vocabulary.
Each day carries a ready-to-show card, so a client needs one small request (about 20 KB gzipped per month):

```json
{ "lang": "fr", "slot": "word", "month": "2026-11",
  "days": { "2026-11-10": { "A1": { "id": "fr:gare:noun", "word": "gare", "pos": "noun", "article": "la", "gender": "feminine",
                                    "transcription": "/ɡaʁ/", "definition": "Bâtiment où s'arrêtent les trains.",
                                    "example": "Le train s'arrête à la gare centrale.", "emoji": "🚉" } } } }
```

| Slot | Pool | Cards carry |
|---|---|---|
| `idiom` | `vocabulary/<lang>/<level>/idioms.json` (or `idiom.json` where the plural file is empty) | word, definition, example, emoji, plus `synonyms`/`antonyms`/`derivatives` where the dictionary stores them |
| `word` | nouns, adjectives and adverbs from every vocabulary file (verbs are kept for a verb-of-the-day slot) | word, pos, definition, example, article, gender, IPA (only real IPA), emoji, plus `synonyms`/`antonyms`/`derivatives` where the dictionary stores them |
| `noun` | nouns from every vocabulary file; same quality rules as `word` | same card as `word`, with `pos: "noun"` |
| `adjective` | adjectives from every vocabulary file; same quality rules as `word` | same card as `word`, with `pos: "adjective"` |
| `verb` | dictionary verbs that COSYtools can conjugate | word (lemma), `level` (the verb's own level), definition, example, IPA, emoji, relations, `slot_level` and `review` |
| `verb-prep` | dictionary verbs with governance data in COSYtools (preposition or case) | same card plus `preposition`/`prepositions`, `pattern`, `case` and `common_mistake`; relations; `slot_level` and `review` mark a card drawn below the slot level |
| `phrasal-verb` | `vocabulary/<lang>/<level>/phrasal_verbs.json` | word (without "to"), definition, example, IPA, emoji, up to 2 `synonyms`, `tool` (the COSYtools page for the verb, e.g. `en-verb-prep:wake up`) |

- **Relations:** `antonyms` appear at every level when the entry has them; `synonyms` and `derivatives`
  start at B1, matching the word-family work in the curriculum. Derivatives keep the part of speech,
  e.g. `immune (adjective)`; placeholders such as `no_antonym` are dropped.

- **Build:** `npm run build:daily` (also part of `npm run build`). Defaults to the current month plus 13.
  Every existing month file is refreshed, not only the generated horizon, so a dictionary change reaches the
  older files too. Published days (before today) keep their picks; an ineligible pick (entry removed, newly
  excluded, failing a quality rule) is replaced, a retired ID is re-pointed through `shared/id-aliases.json`,
  and a card shown at two levels on the same day is repaired. Future days are recomputed on every run, so an
  entry the old schedule never reached is not starved; because the picker is deterministic, that sequence is
  stable from one day to the next. `--repair-from YYYY-MM-DD` moves the boundary (default: today).
- **Picking:** deterministic. A pick is the least recently used eligible entry at its level, with a hash of
  (slot, language, level, date, id) breaking ties, so no entry returns inside min(90, pool/2) days. A day
  never shows the same entry at two levels. Verb slots prefer a verb at the slot's own level but fall back
  to the cumulative pool rather than repeat a handful of advanced verbs every few days.
- **Quality rules (`scripts/lib/daily-calendar.cjs`, shared by the build and the validator).** For `word`, `noun` and `adjective`:
  a single lexeme; a real definition (12+ characters, not the word or the example); an example that uses the word as a
  word (a simple inflection is fine, a compound is not: "bound" is not satisfied by "northbound") and is not a quotation
  of it; an emoji at A1-A2; not a template stub (a definition or example identical across 3+ headwords once the headword
  is masked, e.g. "Terme désignant X."); not a fragment of a longer phrase ("as in caveat emptor"); not an inflected form
  described as one ("the past tense of drink"); not a proper name (a capitalised headword outside German; German
  capitalises every noun, so its country names are listed in `exclude.json`). City names are not dictionary
  entries at all; countries are kept.
  Register labels such as "Formal / Literary noun:" are removed from the card definition.
- **Phrasal-verb rules:** `phrasal_verbs.json` also holds modals ("Can I"), polite formulas, bare particles ("out") and
  trend phrases ("upward trend"). A pick is verb + particle(s) (2-4 words, last word a particle or preposition, no leading
  modal/pronoun/"be"), its example must use the particle, and a leading "to" is dropped ("to stand out" and "stand out" are one
  entry). Idioms that are not phrasal verbs ("fall prey to") are in `exclude.json`.
- **Verb slots and COSYtools.** `verb` and `verb-prep` only feature verbs the tools can drill, taken from
  `shared/cosytools-verbs.json`, a snapshot written by `node scripts/sync-cosytools-verbs.cjs ../COSYtools` (conjugation lists
  per language, plus the governance lists and full governance records for en, fr, it, de, el; Russian has no governance dataset yet).
  Re-run it when COSYtools adds or removes verbs, then `npm run build:daily`; `npm run validate` fails if a pick is no longer in the snapshot.
  Pools are **cumulative**: the B1 pool holds every eligible verb up to B1, and the card's `level` is the verb's own level.
  A card drawn below the slot level carries `slot_level` and `review: true` so clients can say "Review for C1" instead of
  presenting an A2 verb as C1 material.
- **Verb-prep rules:** a `verb-prep` card must carry a governed `preposition` and a `pattern`; the pattern must contain the
  preposition. Entries whose own pattern does not demonstrate the preposition (for example an instrumental "con" in Italian)
  are skipped rather than shown as a misleading drill. When the governance record has several examples, the card uses the
  first one that shows the preposition, so the drill demonstrates what it asks the learner to guess.
- **Editorial filter:** `daily/<lang>/calendar/exclude.json` lists entries that are never featured
  (`{"<slot>": {"<id>": "<word>"}}`). `idioms.json` also holds collocations and phrasal verbs, so `idiom` needs it.
  The `idiom` slot also rejects meta examples that only quote the expression ("He uses the phrase … in conversation")
  and examples shorter than 15 characters; the card must show the expression in a real sentence.
- **Hand edits:** `daily/<lang>/calendar/overrides.json`, `{"<slot>": {"2026-12-25": {"B1": "<entry id>"}}}`.
- **Languages and levels:** only slots/languages in `daily/calendar-config.json` are built. A level whose eligible
  pool is below `minPool` (15 for `word`, `noun` and `adjective`, 15 for `verb`, 30 for `verb-prep`) is skipped, because it would repeat too often;
  clients fall back to the nearest published level and say so. Today: `idiom` en, fr, it, ru (A2-C2);
  `word` en, fr, it, ru, el (A1-C2); `noun` en, fr, it, ru, el, de; `adjective` en, fr, it, ru, el, de
  (levels below a 15-entry pool are skipped); `phrasal-verb` en (A2-C1, minPool 55); `verb` en, fr, it, ru, el, de;
  `verb-prep` en (A1-C2), fr (A1-C2), it (A1-C2), el (A1-C2).
  The advanced `word` pools are thin (16-23 entries for C1), so a C1 word repeats within a 30-day month. Publishing the
  level with a few repeats is more useful than omitting C1 and showing the nearest level instead; the repeat gap is still
  at least `pool/2` days.
  The advanced fr/it/ru idiom levels come from `vocabulary/<lang>/<level>/idiom.json`; those entries are marked
  `status: "needs_review"` in the source. They are published so B1-C2 are not empty, but they still need native-speaker
  review. Malformed Russian headwords found during the audit are listed in `daily/ru/calendar/exclude.json`.
  Italian has 55 `phrasal_verbs.json` entries at A2 but they are ordinary verbs, so it is not enabled; fr, ru and el have none.
- **Advanced verb slots:** the C1/C2 verb pools are empty or nearly empty in most languages, so those slots show
  cumulative review cards with `review: true` and `slot_level: "C1"`/`"C2"` instead of pretending an A2 verb is C1
  material. Expanding the advanced verb dictionaries is the durable fix; the picker deliberately does not re-label them.
- **Validation:** `npm run validate` fails if a pick no longer exists, is excluded or ineligible, its card is out of date,
  a month is missing a day, the same entry appears at two levels on one day, a future pick returns inside the spacing
  window, or `daily/manifest.json` is missing or stale. `npm run test:daily` covers the same rules, the manifest links
  and the committed calendars.

## CORS & Hosting

All JSON files in this directory are hosted statically via GitHub Pages at
`https://cosylanguages.github.io/COSYdictionary/daily/<lang>/<type>.json` (legacy files) and
`https://cosylanguages.github.io/COSYdictionary/daily/<lang>/calendar/<slot>/<month>.json` (calendars).

GitHub Pages automatically serves static assets with `Access-Control-Allow-Origin: *` headers, ensuring seamless client-side `fetch()` capabilities across all COSY web applications without proxy requirements.

---

## Schema Specifications

The legacy idiom files follow [`schemas/daily.schema.json`](../schemas/daily.schema.json), which also describes the speaking and writing formats now kept in COSYpractice. Fun facts live in COSYlanguages `data/daily/<lang>/facts.json`.

### Idiomatic Expressions (`idioms.json`, legacy)
```json
[
  {
    "id": "en:idiom:1",
    "idiom": "Piece of cake",
    "real_meaning": "Something that is very easy to accomplish",
    "example": "Don't worry about the grammar quiz; it will be a piece of cake!",
    "audio": null
  }
]
```

---

## Supported Languages & Entry Counts

| Code | Language | Idioms (legacy) | Status |
|------|----------|-----------------|--------|
| `en` | English | 30 | Full production set |
| `fr` | French | 10 | Placeholder (needs review) |
| `it` | Italian | 10 | Placeholder (needs review) |
| `ru` | Russian | 10 | Placeholder (needs review) |
| `el` | Greek | 10 | Placeholder (needs review) |
| `es` | Spanish | 10 | Placeholder (needs review) |
| `de` | German | 10 | Placeholder (needs review) |
| `pt` | Portuguese | 10 | Placeholder (needs review) |
| `hy` | Armenian | 10 | Placeholder (needs review) |
| `ka` | Georgian | 10 | Placeholder (needs review) |
| `ba` | Bashkir | 10 | Placeholder (needs review) |
| `br` | Breton | 10 | Placeholder (needs review) |
| `cv` | Chuvash | 10 | Placeholder (needs review) |
| `tt` | Tatar | 10 | Placeholder (needs review) |

See [`TODO.md`](./TODO.md) for details on outstanding native-speaker review items.
