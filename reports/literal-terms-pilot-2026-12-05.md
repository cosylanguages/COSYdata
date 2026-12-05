# Literal terms pilot, 2026-12-05

## The problem

An idiom can contain a word that is worth practising on its own. `once in a
blue moon` contains a colour; `cost an arm and a leg` contains two body parts;
`let the cat out of the bag` contains an animal. But the idiom itself is not
about colours, body parts or animals.

Changing only `theme` would be wrong: it would replace the idiom's real topic
with the literal word's topic. The model therefore separates two things: a
literal-term link, and an optional secondary theme for discovery.

## The model

New optional field `literal_terms`:

```json
{
  "id": "en:once-in-a-blue-moon:idiom",
  "theme": "time",
  "secondary_themes": ["colors"],
  "literal_terms": ["en:blue:adjective"]
}
```

- It is an array of vocabulary entry IDs in the same language.
- It lists the content words in the **literal** reading, not the figurative
  meaning.
- The target entry keeps its own real theme, so the colour `blue` stays in
  `colors`, the body part `arm` stays in `health`, and the animal `cat` stays
  in `animals`.
- `npm run validate` rejects dangling, self-referencing or cross-language
  links.
- It is not a replacement for `literal_meaning`. `literal_meaning` explains the
  whole literal sentence; `literal_terms` points at the words inside it.

This lets a product show:

> **once in a blue moon** — literally “once when the moon is blue”
> Practise the words inside: **blue** (colour), **moon** (nature)

while the idiom keeps its real primary theme. The optional secondary theme is
only a discovery aid: it puts the idiom on the colour page without claiming the
idiom is about colour.

## Pilot coverage

| Measure | Count |
| --- | ---: |
| English idioms/proverbs with `literal_terms` | 150 |
| Literal-term links | 163 |
| Unique target entries | 53 |
| Entries containing a body-part term | 104 |
| Entries containing an animal term | 36 |
| Entries containing a colour term | 15 |

The category counts overlap because some idioms contain more than one kind of
term, for example `green thumb` (colour + body part) and `white elephant`
(colour + animal).

Examples:

| Idiom | Literal terms |
| --- | --- |
| `once in a blue moon` | `en:blue:adjective` |
| `cost an arm and a leg` | `en:arm:noun`, `en:leg:noun` |
| `let the cat out of the bag` | `en:cat:noun` |
| `from the horse's mouth` | `en:horse:noun`, `en:mouth:noun` |
| `green thumb` | `en:green:adjective`, `en:thumb:noun` |
| `white elephant` | `en:white:adjective`, `en:elephant:noun` |
| `straw that broke the camel's back` | `en:camel:noun`, `en:back:noun` |

## Theme-page visibility

The 150 pilot entries also carry a `secondary_themes` value derived from their
literal terms, so they appear on the relevant theme page without changing their
real primary theme:

| Secondary theme | Idioms/proverbs |
| --- | ---: |
| `body` | 104 |
| `animals` | 36 |
| `colors` | 15 |

The counts overlap: `green thumb` is `body` + `colors`, `white elephant` is
`animals` + `colors`, and `from the horse's mouth` is `animals` + `body`.

For example, `once in a blue moon` keeps `theme: time`, gets
`secondary_themes: ["colors"]`, and now appears in `vocabulary/en/themes-index.json`
under `colors`. Its `literal_terms` still points at `en:blue:adjective`.

## What was not done

- No primary `theme` value was changed.
- No literal word was duplicated.
- Terms with no dictionary entry yet (`worm`, `pigeon`, `albatross`, `sow`,
  `gold` as a noun, `wolf`, `goose`, `bull`, `pony`, `gnat`) were left out of
  `literal_terms` rather than linked to a wrong sense.
- The pilot is English-only. Other languages need their own word-to-entry
  mapping.

## Next steps

1. Add `literal_terms` to the remaining English idioms with clear body-part,
   colour and animal words.
2. Extend the same field to proverbs and fixed expressions in other languages.
3. The theme index now groups these entries under `body`, `animals` and
   `colors` through `secondary_themes`; extend that pattern to the remaining
   idioms.
4. Show `literal_terms` in the idiom card next to `literal_meaning`.

## Verification

- `npm run build`
- `npm run validate` (including the new literal-term link check)
- all 14 test suites pass
