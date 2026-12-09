# Transitivity review, 2026-12-05

Added `transitivity` to 391 English C1/C2 lexical verbs and 33 verb idioms. The full list of changed IDs is in the commit. This page lists the entries whose value is not the default `transitive`; these are the ones most worth a second dictionary check.

## Method

- Cross-checked English verbs against VerbNet 3.x frames (NLTK `verbnet` corpus).
- Used the entry definition and example to choose between direct-object, prepositional and no-object patterns.
- Where a verb has both a direct-object and a no-object use, it is marked `ambitransitive` rather than choosing one.
- VerbNet sometimes proposes `ditransitive` for a clausal or prepositional complement. Those were not adopted literally; the entry keeps `transitive` when the verb takes one direct object.
- Verb idioms use the same rule: the fixed object inside the idiom is not counted as an external object.

## Non-transitive values (120)

| ID | Word | Value | Definition |
| --- | --- | --- | --- |
| `en:accelerate:verb` | accelerate | `ambitransitive` | To increase the speed of something; to cause to happen sooner. |
| `en:calcify:verb` | calcify | `ambitransitive` | To harden by deposition of calcium salts, or make rigid and unchangeable; differs from harden by implying petrified, inflexible fossilization. |
| `en:cease:verb` | cease | `ambitransitive` | To stop doing something; to come to an end. |
| `en:conceive:verb` | conceive | `ambitransitive` | form or devise a plan or idea in the mind; become pregnant |
| `en:conjecture:verb` | conjecture | `ambitransitive` | To form an opinion or supposition about something on the basis of incomplete information. |
| `en:contest:verb` | contest | `ambitransitive` | To engage in competition or argument to win or call into question the validity of something. |
| `en:diminish:verb` | diminish | `ambitransitive` | To make or become less, smaller, or less important; differs from decrease by emphasizing a reduction in stature or authority. |
| `en:enunciate:verb` | enunciate | `ambitransitive` | To express an idea clearly and systematically, or pronounce words distinctly; differs from speak by emphasizing crisp clarity. |
| `en:evolve:verb` | evolve | `ambitransitive` | To develop gradually, especially from a simple to a more complex or refined state. |
| `en:expound:verb` | expound | `ambitransitive` | To present and explain a theory or idea systematically and in detail. |
| `en:germinate:verb` | germinate | `ambitransitive` | To cause a seed to sprout, or begin to grow and develop as an idea; develop; differs from grow by describing initial emergence. |
| `en:habituate:verb` | habituate | `ambitransitive` | To become accustomed, adapted, or desensitized to a specific routine, environment, or input over time. |
| `en:litigate:verb` | litigate | `ambitransitive` | To resort to legal action to settle a matter. |
| `en:machinate:verb` | machinate | `ambitransitive` | To engage in plots, schemes, or intrigues to accomplish an evil end; scheme; differs from plan by implying dark, devious plotting. |
| `en:metamorphose:verb` | metamorphose | `ambitransitive` | To undergo a complete, radical structural transformation in form, nature, or character. |
| `en:overgeneralise:verb` | overgeneralise | `ambitransitive` | To draw overly broad, sweeping conclusions from a limited number of facts or isolated cases. |
| `en:overgeneralize:verb` | overgeneralize | `ambitransitive` | To draw overly broad, sweeping conclusions from a limited number of facts or isolated cases. |
| `en:propagate:verb` | propagate | `ambitransitive` | To spread, promote, or disseminate ideas, beliefs, or practices widely among many people. |
| `en:stonewall:verb` | stonewall | `ambitransitive` | to obstruct or delay a process or discussion by refusing to answer questions or cooperate |
| `en:sway:verb` | sway | `ambitransitive` | To swing rhythmically, or move someone to change their opinion or decision; influence; differs from move by emphasizing gentle, persuasive shifting. |
| `en:theorise:verb` | theorise | `ambitransitive` | To develop or propose a theory about something. |
| `en:deign:verb` | deign | `complex_transitive` | To do something that one considers beneath one's dignity or social position; condescend; differs from stoop by implying aristocratic haughtiness. |
| `de:aus-dem-haeuschen-sein:idiom` | aus dem Häuschen sein | `copular` | Vor Freude ganz aufgeregt sein. |
| `es:ser-u-a-y-carne:idiom` | ser uña y carne | `copular` | Ser dos personas inseparables. |
| `pt:estar-com-a-corda-ao-pesco-o:idiom` | estar com a corda ao pescoço | `copular` | Estar sob grande pressão financeira. |
| `pt:estar-com-a-faca-e-o-queijo-na-m-o:idiom` | estar com a faca e o queijo na mão | `copular` | Ter poder e condições para resolver uma situação. |
| `pt:estar-entre-a-espada-e-a-parede:idiom` | estar entre a espada e a parede | `copular` | Estar numa situação difícil, sem boa saída. |
| `pt:ficar-de-cabelos-em-p:idiom` | ficar de cabelos em pé | `copular` | Ficar muito assustado ou indignado. |
| `el:vrefei-me-to-touloumi:idiom` | βρέχει με το τουλούμι | `impersonal` | Πέφτει πάρα πολλή βροχή. |
| `br:mont-da-gerc-hat-dour-gant-ur-bouteg:idiom` | mont da gerc'hat dour gant ur bouteg | `intransitive` | Ober labour didalvoud, rak ne vez ket dour er paner. |
| `br:mont-da-glask-avalo-er-dervenn:idiom` | mont da glask avaloù er dervenn | `intransitive` | Klask un dra en ul lec'h ma ne gaver ket anezhañ. |
| `de:die-rechnung-ohne-den-wirt-machen:idiom` | die Rechnung ohne den Wirt machen | `intransitive` | Etwas planen, ohne die entscheidende Person zu berücksichtigen. |
| `de:ins-fettnaepfchen-treten:idiom` | ins Fettnäpfchen treten | `intransitive` | Mit einer Äußerung Anstoß erregen. |
| `el:vazo-nero-sto-krasi-mou:idiom` | βάζω νερό στο κρασί μου | `intransitive` | Μετριάζω τις απαιτήσεις μου και γίνομαι πιο διαλλακτικός. |
| `el:vazo-plati:idiom` | βάζω πλάτη | `intransitive` | Αναλαμβάνω το κύριο βάρος μιας δύσκολης δουλειάς. |
| `el:vazo-tin-oura-sta-skelia:idiom` | βάζω την ουρά στα σκέλια | `intransitive` | Υποχωρώ από φόβο ή ντροπή. |
| `el:richno-ladi-sti-fotia:idiom` | ρίχνω λάδι στη φωτιά | `intransitive` | Οξύνω μια διαφωνία με τα λόγια μου. |
| `el:chano-ta-avga-kai-ta-kalathia:idiom` | χάνω τα αυγά και τα καλάθια | `intransitive` | Αποτυγχάνω ολοκληρωτικά και χάνω ό,τι είχα. |
| `en:amble:verb` | amble | `intransitive` | to walk or move at a slow, relaxed, and leisurely pace without rushing |
| `en:bifurcate:verb` | bifurcate | `intransitive` | To divide or fork into two distinct branches or parts; differs from split by specifying a precise two-pronged structural divergence. |
| `en:burgeon:verb` | burgeon | `intransitive` | To grow, expand, or flourish rapidly like sprouting buds; differs from grow by emphasizing sudden, lush, explosive expansion. |
| `en:code-switch:verb` | code-switch | `intransitive` | to alternate between two or more languages or linguistic varieties in conversation |
| `en:convalesce:verb` | convalesce | `intransitive` | To recover health and strength gradually after an illness, injury, or surgery; differs from heal by describing a prolonged rest period. |
| `en:dissemble:verb` | dissemble | `intransitive` | To conceal one's true motives, feelings, or beliefs beneath a false appearance; feign; differs from lie by emphasizing subtle hypocrisy. |
| `en:equivocate:verb` | equivocate | `intransitive` | To use ambiguous or evasive language intentionally to conceal the truth or avoid committing oneself; differs from lie by using double meanings. |
| `en:languish:verb` | languish | `intransitive` | To lose energy or vitality, or suffer neglect in an unpleasant place; wither; differs from weaken by describing prolonged, passive decay. |
| `en:malinger:verb` | malinger | `intransitive` | To exaggerate or feign illness in order to escape work or duty; shirk; differs from rest by implying fraudulent avoidance of obligation. |
| `en:prevaricate:verb` | prevaricate | `intransitive` | To speak or act in an evasive manner to avoid telling the truth; equivocate; differs from lie by misleading without making direct false statements. |
| `en:proliferate:verb` | proliferate | `intransitive` | To increase rapidly in numbers, multiply, or spread abundantly across an environment. |
| `en:reverberate:verb` | reverberate | `intransitive` | To echo repeatedly or resound through a space, or have continuing widespread effects; resound; differs from echo by implying vibrating persistence. |
| `en:scintillate:verb` | scintillate | `intransitive` | To emit flashes of light or sparkle, or be brilliantly witty and clever; sparkle; differs from shine by emphasizing rapid, flashing sparkles. |
| `en:subside:verb` | subside | `intransitive` | become less intense, violent, or severe; sink to a lower level |
| `en:vacillate:verb` | vacillate | `intransitive` | To waver between different opinions or actions; be indecisive; dither; differs from hesitate by describing continuous, back-and-forth shifting. |
| `es:irse-de-las-manos:idiom` | irse de las manos | `intransitive` | Perder el control de una situación. |
| `es:tener-la-mosca-detr-s-de-la-oreja:idiom` | tener la mosca detrás de la oreja | `intransitive` | Sospechar algo sin tener pruebas claras. |
| `pt:dar-o-bra-o-a-torcer:idiom` | dar o braço a torcer | `intransitive` | Reconhecer que se enganou ou admitir a derrota. |
| `pt:engolir-sapos:idiom` | engolir sapos | `intransitive` | Aguentar contrariedades sem reagir. |
| `pt:fazer-das-tripas-cora-o:idiom` | fazer das tripas coração | `intransitive` | Esforçar-se muito para superar uma dificuldade. |
| `pt:fazer-orelhas-moucas:idiom` | fazer orelhas moucas | `intransitive` | Fingir que não ouve e ignorar de propósito. |
| `pt:ficar-a-ver-navios:idiom` | ficar a ver navios | `intransitive` | Esperar em vão por algo que não chega. |
| `pt:pendurar-as-chuteiras:idiom` | pendurar as chuteiras | `intransitive` | Deixar de trabalhar, aposentar-se. |
| `pt:perder-a-linha:idiom` | perder a linha | `intransitive` | Perder a educação e o controlo. |
| `pt:puxar-a-brasa-sua-sardinha:idiom` | puxar a brasa à sua sardinha | `intransitive` | Defender apenas os próprios interesses. |
| `pt:p-r-lenha-na-fogueira:idiom` | pôr lenha na fogueira | `intransitive` | Aumentar um conflito com palavras ou atos. |
| `el:vazo-to-cheri-mou-sti-fotia:idiom` | βάζω το χέρι μου στη φωτιά | `prepositional` | Εγγυώμαι απόλυτα για κάποιον ή για κάτι. |
| `en:accede:verb` | accede | `prepositional` | To agree or give consent to a request or demand, or assume an office or dignity; differs from agree by implying formal submission to pressure. |
| `en:acclimatize-to:verb` | acclimatize to | `prepositional` | to become accustomed to a new climate, culture, or set of environmental conditions |
| `en:acquiesce:verb` | acquiesce | `prepositional` | To accept, comply, or submit passively without protest despite silent reservations; differs from agree by implying reluctant, unenthusiastic compliance. |
| `en:allude-to:verb` | allude to | `prepositional` | To refer to something or someone indirectly or casually without explicit or detailed mention. |
| `en:backpedal:verb` | backpedal | `prepositional` | to reverse one's previous opinion, statement, or policy commitment due to opposition or pressure |
| `en:bear-on:verb` | bear on | `prepositional` | To have relevance to, affect, or exert direct influence upon a specific matter or decision. |
| `en:capitalize-on:verb` | capitalize on | `prepositional` | To take full advantage of an opportunity, resource, or situation for personal or commercial gain. |
| `en:capitulate:verb` | capitulate | `prepositional` | To surrender, yield, or give up resistance under agreed conditions after prolonged conflict. |
| `en:cavil:verb` | cavil | `prepositional` | To raise petty, trivial, or unnecessary objections; quibble; differs from complain by focusing on insignificant nitpicking details. |
| `en:chip-away-at:verb` | chip away at | `prepositional` | to gradually reduce, weaken, or destroy something through persistent small actions over time |
| `en:circle-back:verb` | circle back | `prepositional` | to revisit a topic, discussion, or issue at a later time to review progress or make decisions |
| `en:coalesce:verb` | coalesce | `prepositional` | To come together and combine to form a single, unified mass, group, or system. |
| `en:cogitate:verb` | cogitate | `prepositional` | To ponder, reflect, or think deeply and carefully about a subject; differs from think by emphasizing prolonged, serious intellectual effort. |
| `en:commiserate:verb` | commiserate | `prepositional` | To express or feel sympathy and sorrow for another's misfortune; differs from pity by emphasizing shared, mutual emotional suffering. |
| `en:connive:verb` | connive | `prepositional` | To secretly allow or encourage wrongdoing, or conspire covertly; differs from plan by implying unethical, secret complicity. |
| `en:cotton-on-to:verb` | cotton on to | `prepositional` | To begin to understand or comprehend something previously subtle or secret. |
| `en:culminate-in:verb` | culminate in | `prepositional` | to reach a decisive highest point, climax, or final result after a long process or development |
| `en:distance-yourself-from:verb` | distance yourself from | `prepositional` | To detach or separate oneself from an association, statement, or controversial person to protect reputation. |
| `en:draw-on:verb` | draw on | `prepositional` | To utilize, tap into, or extract resources, knowledge, or past experiences to achieve a goal. |
| `en:encroach:verb` | encroach | `prepositional` | To intrude gradually on a person's territory, rights, or private life. |
| `en:encroach-on:verb` | encroach on | `prepositional` | To intrude gradually or stealthily upon another's territory, rights, time, or operational boundaries. |
| `en:encroach-upon:verb` | encroach upon | `prepositional` | to intrude gradually, stealthily, or illegally upon another's rights, time, or territory |
| `en:expostulate:verb` | expostulate | `prepositional` | To express strong disapproval or disagreement, or reason earnestly against an action; differs from argue by emphasizing moral protest. |
| `en:fall-prey-to:verb` | fall prey to | `prepositional` | To become a victim of deception, manipulation, illness, or negative environmental influences. |
| `en:give-way-to:verb` | give way to | `prepositional` | To be replaced by something else; to yield to pressure. |
| `en:gloss-over:verb` | gloss over | `prepositional` | To treat or describe something complex or embarrassing in a superficial way to avoid difficulty. |
| `en:grapple-with:verb` | grapple with | `prepositional` | To struggle intensely to cope with, understand, or resolve a complex problem or dilemma. |
| `en:gravitate:verb` | gravitate | `prepositional` | To move toward or be drawn to a person, place, or object by natural inclination; tend; differs from move by implying magnetic attraction. |
| `en:hark-back-to:verb` | hark back to | `prepositional` | To recall, evoke, or mention a past event, style, or historical period. |
| `en:hinge-on:verb` | hinge on | `prepositional` | To depend entirely or fundamentally upon a specific contingency, condition, or future event. |
| `en:hone-in-on:verb` | hone in on | `prepositional` | to focus attention with increasing precision upon a target, problem, or key piece of information |
| `en:impinge:verb` | impinge | `prepositional` | To encroach upon or have an effect on, especially a negative one; intrude; differs from touch by implying unwelcome, obstructive impact. |
| `en:ingratiate:verb` | ingratiate | `prepositional` | To bring oneself into favor with someone by flattering or trying to please them; fawn; differs from please by implying calculated self-serving design. |
| `en:inveigh:verb` | inveigh | `prepositional` | To speak or write about something with great hostility or anger; declaim against; differs from criticize by denoting passionate, railing attacks. |
| `en:key-into:verb` | key into | `prepositional` | To understand, connect with, or exploit specific emotional needs, public trends, or system dynamics. |
| `en:latch-onto:verb` | latch onto | `prepositional` | To become firmly attached to or adopt an idea, trend, or person enthusiastically or opportunistically. |
| `en:leaf-through:verb` | leaf through | `prepositional` | To turn the pages of a book or publication quickly without reading every detail. |
| `en:militate:verb` | militate | `prepositional` | To be a powerful factor working against something. |
| `en:muddle-through:verb` | muddle through | `prepositional` | To manage to get through a difficult situation or task despite lacking clear plan or resources. |
| `en:muse:verb` | muse | `prepositional` | to be absorbed in thought or speak thoughtfully about something at length |
| `en:play-into:verb` | play into | `prepositional` | To inadvertently contribute to or support an opponent's strategy, narrative, or negative outcome. |
| `en:plow-through:verb` | plow through | `prepositional` | To progress through a tedious, difficult, or voluminous task with relentless determination and effort. |
| `en:press-ahead-with:verb` | press ahead with | `prepositional` | To continue determinedly with a planned course of action despite opposition, warnings, or obstacles. |
| `en:sift-through:verb` | sift through | `prepositional` | to examine a large quantity of documents, data, or items carefully to find key information |
| `en:stumble-on:verb` | stumble on | `prepositional` | To discover or encounter something unexpectedly or by chance during an investigation or journey. |
| `en:tap-into:verb` | tap into | `prepositional` | To access, extract, or make good use of an existing resource, energy, or public sentiment. |
| `en:tie-into:verb` | tie into | `prepositional` | To connect logically, align with, or form part of a broader system, theme, or strategy. |
| `en:touch-on:verb` | touch on | `prepositional` | To mention or deal with a topic briefly or in passing without detailed elaboration. |
| `en:tread-carefully-around:verb` | tread carefully around | `prepositional` | To handle a delicate, sensitive, or risky situation with extreme caution and diplomatic tact. |
| `en:trespass:verb` | trespass | `prepositional` | To enter someone's land or property without permission. |
| `en:vouch-for:verb` | vouch for | `prepositional` | To express personal confidence in, guarantee, or confirm the reliability, accuracy, or character of someone. |
| `en:wade-into:verb` | wade into | `prepositional` | To forcefully or impulsively intervene in a complex, ongoing dispute, argument, or dangerous situation. |
| `en:weigh-on:verb` | weigh on | `prepositional` | To exert heavy physical, emotional, or financial burden, stress, or depressing influence upon someone. |
| `en:work-through:verb` | work through | `prepositional` | To methodically address, analyze, process, and resolve a complex problem or emotional difficulty over time. |
| `en:wrestle-with:verb` | wrestle with | `prepositional` | To struggle intensely to understand, resolve, or make a decision regarding a difficult issue. |

## VerbNet disagreements worth a spot-check

These English verbs were classified `transitive` even though a VerbNet frame suggested a second object or a clausal complement:
`attain`, `condone`, `denounce`, `incriminate`, `reprimand`, `scrutinize`, `synthesize`, `thrash out`.
In each case the entry has one direct object in the definition/example; the extra VerbNet frame describes a clause or a prepositional complement, not a second object.

## Non-English C1/C2 backfill (2026-12-05)

The remaining 530 non-English C1/C2 verbs now carry `transitivity`; the unit-model audit reports zero verbs without the field. Values are 459 `transitive`, 41 `prepositional`, 17 `ambitransitive` and 13 `intransitive`. Seven noun phrases that had been stored as verbs are now nouns with aliases. The method, the full non-transitive list and the seven reclassifications are in `reports/transitivity-non-english.md`. The Armenian and Georgian non-transitive values, which are the least certain, are listed for native review in `reports/needs-review/transitivity-non-english-2026-12-05.md`.

