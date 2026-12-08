# Needs review: en-sensitive (en)

28 Oxford 3000 words on sensitive topics added, at your instruction. Each has one neutral, factual primary entry. Levels follow Oxford/cefrpy and match existing neighbours (`die`/`dead` A1, `kill` A2, `war` A1).

| Level | Words |
| --- | --- |
| A2 | `death`, `drug` |
| B1 | `gun`, `weapon`, `bomb`, `enemy`, `cancer`, `alcohol`, `god`, `grave`, `sex`, `pub`, `shoot`, `swear`, `swearing`, `violent` |
| B2 | `military`, `navy`, `violence`, `violently`, `abuse`, `alcoholic`, `hell`, `sexually`, `breast`, `punch`, `gamble`, `gambling` |

## Decisions made without explicit instruction (please confirm or change)

- **New tag `sensitive-topic`.** 24 of the 28 entries carry `tags: ["spoken", "sensitive-topic"]` so an app can hide them from children's or school settings. This tag did not exist before; it is a proposal. The four without it (`enemy`, `god`, `military`, `navy`) were judged institutional or neutral; `pub` is tagged because it refers to alcohol. Remove or rename the tag if you prefer another convention (for example a dedicated field).
- **Usage notes** on `drug`, `god`, `sex`, `swear`, `hell` explain other senses or register.
- **Primary senses chosen:** `sex` = male/female (as on forms); `swear` = use rude words (promise sense in the note); `shoot` = fire a weapon; `drug` = medicine or illegal substance; `grave` = burial place (the adjective "serious" is not covered); `abuse` = noun; `breast` = anatomical/medical definition.
- **Levels:** several are higher than `cefrpy` suggests (`gun`, `violent`, `sex`, `weapon`) to keep sensitive material out of the earliest levels. Adjust if you want strict CEFR alignment.

## Not added

`shot` (noun/verb; the past tense of `shoot` is recorded in that entry), `sexual` (not in the Oxford list), and the variants/function words below.

## Still missing from the Oxford 3000 (43)

- Abbreviations and regional variants: `cd`, `dvd`, `ms`, `ok`, `yeah`, `drugstore`, `millimetre`, `disk`, `skilful`, `skilfully`, `towards`, `farther`, `farthest`.
- Function words: `alongside`, `apart`, `aside`, `cannot`, `else`, `per`, `whatever`, `whoever`, `downward`, `upward`.
- Verbs with several senses: `cast`, `curb`, `curl`, `dare`, `engage`, `mount`, `pitch`, `pose`, `prospect`, `rid`, `seal`, `strip`, `stroke`, `trace`.
- Others: `ad` (id `en:ad:noun` is retired and cannot be reused), `bacteria`, `behalf`, `sack`, `self`, `spite`.

## Status 2026-12-08 — confirmed

The `sensitive-topic` tag is intentional metadata, not a validation rule. Twenty-six English entries now carry it: the original 24, the smoking-pipe sense of `pipe` and the artillery-projectile sense of `shell`. `enemy`, `god`, `military` and `navy` remain untagged because they are institutional or neutral. The policy is in `docs/sensitive-topics.md`.

## Status 2026-12-08 (thirty-first pass)

Thirty English entries now carry `sensitive-topic`.

- `shot` noun “act of firing a gun” added with `sensitive-topic`.
- `sexual` adjective added with `sensitive-topic`.
- `mad` “mentally ill” added with a dated/offensive usage note and `sensitive-topic`; the neutral “very foolish” sense is untagged.
- `draft` US “conscription” added with `sensitive-topic`.
