# Spanish A2-C2 valency — review items

Task: complete the Spanish valency backfill for A2, B1, B2, C1 and C2 verbs and
verb idioms.

Result: 213 entries changed, 0 added, 0 removed.

| Level | Entries changed | Entries with `valency` |
| --- | ---: | ---: |
| A2 | 84 | 84 |
| B1 | 22 | 22 |
| B2 | 33 | 33 |
| C1 | 21 | 21 |
| C2 | 53 | 53 |

Spanish now has 295 entries with `valency` across A1-C2. The audit reports 0 invalid
patterns or transitivity conflicts and no Spanish entry whose transitivity needs
`valency`.

## Transitivity corrections (5)

| Entry | Old | New | Reason |
| --- | --- | --- | --- |
| `es:estar-en-la-luna:idiom` | `copular` | `prepositional` | Fixed phrase `estar en la luna`. |
| `es:estar-en-las-nubes:idiom` | `copular` | `prepositional` | Fixed phrase `estar en las nubes`. |
| `es:estar-hasta-las-narices:idiom` | `copular` | `prepositional` | Fixed phrase `estar hasta las narices de algo`. |
| `es:estar-como-pez-en-el-agua:idiom` | `copular` | `prepositional` | Fixed phrase `estar como pez en el agua`. |
| `es:atribuir:verb` | `transitive` | `complex_transitive` | `atribuir algo a alguien/algo` has a direct object plus a `to` complement. |

## Conventions

- Direct objects use `governs_case: "accusative"`.
- Ditransitive verbs use `sb sth` with `["accusative", "dative"]`.
- Idioms with a dative recipient use `transitive` and `["sb"]` with
  `governs_case: "dative"` (`echar una mano`, `tomar el pelo`, `dar la lata`,
  `dar un plantón`, `poner los pelos de punta`).
- Copular idioms with an adjectival or noun predicate keep `copular` and have no
  `governs_case` (`estar hecho polvo`, `quedarse de piedra`, `estar como una cabra`,
  `ser pan comido`, `ser uña y carne`).
- Prepositional verbs and idioms have no `governs_case` in Spanish; the surface
  preposition is in the entry's `prepositions` field and example.

## Judgement calls

| Entry | Decision | Note |
| --- | --- | --- |
| `es:avisar:verb` | `["sb sth"]` | `avisar algo a alguien`; the `de algo` paraphrase is in the example. |
| `es:permitir:verb` | `["sb sth"]` | `permitir algo a alguien`. |
| `es:obligar:verb` | `["sb", "to-infinitive"]` | `obligar a alguien a hacer algo`. |
| `es:atribuir:verb` | `["sth", "to sb/sth"]` | Added `to sb/sth` to the complex-transitive audit set. |
| `es:ser-pan-comido:idiom` | `copular`, `["sb/sth"]` | Noun predicate: `el examen fue pan comido`. |
| `es:ser-una-y-carne:idiom` | `copular`, `["sb/sth"]` | Noun predicate: `son uña y carne`. |
| `es:quedarse-de-piedra:idiom` | `copular`, `["adj"]` | Adjectival state: `me quedé de piedra`. |
| `es:estar-como-una-cabra:idiom` | `copular`, `["adj"]` | Adjectival state: `está como una cabra`. |
| `es:estar-hecho-polvo:idiom` | `copular`, `["adj"]` | Adjectival state: `estoy hecho polvo`. |
| `es:tomar-el-pelo:idiom` | `["sb"]`, dative | `tomar el pelo a alguien`. |
| `es:dar-la-lata:idiom` | `["sb"]`, dative | `dar la lata a alguien`. |
| `es:dar-un-planton:idiom` | `["sb"]`, dative | `dar un plantón a alguien`. |
| `es:poner-los-pelos-de-punta:idiom` | `["sb"]`, dative | `poner los pelos de punta a alguien`. |
| `es:militar:verb` | `["against sth"]` | `militar contra algo`; added `against sth` to the Spanish allowed set. |

## Source

Entry definitions and examples in `vocabulary/es/a2/`, `vocabulary/es/b1/`,
`vocabulary/es/b2/`, `vocabulary/es/c1/` and `vocabulary/es/c2/`. Pattern names are in
`shared/valency-patterns.json`. The audit is `npm run audit:valency`.
