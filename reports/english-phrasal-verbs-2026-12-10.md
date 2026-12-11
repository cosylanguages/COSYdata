# English phrasal-verb coverage — 2026-12-10

## Result

| Measure | Before | After |
| --- | ---: | ---: |
| English entries | 49,679 | 50,202 |
| `form: phrasal_verb` entries | 60 | 563 |
| Normalized learner-list phrasal verbs covered | 280 / 676 | 599 / 676 (88.6%) |
| Curated CEFR phrasal verbs covered | 135 / 216 | 216 / 216 |
| Word-family nouns linked to a phrasal verb | 0 | 20 |

New entries: 523 (503 phrasal verbs, 20 nouns). No existing ID was renamed or
removed, so `shared/id-aliases.json` is unchanged.

New phrasal verbs by wave and level:

| Wave | A1 | A2 | B1 | B2 | C1 | C2 | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1–2 (curated CEFR list + high-frequency fill) | 3 | 30 | 78 | 46 | 10 | 7 | 174 |
| 3 (common A2 + tech verbs) | 0 | 58 | 14 | 6 | 0 | 0 | 78 |
| 4 (B1 core) | 0 | 0 | 123 | 0 | 0 | 0 | 123 |
| 5 (B2 core) | 0 | 0 | 0 | 57 | 0 | 0 | 57 |
| 6 (remaining core + advanced) | 0 | 1 | 16 | 28 | 13 | 0 | 58 |
| 7 (final genuine list) | 0 | 0 | 1 | 5 | 4 | 0 | 10 |
| 8 (last three) | 0 | 0 | 2 | 1 | 0 | 0 | 3 |
| **Total added** | **3** | **89** | **234** | **143** | **27** | **7** | **503** |

Total `form: phrasal_verb` entries by level after the work:

| Level | Entries |
| --- | ---: |
| A1 | 6 |
| A2 | 102 |
| B1 | 267 |
| B2 | 150 |
| C1 | 30 |
| C2 | 8 |

Unit types: 384 `phrasal_verb`, 179 `prepositional_verb`. 169 entries are
separable, 391 are not. 35 multi-sense groups cover 69 sense entries.

## Sources and method

1. **englishcue/english-phrasal-verbs** (GitHub, CC BY-SA 4.0): 216 curated
   phrasal verbs with CEFR levels and definitions. Before this batch, 81 of the
   216 were missing; all 81 were added.
2. **English Vocabulary Profile (EVP)** phrasal-verb rows were used to
   cross-check level and sense decisions. Where the curated list and real usage
   disagreed, the modern, frequency-led level won.
3. **minddory phrasal-verb dataset** (`/tmp/pv_build.json`, 3,350 records with
   definitions, examples and a 0–5 frequency marker) supplied the candidate
   pool. After normalizing placeholders (`something`, `someone`, `sb`, `sth`,
   parentheticals and slash alternatives), 676 genuine two-to-four-word
   candidates remained. The dictionary now covers 599 of them (88.6%).
4. **A normalized learner list** (`/tmp/mind_pv.json`, 1,064 keys with CEFR
   levels) supplied the level signal for the common core. The same normalizer
   removed inflected forms, `be`/`get` passive patterns, idioms, collocations
   and slash artifacts.
5. **English Wiktionary** supplied the IPA for each component word. Multi-word
   entries join the component transcriptions.
6. **COSYtools** `shared/cosytools-verbs.json` supplied the governance list.
   `come from` is the only new verb already in that list and carries
   `related_forms: ["COSYtools:en-verb-prep:come from"]`.

Every new entry has:

- a monolingual English definition that does not contain the headword;
- an example that contains the headword (or a natural inflected form);
- `pos`, `unit_type`, `transitivity`, `separable` and, where selected, `valency`;
- `object_position` for separable transitive verbs;
- a valid `theme`/`sub_theme` from `schemas/themes.json`;
- `domain: general`, `no_emoji`, `no_antonym`, `updated: 2026-12-10`.

## Level adaptation

Definitions and examples were written to the level of the entry, not copied
from a higher-level source.

- A1/A2 entries use short clauses, concrete nouns and the present or simple
  past: `bend over` — “To move the top part of your body forwards and down.” /
  “She bent over to pick up the coin.”
- B1 entries use one subordinate idea and common abstract nouns: `figure out`
  — “To understand or solve something.” / “I cannot figure out this puzzle.”
- B2 entries use the more abstract wording the sense needs: `reconcile`-style
  verbs such as `come to terms with` are kept out of A2, and `act on`, `allow
  for`, `reflect on`, `revolve around` are written with B2 vocabulary.

Multi-sense verbs use `sense`, `sense_label`, `sense_group` and `sense_index`.
Each sense has its own definition and example at its own level. The 34 groups
include `go away`, `fill up`, `switch off`, `take out`, `turn around`,
`blow up`, `go off`, `come to`, `put up` and `wipe out`.

## Coverage against the learner list

The normalized learner list has 676 genuine candidates. 599 are now covered
(88.6%). The remaining 77 are concentrated in three groups:

- **Artifacts and inflected forms** (about 62): `bring / with`, `drop / off`,
  `let / in`, `point / out`, `blow / up`, `check / out`, `does not agree with`,
  `runs out`, `sets in`.
- **Collocations and idioms** (about 15): `go to`, `get to`, `mean to`,
  `ought to`, `feel sorry for`, `go together`, `live together`,
  `work together`, `stay together`, `come together`, `set fire to`,
  `get hold of`, `pick it up`, `break it to`, `bring it on`, `not hear of`,
  `not stand for`, `get/be carried away`, `get/be caught up in`, `have at`.
- **Genuine lower-frequency phrasal verbs** (0). All three were added in wave 8.

The dictionary now covers every curated CEFR item and 88.6% of the normalized
learner list; the rest of the list is normalization noise and multi-word
collocations that are not phrasal verbs.

## COSYtools

`shared/cosytools-verbs.json` has 249 English governance records. Only
`come from` among the new verbs matched one. The other 502 need records in
`COSYtools/tools/en/verb-prep/`. The COSYtools repository is not in this
workspace, so it was not modified. The exact record shape is documented in the
`COSYtools handover` section below, and the machine-readable list is
`reports/english-phrasal-verbs-2026-12-10.json` (563 rows with ID, headword,
level, sense, definition, transitivity, valency, separable flag, object
position, particle, example and link status).

## COSYtools

`shared/cosytools-verbs.json` has 249 English governance records. Only
`come from` among the new verbs matched one. The other 431 need records in
`COSYtools/tools/en/verb-prep/`. The COSYtools repository is not in this
workspace, so it was not modified. The exact record shape is documented in the
`COSYtools handover` section below, and the machine-readable list is
`reports/english-phrasal-verbs-2026-12-10.json` (492 rows with ID, headword,
level, sense, definition, transitivity, valency, separable flag, object
position, particle, example and link status).

### COSYtools handover

For each row without a link, add one `verb-prep` record keyed by the headword:

```json
{
  "headword": "act on",
  "particle": "on",
  "level": "B2",
  "transitivity": "prepositional",
  "valency": ["on sth"],
  "examples": [
    "The police acted on a tip.",
    "We acted on the advice of our lawyer."
  ],
  "common_mistake": "Do not confuse 'act on' with 'act for' (represent someone)."
}
```

The English conjugation table already covers the base verb for every entry, so
only the particle, valency and examples are new. `come from` already exists and
is the model to copy.

## Validation

- `npm run build` — passes; 14 pages, 14 PWA shells, 16 export files,
  50,202 rows.
- `npm run validate` — passes; dictionary pages, PWA shells, relations,
  conjugation registry, exports, daily calendars and practice feeds are fresh.
- `npm run audit:content` — 0 definitions containing the headword, 0 wrong
  script, 0 English-looking non-English entries. No English phrasal-verb entry
  appears in the CEFR readability list.
- `npm run audit:valency` — 0 problems after adding `up sth`, `off sth`,
  `from sb`, `across sb/sth`, `around sth`, `over sb` and `sb for sb`.
- `npm run audit:units` — no new gated findings.
- `reports/quality.json` — 0 findings across 50,202 entries.
- All 24 `test:*` suites pass.

## Remaining backlog

1. COSYtools records for 502 verbs.
3. A second sense for verbs that currently carry only their primary sense
   (`call up` = phone / summon; `run down` = hit / criticize / lose power;
   `take in` = understand / deceive / accommodate; `work out` = exercise /
   solve / amount to). The primary senses are present; the secondary senses
   need their own level-appropriate entries.
4. Regional and dated verbs (`chivvy up`, `mug up`, `swot up`, `toddle off`)
   are deliberately excluded until a regional-variety task covers them.
