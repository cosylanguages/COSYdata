# Italian idiom CEFR levels — 2026-12-08

## Scope

All 882 Italian entries with `form: idiom` were re-levelled. The old set was an
almost exact fifth split, which is a generation quota rather than a CEFR
judgement.

| Level | Entries | Share |
| --- | ---: | ---: |
| A2 | 49 | 5.6% |
| B1 | 210 | 23.8% |
| B2 | 253 | 28.7% |
| C1 | 328 | 37.2% |
| C2 | 42 | 4.8% |

## Method

The starting point was a composite easiness score built from four signals:

1. **Frequency.** Google Books Ngram Viewer, Italian corpus, 2000–2019, was
   queried for every headword. Where the full string returned no data because it
   was longer than the n-gram window, the longest attested prefix was used and
   the entry was marked as a prefix fallback. `wordfreq` Italian phrase frequency
   and the median `wordfreq` Zipf score of the content words were used as
   independent frequency signals.
2. **Component difficulty.** The highest CEFR level of the headword's tokens that
   exist as Italian vocabulary entries. A rare component (`catinelle`, `lucciole`,
   `altarini`, `braghe`) raises the floor.
3. **Length.** Longer fixed strings are harder to process and were given a small
   penalty.
4. **Register.** Formal, literary and archaic entries were not allowed below B2.

The weighted score was ranked and cut into initial bands (A2 10%, B1 15%, B2 30%,
C1 35%, C2 10%). The bands were then adjusted with frequency caps, component and
length floors, and a manual review of the A2 and C2 extremes. The final
distribution above is the result, not a target.

## Sources

- **Google Books Ngram Viewer**, Italian corpus, 2000–2019:
  <https://books.google.com/ngrams>.
- **wordfreq** Italian frequency data: <https://pypi.org/project/wordfreq/>.
- The repository's own Italian vocabulary levels were used for component
  difficulty.
- PolylexFLE was consulted but not used as an authority: it is partial and
  internally inconsistent. No published idiom-specific CEFR list for Italian was
  used. The levels are evidence-informed editorial assignments.

## Borderline decisions retained

| Idiom | Level | Why it is borderline |
| --- | --- | --- |
| `rompere il ghiaccio` | B2 | very common, but the image is not transparent |
| `in bocca al lupo` | B2 | frequent formula, but the literal image is opaque |
| `piovere a catinelle` | C1 | common weather idiom, but `catinelle` is rare |
| `menare il cane per l'aia` | C1 | well known, but low phrase frequency and opaque |
| `rammaricarsi di` | B1 | a transparent verb + preposition phrase, not a figurative idiom |

## Verification

`npm run build`, `npm run validate`, all `audit:*` scripts and all `test:*`
scripts pass with this state.
