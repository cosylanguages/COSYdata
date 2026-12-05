# Sense groups — 2026-12-05

301 entries in 143 audit groups were given `sense_group` and `sense_index`. The Chuvash
`ҫу` pair was handled separately, so the repository now has 150 groups.

`sense_index` follows the existing entry order in the vocabulary files. That is a stable
starting point, not a claim that the first entry is the primary sense. The groups below
need a semantic order review.

## Groups with three senses

| Group | Current order |
| --- | --- |
| `en:account` | bank account, online service, description |
| `en:call` | telephone, shout, give a name |
| `en:card` | bank card, greeting card, playing card |
| `en:case` | container, instance, legal matter |
| `en:figure` | shape, body shape, number |
| `en:fine` | feeling well, good enough, thin |
| `en:form` | document, shape, type |
| `en:hold` | carry, organize an event, contain |
| `en:keep` | retain, continue, record |
| `en:light` | not dark, pale, not heavy |
| `en:note` | paper money, written message, musical sound |
| `en:order` | restaurant request, command, sequence |
| `en:paper` | material, newspaper, academic article |
| `en:point` | score, idea, critical moment |
| `en:space` | area, empty area, outer space |
| `en:support-noun` | technical help, help, prop |
| `en:tip` | advice, extra money, pointed end |

## Word/form splits

These words have senses under more than one `form`. The group slug includes the form so
that noun and verb/adjective senses do not collide.

| Group | Senses |
| --- | --- |
| `en:mean-adjective` | stingy, unkind |
| `en:mean-verb` | signify, intend |
| `en:play-noun` | fun activity, theatre |
| `en:play-verb` | game, music |
| `en:right-adjective` | correct, moral |
| `en:right-noun` | direction, entitlement |
| `en:run-noun` | jog, series |
| `en:run-verb` | move fast, manage |
| `en:support-noun` | technical help, help, prop |
| `en:support-verb` | give assistance, hold up |
| `en:work-noun` | job, creation |
| `en:work-verb` | perform a job, function |

## Chuvash homographs

`cv:cu:noun` (`ҫу`, butter/oil) and `cv:su:noun` (`ҫу`, summer) share the group
`cv:su`. The transliteration is ambiguous; confirm the group slug before adding more
`ҫу` senses.

## Missing labels

`en:space:noun` has `sense` but no `sense_label`; it is part of the remaining 138-label
batch.
