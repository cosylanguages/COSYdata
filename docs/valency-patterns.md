# Valency patterns

`valency` records the complement patterns a verb or verb idiom takes. It is metadata,
not learner-facing text: the labels are language-neutral, and the same label means the
same complement role in every language. Language-specific case government belongs in
`governs_case`.

The machine-readable source of truth is [`shared/valency-patterns.json`](../shared/valency-patterns.json).
It defines every allowed pattern and the allowed set for each language. The audit is:

    npm run audit:valency
    npm run check:valency

`check:valency` fails on an unknown pattern, a pattern not allowed for the entry's
language, a duplicate pattern, an empty array, or a `transitivity`/`valency` conflict.
Missing valency is report-only.

## Pattern families

| Family | Examples | Meaning |
| --- | --- | --- |
| Direct object | `sth`, `sb`, `sb/sth` | The verb takes a thing, a person, or either. |
| Two objects | `sb sth`, `sb sb`, `sth to sb`, `sth for sb`, `sb for sth` | Recipient/beneficiary plus thing, or two person objects. |
| Prepositional object | `to sb`, `with sb/sth`, `about sb/sth`, `about sth`, `on sb`, `on sb/sth`, `on sth`, `in sth`, `at sb/sth`, `for sb`, `for sb/sth`, `of sb/sth`, `of sth`, `from sb/sth`, `from sth`, `through sth`, `after sb`, `after sb/sth`, `over sth`, `without sth`, `against sth`, `between sth`, `as sth`, `into sth`, `into sb/sth`, `out of sth`, `like sb/sth`, `upon sb/sth`, `against sb/sth`, `onto sb/sth`, `around sb/sth`, `towards sb/sth` | The verb selects a preposition and an object. |
| Clause | `that-clause`, `wh-clause`, `if-clause` | A finite clause complement. |
| Non-finite | `to-infinitive`, `bare infinitive`, `gerund`, `to gerund` | An infinitival or gerund complement. |
| Predicative | `adj`, `as adj`, `sb adj` | An adjective complement, with or without an object. |
| Place | `to a place`, `from a place`, `in a place`, `at a place`, `for a place` | A place complement where the preposition is part of the verb's meaning. |
| Complex | `sth with sth`, `sth on sth`, `sth in sth`, `sth into sth`, `sth from sb`, `sb/sth from sth`, `sb/sth from gerund`, `sb to sth`, `sb on sth`, `sb to sb`, `sb/sth as sth`, `sb with sth`, `sb about sth`, `sb from gerund`, `sb that-clause`, `sb of sth`, `sth to sth`, `sth from sth`, `sth on sb`, `sth against sth`, `sth in sb`, `sth towards sth`, `sth onto sb` | Two complements where the second is selected by the verb. |

Use the smallest set that describes the entry. Do not add a new pattern for a one-off
sentence; add it to `shared/valency-patterns.json` only when it recurs or when a
language needs it.

## Per-language notes

The `languages` object in `shared/valency-patterns.json` lists the allowed labels and a
short mapping for each language. The important mappings are:

| Language | `sth` | `sb` | `to sb` | Notes |
| --- | --- | --- | --- | --- |
| en | thing object | person object | recipient | `bare infinitive` for modals; `as adj` for `come across as`. |
| de | `etw` | `jdn` | `jdm` | Record accusative/dative in `governs_case`; no gerund. Dative-object verbs use `transitive` with `governs_case: "dative"`. Ditransitive verbs use `sb sth` with `governs_case: ["accusative", "dative"]`. |
| es | `algo` | `alguien` | `a alguien` | Personal `a` does not change the `sb` label. |
| fr | `qqch` | `qqn` | `à qqn` | Record `à`/`de` in the pattern label. |
| it | `qc` | `qn` | `a qn` | Clitic doubling does not change the label. |
| pt | `algo` | `alguém` | `a alguém` | Prepositions carry the role. |
| el | `κάτι` | `κάποιον` | `σε κάποιον` | `να` + verb is recorded as `to-infinitive` for now. |
| ru | `что` | `кого` | `кому` | Case government belongs in `governs_case`. |
| hy | `ինչ-որ բան` | `ինչ-որ մեկը` | `ինչ-որ մեկին` | Case government belongs in `governs_case`. |
| ka | `რაღაც` | `ვინმე` | `ვინმეს` | Case and screeve patterns belong in `governs_case`. |
| ba, br, cv, tt | local equivalent | local equivalent | local equivalent | Use the complement role, not the surface case. |

## Backfill order

1. English A1 lexical verbs. **Done:** 223 of 243 A1 verbs carry `valency`; the 20
   without it are intransitive, impersonal or ambitransitive verbs with no selected
   complement.
2. English A2 lexical verbs and A2 verb idioms. **Done:** 379 lexical verbs and 9 verb
   idioms carry `valency`; the 10 verbs without it are intransitive and have no selected
   complement.
3. English B1 lexical verbs and verb idioms. **Done:** 390 lexical verbs and 10 verb
   idioms carry `valency`; the 17 verbs without it are intransitive or ambitransitive and
   have no selected complement. All 26 B1 phrasal verbs already carried it.
4. English B2 lexical verbs and verb idioms. **Done:** 257 lexical verbs and 16 verb
   idioms carry `valency`; the 27 verbs without it are intransitive or ambitransitive and
   have no selected complement. All B2 phrasal verbs already carried it.
5. English C1 and C2 lexical verbs and verb idioms. **Done:** 204 C1 lexical verbs and
   8 C1 verb idioms, plus 173 C2 lexical verbs and 5 C2 verb idioms, carry `valency`.
   The 15 lexical verbs without it are intransitive and have no selected complement.
6. German. **Done for A1-B2:** 315 entries carry `valency` and `governs_case`; C1/C2 are intentionally absent from the German dictionary. 34 transitivity values were corrected: 13 dative-object verbs became `transitive`; four A1 verbs with a recipient became `ditransitive`; three verbs with a direct object plus a prepositional object became `complex_transitive`; 13 A2 intransitive verbs with a selected preposition or dative object became `prepositional` or `transitive`; and two copular idioms with a fixed prepositional phrase became `prepositional`.
7. Spanish. **Done for A1-B2:** 82 A1, 84 A2, 22 B1 and 33 B2 entries carry `valency` (221 total); C1 and C2 were removed on 2026-12-08. Direct objects use `governs_case: "accusative"`; ditransitive verbs use `sb sth` with `["accusative", "dative"]`; `presentar` uses `sb sb`. Copular `estar` uses `adj` and `in a place`; `in a place` is accepted for copular verbs. Five transitivity values were corrected: four copular idioms with a fixed prepositional phrase became `prepositional` (`estar en la luna`, `estar en las nubes`, `estar hasta las narices`, `estar como pez en el agua`), and `atribuir` became `complex_transitive` for `atribuir algo a alguien/algo`.
8. French. **Done for all levels:** 78 A1, 123 A2, 35 B1, 38 B2, 13 C1 and 64 C2 entries carry `valency` (351 total). French has no `governs_case`; direct objects use `sth`, `sb` or `sb/sth`, ditransitive verbs use `sth to sb` or `sb sb`, and copular verbs use `adj` or `sb/sth`. `apprécier` uses `gerund`; `s'appeler` is copular with `sb`. Eighteen transitivity values were corrected: eleven copular idioms with a fixed prepositional phrase became `prepositional`, four fixed idioms with no object became `intransitive`, `rapporter` became `complex_transitive`, and `présenter` keeps `ditransitive` with the new `sb sb` pattern.
9. Italian. **Done for all levels:** 85 A1, 111 A2, 76 B1, 22 B2, 15 C1 and 54 C2 entries carry `valency` (363 total). Italian has no `governs_case`; direct objects use `sth`, `sb` or `sb/sth`, ditransitive verbs use `sth to sb` or `sb sb`, and copular verbs use `adj` or `sb/sth`; `chiamarsi` is copular with `sb`. Twenty transitivity values were corrected: twelve copular idioms with a fixed prepositional phrase became `prepositional`, and eight fixed idioms with no external object became `intransitive`.
10. Portuguese. **Done for A1-A2:** 77 A1 and 83 A2 entries carry `valency` (160 total). Portuguese has no `governs_case`; direct objects use `sth`, `sb` or `sb/sth`, ditransitive verbs use `sth to sb` or `sb sb`, and copular verbs use `adj` or `sb/sth`. One transitivity value was corrected: `assistir` became `prepositional` for `assistir a algo`. Greek and Russian are next.
11. Armenian, Georgian, Bashkir, Breton, Chuvash, Tatar.

When a verb has more than one sense, keep the valency on the entry that owns the sense.
If a second sense needs a different pattern, split the entry and give each sense its own
`valency`.

## Audit output

`npm run audit:valency` writes:

- `reports/valency.md` — coverage by language, form and level, pattern frequency, and
  the current report-only missing list.
- `reports/valency.json` — the same data for tooling.

The audit does not require valency on intransitive, impersonal or ambitransitive verbs
with no selected complement. It does require a compatible pattern when `transitivity`
is `transitive`, `ditransitive`, `prepositional`, `copular` or `complex_transitive`.
