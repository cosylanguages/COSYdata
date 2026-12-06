# Georgian valency case marking

- Task: `VALENCY-14-LANG`
- Language: Georgian (`ka`)
- Field: `governs_case`
- Status: deliberately omitted for the first Georgian batches

Georgian verb agreement and case assignment depend on the screeve series and on
the verb's transitivity class. A single `governs_case` value would be wrong for
most verbs: the same verb can assign nominative, dative or ergative according to
tense/aspect and subject/object person. The entries therefore record `valency`
only (`sth`, `sb`, `sb to sb`, `to-infinitive`), not a case.

Before adding `governs_case` for Georgian, decide on a representation that can
express series-dependent assignment, or restrict the field to verbs whose case
frame is stable across the paradigm. Sources to check: Shanidze's grammar,
Hewitt's *Georgian: A Learner's Grammar*, and the Georgian National Corpus.
