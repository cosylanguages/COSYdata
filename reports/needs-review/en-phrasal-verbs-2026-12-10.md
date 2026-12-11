# English phrasal verbs — review notes (2026-12-10)

## Level decisions to re-check against a learner corpus

The curated englishcue list and the EVP disagree on a few levels. These were
kept at the curated level but are the first candidates for a frequency check:

| Entry | Level used | Note |
| --- | --- | --- |
| `chill out` | B1 | Common in A2 learner speech. |
| `mess up` | B1 | Common in A2/B1. |
| `tell off` | B1 | Common in B1. |
| `throw up` | B1 | Common in A2/B1. |
| `try out` | B1 | Common in A2/B1. |
| `use up` | B1 | Common in A2/B1. |
| `warm up` | B1 | Common in A2/B1. |
| `come to` (amount) | B1 | The EVP lists the amount sense at B1. |
| `come to` (regain consciousness) | B2 | The EVP lists this sense at B2. |
| `put up` (suggest) | B2 | The EVP also lists a B1 "build" sense. |
| `put up` (accommodate) | B2 | Common in B1 travel contexts. |

## Senses not added

These verbs have further common senses that were not added in this batch. They
should be split into separate entries with `sense`/`sense_label` if the
dictionary needs them:

- `go for`: attack; try to get; apply to.
- `put up`: build; resist; offer.
- `take to`: begin doing something as a habit.
- `come to`: reach a situation; be a matter of.
- `get around`: become known; deal with.
- `go off`: explode; stop liking.
- `cut out`: stop working (of an engine); be suited for.
- `run over`: exceed a time limit; review.
- `turn around`: improve; complete a business deal.
- `call up`: summon; telephone (the phone sense is the entry).
- `run down`: criticize; lose power (the hit-with-a-vehicle sense is the entry).
- `take in`: deceive; make clothes narrower (the understand/accommodate senses are separate entries).
- `work out`: exercise; amount to (the solve sense is the entry).
- `set up`: arrange a meeting; trick someone (the establish sense is the entry).
- `pick up`: learn; collect (the lift sense is the entry).
- `put down`: criticize; write (the place-on-a-surface sense is the entry).
- `turn down`: reject (the reduce-volume sense is the entry).

## Wave 3–5 level decisions

Wave 3 put digital-register verbs at A2 (`zoom in`, `zoom out`, `scroll down`,
`scroll up`, `log off`, `print out`). They are common in A2 classroom and
workplace tasks and use concrete, visible actions. `sign in` and `stay behind`
are also A2; both appear in A2 coursebooks.

Wave 4 is the B1 core. Verbs such as `figure out`, `give off`, `hold back`,
`leave behind`, `look through`, `run by`, `see through` and `stand up to` are
B1 in the learner list and in EVP. `date back`, `hand off`, `kick in`,
`run down`, `side with` and `vote in` are the first candidates to move to B2
if a frequency check disagrees.

Wave 5 is B2. `act on`, `allow for`, `answer for`, `come of`, `deal in`,
`engage in`, `enter into`, `reflect on`, `rest on` and `revolve around` are
the core. `close in`, `do in`, `freak out`, `rip off`, `set on`, `shut up`,
`sneak up on` and `stress out` are informal or phrasal; they are kept at B2
because their grammar is simple but their register is not beginner-safe.

Wave 6 fills the remaining core. `eat in` is A2 because it is a concrete
everyday choice. `back off`, `come up to`, `get back to`, `get down to`,
`get up to`, `go ahead with`, `go back to`, `hang on to`, `hold on to`,
`meet up with`, `pop up`, `sit for`, `sleep with`, `stand with` and
`clean up after` are B1. `bring to`, `drive down`, `fly out`, `go through
with`, `hold in`, `live with`, `put in for`, `put through`, `blow off`,
`die on`, `do out`, `drink in`, `fly off`, `forget about`, `jump to`,
`lean in`, `lock on`, `mess around with`, `play in`, `punch in`, `rush out`,
`scream for`, `see in`, `sit with`, `stand over`, `turn back to`,
`turn over to` and `show in` are B2. `run up to`, `walk back`, `attend to`,
`back into`, `cry out for`, `do for`, `meet with`, `plunge into`,
`quarrel with`, `speak of`, `stand on`, `stand to` and `take for` are C1.
`stand to` takes a `to-infinitive` complement, not a noun object.

Wave 7 closes the genuine list. `fall in` is B1 (military formation; it
carries a `formation` sense label because `fall in love` is a separate A2
phrase). `creep out`, `have in`, `live in`, `freeze to` and `catch up in` are
B2. `read for`, `sit in`, `lay in` and `sit over` are C1. `sit over` is a
prepositional verb (`over sth`), not a separable phrasal verb.

Wave 8 adds the last three: `crush on` and `tap on` are B1, `come back from`
is B2. All three are prepositional (`on sb`, `on sth`, `from sth`). `crush on`
is informal and its example uses the present continuous form because the
simple present is rare.

## Spelling and regional notes

- `wash-up` (noun) is British. The American form is usually `washup` or the
  verb phrase `wash up`. No `region` tag was added because the pair is not in
  `shared/regional-forms.json` and no reciprocal entry exists.
- `comeback`, `cutback`, `giveaway`, `payback`, `runaway`, `sellout`,
  `shutdown`, `takeout`, `turnaround`, `wipeout` are written solid in British
  and American English. `break-in`, `hold-up`, `kick-off`, `let-down`,
  `mix-up`, `sign-up`, `split-up`, `warm-up` keep the hyphen.
- `setup` is the noun; `set up` is the verb. The noun entry links to
  `en:set-up:verb`.

## Valency

- `across sth` was added to `shared/valency-patterns.json` and to the English
  allowed list for `cut across`. It is a path/area pattern, parallel to
  `through sth`.
- `talk into` and `talk out of` use `complex_transitive` with `sb into sth`
  and `sb out of sth`. Both patterns already existed in the canonical list.
- `get around` (avoid) uses `around sb/sth`. The pattern already existed.

## COSYtools

Only `come from` is in the current English governance list. The other 502 new
phrasal verbs need `tools/en/verb-prep` records. The handover list is
`reports/english-phrasal-verbs-2026-12-10.json` (563 rows).
