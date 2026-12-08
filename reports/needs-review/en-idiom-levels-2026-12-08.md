# English idiom CEFR levels — 2026-12-08

## Scope

All 749 English entries with `form: idiom` were re-levelled. The old set was an
almost exact fifth split, which is a generation quota rather than a CEFR
judgement.

| Level | Entries | Share |
| --- | ---: | ---: |
| A2 | 13 | 1.7% |
| B1 | 224 | 29.9% |
| B2 | 258 | 34.4% |
| C1 | 243 | 32.4% |
| C2 | 11 | 1.5% |

## Method

The starting point was a composite easiness score built from four signals:

1. **Frequency.** Google Books Ngram Viewer, English corpus, 2000–2019, was
   queried for every headword. Where the full string returned no data because it
   was longer than the n-gram window, the longest attested prefix was used and
   the entry was marked as a prefix fallback. `wordfreq` English phrase frequency
   and the median `wordfreq` Zipf score of the content words were used as
   independent frequency signals.
2. **Component difficulty.** The highest CEFR level of the headword's tokens that
   exist as English vocabulary entries. A rare component (`petard`, `aspersions`,
   `Gordian`) raises the floor.
3. **Length.** Longer fixed strings are harder to process and were given a small
   penalty.
4. **Register.** Formal, literary and archaic entries were not allowed below B2.

The weighted score was ranked and cut into initial bands (A2 10%, B1 15%, B2 30%,
C1 35%, C2 10%). The bands were then adjusted with frequency caps, component and
length floors, and a manual review of the A2 and C2 extremes. The final
distribution above is the result, not a target.

## Sources

- **Google Books Ngram Viewer**, English corpus, 2000–2019:
  <https://books.google.com/ngrams>.
- **wordfreq** English frequency data: <https://pypi.org/project/wordfreq/>.
- The repository's own English vocabulary levels were used for component
  difficulty.
- No published idiom-specific CEFR list for English was used. The levels are
  evidence-informed editorial assignments, not an official CEFR mapping.

## Borderline decisions retained

| Idiom | Level | Why it is borderline |
| --- | --- | --- |
| `break the ice` | B1 | very frequent, but the image is opaque |
| `spill the beans` | C1 | common, but the exact phrase is less frequent than its components suggest |
| `bite the bullet` | C1 | common in edited prose, but the image is fully opaque |
| `the elephant in the room` | B2 | frequent and transparent once known, but the metaphor is cultural |
| `Achilles' heel` | C1 | classical allusion; the component `Achilles` is not a vocabulary entry |
| `Pyrrhic victory` | C2 | learned allusion and low phrase frequency |

## Verification

`npm run build`, `npm run validate`, all `audit:*` scripts and all `test:*`
scripts pass with this state.
