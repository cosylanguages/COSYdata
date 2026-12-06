# English A1 action nouns needing form/POS correction

These 20 entries have `form: noun` and `pos: noun`, but their headwords are
verb-object or verb-adverb phrases. They were given `unit_type: collocation`
during the unit-type backfill. Changing `form` requires an ID rename and an
alias, so it is left for a separate migration.

| ID | Headword |
| --- | --- |
| `en:brush-teeth:noun` | brush teeth |
| `en:clean-the-house:noun` | clean the house |
| `en:come-home:noun` | come home |
| `en:cook-dinner:noun` | cook dinner |
| `en:do-homework:noun` | do homework |
| `en:do-the-laundry:noun` | do the laundry |
| `en:do-the-shopping:noun` | do the shopping |
| `en:get-dressed:noun` | get dressed |
| `en:go-to-bed:noun` | go to bed |
| `en:go-to-school:noun` | go to school |
| `en:go-to-work:noun` | go to work |
| `en:have-breakfast:noun` | have breakfast |
| `en:have-dinner:noun` | have dinner |
| `en:have-lunch:noun` | have lunch |
| `en:take-a-nap:noun` | take a nap |
| `en:take-a-shower:noun` | take a shower |
| `en:take-out-the-trash:noun` | take out the trash |
| `en:walk-the-dog:noun` | walk the dog |
| `en:wash-the-dishes:noun` | wash the dishes |
| `en:watch-tv:noun` | watch TV |

Suggested correction: `form: verb`, `pos: verb`, `unit_type: collocation`,
a `transitivity` value, and a new ID ending in `:verb` with an alias from the
old ID.
