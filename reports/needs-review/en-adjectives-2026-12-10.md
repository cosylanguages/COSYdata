# English adjective expansion — review notes (2026-12-10)

## Sources

- **A1–C1**: Oxford 3000 / Oxford 5000 CEFR word lists (adjective rows). The list was diffed against every English entry in `vocabulary/en/**/*.json`; only words with no existing adjective entry were added.
- **C2**: Cambridge C2 Vocabulary Profile word list (PDF, 1,071 pages, 564 adjective headwords), compiled from the English Vocabulary Profile. IPA for the C2 batch comes from the same PDF.
- **Word-family adjectives**: derived from existing English entries after checking the base word and the derived form. Examples: `helpless` from `help`, `meaningless` from `meaning`, `powerless` from `power`, `fearless` from `fear`, `painless` from `pain`, `tasteless` from `taste`, `truthful` from `truth`, `merciful` from `mercy`, `childish` from `child`, `heroic` from `hero`, `thrilling` from `thrill`, `satisfying` from `satisfy`, `unwell` from `well`, `unsafe` from `safe`, `misty` from `mist`, `dusty` from `dust`, `muddy` from `mud`, `sandy` from `sand`, `icy` from `ice`, `juicy` from `juice`, `silky` from `silk`, `stony` from `stone`, `reddish`/`greenish`/`brownish`/`yellowish`/`bluish`/`greyish` from the colour adjectives, `orderly` from `order`, `mountainous` from `mountain`, `eventful` from `event`, `honourable` from `honour`, `gracious` from `grace`.

## Manual IPA transcriptions

Wiktionary had no IPA template for these 16 headwords (the pronunciation section was empty), so the transcriptions were written from the standard British pronunciations and should be spot-checked against a pronunciation dictionary:

| Headword | Transcription used |
| --- | --- |
| okay | `/ˌəʊˈkeɪ/` |
| colourful | `/ˈkʌl.ə.fəl/` |
| high-profile | `/ˌhaɪ ˈprəʊ.faɪl/` |
| large-scale | `/ˌlɑːdʒ ˈskeɪl/` |
| lengthy | `/ˈleŋ.θi/` |
| long-time | `/ˈlɒŋ.taɪm/` |
| neighbouring | `/ˈneɪ.bər.ɪŋ/` |
| non-profit | `/ˌnɒnˈprɒf.ɪt/` |
| upcoming | `/ˈʌpˌkʌm.ɪŋ/` |
| painless | `/ˈpeɪn.ləs/` |
| childless | `/ˈtʃaɪld.ləs/` |
| uninteresting | `/ʌnˈɪn.trəs.tɪŋ/` |
| forgettable | `/fəˈɡet.ə.bəl/` |
| washable | `/ˈwɒʃ.ə.bəl/` |
| eventful | `/ɪˈvent.fəl/` |
| honourable | `/ˈɒn.ər.ə.bəl/` |

All other A1–C1 transcriptions come from English Wiktionary; C2 transcriptions come from the Cambridge C2 word list.

## Level decisions worth a second look

The Oxford list was followed for A1–C1, but several items are borderline in real usage:

- `okay` is listed at A2 by Oxford for the adjective; it is kept at A1 because it is a core beginner word and the interjection is already A1.
- `sick` is listed at A2 by Oxford but kept at A1 because it is a core beginner word and the noun `sick` already exists at A1.
- `horrible` is listed at A2 and kept at A2, although many learners meet it at A1.
- `friendly`, `funny`, `lovely` and similar high-frequency adjectives already existed at A1 or B1 and were not re-leveled.
- The C2 list is a C2 source by construction; no C2 word was moved to C1 even where it felt familiar.

## Words deliberately skipped

- `tidy`, `broken`, `architectural`, `affordable`: already present as adjectives in nested housing files. The duplicate copies were removed.
- `amateur`, `solo`: the adjective IDs are retired aliases pointing to the noun entries (`en:amateur:noun`, `en:solo:noun`). The new adjective copies were removed rather than resurrecting retired IDs.
- `broadminded`: `broad-minded` already exists as an adjective.
- `very`, `subconsciously`: the C2 PDF lists them as adverbs; no adjective entry was created.

## Second pass — C1 EVP, A2/B1 Cambridge lists, and modern frequency audit

The first pass used the Oxford 3000/5000 lists and the Cambridge C2 list. A second pass added the gaps those lists do not cover:

- **109 C1 adjectives** from the Cambridge English Vocabulary Profile C1 word list (759-page PDF, 448 adjective headwords). These are C1 words that the Oxford 5000 does not list, such as `abnormal`, `affluent`, `conscientious`, `cutting-edge`, `deprived`, `hospitable`, `monotonous`, `scarce`, `tedious`, `tranquil`, `unqualified`, `well-off`.
- **46 A2/B1 adjectives** from the Cambridge A2 Key (August 2025) and B1 Preliminary (August 2025) vocabulary lists: material and food adjectives (`boiled`, `fried`, `grilled`, `roast`, `glass`, `leather`, `metal`, `paper`, `silk`), directional and positional forms (`northeast`, `northwest`, `southeast`, `southwest`, `left-hand`, `right-hand`), and `cosy`, `damaged`, `freezing`, `ground`, `capital`, `born`, `antique`, `cardboard`, `elder`, `face-to-face`, `forbidden`, `furthest`, `guided`, `hand-held`, `inexpensive`, `least`, `marvellous`, `navy blue`, `permitted`, `prohibited`, `recycled`, `reduced`, `sleeveless`, `unbelievable`, `uninterested`, `vegetarian`.
- **76 modern frequency adjectives** from a WordNet + wordfreq audit: the dictionary was diffed against 20,574 WordNet adjective lemmas, then filtered to lemmas whose adjective senses dominate and whose wordfreq Zipf score is at least 3.2. The 76 highest-value missing words were added at A2–B2, including `focused`, `improved`, `equipped`, `ruined`, `powered`, `modified`, `celebrated`, `certified`, `threatening`, `devoted`, `licensed`, `adapted`, `perceived`, `revised`, `iconic`, `lasting`, `dental`, `unlimited`, `heated`, `adorable`, `static`, `thermal`, `seasonal`, `atomic`, `tricky`, `terrifying`, `optimal`.
- **7 new sense entries** for polysemous adjectives: `crisp` (food B1 / weather B2 / style C2), `fluid` (liquid B1 / changeable B2), `rosy` (pink B1 / hopeful B2), `lame` (injured B2 / weak B2), `savage` (violent B2 / severe B2), `static` (not moving B2 / static electricity B2). The core `crisp`, `fluid` and `rosy` entries were re-leveled from C2 to B1 because their food, liquid and colour senses are B1 in modern use.

Every new definition and example was checked against the dictionary's own CEFR index. The check lists any content word whose dictionary level is above the entry level, excluding the headword and closed-class words. After rewriting, **0 of the 785 new or changed IDs have an above-level content word** in either the definition or the example. The content audit's broader heuristic still reports 2,279 above-level strings across the whole dictionary (mostly existing entries), but none of them come from this batch.

### Comparatives and superlatives

124 gradable new adjectives carry `comparative` and `superlative` forms. Regular forms follow English spelling (`cosy` → `cosier`/`cosiest`, `tricky` → `trickier`/`trickiest`, `ample` → `ampler`/`amplest`); multi-syllable and compound adjectives use `more`/`most` (`more affordable`, `more face-to-face`). Irregular forms are `known` → `better known`/`best known`, `well-off` → `better off`/`best off`, `well-equipped` → `better equipped`/`best equipped`, and the other `well-` compounds. Non-gradable, classifying, material and participial adjectives (`boiled`, `glass`, `northeast`, `vegetarian`, `documentary`, `equipped`, `licensed`) intentionally have no comparative or superlative. Two pre-existing invalid forms were removed: `anotherer`/`anotherest` and `silverer`/`silverest`. English adjectives with a comparative/superlative now number 402 of 2,872.

### Manual IPA transcriptions (second pass)

| Headword | Transcription used |
| --- | --- |
| half-price | `/ˌhɑːfˈpraɪs/` |
| face-to-face | `/ˌfeɪs təˈfeɪs/` |
| left-hand | `/ˌleftˈhænd/` |
| right-hand | `/ˌraɪtˈhænd/` |
| navy blue | `/ˌneɪviˈbluː/` |
| recycled | `/ˌriːˈsaɪkld/` |
| uninterested | `/ʌnˈɪntrəstɪd/` |
| victorian | `/vɪkˈtɔːriən/` |
| enhanced | `/ɪnˈhɑːnst/` |
| renewed | `/rɪˈnjuːd/` |
| quarterly | `/ˈkwɔːtəli/` |

### Coverage after the second pass

- English adjective entries: **2,872** (2,846 unique headwords).
- WordNet adjective lemmas: 20,574.
- Missing primarily-adjective lemmas with wordfreq Zipf ≥ 3.2: **1,333**; with Zipf ≥ 4.0: **157**. The remaining high-frequency gaps are dominated by function words (`all`, `one`, `about`, `up`), comparatives/superlatives (`higher`, `older`, `larger`), numbers (`million`, `billion`), and regular participles (`published`, `required`, `spent`). They are not CEFR headwords and were left out rather than padded into the dictionary.
- The authoritative CEFR lists used so far are Oxford 3000/5000 (A1–C1), Cambridge C2 (C2), Cambridge C1 EVP (C1), and Cambridge A2 Key/B1 Preliminary (A2–B1). A B2 First vocabulary list is not published by Cambridge as a standalone list, so B2 coverage relies on Oxford 5000, the EVP C1 list, and the frequency audit.

## Not done

- No C2 adjectives outside the Cambridge C2 list were added. The Oxford 3000/5000 lists stop at C1, and the Cambridge C2 list was used as the C2 authority.
- No verbs were added, so no COSYtools conjugation or valency data changed.
