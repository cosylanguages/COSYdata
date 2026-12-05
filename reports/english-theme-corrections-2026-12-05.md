# English theme corrections, 2026-12-05

Ten English nouns had a theme that contradicted their own definition. Their
definitions already described a body part or an insect; only the taxonomy fields
were wrong.

## Body parts moved to `health/body_parts`

| Entry | Old theme | New theme |
| --- | --- | --- |
| `en:ankle:noun` | `general/miscellaneous` | `health/body_parts` |
| `en:chin:noun` | `general/miscellaneous` | `health/body_parts` |
| `en:heel:noun` | `general/miscellaneous` | `health/body_parts` |
| `en:kidney:noun` | `general/miscellaneous` | `health/body_parts` |
| `en:lip:noun` | `general/miscellaneous` | `health/body_parts` |
| `en:liver:noun` | `general/miscellaneous` | `health/body_parts` |
| `en:lung:noun` | `general/miscellaneous` | `health/body_parts` |
| `en:wrist:noun` | `general/miscellaneous` | `health/body_parts` |

## Body substance

| Entry | Old theme | New theme |
| --- | --- | --- |
| `en:flesh:noun` | `general/miscellaneous` | `health/body_substances` |

## Insect

| Entry | Old theme | New theme |
| --- | --- | --- |
| `en:fly:noun` | `travel/general` | `animals/insects` |

The `fly` definition is “a small flying insect bug”, so `travel` was clearly
wrong. The body-part entries are now consistent with the majority of English
body-part nouns and with `docs/theme-taxonomy.md`, which places body parts under
`health`.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
