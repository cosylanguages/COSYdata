# English verb coverage check — 2026-12-10

Question: does the dictionary contain every modern English verb?

There is no closed list of "all English verbs". The check therefore compares the
English verb entries with the largest learner-oriented and general-purpose lists
that are available, and reports what each comparison leaves out.

## Sources compared

| Source | Size | Role |
| --- | ---: | --- |
| English Vocabulary Profile (EVP) export `w3nabil/english-cefr-wordlist` (`words.csv`) | 9,984 rows, 1,829 `verb` rows | Learner vocabulary with CEFR level per word and part of speech; the broadest modern learner list used here |
| Oxford 3000 / Oxford 5000 PDF lists | 1,265 verb lemmas | Primary CEFR authority for A1–C1 |
| CEFR-J Wordlist 1.5 | 1,768 verb lemmas | Secondary A1–B2 coverage |
| Octanove C1/C2 list | 419 C1/C2 verb lemmas | C1–C2 coverage |
| Wiktionary `Category:English verbs` (API) | 58,659 members | General-purpose lemma inventory; includes slang, obsolete, dialectal and nonce verbs, so it is a ceiling, not a target |
| Google 10,000 English words | 10,000 words | Frequency cross-check (web corpus, noisy) |

## Result

| Comparison | Covered | Left out |
| --- | ---: | --- |
| EVP verb rows | 1,825 / 1,829 | 4: `apt to` (adjective phrase), `chauffer` (typo for `chauffeur`), `quirk`, `minster` (nouns; verb uses are archaic) |
| Oxford 3000/5000 + CEFR-J + Octanove | all | none after the 936-entry batch |
| Wiktionary category | 5.8% of 41,658 single-word lowercase lemmas | rare, obsolete, dialectal and slang verbs; not a target |
| Modern coinages checked by hand | see below | brand-derived verbs are excluded by policy |

EVP also tags six words as verbs that the dictionary stores under another part of
speech: `account` (the verb is covered by `account for`), `licence`, `verse`,
`automatic`, `bald`, `overdraft`. The verb uses are either archaic or absent, so
no entry was created.

## Modern verbs added in this pass (22) and their noun forms (11)

| Level | Entries |
| --- | --- |
| B1 | `scroll`, `swipe`, `unsubscribe` |
| B2 | `customise`, `customize`, `livestream`, `fact-check`, `photobomb`, `monetise` |
| C1 | `digitise`, `digitize`, `upskill`, `onboard`, `rebrand`, `crowdfund`, `vibe` |
| C2 | `crowdsource`, `gamify`, `screencast`, `screen-share`, `doomscroll`, `ghost` |

`monetise` was added as the British spelling variant of the existing `monetize`;
`customise`/`customize` and `digitise`/`digitize` are new British/American pairs.
`vibe`, `ghost` and `doomscroll` carry `usage_note: Informal`. The nouns
`customisation`/`customization`, `monetisation`/`monetization`, `digitisation`/`digitization`,
`onboarding`, `rebranding`, `gamification` and `ghosting` were added with them and linked
through the `derivatives` field.

## Deliberately not added

| Item | Reason |
| --- | --- |
| `google`, `retweet`, `zoom` | brand-derived verbs; the dictionary does not store brand names |
| `ebay`, `paypal`, `microsoft` | brand names that appear in the frequency lists |
| slang and leetspeak (`0wn`, `1v1`, `pwn`) | not learner vocabulary |
| obsolete and dialectal verbs from the Wiktionary category | outside the CEFR scope of this dictionary |

## Reproduce

```
python3 - <<'PY'
import csv, json, glob
rows = list(csv.DictReader(open('words.csv')))          # EVP export
evp = {r['word'].lower() for r in rows if r['type'] == 'verb'}
words = set()
for path in glob.glob('vocabulary/en/**/*.json', recursive=True):
    data = json.load(open(path))
    if isinstance(data, list):
        words |= {(e.get('word') or '').lower() for e in data if isinstance(e, dict)}
print(sorted(evp - words))
PY
```

The 936-entry batch and the follow-up phrasal verbs are documented in
`reports/english-verb-gap-2026-12-10.md`.
