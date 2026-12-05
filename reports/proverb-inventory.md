# Proverb inventory

Generated for the 2026-12-05 proverb and idiom-metadata batch.

## Headline

- Proverbs in the dictionary: **50**
- Languages with proverbs: **5** — English, French, Russian, Greek, Italian
- New proverb entries: **38**
- Existing phrase/idiom entries reclassified as proverbs: **12**
- Existing idiom entries that gained `unit_type: idiom`: **3,263**
- Idioms that gained full `pos` / `register` / `literal_meaning`: **50**
- Verb idioms that gained `transitivity`: **36**

Every proverb carries `form: proverb`, `pos: sentence`, `unit_type: proverb`,
`register`, `literal_meaning`, real IPA, one definition in its own language, and at
least one example containing the headword.

## Proverbs by language

| Language | Proverbs | New | Converted | Levels |
| --- | ---: | ---: | ---: | --- |
| English | 10 | 4 | 6 | A2–C2 |
| French | 10 | 7 | 3 | B1–C2 |
| Russian | 10 | 8 | 2 | A2–B2 |
| Greek | 10 | 9 | 1 | A2–B1 |
| Italian | 10 | 10 | 0 | B1 |
| Bashkir | 0 | 0 | 0 | — |
| Breton | 0 | 0 | 0 | — |
| Chuvash | 0 | 0 | 0 | — |
| Armenian | 0 | 0 | 0 | — |
| Georgian | 0 | 0 | 0 | — |
| Tatar | 0 | 0 | 0 | — |

## English

`actions speak louder than words`, `better late than never`, `don't count your
chickens before they hatch`, `honesty is the best policy`, `practice makes perfect`,
`a stitch in time saves nine`, `the early bird catches the worm`, `too many cooks
spoil the broth`, `where there's a will, there's a way`, `when in Rome, do as the
Romans do`.

## French

`les actes valent mieux que les paroles`, `mieux vaut tard que jamais`, `il ne faut
pas vendre la peau de l'ours avant de l'avoir tué`, `l'habit ne fait pas le moine`,
`qui vivra verra`, `petit à petit, l'oiseau fait son nid`, `il n'y a pas de fumée
sans feu`, `après la pluie, le beau temps`, `quand on veut, on peut`, `un tiens vaut
mieux que deux tu l'auras`.

## Russian

`словами делу не поможешь`, `лучше поздно, чем никогда`, `цыплят по осени считают`,
`кто рано встаёт, тому Бог подаёт`, `терпение и труд всё перетрут`, `у семи нянек
дитя без глазу`, `где хотенье, там и уменье`, `одна минута бережёт час`, `лучше
горькая правда, чем сладкая ложь`, `со своим уставом в чужой монастырь не ходят`.

## Greek

`οι πράξεις μιλούν πιο δυνατά από τα λόγια`, `κάλλιο αργά παρά ποτέ`, `μην μετράς
τα αυγά πριν βγουν`, `η καλή μέρα απ' το πρωί φαίνεται`, `η επανάληψη είναι μήτηρ
πάσης μαθήσεως`, `πολλοί μάγειροι χαλάνε το φαγητό`, `όπου θέλει η καρδιά, βρίσκει
ο νους`, `ένα ράψιμο στην ώρα του σώζει εννιά`, `η ειλικρίνεια είναι η καλύτερη
πολιτική`, `όπου βρεθείς, όπως νοικοκυρευτείς`.

## Italian

`le azioni parlano più forte delle parole`, `meglio tardi che mai`, `non contare le
uova nel paniere`, `chi dorme non piglia pesci`, `la pratica rende perfetti`,
`troppi cuochi guastano la minestra`, `volere è potere`, `meglio prevenire che
curare`, `la verità viene sempre a galla`, `paese che vai, usanza che trovi`.

## Idiom metadata

`unit_type: idiom` is now present on every idiom in the five languages:

| Language | Idioms | With `unit_type` | With full metadata |
| --- | ---: | ---: | ---: |
| English | 795 | 795 | 19 |
| French | 791 | 791 | 10 |
| Russian | 784 | 784 | 10 |
| Greek | 35 | 35 | 10 |
| Italian | 883 | 883 | 10 |

The batch added full metadata to the first ten idioms in each language (50 entries);
nine English idioms already had it. They now carry `pos`, `register`,
`literal_meaning` and, where the unit is verbal, `transitivity`. The remaining idiom
metadata is still open; the current audit counts are in `reports/unit-model.md`.

## Sources

- English: *Oxford Dictionary of Proverbs*; Wiktionary for IPA and usage.
- French: *Le Robert* and *Larousse* proverb entries; CNRTL; Wiktionary for IPA.
- Russian: В. И. Даль, *Пословицы русского народа*; Wiktionary for IPA and stress.
- Greek: *Μέγας Νεοελληνικός Λεξικός Θησαυρός*; Wiktionary for IPA and usage.
- Italian: *Treccani* and *Devoto-Oli*; Wiktionary for IPA and usage.

## Open items

- Add proverbs for the six smaller languages: Bashkir, Breton, Chuvash, Armenian,
  Georgian and Tatar.
- Backfill `pos`, `register` and `literal_meaning` for the remaining 3,229 idioms in
  the five languages.
- Review the items listed in `reports/needs-review/proverbs-2026-12-05.md`.
