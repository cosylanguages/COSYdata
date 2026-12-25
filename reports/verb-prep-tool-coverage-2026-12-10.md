# Verb + preposition coverage in COSYtools — 2026-12-10

COSYdictionary stores `transitivity: prepositional` on the verb but not the governed
preposition; the preposition itself lives in the COSYtools drill tools. This
report records how far those tools reach and what was added.

## Tools

| Language | Tool | File | Before | After |
| --- | --- | --- | ---: | ---: |
| English | `en-verb-prep` | `tools/en/verb-prep/data/verbs.json` | 248 | 698 |
| German | `de-praepositionen` | `tools/de/praepositionen/data/verbs.json` | 89 | 96 |
| French | `fr-regime` | `tools/fr/regime/data/verbs.json` | 256 | 265 |
| Italian | `it-reggenza` | `tools/it/reggenza/data/verbs.json` | 210 | 214 |
| Spanish | `es-regimen` | `tools/es/regimen/data/verbs.json` (+ nouns, adjectives) | 0 | 69 verbs, 18 nouns, 22 adjectives |

## Coverage against the dictionary

| Language | Prepositional verbs in COSYdictionary | Missing from the tool before | Added | Still missing |
| --- | ---: | ---: | ---: | ---: |
| English | 730 (valency with a preposition) | 467 | 450 | 17 (verb + noun collocations without a preposition) |
| German | 55 | 7 | 7 | 0 |
| French | 80 | 11 | 9 (2 already present) | 0 |
| Italian | 69 | 4 | 4 | 0 |
| Spanish | 0 (no tool existed) | — | 77 dictionary entries linked | 29 tool entries have no dictionary headword |

The German, French and Italian counts only cover entries whose `transitivity` is
`prepositional`. German was also checked against the 22 verbs whose `valency`
carries an English preposition label (`to sth`, `with sb`, `on sth`, …); all 22
are in the tool. Verbs that take a preposition optionally are not counted.

## What was added

**German** — `verzichten` (auf + Akk.), `aussteigen` (aus + Dat.),
`einsteigen` (in + Akk.), `nachfragen` (bei + Dat.), `klopfen` (an + Akk.),
`zusammenarbeiten` (mit + Dat.), `verhandeln` (über + Akk., mit + Dat.).

**French** — `équivaloir` (à), `attenter` (à), `se fonder sur` (sur),
`militer` (pour / contre), `contrevenir` (à), `acquiescer` (à),
`reposer sur` (sur), `se débattre avec` (avec), `délibérer` (de / sur).
`se fonder` and `remédier` already existed with the right regime.

**Italian** — `militare contro` (contro), `contravvenire a` (a),
`ruotare attorno a` (attorno a), `sorvolare su` (su).

Every record carries `pattern`, `level`, a monolingual `definition`, a
`grammar_rule` that names the case or contraction, `examples` and a
`common_mistake`. The dictionary entries gained the matching
`related_forms: ["COSYtools:<tool>:<key>"]` link so the card opens the drill.

**Spanish** — new tool. 69 verbs, 18 nouns and 22 adjectives with their
governed preposition, written from the dictionary entries where they exist and
from standard grammars where the dictionary has no entry yet: `pensar en`,
`contar con`, `depender de`, `acordarse de`, `atreverse a`, `consistir en`,
`soñar con`, `confiar en`, `quejarse de`, `tratarse de`, `miedo a`, `ganas de`,
`contento con`, `capaz de`, `dispuesto a` and the rest of the list in
`tools/es/regimen/data/`. 77 dictionary entries gained
`related_forms: ["COSYtools:es-regimen:<word>"]`.

## Still open

- Spanish reflexive verbs are keyed in the tool by their pronominal form
  (`acordarse`, `quejarse`) while the dictionary stores the base verb or has no
  entry. Those 29 tool entries carry no `vocabulary_id` and no dictionary link;
  they are listed in `reports/needs-review/es-regimen-2026-12-10.md`.
- The English tool has 17 verb + noun collocations (`take responsibility`,
  `lose weight`, …) that are not preposition drills and were left out.
- `fr-regime` lists `remédier` at B1 while the dictionary has C1; the level
  mismatch is flagged in `reports/needs-review/verb-prep-de-fr-it-2026-12-10.md`.
