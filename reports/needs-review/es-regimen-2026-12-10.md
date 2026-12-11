# Needs review — Spanish prepositional regime tool (2026-12-10)

The new `es-regimen` tool in COSYtools holds 109 records. 80 of them resolve to
a dictionary entry; 29 do not. Nothing here is a guessed form: the prepositions
are the standard ones, but a native read is still wanted for the points below.

## Tool entries with no dictionary headword (29)

Pronominal verbs are stored in the tool under their pronominal form, while the
dictionary keeps the base verb or has no entry at all:

`acordarse`, `olvidarse`, `disculparse`, `enfadarse`, `casarse`, `enamorarse`,
`preocuparse`, `alegrarse`, `quejarse`, `reírse`, `inscribirse`, `recuperarse`,
`arrepentirse`, `atreverse`, `acostumbrarse`, `dedicarse`, `oponerse`,
`referirse`, `tratarse`, `alejarse`, `ocuparse` (verbs) and the nouns
`ganas`, `preocupación`, `derecho`, `acceso` plus the adjectives `harto`,
`alegrarse`-family forms that the dictionary stores as base adjectives.

Decision needed: add the pronominal headwords to the dictionary as their own
entries, or teach the resolver to strip the Spanish reflexive suffix
(`-se`) the way it already handles Italian `-arsi/-ersi/-irsi`.

## Level calls

| Entry | Level | Why it is a judgement call |
| --- | --- | --- |
| `soñar con` | B1 | A2 in most coursebooks; the dictionary has no `soñar` entry |
| `confiar en` | B1 | A2/B1 boundary |
| `consistir en` | B1 | academic register |
| `dudar de` | B1 | A2/B1 boundary |
| `tratarse de` | B1 | very frequent but structurally complex |
| `oponerse a` | B1 | B2 in some lists |
| `sensible a` | B2 | the adjective is A2 in its colour/skin senses |
| `harto de` | B1 | colloquial |

## Grammar notes to verify

- `diferente de / a`: both are accepted; the tool lists both and the example
  uses `de`.
- `preocuparse por` vs `preocuparse de`: the tool states the difference
  (worry about vs take care of); confirm the wording.
- `entrar en` vs Latin-American `entrar a`: the tool teaches `en` and its
  `common_mistake` is a contraction error (`a el` → `al`), not `entrar a`.
- `jugar a` vs Latin-American `jugar`: same treatment.
- `disfrutar de` vs transitive `disfrutar algo`: the mistake shown is a
  contraction error, not the transitive use.
- `miedo a` vs `miedo de`: only `a` is taught; `miedo de que` + subjunctive is
  not covered.
