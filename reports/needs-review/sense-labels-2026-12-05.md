# Sense labels — 2026-12-05

138 entries with `sense` but no `sense_label` were filled. Most labels are the `sense`
slug with hyphens replaced by spaces; the rest use a short gloss.

Sources checked: the definitions already in this repository and standard dictionary
glosses. No external dictionary was fetched for this batch.

## Labels to review

| Entry | Label | Why |
| --- | --- | --- |
| `en:challenge-language:verb` | question the truth | The `sense` slug is only `question`. |
| `en:challenge:verb` | test ability | Distinguishes the two `challenge` senses. |
| `en:mean:verb` | signify | Avoids repeating the headword in the label. |
| `en:rest:noun` | relaxation | The `sense` slug is `relaxation`. |
| `fr:est-cardinal:noun` | cardinal point | Default slug-to-words label. |
| `fr:visiter:verb` | visit | English cognate repeats the French headword. |
| `fr:tout-p:pronoun` | everything pronoun | Grammar label rather than a meaning. |
| `fr:meme-p:pronoun` | identical pronoun | Grammar label rather than a meaning. |
| `fr:tous-p:pronoun` | all people | Pronoun use, not a lexical sense. |
| `fr:toutes-p:pronoun` | all women | Pronoun use, not a lexical sense. |
| `it:molto-quantificatore:adverb` | large quantity | The entry is tagged `adverb`, but the label is quantifier-like. |
| `it:da:preposition` | origin or source | Preposition sense, not a content word. |
| `it:da-tempo:preposition` | starting time | Preposition sense, not a content word. |
| `de:topfen:noun` | curd cheese | Austrian synonym of `Quark`. |
| `es:tenis:noun` | sports shoes | Distinguishes from `zapatillas` = sneakers. |
| `es:vaqueros:noun`, `es:jeans:noun` | jeans | Two regional forms with the same label. |
| `br:meurzh:noun` | Tuesday | Capitalised day name. |
| `br:meurzh-miz:noun` | March | Capitalised month name. |

## French labels reviewed 2026-12-08

The French `sense_label` values were rechecked. All are now written in French; no English
label remains. The entries cited above now use the current IDs (`fr:est:noun`,
`fr:tout:pronoun`) and some no longer carry a `sense_label`.

## Not changed

- The `sense` slugs themselves are unchanged.
- The 28 single-token `idiom` entries still need the form/ID migration described in
  `reports/needs-review/single-token-idioms-2026-12-05.md`.
