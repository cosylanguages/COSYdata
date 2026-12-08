# Needs review: en-oxford-nouns-1 (en)

Levels, definitions and IPA for these 43 nouns were written from general lexicographic knowledge and cross-checked against `cefrpy` estimates and Oxford 3000 membership. No EVP/CEFR-J lookup was possible in the authoring environment, so levels are editorial estimates.

| Item | Question |
| --- | --- |
| Levels | `king`, `queen`, `prince`, `princess`, `tool`, `owner`, `thief`, `wheel`, `diamond` are set at A2; many wordlists place several at A1. `sailor` is B1 although `cefrpy` says A1. Confirm against EVP. |
| `jelly` | British sense (gelatin dessert) vs American sense (fruit spread). Definition follows the British sense; needs a regional-variety entry for US `jelly`/`jam`. |
| `web` | Skipped: spider's web vs the Web (internet) are separate senses needing separate entries. |
| `nail`, `pipe`, `shell`, `pole` | Only the most common concrete sense is covered; fingernail, smoking pipe, bullet shell and geographic pole are separate senses still to add. |
| `priest` | Defined for some Christian traditions only; other religions use the word with different scope. Review wording. |
| `servant`, `prince`, `princess`, `king`, `queen`, `crown` | Placed in society/social_structures; confirm theme with maintainers. |
| `acid` | Countability marked countable (also uncountable in chemistry). |
| Emoji | Only `tool`, `diamond`, `prince`, `princess`, `crown` were given emoji; others set to no_emoji. |
| Fix | Corrected `ever` IPA from /ˈev.ər/ to house style /ˈev.ə/ (US /ˈev.ɚ/); introduced by the earlier pilot commit. |

## Status 2026-12-08

- Levels aligned with Oxford 3000: `prince`, `princess`, `diamond`, `nail` and `pipe` are B1; `king`, `queen`, `tool`, `owner`, `thief` and `wheel` are A2; `sailor` B1 was confirmed.
- Added senses: `web` spider's web, `nail` fingernail, `pipe` smoking pipe and `pole` geographic pole.
- `priest` wording is already limited to “some Christian churches”; left unchanged.
- `acid` now carries a usage note for the uncountable chemistry sense.
- Twenty-fifth pass added the `jelly` US fruit-spread sense with UK/US usage notes, and the `shell` artillery-projectile sense tagged `sensitive-topic`. No secondary noun sense from this report remains open.

## Status 2026-12-08 (thirtieth pass)

- `priest` moved from `work/professions_jobs` to `religion/general`.
- The definition is now religion-neutral: “a person who performs religious ceremonies and duties”.
- The example is neutral: “The priest led the ceremony.”
