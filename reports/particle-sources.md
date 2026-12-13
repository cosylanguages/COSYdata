# Particle sources and classification notes — 2026-12-11

This expansion added 196 particle entries. Existing homographs were kept: a word that already had a noun, verb, adverb or conjunction entry received a separate particle entry only when the source treats the particle function as a distinct grammatical use.

## Sources checked

| Language | Sources used |
| --- | --- |
| en | Cambridge Dictionary and Oxford Learner's Dictionaries entries for phrasal verbs and particles; standard English grammar on the infinitive marker `to` and negator `not`. |
| de | Duden entries for *Modalpartikeln* and *Fokuspartikeln*; My Germanized Life, “German Modal Particles: doch, mal, schon, eben”; Mango Languages, “Modal particles in German”; Deutschable, “German Modal Particles”. |
| fr | CNRTL entries for `ne`, `pas`, `plus`, `jamais`, `rien`, `voici`, `voilà`; Lawless French, “Only and Not Only”; SubLearn, “French Pointers: Voici & Voilà”; Mango Languages, French negation. |
| es | RAE/ASALE dictionary and *Nueva gramática*; standard Spanish grammar on negation, focus and degree particles; Wikipedia “Spanish grammar”. |
| it | Treccani entries for `mica`, `nemmeno`, `neppure`, `neanche`, `pure`, `ecco`; Elon.io, “Italian Negation: Complete Reference”; Dante Learning, “Italian Mica and Manco”. |
| pt | Priberam entries for `só`, `também`, `tampouco`, `já`, `ainda`, `cá`, `eis`, `até`, `nem`, `mesmo`, `pois`, `lá`, `então`; Wikipedia “Portuguese grammar”; Elon.io, “Discourse Particles — Portuguese (Portugal)”. |
| ru | Mango Languages, “Particles in Russian”; Easy Russian, “A Guide to Understanding Particles in Russian”; standard Russian grammar on particles and clitics. |
| el | Elon.io, “The Particles θα, να, ας, μη(ν)” and “Clause-Level Particles”; Tsoulas & Alexiadou, “On the Grammar of the Greek Particle Re”; standard Modern Greek grammar on `μήπως`, `άραγε`, `τάχα`, `ρε`, `βρε`, `μωρέ`, `λοιπόν`, `πια`, `ίσως`. |
| ka | Berkeley Georgian Grammar, “Introduction to Lexical Categories — Particles”; Spekali, “Particles ‘ar’, ‘ts’, ‘ki’ in the Georgian Language”; standard Georgian grammar on `ხომ`, `ნუთუ`, `განა`, `არც`, `თითქოს`, `ვითომ`, `თუ`, `ნეტავ`, `ვაითუ`, `იქნებ`, `თურმე`, `ხოლმე`. |
| hy | Universal Dependencies, “Armenian UD” (PART tag and negation particles); Balayan, *A Dialogue-Based Handbook of Armenian Grammar*; Armenian Language Resources, “Fundamentals of Modern Armenian Grammar”; Talkpal, “What is Special about Armenian Grammar”. |
| tt | Institute for Bible Translation, *Tatar Grammar* (particle classes); Tatarica, “Частицы”; LearnTatar, “Interrogative particles”. |
| ba | *Bashkir Manual* (Kitaptar), section 3.8 “The particles”; Wikipedia “Bashkir language”; Prőhle’s Bashkir grammar as summarised in IJRTE (2019). |
| cv | Wikipedia “Chuvash language” (proclitic `ан`, question particles); Languages Gulper, “Chuvash”; Apertium Chuvash morphology. |
| br | The Old North, “Breton — Verbal Particles”; *An Introduction to Breton Grammar* (archive.org); *The Celtic Languages*, 2nd edition, Breton chapter (verbal, reflexive, gerundial and optative particles). |

## Classification rules applied

- `pos: "particle"` is used only for function words whose source describes a particle use. Particles are formless (`unit_type: "word"`, `morphology: {}`, no `form`).
- A word with an existing non-particle entry keeps that entry. A separate particle entry is added only when the particle use is distinct.
- `unit_type: "word"` is used for single-word particles. Multiword particles and clitics that need a different unit model are listed in the needs-review report instead of being forced into this shape.
- `morphology: {}` because particles are invariant.
- Scope is stored in `cefr_views[level].usage_note` as `negation`, `question`, `focus`, `modal`, `additive`, `aspectual`, `discourse`, `presentative`, `response`, `verbal` or `phrasal verb` particle.
- Entries whose IPA is identical to the Latin slug are marked `status: "needs_review"`; the quality audit treats these as genuine short-word IPA rather than copied slugs.

## Known limits

- The inventory is a core grammatical inventory, not a claim that every regional, archaic, literary or multiword particle in every language is present.
- Clitics and bound particles are recorded as gaps in `reports/needs-review/particles-2026-12-11.md` rather than being written as free-standing words.
- English phrasal particles overlap with prepositions and adverbs. The 18 English entries are the core directional/completive set; less common particles and prepositional-particle overlaps still need a separate sense review.
