# Breton numbers review, 2026-12-08

Items left for a follow-up after the A1 number pass.

## ID slugs that still show the old spelling

The `word` values are corrected, but the internal IDs were kept unchanged to avoid renaming and aliasing in this batch:

- `br:boul:number` — word `mann`
- `br:douzek:number` — word `daouzek`
- `br:pempzek:number` — word `pemzek`
- `br:sechteiz:number` — word `seitek`
- `br:trichwech:number` — word `triwec'h`
- `br:daouugent:number` and the `br:*-ha-daouugent:number` entries — word `daou-ugent` / `... ha daou-ugent`
- `br:mille:number` — word `mil`

A future pass can rename these IDs to `br:mann:number`, `br:daouzek:number`, `br:pemzek:number`, `br:seitek:number`, `br:triwec-h:number`, `br:daou-ugent:number`, `br:mil:number`, with aliases in `shared/id-aliases.json`.

## Example pattern

The cardinal examples now use `Me a gont <number>.` ("I count <number>."). This is deliberate: compound numerals 21–99 normally place the counted noun after the initial element (for example `dek den ha tri-ugent`, "70 men"), so a noun-based example would need native review for each compound. A later pass can add natural noun examples once that placement is confirmed.

## Sources

- *A Grammar of Modern Breton* (Press): `niver pegementiñ` "cardinal number", `niver petvediñ` "ordinal number"; compound-numeral noun placement examples (`dek den ha tri-ugent`, `tri zi hag hanter-kant`, `seitek ki ha pevar-ugent`).
- Lexilogos, *Chiffres & nombres en breton*: `0 mann`, `12 daouzek`, `15 pemzek`, `17 seitek`, `18 triwec'h`, `40 daou-ugent`, `1000 mil`.
- Of Languages and Numbers, *Counting in Breton*: same forms and the vigesimal tens.
