# Particle review items — 2026-12-11

Full inventory and definitions/examples: `reports/particles.md`.

## Left unchanged

### `cv:pulin:particle` — uncertain

- Current shape: formless (`pos: "particle"`, `unit_type: "word"`, `morphology: {}`, no `form`); a provisional scope note `Indefinite particle.` was added.
- Definition: `Паллӑ мар япалана кӑтартакан сӑмах.`
- Example: `Пӗр-пӗр кӗнеке вула.`
- The example does not contain `пулин`. The definition suggests an indefinite word, while the attested pattern `пулин те` is concessive. I did not choose between a particle, a predicative, and an indefinite pronoun without a Chuvash grammar check. Please confirm the part of speech and replace the example with one that contains the headword.

## Reclassified predicatives

These were changed to `form: "adjective"`, `pos: "adjective"`, `unit_type: "word"`, `morphology: {}` as requested:

- `ba:tugel:adjective`
- `cv:kirekle:adjective`
- `cv:pur:adjective`
- `cv:cuk:adjective`
- `tt:tugel:adjective`

They are predicative words rather than descriptive adjectives. The schema has no `predicative` part of speech, so `adjective` is the closest supported value. If a dedicated `predicative` value is wanted, the schema and all form/pos consumers need a separate change.

`ba:tugel:adjective` also had its definition changed from `Инкар итеү киҫәксәһе.` (“negative particle”) to `Инкар итеү мәғәнәһен белдергән предикатив һүҙ.` (“predicative word expressing negation”) so the definition matches the new classification. This wording still needs a Bashkir native check.

## Scope labels outside the four requested values

`hy:ayo:particle`, `ka:diakh:particle` and `ka:ara:particle` are response particles. Their `usage_note` says “Question-response affirmation/negation particle” because they answer a question rather than marking question, negation, focus or modality inside the clause. Confirm whether that label is acceptable or whether they should be moved to `pos: "interjection"`.

## Sources checked

- Chuvash: Wikipedia *Chuvash language* (negation and question particles); Savelyev, *Chuvash and the Bulgharic Languages* (clausal negation, `мар`, `ан`, interrogative clitics).
- Greek: Wikipedia *Greek grammar*; Triantafyllidis grammar; standard descriptions of `δεν`, `μην`, `θα`, `να`, `ας`.
- Georgian: Wikipedia *Georgian grammar*; standard descriptions of `არ`, `ვერ`, `დიახ`, `არა`.
- Russian: Wikipedia *Russian grammar*; standard descriptions of `нет` as a negative response particle.
- Tatar: Wikipedia *Tatar grammar*; standard descriptions of `түгел` and the focus particle `гына`.
- Bashkir: Wikipedia *Bashkir language*; standard descriptions of `түгел`.
- Armenian: Wikipedia *Armenian grammar*; standard descriptions of `այո`.

## Expansion review items — 196 added particles

The expansion now covers all 14 languages with 210 particle entries. Sources and classification rules are in `reports/particle-sources.md`.

### Short IPA marked needs_review

These entries have a real IPA transcription that is identical to the Latin slug (for example `/ne/` for Breton `ne`). The quality audit cannot distinguish that from a copied slug, so they carry `status: "needs_review"`:

- `br:a:particle`
- `br:e:particle`
- `br:ez:particle`
- `br:ket:particle`
- `br:na:particle`
- `br:ne:particle`
- `br:ra:particle`
- `de:halt:particle`
- `el:as:particle`
- `el:den:particle`
- `el:min:particle`
- `el:na:particle`
- `el:tha:particle`
- `es:ni:particle`
- `es:no:particle`
- `es:tan:particle`
- `hy:ayo:particle`
- `it:ne:particle`
- `it:non:particle`
- `it:si:particle`
- `pt:la:particle`

### Clitics and bound particles not written as free-standing words

- Tatar and Bashkir interrogative enclitics `мы/ме` and additive enclitics `ла/лә` attach to the host. They need a clitic unit model or a separate `unit_type` decision before they can be dictionary headwords.
- Chuvash interrogative enclitics `ши` and `им` are described as question particles but attach to the host; they are not added as separate words.
- Armenian `չ-` is a bound negative prefix. The free negative particle `ոչ` is present; `չ-` should not be stored as a separate word.
- Breton multiword particles `en em` (reflexive) and `en ur` (gerundive), and the progressive particle `o`, need a multiword/`unit_type` decision. The single-word particles `ne`, `na`, `ez`, `ket`, `ra`, `a`, `e`, `nann` and `ya` are present.

### Multiword and specialized particles still to review

- Russian multiword particles such as `что за`, `ну и`, `как же` are not added as single-word entries. Their single-word components are present.
- English phrasal particles beyond the 18 added (`apart`, `aside`, `forward`, `onto`, `upon`, `with`, `without`, `for`, `at`, `from`, `into`) overlap with prepositions and need a separate particle-sense review.
- German specialized modal particles such as `einfach`, `jedenfalls` and `sozusagen` remain outside the core set.
- French negative particles `guère`, `point` and `nullement` remain outside the core set.
- Spanish focus/degree particles `siquiera`, `ni siquiera`, `apenas` and `casi` remain outside the core set.
- Italian focus/degree particles `affatto`, `proprio` and `davvero` remain outside the core set.
- Portuguese discourse particles `pronto`, `olha`, `pá` and `vá` remain outside the core set.
- Greek particles `έστω` and `δήθεν` variants beyond the added core set remain to review.
- Georgian quotative particles `მეთქი` and `თქო` remain to review.
- Armenian conditional/concessive conjunctions `եթե` and `սակայն` are conjunctions, not particles, and were not added here.

### Homograph policy

Where a word already had a non-particle entry, the existing entry was left untouched and a separate particle entry was added only when the source treats the particle use as distinct. This affects, among others, German `ja`, `denn`, `auch`, `nur`, `vielleicht`; French `ne`, `pas`, `plus`, `jamais`, `rien`, `même`, `seulement`, `aussi`; Spanish `no`, `solo`, `hasta`; Italian `non`, `ci`, `ne`; Portuguese `até`, `nem`, `mesmo`; Russian `всё`, `прямо`, `как`, `это`, `да`; Armenian `ոչ`, `մի`; and Breton `a`, `e`, `ket`.
