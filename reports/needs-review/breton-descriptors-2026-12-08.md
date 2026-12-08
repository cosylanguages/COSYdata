# Breton descriptors review, 2026-12-08

Follow-ups after the A1 descriptor pass (87 entries).

## Best-effort IPA (no dictionary entry found)

These 20 entries now carry a Breton-phonology transcription and `status: needs_review`. Native-speaker review is needed:

`leun-amzer`, `hanter-amzer`, `enlinenn`, `distend`, `dieub`, `naoniek`, `borodet`, `entouziastet`, `aoniek`, `keuziek`, `memes`, `didrous`, `perfezh`, `ditalvoud`, `dedennus`, `posupl`, `amposupl`, `ispisial`, `mignonel`, `strollat`.

The other transcriptions come from English Wiktionary (`kaikki.org` Breton extract), French Wiktionary, or Breton Wiktionary `{{dist|…}}` templates.

## Structural issues still to resolve

- `br:fazi-1:adjective` — the word is a noun ("error"), not an adjective. The entry now has a noun definition and example, but `form` is still `adjective`. It should become a noun with `gender: masculine`, `article: ar`, `countability: countable`, `plural_form: fazioù`, and a general/abstract theme.
- `br:fizians-1:adjective` — the word is a noun ("confidence"), not an adjective. The entry now has a noun definition and example, but `form` is still `adjective`. It should become a noun with `gender: feminine`, `article: ar`, `countability: uncountable`, and a general/abstract theme.
- `br:leue-1:adjective` — the word is a noun ("calf"), not an adjective. The entry now has a noun definition and example, but `form` is still `adjective`. It should become a noun with `gender: masculine`, `article: al`, `countability: countable`, `plural_form: leueoù`, and move to `animals`.
- `br:konnar-1:adjective` — the word was corrected from `konnar` to `kounnar` (noun, "anger"), but `form` is still `adjective`. It should become a noun with `gender: feminine`, `article: ar`, `countability: uncountable`, and move to an emotions theme.
- `br:strollat-1:adjective` — the sources checked do not confirm `strollat` as "busy". The entry keeps the existing definition/example and is marked `needs_review`; a native speaker should confirm the headword (possibly `bandet` or another word) before it is kept.

## ID slugs that no longer match the word

These IDs were kept to avoid a rename/alias pass in this batch:

- `br:disantet-1:adjective` — word `dipitet`
- `br:wan-1:adjective` — word `gwan`
- `br:konnar-1:adjective` — word `kounnar`

A later pass can rename them to `br:dipitet-1:adjective`, `br:gwan-1:adjective` and `br:kounnar-1:adjective`, with aliases in `shared/id-aliases.json`.

## Sources

- English Wiktionary Breton extract (`kaikki.org-dictionary-Breton.jsonl`): IPA for `uhel`, `kozh`, `mat`, `bras`, `aes`, `diaes`, `laouen`, `skuizh`, `digor`, `leun`, `pounner`, `skañv`, `meur`, `dreist`, `nevez`, `disheñvel`, `fiziañs`, `ret`, `heñvel`, `speredek`, `leue`.
- French Wiktionary: IPA for `berr`, `yaouank`, `boutin`, `ker`, `fall`, `bihan`, `klañv`, `e-unan`, `talvoudus`, `pouezus`, `serr`, `ledan`, `hir`, `izel`, `goullo`, `kalet`, `blot`, `marzhus`, `euzhus`, `estonus`, `trist`, `reizh`, `fazi`, `buan`, `gorrek`, `kreñv`, `brav`, `koant`, `brudet`, `farsus`, `seven`, `dizereat`, `onest`, `trouzus`.
- Breton Wiktionary `{{dist|…}}`: IPA for `marc'had-mat`, `strafuilhet`, `bihanik`, `bravik`, `dilaouen`, `borodus`, `souezhet`, `jentil`, `lorc'hus`, `dipitet`, `kounnar`.
