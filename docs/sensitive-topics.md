# Sensitive-topic tag (retired)

**Status: retired on 2026-12-10. The tag is no longer applied to any entry.**

## Why it was retired

The `sensitive-topic` tag (`tags: ["sensitive-topic"]`) was introduced so that an app could hide entries dealing with death, violence, weapons, drugs, alcohol, religion, sex, abuse or gambling in a children's or school setting.

The school has no children among its students, so the tag had no consumer. It was removed from the 30 English entries that carried it. No script, test or build step depended on it, and no other language ever used it.

## Rule going forward

Do not add `sensitive-topic` (or a similar content-warning tag) to entries. Sensitive vocabulary is taught like any other vocabulary, at the level its frequency and difficulty warrant. The vocabulary itself (for example `death`, `weapon`, `cancer`, `alcohol`, `violence`) stays in the dictionary at its normal level.

## If a children's audience is ever added

The entries that carried the tag at retirement are listed below, so the tag could be restored mechanically. A children's setting should be defined first, for example with the planned `age` field (`children` 6-11, `teens` 12-17, defined in `docs/database-first-content-architecture.md`), and the tag should only be applied to entries a children's course would actually teach. Words that are never taught to children (adult-only vocabulary) should stay untagged.

Formerly tagged (30): `abuse` (B2), `alcohol` (B1), `alcoholic` (B2), `bomb` (B1), `breast` (B2), `cancer` (B1), `death` (A2), `draft-conscription` (B2), `drug` (A2), `gamble` (B2), `gambling` (B2), `grave` (B1), `gun` (B1), `hell` (B2), `mad-mentally-ill` (B2), `pipe-smoking` (B1), `pub` (B1), `punch` (B2), `sex` (B1), `sexual` (B2), `sexually` (B2), `shell-ammunition` (B2), `shoot` (B1), `shot-firing` (B2), `swear` (B1), `swearing` (B1), `violence` (B2), `violent` (B1), `violently` (B2), `weapon` (B1).

Older reports under `reports/` that describe the tag as intentional metadata (for example `reports/english-audit-2026-12-07.md` and `reports/english-editorial-closeout-2026-12-08.md`) are historical records of the earlier decision and were left unchanged.
