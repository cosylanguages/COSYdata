# Needs review: content rules, 2026-12-05

Items found while fixing the Chuvash orthography and the wrong-script strings. These are not
blocking the current change, but each needs a native-speaker or authoritative-source check.

## Chuvash

- `cv:pulma:verb` — example `Эпӗ ялта пурӑнатпӑр.` mixes the 1st person singular pronoun
  `Эпӗ` with the 1st person plural verb `пурӑнатпӑр`. The example also does not contain the
  headword `пулма` or a form of it, and the definition `Пурӑнма, калӑпӑшра тӑма.` may not
  describe `пулма`. Confirm the intended sense and rewrite the definition/example.
- `cv:iyta:noun` — example `Усал йытӑ урамра абрать.` contains `абрать`, which is not
  standard Chuvash. The intended verb is probably `вӑрлать` ("barks"), but this needs
  confirmation before changing.
- `cv:kushak:noun` — definition `Килти пӗчӗк килти кушак.` is circular and redundant.
  Part of the 333 definition-contains-headword backlog.
- `cv:ukca:noun` — definition `Япала туянмалли укҫа.` contains the headword `укҫа`.
  Part of the 333 backlog.
- `cv:ec:noun` — definition `Ӗҫ-хӗл, тӑрӑшу.` contains the headword `ӗҫ` inside `Ӗҫ-хӗл`.
  Part of the 333 backlog.
- `cv:cu:noun` and `cv:su:noun` — both are now written `ҫу` (butter/oil and summer). They
  are homonyms, so `sense` and `sense_label` were added (`fat` / `butter or oil` and
  `season` / `summer`). Confirm the sense labels and the transcription of `cv:su:noun`.

## Greek

- `el:vathos:noun` — the C2 definition describes English "bathos" (an abrupt fall from the
  elevated to the trivial), while the headword `βάθος` normally means "depth". The English
  gloss `(bathos)` was removed, but the sense itself needs confirmation.
- `el:paraleipsi:noun` — the definition was changed from "another term for decision" to the
  rhetorical device. Confirm that `παράλειψη` is the standard Greek term for paralipsis and
  that C2 is the right level.
- `el:katigoro:verb` — the C2 definition is the linguistic sense "predicate" ("I attribute a
  property to a subject"). Confirm that this sense is intended alongside the common "accuse"
  sense, and that C2 is right.
- `el:apolaysi:noun` — the C2 definition is the Lacanian sense "jouissance". Confirm that the
  specialised psychoanalytic sense is intended.

## Accepted exceptions

- `hy:toronto:noun` — `CN Tower` is a proper noun and is kept in Latin script.
- `ru:stavit-tochki-nad-i:idiom` — the Latin `i` is part of the idiom `поставить точки над i`.
