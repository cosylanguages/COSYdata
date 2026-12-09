# Russian idiom CEFR levels — 2026-12-08

## Scope

All 511 Russian entries with `form: idiom` were re-levelled. The old set was an
almost exact fifth split, which is a generation quota rather than a CEFR
judgement.

| Level | Entries | Share |
| --- | ---: | ---: |
| A2 | 4 | 0.8% |
| B1 | 118 | 23.1% |
| B2 | 165 | 32.3% |
| C1 | 216 | 42.3% |
| C2 | 8 | 1.6% |

## Method

The starting point was a composite easiness score built from four signals:

1. **Frequency.** Google Books Ngram Viewer, Russian corpus, 2000–2019, was
   queried for every headword. Many entries are extended variants of a shorter
   idiom; where the full string returned no data, the longest attested prefix was
   used and the entry was marked as a prefix fallback. `wordfreq` Russian phrase
   frequency and the median `wordfreq` Zipf score of the content words were used
   as independent frequency signals.
2. **Component difficulty.** The highest CEFR level of the headword's tokens that
   exist as Russian vocabulary entries. Because Russian case forms often do not
   match the dictionary headword, the component median Zipf score carried more
   weight here than in English or Italian.
3. **Length.** Longer fixed strings are harder to process and were given a small
   penalty.
4. **Register.** Formal, literary and archaic entries were not allowed below B2.

The weighted score was ranked and cut into initial bands (A2 10%, B1 15%, B2 30%,
C1 35%, C2 10%). The bands were then adjusted with frequency caps, component and
length floors, and a manual review of the A2 and C2 extremes. The final
distribution above is the result, not a target.

## Sources

- **Google Books Ngram Viewer**, Russian corpus, 2000–2019:
  <https://books.google.com/ngrams>.
- **wordfreq** Russian frequency data: <https://pypi.org/project/wordfreq/>.
- The repository's own Russian vocabulary levels were used for component
  difficulty.
- No published idiom-specific CEFR list for Russian was used. The levels are
  evidence-informed editorial assignments.

## Borderline decisions retained

| Idiom | Level | Why it is borderline |
| --- | --- | --- |
| `выводить из себя` | B1 | frequent and transparent, but the construction is fixed |
| `читать между строк` | B1 | frequent, but the image is opaque |
| `сжигать мосты` | B2 | common, but the metaphor is strong |
| `ахиллесова пята` | C1 | classical allusion, but very frequent |
| `гусь лапчатый` | C2 | idiomatic and low-frequency, but still recognisable |

## Verification

`npm run build`, `npm run validate`, all `audit:*` scripts and all `test:*`
scripts pass with this state.
