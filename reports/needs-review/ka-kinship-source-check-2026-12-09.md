# Georgian kinship source check

Date: 2026-12-09
Scope: Georgian A1/A2 `family/extended_family` kinship entries named in the batch review notes.

Status: **three definitions corrected**, eight further terms verified, and four descriptive compounds left for native review.

## Corrected

| Entry | Before | After | Reason |
| --- | --- | --- | --- |
| `ka:simamri:noun` | `ქმრის მამა.` (husband’s father) | `ცოლის მამა.` (wife’s father) | The husband’s father is `მამამთილი`; `სიმამრი` is the wife’s father. The two definitions were swapped. |
| `ka:mamamtili:noun` | `ცოლის მამა.` (wife’s father) | `ქმრის მამა.` (husband’s father) | Same swap as above. |
| `ka:deida:noun` | `დედის ან მამის და, ასევე ბიძის ცოლი.` | `დედის და.` | Georgian distinguishes maternal and paternal aunts: `დეიდა` is the mother’s sister, `მამიდა` is the father’s sister, and `ბიცოლა` is an uncle’s wife. |

The corrected in-law model is now coherent:

- From the husband’s side: `სიდედრი` = wife’s mother, `სიმამრი` = wife’s father.
- From the wife’s side: `დედამთილი` = husband’s mother, `მამამთილი` = husband’s father.

## Verified without change

| Entry | Definition checked | Source result |
| --- | --- | --- |
| `ka:sidedri:noun` | `ცოლის დედა.` | English Wiktionary: mother-in-law, specifically one’s wife’s mother. |
| `ka:dedamtili:noun` | `ქმრის დედა.` | English Wiktionary: mother-in-law, specifically one’s husband’s mother. |
| `ka:bidza:noun` | `მამის ან დედის ძმა, ასევე დეიდის ქმარი.` | English Wiktionary: uncle; Georgian does not distinguish paternal and maternal uncles. |
| `ka:deidashvili:noun` | `დეიდის შვილი.` | English Wiktionary: child of one’s maternal aunt. |
| `ka:mamida:noun` | `მამის და.` | English Wiktionary: paternal aunt, sister of one’s father. |
| `ka:mamidashvili:noun` | `მამიდის შვილი.` | Correct by the same maternal/paternal distinction. |
| `ka:bidzashvili:noun` | `ბიძის შვილი.` | English Wiktionary: cousin, child of an uncle of either side. |
| `ka:shvilishvili:noun` | `შვილის ან ქალიშვილის შვილი.` | English Wiktionary: grandchild, granddaughter or grandson. |

## Left for native review

These four entries are literal descriptive compounds rather than the usual lexical kinship terms:

- `ka:sidzisshvili:noun` — `სიძისშვილი` (son-in-law’s child)
- `ka:rdzlisshvili:noun` — `რძლისშვილი` (daughter-in-law’s child)
- `ka:sidedris-shvili:noun` — `სიდედრის შვილი` (wife’s mother’s child)
- `ka:mamamtilis-shvili:noun` — `მამამთილის შვილი` (husband’s father’s child)

Their definitions are literally correct, but the language has more usual terms for the underlying relationships, for example `ცოლისდა`, `ცოლისძმა`, `მაზლი` and `მული`. Replacing them would change four A2 IDs and the A2 floor count, so it is left for a native editor to decide whether descriptive compounds belong in the learner dictionary.

## Sources

- English Wiktionary: [სიმამრი](https://en.wiktionary.org/wiki/სიმამრი), [მამამთილი](https://en.wiktionary.org/wiki/მამამთილი), [სიდედრი](https://en.wiktionary.org/wiki/სიდედრი), [დედამთილი](https://en.wiktionary.org/wiki/დედამთილი), [დეიდა](https://en.wiktionary.org/wiki/დეიდა), [მამიდა](https://en.wiktionary.org/wiki/მამიდა), [ბიძა](https://en.wiktionary.org/wiki/ბიძა), [ბიძაშვილი](https://en.wiktionary.org/wiki/ბიძაშვილი), [დეიდაშვილი](https://en.wiktionary.org/wiki/დეიდაშვილი), [შვილიშვილი](https://en.wiktionary.org/wiki/შვილიშვილი).
- Georgian Wiktionary: [ბიცოლა](https://ka.wiktionary.org/wiki/ბიცოლა) — “ბიძის (მამის ან დედის ძმის) ცოლი”.
- `ganmarteba.ge`: [მამამთილი](https://www.ganmarteba.ge/word/მამამთილი) — “ქმრის მამა”.
- TSU e-learning, kinship material: <https://e-learning.tsu.ge/mod/resource/view.php?id=48364> — “ქმრის მამა ცოლისთვის და ცოლის მამა ქმრისთვის მამამთილია”.
- MyTamada kinship reference: <https://mytamada.ge/kinship> — “მამამთილი: ქმრის მამა; დედამთილი: ქმრის დედა”.
- Scientia, “Vocabulary Denoting Kinship in Turkish and Georgian”: <https://scientia.ge/index.php/papers/article/view/56/112>.

## Verification

- `npm run build`
- `npm run validate`
- `npm run audit:coverage`
- `npm run audit:content`
- `npm run audit:units`
- `npm run audit:valency`
- `node scripts/audit-a1.cjs`
- All test suites
