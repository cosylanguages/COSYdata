# Multi-definition cleanup, 2026-12-05

Reduced entries with more than one definition from **83** to **6**.

## What changed

- **60 English phrases** now have one correct definition. Many carried two to
  four near-duplicate glosses; several carried definitions of a component
  word instead of the phrase, for example `raise your hand`, `be quiet`,
  `good morning`, `see you` and `happy birthday`.
- **5 English nouns** lost an explanatory second sentence that repeated the
  first definition: `software developer`, `milkshake`, `sushi`, `philosopher`
  and `taco`.
- **12 colour adjectives** lost a duplicate colour gloss: six Georgian and six
  Armenian entries.
- Four examples were corrected so they contain the headword:
  `with regard to`, `get the ball rolling`, `be quiet`, `gain traction` and
  `walk a fine line`.

## Remaining

Six adjectives still carry two genuinely different senses:

- `ru:neulovimyy:adjective`
- `pt:elusivo:adjective`
- `it:elusivo:adjective`
- `fr:lusif:adjective`
- `de:elusiv:adjective`
- `es:elusivo:adjective`

They are the next sense-splitting pilot.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
