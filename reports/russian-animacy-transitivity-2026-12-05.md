# Russian animacy and verb transitivity, 2026-12-05

Filled two grammatical fields on **1,460 Russian entries** at A1–B2.

| Field | Value | Entries |
| --- | --- | ---: |
| `animacy` | inanimate | 1,010 |
| `animacy` | animate | 112 |
| `transitivity` | transitive | 229 |
| `transitivity` | intransitive | 109 |
| **Total fields** | | **1,460** |

No entry received both fields: animacy applies to nouns, transitivity to verbs.

## Source and rule

The analysis used `pymorphy3`, which reads the OpenCorpora morphological
dictionary. It was installed temporarily for this batch and is not a repository
dependency.

A field was written only when **every** parse with the target part of speech
agreed:

- nouns: all `NOUN` parses have the same `animacy` value;
- verbs: all `INFN`/`VERB` parses have the same `transitivity` value.

Multiword units and entries with conflicting parses were left untouched. That
is why the batch does not cover every remaining gap.

## Effect

| Audit field | Before | After |
| --- | ---: | ---: |
| Russian nouns at A1–B2 missing `animacy` | 1,388 | **266** |
| Verbs/verb idioms at A1–B2 missing `transitivity` | 6,230 | **5,892** |

The 266 remaining animacy gaps are mostly ambiguous dictionary parses, proper
names, or nouns the analyser does not recognise. The transitivity gap still
contains multiword verb idioms, which a single-token analyser cannot classify.

## Verification

- `npm run build`
- `npm run build:daily -- --from 2026-09-01 --months 20`
- `npm run validate`
- `npm run audit:units`: 0 `pos`/`form` mismatches
- quality audit: 5,178 findings, 0 new
- all 14 test suites pass
