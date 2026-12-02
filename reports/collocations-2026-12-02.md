# Collocations and set phrases — 2026-12-02

## What "collocation" means in this repo

The schema already has a `collocations` field (`array of string`) on any entry, described as "Array of common collocations". That is the right place for a collocation: the headword stays one entry, and the chunks that it typically forms are listed on it (`make` → `make a decision`, `make a mistake`, `make money`). Before this change the field was used on 31 English entries only (all in the hotel/property domain), 93 strings in total.

Fixed expressions that are a unit in their own right (`by accident`, `sin embargo`, `auf jeden Fall`) are entries with `form: phrase`, not collocations.

## Counts after this change

| Language | Entries with collocations | Collocations | New headwords added |
| --- | --- | --- | --- |
| en | 49 | 147 | 0 |
| de | 24 | 75 | 6 |
| pt | 25 | 78 | 8 |
| es | 23 | 69 | 6 |
| it | 22 | 66 | 4 |
| ru | 21 | 63 | 4 |
| fr | 20 | 60 | 2 |
| el | 19 | 51 | 1 |
| ka, hy, br, tt, ba, cv | 0 | 0 | 0 |

Totals: **203 entries carry 609 collocations** (was 31 entries / 93 collocations). **31 headwords added**, **25 set phrases added**.

Coverage per language is deliberately shaped like a teaching list, not a random sample: 10 common nouns (money, time, work, water, book, car, food, weather, health, friend and their equivalents) and 8 high-frequency verbs (make/do/take/have/give/keep/pay/get and their equivalents), because verb–noun collocations are where learners make most mistakes.

## Headwords that were missing

Attaching collocations exposed gaps in core vocabulary. These words had no entry at all in their language and are now added, each with three collocations:

- Spanish: `problema`, `pregunta`, `error`, `salud`, `tiempo`, `clima`
- Portuguese: `problema`, `pergunta`, `erro`, `saúde`, `tempo`, `luz`, `som`, `história`
- German: `Frage`, `Problem`, `Idee`, `Zeit`, `Licht`, `Plan`
- Italian: `decisione`, `luce`, `suono`, `piano`
- French: `conseil`, `lumière`
- Russian: `план`, `звук`, `история`, `еда`
- Greek: `φως`

`Zeit` missing from German, `tiempo` from Spanish, `tempo` from Portuguese and `luz`/`som` from Portuguese are A1-level nouns. Their absence means the corpus had e.g. `Zeitdruck`-style compounds and idiom text but no base noun.

## Set phrases added (25)

`as usual`, `take part`, `in charge of`, `by accident`, `at first sight` (en); `sin embargo`, `por supuesto`, `de repente`, `en seguida`, `de todos modos` (es); `auf jeden Fall`, `auf keinen Fall`, `im Moment`, `zum Beispiel`, `hin und wieder` (de); `por exemplo`, `sem dúvida`, `de repente`, `em vez de`, `a propósito` (pt); `in ogni caso` (it); `вдруг` (ru); `για παράδειγμα`, `φυσικά`, `ξαφνικά` (el).

French needed nothing: `bien sûr`, `tout à coup`, `en fait`, `par contre`, `tout de suite` were already present.

## Structural finding: two theme registries disagree

`shared/themes.json` (the documented machine-readable taxonomy) and `schemas/themes.json` (the file the validator enforces) differ: nine themes exist only in `shared/themes.json` — `city`, `drinks`, `games`, `history`, `home`, `military`, `music`, `plants`, `space`. Zero entries use any of them, because the validator rejects them. That is why `music` words sit under `arts`/`leisure` and `history` had to be filed under `arts`: the taxonomy advertises bins that cannot be used. Either add the nine names to the schema copy or remove them from `shared/themes.json` and the docs.

## Not covered

Collocations for `ka`, `hy`, `br`, `tt`, `ba` and `cv` are left out. A collocation is a claim about what native speakers actually say; without a dictionary that lists them for these languages I would be inventing data. They should be filled by a native speaker or from a published collocation dictionary.

## Method and sources

Entries were checked in the corpus before adding, so no duplicate headword was created. Proofreading sources used for the patterns: the standard monolingual learner dictionaries for each language (Duden and DWDS for German, Larousse/Le Robert and CNRTL for French, Treccani and Sabatini–Coletti for Italian, RAE/DLE and Diccionario de uso for Spanish, Priberam and Infopédia for Portuguese, Ozhegov/Shvedova and the Russian National Corpus for Russian, the Triantafyllidis Dictionary (Λεξικό της Κοινής Νεοελληνικής) for Greek) and the corresponding Wiktionary collocation sections. Russian entries follow the local convention: `[ ]` transcription, no `article`, `gender` + `countability` + `plural_form`.

## Items to review

See `reports/needs-review/collocations-2026-12-02.md` for the handful of strings a native speaker should confirm, and for the six languages that still have no collocation data.
