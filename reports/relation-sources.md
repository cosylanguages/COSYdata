# Synonym and antonym source review

Reviewed 2026-12-11 for the relation-ID completion pass.

## Machine-readable lexical databases

The Open Multilingual WordNet collection and the Open English WordNet are the only broad,
machine-readable synonym resources that cover several of this repository's languages:

| Language | Resource | Coverage |
| --- | --- | --- |
| en | Open English WordNet (OEWN) / OMW English | full |
| de | Open German WordNet (ODENet) | full |
| el | Greek WordNet (OMW-el) | full |
| es | Multilingual Central Repository (OMW-es) | full |
| fr | WOLF (OMW-fr) | full |
| it | MultiWordNet (OMW-it) | full |
| pt | OpenWN-PT (OMW-pt) | full |
| ru | none in OMW | no machine-readable wordnet found |
| hy | none in OMW | no machine-readable wordnet found |
| ka | none in OMW | no machine-readable wordnet found |
| tt | none in OMW | no machine-readable wordnet found |
| ba | none in OMW | no machine-readable wordnet found |
| cv | none in OMW | no machine-readable wordnet found |
| br | none in OMW | no machine-readable wordnet found |

The collection is documented at <https://github.com/globalwordnet/omw>; the English lexicon is at
<https://en-word.net/>. The `wn` Python client exposes these lexicons, but it does not supply a
reliable mapping from a dictionary entry to one wordnet sense.

## Why no external relations were bulk-imported

A dictionary entry is one meaning (`docs/polysemy.md`). WordNet groups several meanings under one
lemma. Matching only the headword therefore merges senses: `bank` as a financial institution and
`bank` as a river edge receive the same WordNet synset list. A bulk import would create false
synonyms and antonyms, which is worse than leaving the term unresolved.

The same problem affects phrasal verbs and idioms. A single-synset match can still be wrong:
`allow for` is not a synonym of `allow` in every sense, even when WordNet places them in one synset.

For that reason this pass links only terms that already exist as dictionary units, using exact
headword or known inflected-form matches. External thesauri remain an editorial source for
sense-by-sense review, not a bulk import.

## Manual sources for the remaining editorial work

| Language | Primary sources to check per entry |
| --- | --- |
| en | OEWN, Merriam-Webster, Cambridge Dictionary, Oxford Learner's Dictionaries |
| de | Duden, DWDS, ODENet |
| el | Triantafyllides Dictionary, Greek WordNet, Wiktionary |
| es | RAE/ASALE *Diccionario de la lengua española*, Spanish WordNet |
| fr | CNRTL, Larousse, WOLF |
| it | Treccani, Garzanti, MultiWordNet |
| pt | Priberam, Infopédia, OpenWN-PT |
| ru | Ozhegov/Shvedova explanatory dictionary, Gramota.ru, Russian Wiktionary |
| hy | Nayiri, Armenian Wiktionary |
| ka | Georgian explanatory dictionaries, Georgian Wiktionary |
| tt | Tatar explanatory dictionary, Tatar Wiktionary |
| ba | Bashkir explanatory and bilingual dictionaries, Bashkir Wiktionary |
| cv | Chuvash explanatory and bilingual dictionaries, Chuvash Wiktionary |
| br | Devri, *Geriadur brezhoneg An Here* |

The term-level backlog is `reports/relation-unresolved.json`; current per-language counts are in
`reports/relation-resolution.md`.

## Greek, Russian, Italian and English editorial completion (2026-12-11)

Greek gained 16 entries covering age, saving, fatalism, conscience, logic, ethics, determinism,
rationalism, dogmatism, doubt, phenomena and digital technology. The old/weak adjectives `παλιός`,
`αδύναμος` and `αδύνατος` were linked to the existing young/strong senses rather than the ambiguous
homographs. Russian gained 17 common verbs and nouns (`молчать`, `бодрствовать`, `засыпать`,
`отсутствовать`, `присутствовать`, `бездельничать`, `взлетать`, `хмуриться`, `задыхаться`, `будни`,
`смерть`, `ненависть`, `тело`, `вражда`, `выходной`, `рабство`, `феномен`). Italian gained 16
adjectives and nouns, with Wiktionary IPA; English gained 16 common adjectives, also with Wiktionary
IPA. Greek and Italian adjectives carry the gendered forms required by `test:derivatives`; the
Russian B2 verb carries its perfective derivative `задохнуться`. Review also removed the bad
`δογματισμός`/`εμπειρισμός` link, moved Italian `insicuro` from `sicuro` to `certo`, and replaced the
loose `бывать`/`отсутствовать` pair with `присутствовать`/`отсутствовать`. The remaining unique terms
in these four languages are mostly collocations, ambiguous homographs or relation errors and stay in
`reports/relation-unresolved.json`.

## Armenian, Georgian, Tatar and Bashkir editorial completion (2026-12-11)

Armenian gained `անցանց` (offline) with the national transliteration `ancanc`; Georgian gained
`არაჯანსაღი`, `ჯანმრთელი` and `ხაზგარეშე`; Tatar gained `оффлайн`; Bashkir gained `оффлайн`,
`бергә`, `ныҡлы`, `камилһеҙ`, `ышанысһыҙ`, `иркен`, `сатыу` and `таратыу`. The spellings follow
the existing dictionary conventions; transliterations use the same Armenian, Georgian and Bashkir
schemes already present in the tree. Definitions and examples were written in each language for
this dataset. Tatar `тору` was linked to its stand sense rather than the cost homograph, and Breton
`peurechuiñ` was removed in favour of the existing `echuiñ` entry. The remaining Georgian, Tatar,
Bashkir and Breton terms are relation errors or unverified regional forms and stay in
`reports/relation-unresolved.json`.

## Spanish, Portuguese and French editorial completion (2026-12-11)

Spanish gained five adjectives (`enérgico`, `desconectado`, `feo`, `libre`, `acompañado`) and two
adjective phrases (`poco importante`, `poco saludable`); the ambiguous `sí`/`no` pair was linked by
hand to `es:si-afirmativo:particle`. Portuguese needed no new entry: `desperdicar` was corrected to
`desperdiçar`, matching the existing `pt:desperdicar:verb` headword. French gained nine adjectives
and seventeen verbs, closing the common A2–B2 opposites; the ambiguous `sûr` and `laid` terms were
linked to their existing sense entries. Spanish and French Wiktionary supplied IPA and inflection
data; definitions and examples were written for this dataset. The remaining French terms are mostly
philosophy, artificial-intelligence and cybersecurity vocabulary that needs its own sourced entries.

## German editorial completion (2026-12-11)

The German backlog was closed by adding 35 dictionary entries (22 verbs, 13 adjectives) rather than
linking unresolved terms to near-synonyms. German Wiktionary was used for IPA and inflection data;
definitions and examples were written for this dataset. The remaining six terms are recorded in
`reports/needs-review/relations-de-2026-12-11.md`: three multiword expressions that need their own
phrase/idiom entries, one non-idiomatic collocation (`wählen über`), and two literary or rare verbs
(`lobpreisen`, `sich desinteressieren`) that do not belong at the German B2 ceiling.

## Final relation cleanup (2026-12-11)

The cleanup added two missing units: Breton `asambles` (adverb, “together”) and Bashkir `бер төрлө`
(adjective, “uniform, monotonous”). `br:e-unan-1:adjective` now links to `asambles`,
`ba:torlo:adjective` links to `бер төрлө`, and the English `easy` entry links to the existing
`en:hard-difficult:adjective` alongside `en:difficult:adjective`.

It also removed terms that were invalid or duplicated an existing relation: Breton `prennañ`,
`trec'hiñ` and `maez-linenn`; Bashkir `елмәйеү` and `насар ризыҡ`; the Georgian and Tatar proposals;
German `wählen über`; and Greek `μίλα`. The Bashkir typo `һҡлау` was corrected to the existing
`һаҡлау` unit, and `исраф итеү` now links to it. The affected entries carry `no_antonym: true` only
where no valid antonym remains.

The remaining unresolved terms are valid editorial backlog, not broken IDs. Current unique counts
are: English 8,627 synonyms / 2,242 antonyms; Italian 783 / 331; French 91 / 61; Russian 64 / 110;
Greek 53 / 0; German 3 / 2. Bashkir, Breton, Chuvash, Armenian, Georgian, Spanish, Portuguese and
Tatar have no unresolved terms. The term-level snapshot is
`reports/relation-unresolved-archive-2026-12-11.json`; the current list is
`reports/relation-unresolved.json`.
