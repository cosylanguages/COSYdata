# Gendered adjective forms

Adjectives in French, Italian, Russian and Greek change with the gender (and
number) of the noun. The headword is the form cited in dictionaries: masculine
singular for French, Italian and Russian; masculine nominative singular for
Greek.

The schema already has the fields, so no dotted notation is stored. Write the
full form, not `content.e` or `italien.ne`:

| Field | Meaning | French example | Italian example |
| --- | --- | --- | --- |
| headword `word` | masculine singular | `content` | `italiano` |
| `feminine` | feminine singular | `contente` | `italiana` |
| `masculine_plural` | masculine plural | `contents` | `italiani` |
| `feminine_plural` | feminine plural | `contentes` | `italiane` |

Russian adjectives add `feminine`, `neuter` and one `plural_form` (the plural is
the same for all genders). They may also carry a `short_forms` object with
`masculine`, `feminine`, `neuter` and `plural`. Greek adjectives add `feminine`,
`neuter`, `masculine_plural`, `feminine_plural` and `neuter_plural`.

## Rules

- Add the fields only to `form: "adjective"` entries. A gendered **noun**
  (`acteur` / `actrice`, `attore` / `attrice`) is a different lexeme and gets its
  own entry, not a field on the masculine one.
- Invariable adjectives repeat the same form: Italian `indipendente` →
  `feminine: "indipendente"`, `feminine_plural: "indipendenti"`.
- Do not invent forms. Check the infinitive/declension in a dictionary
  (Larousse, Le Robert, Treccani, Garzanti, Ozhegov, Babiniotis) or the official
  grammar. Doubtful forms go to `reports/needs-review/`.
- The fields describe nominative forms only. Case forms, comparatives and
  superlatives stay in their own fields.
- `npm run validate` checks that the fields are strings; a reviewer checks the
  linguistics.

## First pass

All B1 and B2 adjectives in French, Italian, Russian and Greek now carry the
forms their language needs. A1–A2 adjectives are filled gradually; the largest
existing block is Russian A2, which already had `feminine` and `neuter`.

Russian now has all 313 adjective entries covered: every entry carries
`feminine`, `neuter` and `plural_form`; 307 carry analytic `comparative` and
`superlative` (`более …`, `самый …`); 261 carry `short_forms`. The remaining 52
have no short form by grammar: they are relational adjectives, participles,
the superlative `наименьший`, the indeclinable `онлайн`, or the invariant phrase
`без мебели`. Do not fill those with invented forms.
