# Collocation files by CEFR level

Date: 2026-12-17

English now has one collocation file per level:

| File | Entries |
| --- | --- |
| `vocabulary/en/a2/collocations.json` | 8 |
| `vocabulary/en/b1/collocations.json` | 8 |
| `vocabulary/en/b2/collocations.json` | 9 (the eight requested plus `have an impact on`) |
| `vocabulary/en/c1/collocations.json` | 8 |
| `vocabulary/en/c2/collocations.json` | 27 |

The C1 and C1/C2 lists shared five items (`give rise to`,
`have far-reaching implications`, `categorically deny`, `inextricably linked`,
`wholly inadequate`). They are stored once, at C1.

## Existing entries moved to the requested level

- `do homework` A1 → A2
- `make a mistake` B1 → A2
- `keep in touch` A2 → B1
- `save money` A2 → B1
- `give rise to` B1 → C1
- `reach a consensus` B2 → C2
- `strike a balance` B2 → C2
- `mutually exclusive` C1 → C2

## Schema note

Noun collocations use `unit_type: phrase` rather than `unit_type: collocation`.
The schema disallows `countability` and `plural_form` on `unit_type:
collocation`, but a noun phrase needs them, so the file name carries the
collocation grouping while the unit type stays `phrase`.

## Other languages

The other 13 languages still need their own
`vocabulary/<lang>/<level>/collocations.json` files for the same lists. The
English entries are the reference; the German and French B2 academic entries
from `reports/needs-review/b2-academic-2026-12-17.md` cover part of the B2 set.

## Sources and checks

Definitions and examples follow the request. Forms were checked against the
existing dictionary entries and standard monolingual dictionaries. No new
external corpus was downloaded.
