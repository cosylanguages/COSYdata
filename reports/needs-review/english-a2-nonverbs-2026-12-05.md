# English A2 entries tagged as verbs that are not verbs

These entries have `form: verb` but their word and definition describe
another part of speech. They were left without `transitivity`. Fixing them
means renaming the id suffix and adding an alias in `shared/id-aliases.json`.

| Id | Word | Current definition | Suggested form |
| --- | --- | --- | --- |
| `en:counterfeit:verb` | counterfeit | Made in exact imitation of something valuable with intent to deceive. | adjective |
| `en:domesticated:verb` | domesticated | Tamed and kept as a pet or on a farm. | adjective |
| `en:forward:verb` | forward | Toward a future time or event. | adverb |
| `en:away:verb` | away | To store or discard something. | adverb; definition needs rewrite |
| `en:let-s:verb` | Let's | Used to make a suggestion involving yourself and others. | expression |
| `en:of:verb` | of | Belonging to or relating to something. | preposition |
| `en:other:verb` | other | Different from the one already mentioned. | adjective or determiner |
| `en:hand:verb` | hand | Used in phrases presenting contrasting ideas. | noun; definition looks like `on the other hand` |
| `en:that:verb` | that | Used to introduce a statement or opinion. | determiner, pronoun or conjunction |
| `en:course:verb` | course | Used to express agreement or obviousness. | noun; definition looks like `of course` |
| `en:as:verb` | as | Used to state role or comparison. | preposition or conjunction |
| `en:similar:verb` | similar | Having qualities close to another thing. | adjective |
| `en:sure:verb` | sure | Certain and confident about a fact. | adjective |
| `en:certain:verb` | certain | Completely sure without any doubt. | adjective |
| `en:unsure:verb` | unsure | Not feeling confident or certain about something. | adjective |
| `en:i:verb` | I | Used by a speaker to refer to self. | pronoun |
| `en:such:verb` | such | Of the type previously mentioned. | determiner |

The multiword modal expressions (`have to`, `be able to`, `would like`,
`You should`, `Let's`, and similar) are also phrases rather than single
verbs. They were given `complex_transitive` for now so the verb gate can
close, but they should eventually become `form: expression` or
`form: phrase`.
