# English B1 entries tagged as verbs that are not verbs

These entries have `form: verb` but their word and definition describe a
noun, adjective, adverb, preposition, phrase, or an inflected form. They
were left without `transitivity`. Fixing them means renaming the id suffix
and adding an alias in `shared/id-aliases.json`.

## Adjectives

`dramatic`, `gradual`, `slight`, `rapid`, `whole`, `general`, `overall`,
`overprotected`, `trapped`.

## Nouns

`transition`, `balance`, `similarity`, `transformation`, `defeat`,
`sponsor`, `research`, `conflict`, `loyalty`, `empathy`, `tolerance`,
`communication`, `misunderstanding`, `commitment`, `intimacy`,
`volunteer`, `petition`, `campaign`, `stress`, `cure`, `protest`,
`debate`, `vote`, `suspect`, `evidence`, `conclusion`, `justification`,
`proof`, `view`, `contradiction`, `criticism`, `controversy`, `rescue`,
`experiment`, `result`, `cause`.

## Adverbs

`gradually`, `rapidly`, `steadily`, `dramatically`, `significantly`,
`slightly`, `generally`, `undoubtedly`, `certainly`, `obviously`,
`arguably`.

## Prepositions

`unlike`, `behind`.

## Phrases and inflected forms

| Id | Word | Problem | Suggested form |
| --- | --- | --- | --- |
| `en:to-stand-out:verb` | to stand out | includes the infinitive particle | `phrase` / `stand out` |
| `en:remain-stable:verb` | remain stable | verb + adjective phrase | `phrase` |
| `en:steady-growth:verb` | steady growth | noun phrase | `phrase` |
| `en:upward-trend:verb` | upward trend | noun phrase | `phrase` |
| `en:downward-trend:verb` | downward trend | noun phrase | `phrase` |
| `en:plucking:verb` | plucking | gerund, not base form | `noun` or base verb `pluck` |
| `en:toyed:verb` | toyed | past tense, not base form | base verb `toy` |

The noun, adjective, adverb and preposition entries also need a new id
suffix such as `:noun`, `:adjective`, `:adverb` or `:preposition`.
