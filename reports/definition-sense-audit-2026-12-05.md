# Definition and sense audit, 2026-12-05

This batch reviewed the 150 multi-entry polysemy groups and the baseline
`definition-contains-word` findings. It changed 30 entries: 5 duplicate entries
were merged, 4 missing sense labels were added, 21 definitions were rewritten,
and 1 sense label was corrected. The vocabulary count is now 37,683.

## False polysemy groups merged

Five French groups were labelled as polysemy, but both members had the same
meaning. The canonical entry kept the lower level and a `levels` array covering
both levels. The removed IDs are aliases in `shared/id-aliases.json`.

| Removed | Kept | Meaning |
| --- | --- | --- |
| `fr:est-cardinal:noun` | `fr:est:noun` | east |
| `fr:plusieurs-p:pronoun` | `fr:plusieurs:pronoun` | several |
| `fr:tout-p:pronoun` | `fr:tout:pronoun` | everything |
| `fr:marche-commerce:noun` | `fr:marche:noun` | market place |
| `fr:visiter-lieu:verb` | `fr:visiter:verb` | visit a place |

The five kept entries lost `sense`, `sense_label`, `sense_group` and
`sense_index`; they are no longer polysemous. `fr:gagner` also moved from
`housing` to `sports`, where its "win a match" sense belongs.

## Missing sense metadata added

| Entry | `sense` | `sense_label` |
| --- | --- | --- |
| `en:bill:noun` | `invoice` | invoice or amount owed |
| `fr:billet:noun` | `ticket` | ticket |
| `fr:gagner:verb` | `win` | win |
| `fr:sur:adjective` | `safe` | safe |

After this batch no multi-entry sense group is missing `sense` or
`sense_label`, and no group has duplicate labels.

## Definitions corrected

The common defect was a definition that described another part of speech, a
different sense, or the headword itself.

### English

- `en:bill:noun`: "a paper that shows how much you need to pay" -> "A document that shows how much you need to pay for something."
- `en:book:noun`: "pages of words bound together for reading" -> "A set of printed pages bound together for reading."
- `en:mean:verb`: "to have a specific sense or sign" -> "To have a particular meaning or to be a sign of something."
- `en:paper-newspaper:noun`: "A newspaper." -> "A publication printed on large folded sheets, usually daily or weekly."
- `en:present:noun`: "Something you give to someone as a gift." -> "Something you give to someone on a special occasion."
- `en:right:adjective`: "correct or true" -> "Matching the facts or an accepted standard."
- `en:rock:noun`: "a hard piece of stone land" -> "A hard piece of stone."
- `en:support:verb`: "Give assistance, encouragement, or approval to a person or cause." -> "To give help, encouragement, or approval to someone or something."
- `en:time:noun`: "what is measured in seconds and hours" -> "The ongoing sequence of events measured in seconds, minutes, and hours."
- `en:word-promise:noun`: "a promise that you will do something" -> "A serious promise that you will do something."
- `en:work-function:verb`: "If a machine works, it operates correctly." -> "If a machine functions, it operates correctly."
- `en:agency:noun`: `sense_label` "A business" -> "business or organization".

### Greek

- `el:engonos:noun`: "Το παιδί του γιου ή της κόρης." -> "Το αρσενικό παιδί του γιου ή της κόρης."
- `el:engoni:noun`: "Το παιδί του γιου ή της κόρης." -> "Το παιδί του γιου ή της κόρης, ανεξαρτήτως φύλου."
- `el:parametros:noun`: "Ένα στοιχείο που επηρεάζει ένα αποτέλεσμα." -> "Μεταβλητή που καθορίζει τα χαρακτηριστικά ενός φαινομένου."

### Italian

- `it:molto:adverb`: "In grande misura o quantità elevata." -> "In grande misura; indica il grado elevato di un'azione o di una qualità."
- `it:molto-quantificatore:adverb`: "In grande quantità o misura abbondante." -> "In grande quantità; indica un numero elevato di persone o cose."
- `it:parametro:noun`: "Un elemento che influenza un risultato." -> "Valore o elemento che definisce le condizioni di un fenomeno."
- `it:volontario:noun`: "Offrirsi di fare qualcosa senza essere pagati." -> "Persona che offre il proprio tempo e le proprie capacità senza ricevere un compenso."

### German

- `de:jemand:pronoun`: "Eine Person." -> "Eine nicht näher bestimmte Person."
- `de:mensch:noun`: "Eine Person." -> "Ein Lebewesen mit Verstand und Sprache."

## Verification

- `npm run build` regenerates indexes, pages, relations, statistics, quality and exports.
- `node scripts/quality-audit.cjs --check`: 5,178 findings, 0 new.
- `npm run validate` and all test suites pass.

## Remaining work

- 331 `definition-contains-word` findings remain in Bashkir (45), Breton
  (103), Chuvash (139) and Tatar (44). They are listed in
  `reports/needs-review/definitions-containing-headword-2026-12-02.md` and need
  a native reviewer rather than a pattern rewrite.
- A heuristic pass found a separate English `form`/definition mismatch backlog:
  entries typed as noun, verb or adjective while the definition describes a
  different part of speech (for example `en:salty:noun`, `en:feeling:adjective`,
  `en:suburb:adjective`, `en:difference:verb`, `en:favourite:verb`,
  `en:moustache:adjective`, `en:organizational:noun`,
  `en:generalization:verb`). Changing those needs a coordinated `form`/`id`
  migration like the earlier 41-entry English POS batch.
- A few exact-duplicate definitions remain where the words are synonyms or
  regional variants. Most are legitimate; the Breton pair `dedennus` /
  `pouezus` still shares "Gant kalz talvoudegezh" and should be checked by a
  Breton reviewer.
- Generic definitions for groups of countries, directions and cities remain
  (for example the four German cardinal directions and the French Nordic
  countries). They are accurate but could name the distinguishing feature.
