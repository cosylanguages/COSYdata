# Non-English C1/C2 transitivity

Date: 2026-12-05

This report records the backfill of `transitivity` on the remaining non-English C1/C2 verb entries. The audit now reports zero verbs without `transitivity`.

## Summary

| Language | Verbs backfilled |
| --- | ---: |
| German (`de`) | 81 |
| Greek (`el`) | 49 |
| Spanish (`es`) | 80 |
| French (`fr`) | 57 |
| Armenian (`hy`) | 67 |
| Italian (`it`) | 52 |
| Georgian (`ka`) | 65 |
| Portuguese (`pt`) | 79 |
| **Total** | **530** |

| Value | Entries |
| --- | ---: |
| `transitive` | 459 |
| `prepositional` | 41 |
| `ambitransitive` | 17 |
| `intransitive` | 13 |

## Method

- Used the entry definition and example as the primary evidence: a direct object or a clear object-taking definition gives `transitive`; a fixed preposition gives `prepositional`; a no-object or state/change reading gives `intransitive`; both direct-object and no-object uses give `ambitransitive`.
- Cross-checked high-risk values against standard dictionary entries for the relevant language (Wiktionary, language-specific dictionaries and the patterns already used in the same language).
- Kept `transitive` as the default only when the definition and example both show a direct object. The 459 `transitive` values are not a fallback; they are entries whose definition or example contains an object.
- Armenian and Georgian are the least resourced pair in this batch. Their values follow the definition and example, but the non-transitive values are listed for native review in `reports/needs-review/transitivity-non-english-2026-12-05.md`.

## Non-transitive values

These are the entries whose value is not the default `transitive`. They are the highest-value spot-check set.

| ID | Word | Value | Definition |
| --- | --- | --- | --- |
| `de:durchdringen:verb` | durchdringen | `ambitransitive` | Sich ausbreiten und in jedem Teil von etwas vorhanden sein. |
| `de:etablieren:verb` | etablieren | `ambitransitive` | Etwas dauerhaft einzuführen. |
| `de:integrieren:verb` | integrieren | `ambitransitive` | Etwas in ein Ganzes einzufügen. |
| `de:umgehen:verb` | umgehen | `ambitransitive` | Einen Weg finden, eine Regel oder Schwierigkeit zu vermeiden. |
| `de:verbreiten:verb` | verbreiten | `ambitransitive` | Informationen oder Ideen weitflächig ausstreuen. |
| `de:vermitteln:verb` | vermitteln | `ambitransitive` | Als Vermittler zwischen zwei Dingen oder Personen fungieren; eine Beziehung modifizieren. |
| `de:verschmelzen:verb` | verschmelzen | `ambitransitive` | Zwei verschiedene Dinge so kombinieren, als wären sie dasselbe. |
| `de:entgegenstehen:verb` | entgegenstehen | `intransitive` | Ein mächtiger Faktor sein, der gegen etwas arbeitet. |
| `de:abhaengen-von:verb` | abhängen von | `prepositional` | Gänzlich von einem bestimmten Faktor bestimmt werden. |
| `de:basieren-auf:verb` | basieren auf | `prepositional` | Eine Aussage oder Handlung auf eine bestimmte Bedingung stützen; behaupten. |
| `de:einwilligen:verb` | einwilligen | `prepositional` | Etwas ohne Einspruch akzeptieren. |
| `de:ringen-mit:verb` | ringen mit | `prepositional` | Sich bemühen, etwas zu verstehen oder damit umzugehen. |
| `de:sich-berufen-auf:verb` | sich berufen auf | `prepositional` | Etwas heranziehen oder zitieren, um ein Argument zu stützen. |
| `de:verstossen-gegen:verb` | verstoßen gegen | `prepositional` | Gegen eine Regel, ein Gesetz oder eine Vereinbarung handeln. |
| `el:diamesolavo:verb` | διαμεσολαβώ | `ambitransitive` | Παρεμβαίνω για να συμφιλιώσω ή να συνδέσω δύο μέρη. |
| `el:exartomai-apo:verb` | εξαρτώμαι από | `prepositional` | Καθορίζομαι από κάτι. |
| `el:igemoneyo:verb` | ηγεμονεύω | `prepositional` | Ασκώ κυρίαρχη επιρροή σε ένα πεδίο ή λόγο |
| `el:paleyo-me:verb` | παλεύω με | `prepositional` | Προσπαθώ σκληρά να αντιμετωπίσω ή να κατανοήσω ένα δύσκολο πρόβλημα |
| `es:contrastar:verb` | contrastar | `ambitransitive` | Comparar con otra fuente. |
| `es:mediar:verb` | mediar | `ambitransitive` | Intervenir para reconciliar o conectar dos partes. |
| `es:mermar:verb` | mermar | `ambitransitive` | Reducir algo. |
| `es:revertir:verb` | revertir | `ambitransitive` | Volver a un estado anterior. |
| `es:converger:verb` | converger | `intransitive` | Dirigirse hacia un mismo punto. |
| `es:derivar:verb` | derivar | `intransitive` | Provenir de otra cosa. |
| `es:divergir:verb` | divergir | `intransitive` | Separarse en opiniones. |
| `es:asentir:verb` | asentir | `prepositional` | Aceptar o estar de acuerdo con algo, a menudo de forma silenciosa o pasiva. |
| `es:depender-de:verb` | depender de | `prepositional` | Estar determinado por o condicionado a algo. |
| `es:lidiar-con:verb` | lidiar con | `prepositional` | Esforzarse por tratar o entender un problema difícil. |
| `es:militar:verb` | militar | `prepositional` | (De un hecho o circunstancia) tener peso o influencia en contra de algo. |
| `es:radicar:verb` | radicar | `prepositional` | Tener su origen en algo. |
| `fr:mdier:verb` | médier | `ambitransitive` | Agir comme intermédiaire entre deux choses ou personnes ; modifier une relation. |
| `fr:acquiescer:verb` | acquiescer | `prepositional` | Accepter quelque chose sans s'y opposer. |
| `fr:contrevenir:verb` | contrevenir | `prepositional` | Agir contre une règle, une loi ou un accord. |
| `fr:militer:verb` | militer | `prepositional` | Être un facteur puissant agissant contre quelque chose. |
| `fr:reposer-sur:verb` | reposer sur | `prepositional` | Dépendre entièrement d'un facteur particulier. |
| `fr:se-dbattre-avec:verb` | se débattre avec | `prepositional` | Lutter pour comprendre ou faire face à quelque chose. |
| `fr:se-fonder-sur:verb` | se fonder sur | `prepositional` | Baser une déclaration ou une action sur une condition particulière ; affirmer. |
| `hy:dasrue:verb` | միջնորդավորել | `ambitransitive` | Միջամտել կողմերին հաշտեցնելու կամ կապելու համար |
| `hy:14vxjdb:verb` | ընդդիմախոսել | `intransitive` | Փաստարկված հակադրվել։ |
| `hy:15x9xeb:verb` | սոցիալականանալ | `intransitive` | Հասարակության մեջ ինտեգրվել։ |
| `hy:1ryqw14:verb` | համաձայնության գալ | `intransitive` | Ընդհանուր մտքի հանգել։ |
| `hy:d36siy:verb` | ներկայացուցչություն ունենալ | `intransitive` | Ժողովրդի անունից հանդես գալ։ |
| `hy:z8uo3v:verb` | հիմքում ընկած լինել | `intransitive` | Ծառայել որպես հիմք կամ հենարան մի բանի համար |
| `hy:14h56f6:verb` | խորհել | `prepositional` | Խորը մտածմունքների մեջ ընկղմվել։ |
| `hy:1n9l5yv:verb` | համակերպվել | `prepositional` | Ընդունել կամ համաձայնել մի բանի հետ, հաճախ լռելյայն կամ պասիվ կերպով |
| `hy:1vuxnv2:verb` | կախված լինել | `prepositional` | Որոշվել կամ պայմանավորվել մի բանով |
| `hy:iz8q5s:verb` | բնության մասին հոգ տանել | `prepositional` | Անտառները և միջավայրը պաշտպանել։ |
| `hy:s6tjwj:verb` | մակերեսորեն անցնել | `prepositional` | Մի բան դիտարկել որպես պակաս կարևոր. անտեսել տհաճ փաստերը |
| `hy:ywo82f:verb` | բախվել | `prepositional` | Ջանքեր գործադրել դժվար խնդրի հետ գլուխ հանելու կամ այն հասկանալու համար |
| `it:mediare:verb` | mediare | `ambitransitive` | Fungere da intermediario tra due cose o persone; modificare una relazione. |
| `it:risorgere:verb` | risorgere | `intransitive` | Rinascere e riprendersi dopo una rovina totale. |
| `it:acconsentire:verb` | acconsentire | `prepositional` | Accettare qualcosa senza obiettare. |
| `it:contravvenire:verb` | contravvenire | `prepositional` | Agire contro una regola, una legge o un accordo. |
| `it:militare:verb` | militare | `prepositional` | Essere un potente fattore che lavora contro qualcosa. |
| `it:ruotare-attorno-a:verb` | ruotare attorno a | `prepositional` | Dipendere interamente da un particolare fattore. |
| `it:sorvolare-su:verb` | sorvolare su | `prepositional` | Trattare qualcosa troppo velocemente per evitare difficoltà. |
| `ka:1l2785s:verb` | მედიაცია | `ambitransitive` | ჩარევა მხარეების მოსარიგებლად ან დასაკავშირებლად |
| `ka:14ftmck:verb` | სოციალიზაცია | `intransitive` | საზოგადოებაში ინტეგრაცია. |
| `ka:f78dt7:verb` | ოპონირება | `intransitive` | არგუმენტირებული წინააღმდეგობის გაწევა. |
| `ka:waa6rz:verb` | შეთანხმება | `intransitive` | საერთო აზრამდე მისვლა. |
| `ka:1nptk6m:verb` | ჭიდილი | `prepositional` | რთულ პრობლემასთან გამკლავების ან მისი გაგების მცდელობა |
| `ka:7hq8ay:verb` | დამოკიდებულება | `prepositional` | რაიმეთი განსაზღვრული ყოფნა. |
| `ka:bncsjr:verb` | დაფიქრება | `prepositional` | ღრმა აზროვნებაში ჩაფლვა. |
| `ka:ryhx13:verb` | ბუნებაზე ზრუნვა | `prepositional` | ტყეებისა და გარემოს დაცვა. |
| `ka:wyb2o8:verb` | წინააღმდეგ მოქმედება | `prepositional` | (ფაქტის ან გარემოების შესახებ) რაიმეს წინააღმდეგ ზემოქმედება |
| `pt:mediar:verb` | mediar | `ambitransitive` | Intervir para reconciliar ou conectar duas partes. |
| `pt:aquiescer:verb` | aquiescer | `prepositional` | Aceitar ou concordar com algo, muitas vezes de forma silenciosa ou passiva. |
| `pt:depender-de:verb` | depender de | `prepositional` | Estar determinado por ou condicionado a algo. |
| `pt:lidar-com:verb` | lidar com | `prepositional` | Esforçar-se para tratar ou compreender um problema difícil. |
| `pt:militar:verb` | militar | `prepositional` | (De um facto ou circunstância) ter peso ou influência contra algo. |
| `pt:subjazer:verb` | subjazer | `prepositional` | Estar por baixo como causa. |

## Reclassified noun phrases

Seven entries were noun phrases wrongly stored as `form: verb`. They are now `form: noun` with `pos: noun`, `countability`, a domain, IPA where it was missing and, for Russian, `animacy`. The old IDs are aliased.

| New ID | Word | Old ID |
| --- | --- | --- |
| `de:paradigmenwechsel:noun` | Paradigmenwechsel | `de:paradigmenwechsel:verb` |
| `el:allagi-paradeigmatos:noun` | αλλαγή παραδείγματος | `el:allagi-paradeigmatos:verb` |
| `es:cambio-de-paradigma:noun` | cambio de paradigma | `es:cambio-de-paradigma:verb` |
| `hy:15owl2g:noun` | պարադիգմի փոփոխություն | `hy:15owl2g:verb` |
| `ka:1xhgfek:noun` | პარადაგმის შეცვლა | `ka:1xhgfek:verb` |
| `pt:mudanca-de-paradigma:noun` | mudança de paradigma | `pt:mudana-de-paradigma:verb` |
| `ru:smena-paradigmy:noun` | смена парадигмы | `ru:smena-paradigmy:verb` |

## Remaining review

- Native review of the Armenian and Georgian non-transitive values listed in the needs-review file.
- The 459 `transitive` values are based on the entry definition/example; a dictionary spot-check is still useful for the Armenian and Georgian entries, where the verbal noun and case system make the Indo-European labels approximate.
