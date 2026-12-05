# Russian verb idiom transitivity, 2026-12-05

Added `transitivity` to **615** Russian verb idioms and to the one remaining
non-verbal core entry, `ru:dolzhen:verb`.

| Value | Entries |
| --- | ---: |
| `intransitive` | 533 |
| `transitive` | 62 |
| `ambitransitive` | 10 |
| `copular` | 11 |
| **Total** | **616** |

The validator's `transitivity missing` count fell from 4,923 to **4,549**.
All **374** Russian A1-B2 verb units now carry the field. The remaining 241
tagged entries are C1-C2 idioms; they were tagged for consistency but are
outside the validator's core gate.

## Method

The head verb of each idiom was parsed with `pymorphy3`, which records the
OpenCorpora `tran` and `intr` grammemes.

1. If the head verb is copular (`быть`, `стать`, `казаться`, `оказаться`,
   `оставаться`), the idiom is `copular`.
2. If a nominative subject precedes the verb, the idiom is a full clause and
   is `intransitive`.
3. If a direct accusative object immediately follows the verb before any
   preposition, the object slot is already filled and the idiom is
   `intransitive`.
4. Otherwise the head verb's own transitivity is used: `tran` ->
   `transitive`, `intr` -> `intransitive`, both -> `ambitransitive`.

The fixed expressions whose object is part of the idiom but not adjacent to
the verb were corrected by hand. Examples: `клевать носом`,
`разводить руками`, `кривить душой`, `собаку съел`, `наломать дров`,
`рубить с плеча`, `играть с огнём`, `не разлей вода`.

`ru:dolzhen:verb` remains in
`reports/needs-review/russian-transitivity-2026-12-05.md`: `должен` is a
short-form predicative modal, so `intransitive` only closes the schema gate.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
