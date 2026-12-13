# View-level valency labels and A1 form policy — 2026-12-13

Two report-only items were left out of the particle/formless-unit repair because they need a separate linguistic or policy decision.

## 1. Non-canonical `cefr_views[level].valency` labels

`scripts/audit-valency.cjs` validates the top-level `valency` field against `shared/valency-patterns.json`. It does not validate `valency` inside `cefr_views`. Seven formula entries carry view-level labels outside the canonical set:

| Entry | File | Label |
| --- | --- | --- |
| `ba:ayza:phrase` | `vocabulary/ba/a2/communication.json` | `+ verb` |
| `de:lass-uns:phrase` | `vocabulary/de/a2/communication.json` | `+ infinitive` |
| `es:vamos:phrase` | `vocabulary/es/a2/communication.json` | `+ a + infinitive` |
| `br:deomp:phrase` | `vocabulary/br/a2/communication.json` | `+ da + place/infinitive` |
| `el:pame:phrase` | `vocabulary/el/a2/communication.json` | `+ σε + place` |
| `hy:ari:phrase` | `vocabulary/hy/a2/communication.json` | `+ subjunctive verb` |
| `ru:davay:phrase` | `vocabulary/ru/a2/communication.json` | `+ 1st-person plural verb` |

These are the “let’s” equivalents in each language. Mapping them to the canonical labels requires a language-specific grammar decision; for example, German `lass uns` takes a bare infinitive, but the Armenian and Russian constructions have no exact canonical equivalent. They were left unchanged rather than guessed.

## 2. A1 parity form policy

`reports/a1_parity.md` still lists `particle` and `phrasal_verb` as “not an allowed form at A1”. `scripts/a1-parity.cjs` mirrors the allowed-form list in `docs/a1-policy.md`, which predates the formless particle and postposition model. The report is report-only and is not part of `npm run validate`. Updating it would change A1 policy, so it was left for a separate decision.
