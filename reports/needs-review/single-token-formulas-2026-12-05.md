# Single-token formula classification — 2026-12-05

82 single-token `form: phrase` entries were given `pos`, `unit_type` and `register`.
Their IDs keep the `:phrase` suffix so that no references need to be rewritten.

Sources checked: the definitions and examples already in this repository, plus standard
dictionary part-of-speech labels. No external dictionary was fetched for this batch.

## Judgment calls

| Entry | Field | Value | Why it needs review |
| --- | --- | --- | --- |
| `en:please` | `pos` | `interjection` | Also an adverb (`please sit down`). |
| `de:bitte` | `pos` | `interjection` | Also a particle/adverb; German grammars differ. |
| `ru:da` | `pos` | `particle` | Russian yes/no words are usually particles, but some grammars call them interjections. |
| `ru:pozhaluista` | `pos` | `particle` | Politeness particle; the standalone answer use could be an interjection. |
| `el:nai`, `el:ochi` | `pos` | `particle` | Greek yes/no words; particle is the usual school classification. |
| `fr:oui` | `pos` | `adverb` | French yes word; `interjection` is also defensible. |
| `it:si` | `pos` | `adverb` | Italian yes word; `interjection` is also defensible. |
| `it:certo` | `pos` | `adverb` | Also an adjective (`certo` = certain). |
| `it:all-angolo` | `pos`, `unit_type` | `adverb`, `collocation` | A prepositional phrase, not a greeting; `all'angolo` is two orthographic words. |
| `ru:udachi` | `pos` | `interjection` | A genitive noun used as a fixed good-luck formula. |
| `es:bienvenido`, `fr:bienvenue`, `it:benvenuto`, `pt:bem-vindo` | `pos` | `interjection` | These are adjectives used as welcome formulas; `adjective` is also defensible. |
| `fr:desole`, `it:scusa`, `it:scusi` | `pos` | `interjection` | Adjective/verb forms used as apology formulas. |
| `it:piacere` | `pos` | `interjection` | Noun/verb used as a first-meeting formula. |
| `fr:d-accord` | `pos` | `interjection` | Also an adverbial phrase meaning "in agreement". |
| `en:okay` | `pos` | `interjection` | Also an adjective and adverb. |

## Not changed

- `form` stays `phrase` and the `:phrase` ID suffix stays. A later migration to
  `form: interjection` would require `shared/id-aliases.json` and reference updates in
  `functional-phrases/`, indexes and exports.
- The 28 single-token `form: idiom` entries are not part of this batch. The 19 Italian
  ones are ordinary adverbs, conjunctions, verbs or a gerund and need a separate
  reclassification.
