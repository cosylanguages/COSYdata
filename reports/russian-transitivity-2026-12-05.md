# Russian verb transitivity, 2026-12-05

Tagged **51** Russian verbs that had no `transitivity`.

| Value | Entries |
| --- | ---: |
| `transitive` | 44 |
| `intransitive` | 4 |
| `prepositional` | 3 |

The validator's `transitivity missing` count fell from 6,175 to 6,124.

## Notes

- `зависеть от`, `бороться с` and `ссылаться` are `prepositional` because the
  object is introduced by a fixed preposition.
- `служить примером`, `препятствовать`, `стоить` and `быть должным` are
  `intransitive`: they do not take a direct accusative object.
- The remaining Russian verbs with a direct object are `transitive`.

## Left for review

Two entries are not verbs and were deliberately left without `transitivity`:

- `ru:smena-paradigmy:verb` — the headword `смена парадигмы` is a noun phrase.
- `ru:dolzhen:verb` — `должен` is a short predicative modal, not a lexical verb.

See `reports/needs-review/russian-transitivity-2026-12-05.md`.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
