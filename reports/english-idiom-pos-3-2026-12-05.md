# English idiom POS completion, 2026-12-05

Tagged the last 47 English idioms and proverbs that had no `pos`. English
idioms/proverbs now have complete POS coverage: 778 of 778.

Overall `pos` missing fell from 2,600 to 2,553.

## Counts after this batch

| POS | Entries |
| --- | ---: |
| `verb` | 400 |
| `noun` | 142 |
| `adjective` | 103 |
| `adverb` | 65 |
| `sentence` | 61 |
| `interjection` | 5 |
| `conjunction` | 1 |
| `preposition` | 1 |

## What was tagged

| POS | Entries |
| --- | --- |
| `verb` | `falling-into-place`, `playing-with-fire`, `walking-on-eggshells`, `facing-the-music`, `dodged-a-bullet`, `drawing-a-longbow`, `living-on-borrowed-time`, `raining-cats-and-dogs`, `zip-your-lip`, `wait-and-see`, `grasping-at-straws`, `gild-the-lily`, `eating-humble-pie`, `walking-a-tightrope` |
| `sentence` | `so-far-so-good`, `time-flies`, `easy-come-easy-go`, `your-guess-is-as-good-as-mine`, `picture-speaks-a-thousand-words`, `it-is-not-rocket-science`, `ball-is-in-your-court`, `cant-see-the-forest-for-the-trees`, `ears-are-burning`, `heads-will-roll`, `beware-of-greeks-bearing-gifts`, `you-can-say-that-again`, `time-will-tell`, `when-pigs-fly`, `you-live-and-learn`, `your-turn`, `no-hard-feelings`, `bark-is-worse-than-ones-bite`, `close-but-no-cigar`, `mums-the-word` |
| `adjective` | `first-come-first-served`, `not-playing-with-a-full-deck`, `hoist-with-ones-own-petard`, `hoist-by-ones-own-petard`, `quicker-than-the-eye` |
| `adverb` | `off-the-cuff`, `under-the-radar`, `to-make-matters-worse` |
| `interjection` | `speak-of-the-devil`, `small-world` |
| `noun` | `dollars-to-donuts` |
| `conjunction` | `as-well-as` |
| `preposition` | `under-the-aegis-of` |

## Judgement calls

These idioms can function in more than one category. The dominant use in the
entry's own example was chosen:

- `off-the-cuff` is adverbial in “delivered a speech completely off the cuff”,
  though it can also modify a noun.
- `dollars-to-donuts` is a noun phrase used predicatively (“It is dollars to
  donuts that…”).
- `no-hard-feelings` and `your-turn` are complete utterances, so they are
  `sentence` rather than `noun`.
- `hoist with/by one's own petard` is a participial adjective in the examples.
- `to make matters worse` is a discourse adverbial.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
