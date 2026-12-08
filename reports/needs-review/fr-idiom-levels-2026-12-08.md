# French idiom CEFR levels — 2026-12-08

## Scope

All 791 entries with `language: fr` and `form: idiom` were reviewed and re-levelled.
The previous levels were an almost exact fifth split, which is a generation quota,
not a CEFR judgement. The new distribution is:

| Level | Entries | Share |
| --- | ---: | ---: |
| A2 | 89 | 11.3% |
| B1 | 114 | 14.4% |
| B2 | 225 | 28.4% |
| C1 | 274 | 34.6% |
| C2 | 89 | 11.3% |

## Rubric

Each idiom was placed on the CEFR scale using the usual four questions:

1. **Frequency.** How often does the expression occur in edited French? Google
   Books Ngram Viewer, French corpus, 2000–2019, was queried for all 791 idioms.
   The average annual frequency was used as a usage proxy. `wordfreq` French
   frequencies were used for the component words, so an idiom made only of common
   words was not pushed up merely because the exact phrase is absent from Ngram.
2. **Transparency.** How much of the meaning can be recovered from the words?
   The overlap between the headword and its French definition was used as a rough
   proxy, then checked by hand. A transparent image (`avoir le vertige`,
   `faire une promenade`) sits lower than an opaque one (`donner le change`,
   `mener par le bout du nez`).
3. **Lexical and structural difficulty.** The highest CEFR level of the component
   entries, the presence of rare or literary words (`orfraie`, `éteignoir`,
   `casaque`, `grégoriennes`), and the length of the fixed string were considered.
4. **Register and cultural load.** Familiar expressions that learners meet early
   (`avoir la pêche`, `poser un lapin`) were not pushed to C1 merely because they
   are informal. Literary, archaic, legal and culture-bound expressions were moved
   up.

The whole list was then read and adjusted by hand. No row was assigned by its
position in the file.

## Sources and checks

- **Google Books Ngram Viewer**, French corpus, 2000–2019:
  <https://books.google.com/ngrams>. Frequencies for all 791 idioms were fetched.
- **wordfreq** French frequency data: <https://pypi.org/project/wordfreq/>.
- **Bonin, P., Méot, A., & Bugaiska, A. (2013).** Norms and comprehension times
  for 305 French idiomatic expressions. *Behavior Research Methods*, 45,
  1259–1271. <https://doi.org/10.3758/s13428-013-0331-4>. The published
  familiarity, subjective-frequency and compositionality ratings cover 57 of the
  791 idioms; they were used as a sanity check, not as a direct level mapping.
- **PolylexFLE** (Todirascu et al.) was consulted but not used to override the
  review. It covers only part of the list and is internally inconsistent: it
  labels `mener par le bout du nez` A1 and `donner le change` A1.
- **Beacco** reference vocabularies were checked for the component words. They are
  word lists, not idiom lists, so they cannot supply an idiom level directly.

## Borderline decisions retained

These are the entries where two adjacent levels are defensible. The assigned level
is the one that best matches the rubric above; they are listed so a later reviewer
can find them quickly.

| Idiom | Level | Why it is borderline |
| --- | --- | --- |
| `avoir carte blanche` | B2 | transparent, but the institutional image is not A2 |
| `avoir le cafard` | B1 | very common, but the image is opaque |
| `casser les pieds` | B1 | familiar and frequent, but not neutral register |
| `donner le change` | C1 | frequent in edited prose, but fully opaque |
| `être comme un poisson dans l'eau` | B1 | transparent image, but the comparison is fixed |
| `faire profil bas` | B2 | frequent, but the military image is not transparent |
| `mettre les pieds dans le plat` | B2 | common, but the social image needs cultural knowledge |
| `mener par le bout du nez` | C1 | common, but the image is opaque and the construction fixed |
| `poser un lapin` | B2 | familiar, but the meaning is wholly idiomatic |
| `se mettre martel en tête` | C2 | archaic lexical core (`martel`) |
| `tirer les marrons du feu` | C2 | literary fable allusion |
| `vouer aux gémonies` | C2 | Latin allusion and formal register |

## ID normalization

The same pass found 176 French idiom IDs that had lost accented letters,
apostrophes or the preposition `à`. They were rebuilt from the headword with the
repository slug rules:

- lowercase;
- `œ` → `oe`, `æ` → `ae`;
- accents folded;
- apostrophes and punctuation → hyphen;
- `à` kept as `a`.

Examples:

```text
fr:tenir-tte:idiom                 -> fr:tenir-tete-a:idiom
fr:mettre-la-main-la-pte:idiom     -> fr:mettre-la-main-a-la-pate:idiom
fr:passer-du-coq-lne:idiom         -> fr:passer-du-coq-a-l-ane:idiom
fr:avoir-le-compas-dans-lil:idiom  -> fr:avoir-le-compas-dans-l-oeil:idiom
```

Every old ID has an alias in `shared/id-aliases.json`. No idiom is referenced by
another vocabulary entry, so the rename did not require relation edits. Indexes,
daily calendars, statistics and exports were rebuilt.
