# Needs review: en-sense-collisions (en)

The last 32 English entries whose definition was a verb but whose form was noun, adjective or adverb, and whose proper id was already taken by a verb entry. Handled as follows.

## Retired as duplicates (30)

Each had the same meaning as the entry it now aliases to. Old ids are recorded in `shared/id-aliases.json`. For 23 of them a short, simple extra example sentence was copied into the surviving entry (up to three examples). The four C1 academic variants (`think`, `change`, `show`, `say`) and `adjudicate` were retired without copying their examples, because those sentences are too hard for the A1 verb entries.

| Retired id | Now aliases to |
| --- | --- |
| `en:troubleshoot:noun` | `en:troubleshoot:verb` |
| `en:disagree:adjective` | `en:disagree:verb` |
| `en:get:noun` | `en:get-along-with:phrasal_verb` |
| `en:make:noun` | `en:make-new-friends:phrase` |
| `en:hire:noun` | `en:hire:verb` |
| `en:relax:noun` | `en:relax:verb` |
| `en:complain:noun` | `en:complain:verb` |
| `en:solve:noun` | `en:solve:verb` |
| `en:blame:noun` | `en:blame:verb` |
| `en:collect:noun` | `en:collect:verb` |
| `en:understand:noun` | `en:understand:verb` |
| `en:download:noun` | `en:download:verb` |
| `en:connect:noun` | `en:connect:verb` |
| `en:double:noun` | `en:double:verb` |
| `en:lie:noun` | `en:lie:verb` |
| `en:protect:noun` | `en:protect:verb` |
| `en:shout:noun` | `en:shout:verb` |
| `en:whisper:noun` | `en:whisper:verb` |
| `en:misunderstand:noun` | `en:misunderstand:verb` |
| `en:interrupt:noun` | `en:interrupt:verb` |
| `en:express:noun` | `en:express:verb` |
| `en:mention:noun` | `en:mention:verb` |
| `en:fit:noun` | `en:fit:verb` |
| `en:reserve:noun` | `en:reserve:verb` |
| `en:cancel:noun` | `en:cancel:verb` |
| `en:think:adjective` | `en:think:verb` |
| `en:change:adjective` | `en:change:verb` |
| `en:show:adjective` | `en:show:verb` |
| `en:say:adjective` | `en:say:verb` |
| `en:adjudicate:noun` | `en:adjudicate:verb` |

## Kept as real second senses (2)

| New id | Sense | Replaces |
| --- | --- | --- |
| `en:look-appear:verb` | have a particular appearance ("You look very happy") | `en:look:adjective` |
| `en:propose-marry:verb` | ask someone to marry you | `en:propose:noun` |

The first-sense entries `en:look:verb` and `en:propose:verb` gained `sense`, `sense_label`, `sense_group` and `sense_index` (additive), as the unit-model check requires for multi-sense words.

## Judgement calls to confirm

- `get` and `make` (entries about "get along" and "make friends") were aliased to the existing phrases `get along with` and `make new friends`, not to the verbs `get` and `make`. Confirm that is the intended home.
- `collect` (hobby sense), `connect` (internet), `reserve` and `lie` were treated as the same sense as the existing verb, not separate senses.
- Levels: the retired entries were mostly A2 while the surviving verbs are A1/A2; no survivor's level was changed.

## Visible side effect: daily calendars

The 30 retired entries were scheduled in the noun/adjective/word calendars. An alias cannot re-point a "noun of the day" to a verb, so the script re-picked those days: 28 dates changed, of which 5 were already in the past (2026-09-09, 2026-11-18, 2026-11-22, 2026-11-26, 2026-12-03) and 23 are today or later. Please check whether you want the past dates restored.
