# French legacy `definition` / `example` fields — removed 2026-12-08

101 French entries carried both the current array fields and the old singular
`definition` / `example` fields. The singular fields are not in
`schemas/vocabulary.schema.json` and are not read by the build. Every one of the 101
entries already had a non-empty `definitions` array and `examples` array, so the
legacy fields were removed without losing content.

The `levels` array was left in place because the schema documents it as the list of
CEFR levels at which a merged source entry appears.
