# Greek dictionary audit — remaining items

Task: full correctness review of `vocabulary/el` (2026-12-08).
Scope: all 2,651 Greek entries across A1–C2.

## Open: transliteration review backlog (569 entries)

- 569 Greek entries carry `status: needs_review` from the ISO 843 conversion. Every entry has a transliteration; the flag marks values not yet checked against a source.
- Counts: A1 235, A2 105, B1 96, B2 57, C1 5, C2 71.
- Full list: `reports/needs-review/el-transliteration-review-2026-12-08.md`.
- The old P67 IPA note (`p67-el-transcription.md`) is marked resolved: Greek no longer uses `transcription`.

## Fixed in this pass

51 entries corrected, 1 ID renamed (`el:pleno-ta-dontia:noun` → `el:pleno-ta-dontia:phrase`, alias recorded in `shared/id-aliases.json`):

- 6 examples that were ungrammatical because a template was applied with the wrong gender (`χωριάτικη σαλάτα`, `γεμιστά`, `τοπική κουζίνα`, `πορτοφόλι`, `γυαλιά`, `σούπερ μάρκετ`).
- 1 example that did not contain the headword (`κόλαση`) and 1 example with a nominative after `σε` (`συμβιβασμός`).
- 18 broken plural forms: mechanical `-ήες`/`-ηες` appends (`διατροφήες`, `βιταμίνηες`, `πτήσηες`, `ρύπανσηες`, `προαγωγήες`, `υποστήριξηες`, `εμπιστοσύνηες`, `ζωγραφικήες`, `μαγειρικήες`), agreement errors (`χωριάτικη σαλάτες`, `τοπική κουζίνες`, `στεγαστικό δάνεια`), and invariable/plural-only words given a false plural (`σεφες`, `ραντεβούες`, `σούπερ μάρκετες`, `γεμιστές`, `γυαλιές`, `τίγρες`).
- 1 noun→phrase reclassification (`πλένω τα δόντια`) and 1 gender correction (`γραμματέας` → common).
- 22 IPA transcriptions that used the English digraphs `th`/`ch` instead of `θ`/`x`/`ç`, plus 4 transliteration typos (`scholfeío`, `kalódizio`, `tamfeío`, `chartkoúto`).

## Noun-grammar first chunk (same day, 54 entries)

- Derived `article` from the stored `gender` for 31 nouns (`οι`/`τα` for pluralia tantum, otherwise `ο`/`η`/`το`).
- Added `gender: neuter` and `article: το` to the 23 Greek letter-name nouns (`άλφα`, `βήτα`, …), which are invariable neuters.
- The remaining missing gender/article nouns were then filled in the completion pass below.

## Noun-grammar completion (same day, 265 entries)

- Filled `gender` + `article` for the remaining 245 nouns. Sources: English Wiktionary `{{el-noun}}`/`{{el-proper}}`/`{{el-noun-proper}}` and inflection templates (195), Greek Wiktionary inflection paradigms (e.g. `δύναμη`, `σοφία`, `σάλπιγγα`, `ψυχή`, `θάλασσα` = feminine; `όνομα` = neuter; `ναός` = masculine), the verified head noun of 22 multiword phrases, or the entry's own example (`σιμπολέθ` = neuter, `σπουδές` = feminine, `χιασμός` = masculine).
- Result: **1,559 of 1,562 nouns now carry both `gender` and `article`**, with 0 article/gender mismatches. Only the three C2 Latin maxims remain null, as in Russian.
- Corrected 33 plural forms that repeated or mismatched the singular, reclassified the plural-only `απόβλητα` and `ΗΠΑ`, and fixed the `ταφ` → `ταυ` headword typo.
- Indeclinable loanwords (`πάρτι`, `σνακ`, `σινεμά`, `φεστιβάλ`, `κάμπινγκ`, `μπουφάν`, `ρεπορτάζ`, `ρεπόρτερ`, `στυλό`) correctly keep `plural_form` equal to the singular.

## Monolingual pass (same day, 41 entries)

- Translated the 25 `usage_note` values and the 16 `sense_label` values from English into Greek.
- Rephrased the two `βιταμίνη C` examples and the `ATM` example into Greek script (`πολλές βιταμίνες`, `ΑΤΜ`).
- Greek display text now matches English, French and Russian. The only Latin strings left are the three C2 legal-maxim headwords (`in dubio pro reo`, `nulla poena sine lege`, `ne bis in idem`), which are the headwords themselves.
- The same English `usage_note`/`sense_label` pattern still exists in Armenian, Georgian, Bashkir, Chuvash and Tatar; it is out of scope for this Greek task.

## A2 level alignment (same day, 8 entries moved from B1/B2)

- Moved eight lemmas the source lists at A2 from B1/B2 to A2: `ευτυχία`, `φόβος` (B1 emotions), `κυβέρνηση`, `εκλογή` (B1 society), `καριέρα` (B1 work), `κανάλι` (B1 media), `επιχείρηση` (B2 business), `πλημμύρα` (B2 environment). Definition and sense matched the source item; `updated` set to 2026-12-08.
- Greek A2: **1,213** entries; B1: 266; B2: 228. `vocabulary/el/b2/business.json` became empty and was removed; `vocabulary/el/a2/environment.json` was created.
- Retained at their current level, with reasons:
  - `πλαίσιο` (B2) — the source A2 item is "frame"; the existing entry is the "framework/context" sense, so moving it would change the meaning.
  - `γενιά` (B1) — the source gloss is `παραγωγή` (production), a mistranslation of "generation"; the lemma is not the item the source intended.
  - `μυθιστόρημα` (B2) — the source item is "fiction"; `μυθιστόρημα` is specifically "novel", a looser mapping and a B2-level concept.

## A2 vocabulary batch 35 (same day, 18 entries added) — A2 floor reached

- Added eighteen A2 lemmas from the Lingolifto A2 list: `αγκαλιάζω`, `ανθρώπινος`, `απελπισμένος`, `αυτοκινητόδρομος`, `ελπιδοφόρος`, `ιστορικός`, `κρυμμένος`, `κυνηγώ`, `λόφος`, `νοικοκυρά`, `οικιακός`, `πείνα`, `πεζοπορία`, `τίμια`, `τίμιος`, `υγρός`, `φρικτός`, `ψηλά`.
- Greek A2 is now **1,205 entries**, clearing the 1,200 floor (5 above).
- No new level discrepancy in this batch.

## A2 vocabulary batch 34 (same day, 11 entries added)

- Added eleven A2 lemmas from the Lingolifto A2 list: `ήρωας`, `βότανο`, `επικεφαλίδα`, `ζεσταίνω`, `ηρωίδα`, `θερμάστρα`, `θερμότητα`, `μαντήλι`, `υγιεινός`, `φτέρνα`, `χειρίζομαι`.
- Greek A2 is now 1,187 entries (floor 1,200; deficit 13).
- New level discrepancy against the source: `ευτυχία` (dictionary B1 vs A2).

## A2 vocabulary batch 33 (same day, 12 entries added)

- Added twelve A2 lemmas from the Lingolifto A2 list: `επισκέπτης`, `κιθαρίστας`, `κούρεμα`, `μαντεύω`, `μισός`, `ξεναγώ`, `ξενώνας`, `πιστολάκι`, `τύπος` (guy sense), `φρουρός`, `ψητός`, `όπλο`.
- Greek A2 is now 1,176 entries (floor 1,200; deficit 24).
- `τύπος` already existed at B2 in the media sense, so the A2 "guy" sense is stored as `el:typos-1:noun` with `sense: guy` and `sense_label: άνθρωπος`.

## A2 vocabulary batch 32 (same day, 12 entries added)

- Added twelve A2 lemmas from the Lingolifto A2 list: `Θεός`, `αποφοίτηση`, `απόφοιτος`, `αρπάζω`, `γκολ`, `γκολφ`, `γραμματική`, `εμφανίσιμος`, `κολλάω`, `τέρμα`, `τερματοφύλακας`, `χρυσαφένιος`.
- Greek A2 is now 1,164 entries (floor 1,200; deficit 36).
- New level discrepancy against the source: `κυβέρνηση` (dictionary B1 vs A2).

## A2 vocabulary batch 31 (same day, 13 entries added)

- Added thirteen A2 lemmas from the Lingolifto A2 list: `αέριο`, `βενζινάδικο`, `γενικός`, `γενναιόδωρος`, `γεωγραφία`, `γιγαντιαίος`, `γκαλερί`, `ευχαρίστως`, `κόλλα`, `κύριος`, `παντρεύομαι`, `φιλενάδα`, `χάσμα`.
- Greek A2 is now 1,152 entries (floor 1,200; deficit 48).
- New level discrepancy against the source: `γενιά` (dictionary B1 vs A2).

## A2 vocabulary batch 30 (same day, 15 entries added)

- Added fifteen A2 lemmas from the Lingolifto A2 list: `έπιπλα`, `αποκτώ`, `γούνα`, `γούνινος`, `μέλλον`, `μπροστινός`, `παγωμένος`, `παγώνω`, `πλευρά`, `συχνός`, `τηγανίζω`, `τηγανητός`, `τρομάζω`, `τρομακτικός`, `φιλία`.
- Greek A2 is now 1,139 entries (floor 1,200; deficit 61).
- New level discrepancy against the source: `πλαίσιο` (dictionary B2 vs A2).

## A2 vocabulary batch 29 (same day, 13 entries added)

- Added thirteen A2 lemmas from the Lingolifto A2 list: `απαγορευμένος`, `γρίπη`, `δεκαπενθήμερο`, `επιπλέω`, `επόμενος`, `ευτυχώς`, `ιπτάμενος`, `κρήνη`, `ντοσιέ`, `ομιχλώδης`, `ποδοσφαιριστής`, `φόρμα`, `όροφος`.
- Greek A2 is now 1,124 entries (floor 1,200; deficit 76).
- New level discrepancy against the source: `πλημμύρα` (dictionary B2 vs A2).

## A2 vocabulary batch 28 (same day, 10 entries added)

- Added ten A2 lemmas from the Lingolifto A2 list: `μάχομαι`, `πυροσβεστική`, `πυροτέχνημα`, `σημαία`, `συμπληρώνω`, `ταιριάζω`, `τελικά`, `τελικός`, `φακός`, `χρηματοοικονομικός`.
- Greek A2 is now 1,111 entries (floor 1,200; deficit 89).
- New level discrepancy against the source: `μυθιστόρημα` (dictionary B2 vs A2).

## A2 vocabulary batch 27 (same day, 15 entries added)

- Added fifteen A2 lemmas from the Lingolifto A2 list: `έκτακτος`, `δίκαιος`, `εξαιρετικά`, `εξαφανισμένος`, `επιπλέον`, `εργοστάσιο`, `καλλιέργεια`, `καλλιεργώ`, `λίγοι`, `μοδάτος`, `μόδα`, `οικείος`, `πορθμείο`, `συναίσθημα`, `φαν`.
- Greek A2 is now 1,101 entries (floor 1,200; deficit 99).
- New level discrepancy against the source: `φόβος` (dictionary B1 vs A2). `φαν` is stored as an invariable loan noun; `μοδάτος` is the adjective of `μόδα`.

## A2 vocabulary batch 26 (same day, 13 entries added)

- Added thirteen A2 lemmas from the Lingolifto A2 list: `συμβάν`, `όλοι`, `έξοδος`, `έξοχος`, `αναμένω`, `ανταλλαγή`, `δικαιολογία`, `δικαιολογώ`, `εκστρατεία`, `εξήγηση`, `εξαντλημένος`, `εξερευνώ`, `εξερευνητής`.
- Greek A2 is now 1,086 entries (floor 1,200; deficit 114).
- New level discrepancies against the source: `άσκηση` (dictionary B1 vs A2), `πείραμα` (B2).

## A2 vocabulary batch 25 (same day, 17 entries added)

- Added seventeen A2 lemmas from the Lingolifto A2 list: `άκρο`, `ίσος`, `ακόμη`, `αρραβωνιασμένος`, `διασκεδάζω`, `δοκίμιο`, `δραπετεύω`, `ειδικά`, `εισάγω`, `ενθαρρύνω`, `εξοπλισμός`, `ευρώ`, `εχθρός`, `κινητήρας`, `μηχανική`, `ουσιώδης`, `τεράστιος`.
- Greek A2 is now 1,073 entries (floor 1,200; deficit 127).
- New level discrepancies against the source: `έρευνα` (dictionary B1 vs A2), `ενέργεια` (B1), `εργοδότης` (B1), `περιβάλλον` (B1).

## A2 vocabulary batch 24 (same day, 15 entries added)

- Added fifteen A2 lemmas from the Lingolifto A2 list: `άκρη`, `αλλιώς`, `αμήχανος`, `ανατολή`, `ανατολικός`, `αποτελεσματικός`, `ηλεκτρικός`, `ηλεκτρισμός`, `ηλεκτρονικός`, `κάθε`, `οικονομολογία`, `ούτε`, `σκουλαρίκι`, `στενόχωρος`, `στοιχειώδης`.
- Greek A2 is now 1,056 entries (floor 1,200; deficit 144).
- New level discrepancy against the source: `εκλογή` (dictionary B1 vs A2). `στενόχωρος` is stored with its real meaning (cramped), not the source's "embarrassing".

## A2 vocabulary batch 23 (same day, 16 entries added)

- Added sixteen A2 lemmas from the Lingolifto A2 list: `έγγραφο`, `αμβλύς`, `βουτάω`, `διαζευγμένος`, `δολάριο`, `εκθέτω`, `κατάδυση`, `λήψη`, `ντοκιμαντέρ`, `ντουζίνα`, `ντυμένος`, `οδήγηση`, `σκονισμένος`, `σκόνη`, `τελεία`, `τύμπανο`.
- Greek A2 is now 1,041 entries (floor 1,200; deficit 159).
- New level discrepancies against the source: `έκθεση` (dictionary B2 vs A2), `αμφιβολία` (B1).

## A2 vocabulary batch 22 (same day, 13 entries added)

- Added thirteen A2 lemmas from the Lingolifto A2 list: `αηδιαστικός`, `ανάπηρος`, `απογοητευτικός`, `απογοητεύω`, `βρωμιά`, `δεινόσαυρος`, `δισκοτζόκεϊ`, `δυσκολία`, `εξαφανίζομαι`, `κατευθείαν`, `μειονέκτημα`, `ντίσκο`, `ψηφιακός`.
- Greek A2 is now 1,025 entries (floor 1,200; deficit 175).
- New level discrepancies against the source: `ασθένεια` (dictionary B1 vs A2).

## A2 vocabulary batch 21 (same day, 12 entries added)

- Added twelve A2 lemmas from the Lingolifto A2 list: `αναχωρώ`, `αξίζω`, `διαγράφω`, `ευχαριστημένος`, `καταστρέφω`, `λεξικό`, `μελαγχολικός`, `ντετέκτιβ`, `περιγραφή`, `πολυκατάστημα`, `προκαταβολή`, `τμήμα`.
- Greek A2 is now 1,012 entries (floor 1,200; deficit 188).
- New level discrepancies against the source: `ανάπτυξη` (dictionary B2 vs A2), `επιδόρπιο` (B1), `ζήτηση` (B1).

## A2 vocabulary batch 20 (same day, 14 entries added)

- Added fourteen A2 lemmas from the Lingolifto A2 list: `άμυνα`, `αγαπητός`, `βαθιά`, `βαθύς`, `βλάπτω`, `καθημερινά`, `καθυστερώ`, `νεκρός`, `οπωσδήποτε`, `ποδηλάτης`, `σκάρτος`, `τράπουλα`, `υπερασπίζω`, `χορεύτρια`.
- Greek A2 is now 1,000 entries (floor 1,200; deficit 200).
- New level discrepancies against the source: `ζημιά` (dictionary B2 vs A2), `θάνατος` (C2), `κίνδυνος` (B1), `σκοτάδι` (B1).

## A2 vocabulary batch 19 (same day, 13 entries added)

- Added thirteen A2 lemmas from the Lingolifto A2 list: `αγγούρι`, `διάβαση`, `κάρι`, `κατσαρός`, `κρίκετ`, `κρουαζιέρα`, `πλήθος`, `πλήρωμα`, `σοδειά`, `στέμμα`, `σταυρός`, `συνωστισμένος`, `χαριτωμένος`.
- Greek A2 is now 986 entries (floor 1,200; deficit 214).
- New level discrepancies against the source: `έγκλημα` (dictionary B1 vs A2), `θεραπεία` (B1).

## A2 vocabulary batch 18 (same day, 15 entries added)

- Added fifteen A2 lemmas from the Lingolifto A2 list: `αντιγράφω`, `βαμβάκι`, `διόρθωση`, `δροσίζω`, `ενδυμασία`, `ζευγάρι`, `θάρρος`, `κάλυμμα`, `καλαμπόκι`, `κουλ`, `κουλουράκι`, `κρέμα`, `πλάσμα`, `συγκρούομαι`, `τρελός`.
- Greek A2 is now 973 entries (floor 1,200; deficit 227).
- New level discrepancies against the source: `δικαστήριο` (dictionary B2 vs A2), `κόστος` (B1), `σύγκρουση` (B1).

## A2 vocabulary batch 17 (same day, 9 entries added)

- Added nine A2 lemmas from the Lingolifto A2 list: `ήπειρος`, `ανταγωνιστής`, `γνωριμία`, `επαφή`, `κατάσταση`, `μπερδεμένος`, `πείθω`, `πλήρης`, `συγχαρητήρια`.
- Greek A2 is now 958 entries (floor 1,200; deficit 242).
- New level discrepancies against the source: `έλεγχος` (dictionary B2 vs A2), `ανταγωνισμός` (B2), `συμπέρασμα` (B2), `σύνθεση` (C1).

## A2 vocabulary batch 16 (same day, 13 entries added)

- Added thirteen A2 lemmas from the Lingolifto A2 list: `άνεση`, `γάδος`, `γραφικός`, `επικοινωνία`, `κολλέγιο`, `κοντινός`, `κωμικός`, `κωμωδία`, `κόλα`, `λέσχη`, `περιλαίμιο`, `συλλέγω`, `χρωματίζω`.
- Greek A2 is now 949 entries (floor 1,200; deficit 251).
- New level discrepancies against the source: `κόμμα` (dictionary B2 vs A2), `συνάδελφος` (B1).

## A2 vocabulary batch 15 (same day, 16 entries added)

- Added sixteen A2 lemmas from the Lingolifto A2 list: `αναρρίχηση`, `γκρεμός`, `εβίβα`, `κλικ`, `κυκλώνω`, `ξεκάθαρα`, `ξυλάκια`, `ορειβασία`, `πατατάκι`, `σαφής`, `σαφώς`, `σιφονιέρα`, `σκάκι`, `τσίλι`, `τσιγάρο`, `χημεία`.
- Greek A2 is now 936 entries (floor 1,200; deficit 264).
- New level discrepancies against the source: `επιλογή` (dictionary B1 vs A2), `κλίμα` (B1).

## A2 vocabulary batch 14 (same day, 15 entries added)

- Added fifteen A2 lemmas from the Lingolifto A2 list: `αποδυτήριο`, `γοητευτικός`, `εξαπατώ`, `επιταγή`, `κασέρι`, `κεφάλαιο`, `κουβέντα`, `μετεπιβιβάζομαι`, `πρωταθλητής`, `συνομιλία`, `τσατ`, `τσατάρω`, `τσεκ-ιν`, `φιλανθρωπία`, `ψιλά`.
- Greek A2 is now 920 entries (floor 1,200; deficit 280).

## A2 vocabulary batch 13 (same day, 20 entries added)

- Added twenty A2 lemmas from the Lingolifto A2 list: `αιώνας`, `αλυσίδα`, `ανέμελος`, `απρόσεκτος`, `βέβαιος`, `βοοειδή`, `γελοιογραφία`, `δημητριακό`, `διασημότητα`, `εκατοστόμετρο`, `εορτασμός`, `κέντρο`, `οροφή`, `πιστοποιητικό`, `προκλητικός`, `σαμπάνια`, `σεντ`, `σπήλαιο`, `τελετή`, `φροντίδα`.
- Greek A2 is now 905 entries (floor 1,200; deficit 295).
- Created `vocabulary/el/a2/measurement.json` for `εκατοστόμετρο`.
- New level discrepancy against the source: `καριέρα` (dictionary B1 vs A2).

## A2 vocabulary batch 12 (same day, 15 entries added)

- Added fifteen A2 lemmas from the Lingolifto A2 list: `αριθμομηχανή`, `καμήλα`, `καντίνα`, `καπετάνιος`, `κατασκήνωση`, `κατασκηνώνω`, `κερί`, `κεφαλαίο`, `κονσέρβα`, `ματαιώνω`, `μοσχάρι`, `νοιάζομαι`, `πρωτεύουσα`, `υποψήφιος`, `χαρτόνι`.
- Greek A2 is now 885 entries (floor 1,200; deficit 315).
- New level discrepancy against the source: `κανάλι` (dictionary B1 vs A2).

## A2 vocabulary batch 11 (same day, 12 entries added)

- Added twelve A2 lemmas from the Lingolifto A2 list: `έγκαυμα`, `αγοραστής`, `βολβός`, `βουρτσίζω`, `επιχειρηματίας`, `θάβω`, `καμπίνα`, `κουμπί`, `λάχανο`, `παρεμπιπτόντως`, `ταύρος`, `χασάπης`.
- Greek A2 is now 870 entries (floor 1,200; deficit 330).
- New level discrepancy against the source: `επιχείρηση` (dictionary B2 vs A2).

## A2 vocabulary batch 10 (same day, 19 entries added)

- Added nineteen A2 lemmas from the Lingolifto A2 list: `αεράκι`, `αναπνέω`, `αναπνοή`, `βιβλιοπωλείο`, `βομβαρδίζω`, `βραχιόλι`, `βόμβα`, `γεννημένος`, `εγκέφαλος`, `ενοχλώ`, `ευφυής`, `θίγω`, `μπρόκολο`, `οστό`, `προσπέκτους`, `σύνορο`, `σύντομος`, `τολμηρός`, `χαλάω`.
- Greek A2 is now 858 entries (floor 1,200; deficit 342).
- Created `vocabulary/el/a2/politics.json` for `βόμβα`/`βομβαρδίζω`; there is no `war` theme in the schema.

## A2 vocabulary batch 9 (same day, 14 entries added)

- Added fourteen A2 lemmas from the Lingolifto A2 list: `αιμορραγώ`, `βιογραφία`, `βιολογία`, `βρασμένος`, `γέννηση`, `δαγκώνω`, `ιστολόγιο`, `κομμάτι`, `μαυροπίνακας`, `μπλούζα`, `μπλόγκερ`, `ξανθιά`, `πέρα`, `φυσώ`.
- Greek A2 is now 839 entries (floor 1,200; deficit 361).
- New level discrepancies against the source: `κατηγορώ` (dictionary C2 vs A2), `όφελος` (B2).

## A2 vocabulary batch 8 (same day, 11 entries added)

- Added eleven A2 lemmas from the Lingolifto A2 list: `αρχάριος`, `βασικός`, `βοδινό`, `επίδεσμος`, `κόλπος`, `μαγιό`, `μπάρμπεκιου`, `μπαρ`, `σκαθάρι`, `συμπεριφέρομαι`, `ψησταριά`.
- Greek A2 is now 825 entries (floor 1,200; deficit 375).
- New level discrepancies against the source: `αρχή` (dictionary B2 vs A2), `μπαταρία` (B1), `ομορφιά` (B1), `συμπεριφορά` (B2).

## A2 vocabulary batch 7 (same day, 10 entries added)

- Added ten A2 lemmas from the Lingolifto A2 list: `αποφεύγω`, `αρτοποιός`, `μέσος`, `μπαλέτο`, `νταντά`, `ξύπνιος`, `σακίδιο`, `συγγραφέας`, `υπόβαθρο`, `φαλακρός`.
- Greek A2 is now 814 entries (floor 1,200; deficit 386).

## A2 vocabulary batch 6 (same day, 14 entries added)

- Added fourteen A2 lemmas from the Lingolifto A2 list: `ακροατήριο`, `ασπιρίνη`, `αστροναύτης`, `ατμόσφαιρα`, `βοηθός`, `ελκυστικός`, `επιτέλους`, `κοιμισμένος`, `ντροπιασμένος`, `παραβρίσκομαι`, `προσελκύω`, `προσοχή`, `συνδέω`, `φθάνω`.
- Greek A2 is now 804 entries (floor 1,200; deficit 396).

## A2 vocabulary batch 5 (same day, 15 entries added)

- Added fifteen A2 lemmas from the Lingolifto A2 list: `απολογία`, `απολογούμαι`, `αρχιτεκτονική`, `γύρω`, `διαφωνία`, `εγκρίνω`, `εμφάνιση`, `λογομαχώ`, `οπουδήποτε`, `περίπου`, `πλησιάζω`, `στρατός`, `συλλαμβάνω`, `τέλος`, `χώρια`.
- Greek A2 is now 790 entries (floor 1,200; deficit 410).

## A2 vocabulary batch 4 (same day, 14 entries added)

- Added fourteen A2 lemmas from the Lingolifto A2 list: `έκθαμβος`, `αναμεταξύ`, `αντίκα`, `αστράγαλος`, `επέτειος`, `ετήσιος`, `καθένας`, `μυρμήγκι`, `οποιοσδήποτε`, `οτιδήποτε`, `πια`, `ποσό`, `συνολικά`, `φοβερός`.
- Greek A2 is now 775 entries (floor 1,200; deficit 425).

## A2 vocabulary batch 3 (same day, 11 entries added)

- Added eleven A2 lemmas from the Lingolifto A2 list: `άλμπουμ`, `αερογραμμή`, `αεροπορία`, `αλφάβητο`, `εμπρός`, `ηλικιωμένος`, `μεταδίδω`, `ξανά`, `πάλι`, `πρακτορείο`, `συναγερμός`.
- Greek A2 is now 761 entries (floor 1,200; deficit 439).
- Refreshed the five vendored design assets with `npm run sync:ecosystem-assets` after the merged design branch left the manifest stale; `npm run validate` is green again.

## A2 vocabulary batch 2 (same day, 13 entries added)

- Added thirteen A2 lemmas from the Lingolifto A2 list: `απέναντι`, `δράση`, `δραστηριότητα`, `είσοδος`, `επίρρημα`, `θαυμάζω`, `ομολογώ`, `πλεονέκτημα`, `πράγματι`, `προχωρημένος`, `πρόσθεση`, `συμβουλεύω`, `διαφημίζω`.
- Greek A2 is now 750 entries (floor 1,200; deficit 450).
- Level discrepancies against the source, left unchanged pending a second source: `κατάλυμα` (dictionary B1, source A2), `διαφήμιση` (B1), `ηθοποιός` (B1), `περιπέτεια` (B1), `πρόοδος` (B2).

## A2 vocabulary batch 1 (same day, 10 entries added)

- Added ten A2 lemmas from the Lingolifto A2 English–Greek list: `ακριβής`, `απολύτως`, `απών`, `ατύχημα`, `ικανός`, `ικανότητα`, `λογιστής`, `προφορά`, `πρόσβαση`, `συνοδεύω`.
- Each carries a Greek definition, a Greek example containing the headword, ISO 843 transliteration, and the required noun/adjective/verb grammar.
- Greek A2 is now 737 entries (floor 1,200; deficit 463). No missing A2 themes.

## Theme coverage pass (same day, 7 entries rethemed, 1 added)

- Closed the two missing A2 themes. Moved the seven A2 `work/office_business` entries (`εταιρεία`, `μισθός`, `σύμβαση`, `συνάντηση`, `υπάλληλος`, `διευθυντής`, `σύσκεψη`) to `theme: business`, `sub_theme: general`, with `secondary_themes: ["work"]`.
- Added the A2 number `εκατομμύριο` (1,000,000) to `theme: numbers`, `sub_theme: cardinal_numbers`.
- `npm run audit:coverage` now reports no missing themes at A2 for Greek. The A2 total is 727; the floor deficit (473) remains a content-expansion target, not a defect.

## A1 readability pass (same day, 18 entries)

- Rewrote 18 A1 definitions/examples that used A2+ content words, e.g. `παγωτό` → "κρύο φαγητό από γάλα", `σερβιτόρος` → "άνθρωπος που φέρνει φαγητό στο τραπέζι", `ελπίδα` → "η σκέψη ότι κάτι καλό θα γίνει".
- `npm run audit:content` now reports **5** Greek above-level strings (down from 23). The five that remain need a domain word with no A1 synonym: `συρταριέρα` (`έπιπλο`, `συρτάρια`), `τσάντα αγορών` (`σακούλα`, `ψώνια`), `φορτιστής` (`εργαλείο`, `φόρτιση`), `φορτίζω` (`ενέργεια`, `συσκευή`), `σύνδεση` (`διαδίκτυο`, `δίκτυο`).
- The three C2 Latin maxims are the only `wrongScript` hits; their examples contain the Latin headword by design, so they are not errors.

## Remaining-items pass (same day, 7 entries)

- Rewrote the related-lemma definitions of `αγρότης` (`προϊόντα`), `άλφα` (`ελληνικής γραφής`) and `μπροστά` (`πρώτη πλευρά`).
- Added a Greek `usage_note` to `πωλητής` distinguishing it from `πολίτης`, and to the three C2 Latin maxims confirming they are fixed Latin formulas.
- The 31 nationality nouns and `μέλι` were reviewed and kept: their definitions use a different lemma and are the natural ones.

## Circular-definition pass (same day, 72 entries)

- Rewrote 72 definitions that reused the headword's own lemma (e.g. `αγαπάω` → "νιώθω έντονο συναίσθημα στοργής", `απαντάω` → "λέω κάτι ως αντίδραση σε ερώτηση", `χαμογελώ` → "σηκώνω τις άκρες του στόματος σε έκφραση ευχαρίστησης").
- Replaced the two generic template examples (`τραπεζικός λογαριασμός`, `προϋπολογισμός`) with natural sentences.
- `npm run audit:content` now reports 0 Greek definitions containing the headword; the remaining candidates are legitimate derivations (nationality nouns from country names).

## Pronunciation switch (same day, 2,651 entries)

- Replaced IPA `transcription` with ISO 843 `transliteration` across the whole dictionary, matching Russian.
- 2,513 entries were transliterated with ISO 843; the 138 existing transliterations were kept.
- Stress is encoded as an acute accent (`sikóno`, `chortári`, `Pelopónnisos`).
- No Greek entry carries `transcription`; daily Greek cards carry the transliteration in the pronunciation slot.

## Pronunciation

- **Transliteration-only, complete.** All 2,651 Greek entries carry `transliteration` (2,513 generated with ISO 843, 138 existing phonetic values kept) and no Greek entry carries `transcription`. Stress is encoded as an acute accent (`sikóno`, `chortári`). Daily Greek cards carry the transliteration in the pronunciation slot.
- The former IPA-only issues (missing stress marks, `oi`/`ei` transliterations) no longer apply because the IPA field has been removed.

## Remaining: noun grammar

- **Complete** except for the three C2 Latin maxims (`in dubio pro reo`, `nulla poena sine lege`, `ne bis in idem`), which keep `gender`/`article` null exactly as their Russian counterparts do. They now carry a Greek `usage_note` confirming they are fixed Latin formulas.

## Remaining: circular definitions (candidates)

**72 definitions rewritten** — the cases where the definition reused the headword's own lemma inflected. The remaining candidates are legitimate derivations, not circularity:

- 31 nationality nouns defined as "Άτομο/Άνθρωπος από τη χώρα" (`Άγγλος`/`Αγγλία`, `Γάλλος`/`Γαλλία`, …). The country is a different lemma and the definition is the natural one.
- `αγρότης`, `άλφα` and `μπροστά` were rewritten to remove the shared stem (`προϊόντα`, `ελληνικής γραφής`, `πρώτη πλευρά`). `μέλι` → `μέλισσες` remains: bee is a different lemma and the definition is the natural one.
- `el:politis:noun` (word `πωλητής`, seller) is correct; the slug `politis` also matches `πολίτης` (citizen), but no duplicate entry exists. A Greek `usage_note` now states the meaning and warns against the confusion.
- `el:pleno-ta-dontia:phrase` is correct; its definition does not repeat the headword.

`npm run audit:content` now reports **0 Greek definitions containing the headword**.

## Also noted (not changed)

- `el:politis:noun` carries the headword `πωλητής` (seller). The slug is a valid transliteration but collides with `πολίτης` (citizen); no duplicate entry exists today.
