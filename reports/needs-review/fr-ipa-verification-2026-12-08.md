# French IPA review

Reviewed on 2026-12-08.

## Result

The French `needs_review` backlog fell from 793 entries to 15.

- 556 transcriptions matched the French Wiktionary pronunciation after normalising
  spaces, slashes, syllable dots and liaison marks.
- The remaining compound nouns, phrases and idioms were checked word by word against
  the transcriptions already stored for their component words, then reviewed manually.
- 22 incorrect transcriptions were corrected.

## Corrections

- `fr:developpement-durable:noun` — `/de.və.lɔp.mɑ̃ dy.ʁabl/`
- `fr:rechauffement:noun` — `/ʁe.ʃof.mɑ̃/`
- `fr:secheresse:noun` — `/sɛʃ.ʁɛs/`
- `fr:covoiturage:noun` — `/kɔ.vwa.ty.ʁaʒ/`
- `fr:lettre-de-motivation:phrase` — `/lɛ.tʁə də mɔ.ti.va.sjɔ̃/`
- `fr:ordre-du-jour:phrase` — `/ɔʁ.dʁə dy ʒuʁ/`
- `fr:souhaiter:verb` — `/swe.te/`
- `fr:se-fonder-sur:verb` — `/sə fɔ̃.de syʁ/`
- `fr:non-bis-in-idem:noun` — `/nɔn bi.s‿i.n‿i.dɛm/`
- `fr:mettre-un-terme:idiom` — `/mɛ.tʁ‿œ̃ tɛʁ.m‿a/`
- `fr:en-faire-tout-un-fromage:idiom` — `/ɑ̃ fɛʁ tu.t‿œ̃ fʁɔ.maʒ/`
- `fr:tre-comme-un-poisson-dans-leau:idiom` — `/ɛtʁ kɔ.m‿œ̃ pwa.sɔ̃ dɑ̃ l‿o/`
- `fr:faire-les-frais-de:idiom` — `/fɛʁ lɛ fʁɛ də/`
- `fr:sortir-des-sentiers-battus:idiom` — `/sɔʁ.tiʁ de sɑ̃.tje ba.ty/`
- `fr:abonder-dans-le-sens-de:idiom` — `/a.bɔ̃.de dɑ̃ lə sɑ̃s də/`
- `fr:marcher-sur-des-oeufs-casses:idiom` — `/maʁ.ʃe syʁ de.z‿ø kɑ.se/`
- `fr:donner-du-fil-retordre-aux-avocats:idiom` — `/dɔ.ne dy fi.l‿a ʁə.tɔʁdʁ o.z‿a.vɔ.ka/`
- `fr:preter-flanc-aux-attaques:idiom` — `/pʁɛ.te flɑ̃ o.z‿a.tak/`
- `fr:perdre-le-fil-de-ses-idees:idiom` — `/pɛʁdʁ lə fil də se.z‿i.de/`
- `fr:se-couper-en-quatre-pour-ses-amis:idiom` — `/sə ku.pe ɑ̃ katʁ puʁ se.z‿a.mi/`
- `fr:roder-autour-du-pot-de-miel:idiom` — `/ʁo.de o.tuʁ dy po də mjɛl/`
- `fr:avoir-maille-partir-avec:idiom` — `/a.vwaʁ ma.j‿a paʁ.tiʁ a.vɛk/`

## Remaining 12

Twelve short forms keep `status: needs_review` because their genuine IPA is identical
to the spelling and the quality gate treats that as a pseudo-transcription:

`à`, `il`, `sa`, `là`, `mal`, `la`, `ta`, `film`, `ma`, `fil`, `vif`, `bal`.

`prima facie` was verified against the Dictionnaire juridique, which gives
“prima facié”, and `nulla poena sine lege` against the French section of Wiktionary,
which gives `/ny.la pe.na si.ne le.ʒe/`. Both flags were removed. `in dubio pro reo`
was removed from the French dictionary at the user's request; its old ID is a `null`
alias in `shared/id-aliases.json`.

## Source

- French Wiktionary pronunciation templates for each single word or idiom page,
  checked on 2026-12-08.
- Component-word transcriptions already stored in `vocabulary/fr/` for compounds and
  idioms without a Wiktionary entry.
