# English A1 valency — review items

Task: define the canonical valency pattern set and backfill English A1 verbs from the
entry definitions and examples.

Source of truth: `shared/valency-patterns.json`. The assignments below follow the
entry's own definition and example. They are structurally valid; the notes mark the
cases where a second sense or a different transitivity reading could justify another
pattern.

| Entry | Current valency | Why it needs a second look |
| --- | --- | --- |
| `en:bathe:verb` | `sb` | The entry is ambitransitive. The example is transitive (`Bathe the dirty dog`), but the intransitive use is not represented. |
| `en:dress:verb` | `sb` | The example is intransitive (`Dress warmly`); the transitive use (`dress the baby`) is the one recorded. |
| `en:fit:verb` | `sb/sth` | `fit` can take a person or a thing; the example (`These shoes fit my feet`) is a body-part object. |
| `en:shave:verb` | `sth` | The entry records the object (`shave a beard`); the reflexive use (`shave yourself`) is not a separate pattern. |
| `en:shout:verb` | `at sb` | The entry is ambitransitive; the transitive `shout orders` use is not recorded. |
| `en:wake:verb` | `sb` | The example is intransitive (`Wake early`); the transitive `wake someone` use is the one recorded. |
| `en:whisper:verb` | `sth`, `to sb` | Both the thing said and the addressee are recorded; a single-sense entry may need a split. |
| `en:fly:verb` | none | This entry is the intransitive bird/aircraft sense. The transitive `fly a plane` sense is a different entry or a missing sense. |
| `en:play:verb` | `sth`, `with sb/sth` | The entry covers games and playing with someone; the example is intransitive (`Children play`). |
| `en:pay:verb` | `sth`, `for sth`, `sb` | `pay sb` and `pay for sth` are different frames; the entry may need a sense split. |
| `en:share:verb` | `sth`, `sth with sb` | Reclassified from `ditransitive` to `transitive`: `share sth with sb` is transitive plus a prepositional complement, not two objects. |
| `en:email:verb` | `sb sth`, `sth to sb` | Reclassified to `ditransitive`; the entry also has a `transitive` reading (`email the details`). |
| `en:text:verb` | `sb`, `sb sth` | Reclassified to `ditransitive`; `text sb` and `text sb sth` are both recorded. |
| `en:ask:verb` | `sb`, `sb sth`, `sb for sth`, `that-clause` | The entry is `ditransitive`; `ask sb sth` was added, but `ask sth` (ask a question) is a separate transitive frame. |
| `en:forgive:verb` | `sb`, `sb for sth` | The entry is `ditransitive`, but the recorded patterns are a person plus a reason. The literary `forgive sb sth` frame is not recorded. |
| `en:cost:verb` | `sth` | The subject is the priced thing; the object is the price. Confirm that `sth` is the intended object label. |
| `en:measure:verb` | `sth` | The entry is ambitransitive; the intransitive `the room measures three metres` use is not recorded. |
| `en:weigh:verb` | `sth` | The entry is ambitransitive; the intransitive `the bag weighs two kilos` use is not recorded. |
| `en:leave:verb` | `sth`, `to a place`, `for a place` | The entry combines leaving an object, leaving for a destination and leaving a place. A sense split may be cleaner. |
| `en:return:verb` | `sth`, `to a place` | The entry combines returning an object and returning to a place. A sense split may be cleaner. |
| `en:get:verb` | `sth`, `sb sth`, `to a place`, `adj` | `get` is highly polysemous; this is the core A1 set, not a complete valency inventory. |
| `en:set:verb` | `sth`, `sb adj` | The `set sb adj` frame is less common at A1; confirm the entry's sense. |
| `en:keep:verb` | `sth`, `sb adj`, `gerund` | The entry combines keep an object, keep someone in a state and keep doing something. A sense split may be cleaner. |

## Not changed

- `en:crawl`, `en:cry`, `en:dance`, `en:die`, `en:exercise`, `en:get-up`, `en:hurry`,
  `en:jump`, `en:relax`, `en:run`, `en:shop`, `en:shower`, `en:sit`, `en:sit-down`,
  `en:sleep`, `en:stand`, `en:stand-up`, `en:swim`, `en:undress` have no selected
  complement in their current sense. They are intransitive, impersonal or
  ambitransitive, and the audit treats missing valency as expected for them.
- `en:rain` and `en:snow` are impersonal and have no complement.

## Source

Entry definitions and examples in `vocabulary/en/a1/`. Pattern names and allowed sets
are in `shared/valency-patterns.json`. The audit is `npm run audit:valency`.
