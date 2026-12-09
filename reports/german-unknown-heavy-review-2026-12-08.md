# German unknown-heavy strings review

Generated 2026-12-08 from `npm run audit:content` and the German dictionary in `vocabulary/de/`.

## Summary

| Metric | Before | Intermediate | Final |
| --- | ---: | ---: | ---: |
| German unknown-heavy strings | 2,358 | 86 | **0** |
| Distinct German entries affected | 1,705 | 85 | **0** |
| Unique unknown tokens | 2,537 | 248 | **0** |

The review resolved **all 2,358 strings**. The work happened in three stages:

1. **German audit fallback.** Added German closed-class forms, irregular-verb mappings, and conservative regular verb, adjective, noun and ordinal candidates to `scripts/audit-content-rules.cjs`. A candidate is accepted only when it exists in the German index with the matching word class. This removed the large false-positive layer caused by `die`, `der`, `ist`, `hat`, `kleine`, `Personen`, `Häusern` and similar forms.
2. **Common-word batches.** Added 93 common entries (8 A1, 75 A2, 10 B1), including `Person`, `Teil`, `Tier`, `Wort`, `Luft`, `Straße`, `Platz`, `Hauptstadt`, `Ort`, `Sprache`, `Information`, `Position`, `Kleidungsstück`, `Thema`, `Zeitpunkt`, `Technik`, `Schritt`, `Hilfe`, `Wert`, `weiblich`, `männlich`, `flach`, `sämig`, `ungefähr`, `gesetzlich`, `verwenden`, `verbinden`, `bewegen`, `bilden`, `wohnen`, `lassen`, `einnehmen`, `erheben`, `queren`, `verdeutlichen` and `regnen`.
3. **Residual rewrites.** Rewrote the 48 strings that still contained several rare or compound words, so their definitions and examples use A1–A2 vocabulary already present in the dictionary.

The fallback exposed 68 above-level strings that had previously been hidden by unknown-word counting. All were simplified; the German above-level count is now 0.

## Current German state

| Metric | Value |
| --- | ---: |
| Entries | 2,523 |
| A1 / A2 / B1 / B2 | 999 / 1,275 / 159 / 90 |
| Non-empty IPA | 2,523 (100%) |
| German above-level strings | 0 |
| German unknown-heavy strings | 0 |
| Definitions containing the headword | 0 |
| English contamination | 0 |

## Categories that were closed

### Missing common nouns

Added `Position`, `Kleidungsstück`, `Thema`, `Zeitpunkt`, `Technik`, `Schritt`, `Hilfe`, `Wert`, `Bezeichnung`, `Beigabe`, `Speise`, `Teig`, `Gebiet`, `Streifen`, `Distanz`, `Angabe`, `Zweck`, `Objekt`, `Klang`, `Stimme`, `Oberkörper`, `Taille`, `Landesteil`, `Königreich`, `Herkunft`, `Ursprung`, `Lage`, `Vergangenheit`, `Pronomen` and `Körperteil`.

### Missing adjectives and adverbs

Added `sämig`, `ungefähr`, `gesetzlich`, `hilfreich`, `praktisch`, `oval`, `knollig`, `stärkehaltig`, `sitzend`, `aufrecht`, `erfolgreich` and `regelmäßig`.

### Missing verbs

Added `lassen`, `einnehmen`, `erheben`, `vorbeigehen`, `abschließen`, `erzeugen`, `verdeutlichen`, `queren` and `regnen`.

### Compounds, regional names and grammar terminology

The remaining compound and terminology strings were rewritten rather than expanded: for example `Garten`, `Gabel`, `Fluss`, `Fuchs`, `Marktanteil`, `Werbekampagne`, `Reklamation`, `Bericht`, `Rede`, `Unfall`, `Hausarzt`, `Lift`, `Dunstabzugshaube`, `Bettlaken`, `Ausstellung`, `Taschengeld`, `Passwort`, `Vertrag` and `Fortbildung`. Region names and city names were not added as entries; country and region mentions were removed from the affected definitions and examples where they were not essential.

### Residual inflections

The last forms were either covered by a new lemma (`lassen`, `liegen`, `regnen`), by a rewritten sentence, or by the existing fallback (`sitzenden`, `aufrechten`, `gewisse`, `regelmäßig`, `größte`).

## Remaining work

There are no remaining unknown-heavy strings in the German dictionary.

The five German monosyllables whose IPA equals the headword (`alt`, `kalt`, `an`, `als`, `man`) were verified against German Wiktionary and cleared; no German entry carries `status: needs_review`.

## Sources

- German Wiktionary (`de.wiktionary.org`) for IPA and inflection checks.
- Duden for standard spelling, plural forms and grammar terminology.
- DWDS for usage and regional senses.
- Repository rules in `AGENTS.md`, `schemas/vocabulary.schema.json`, `schemas/themes.json` and `reports/content-rules.md`.
