# Literal terms pilot, 2026-12-05

## The problem

An idiom can contain a word that is worth practising on its own. `once in a
blue moon` contains a colour; `cost an arm and a leg` contains two body parts;
`let the cat out of the bag` contains an animal. But the idiom itself is not
about colours, body parts or animals.

Using `theme` or `secondary_themes` for this would be wrong: it would put
`once in a blue moon` into the colour theme and make theme browsing misleading.

## The model

New optional field `literal_terms`:

```json
{
  "id": "en:once-in-a-blue-moon:idiom",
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

without pretending the idiom belongs to the colour theme.

## Pilot coverage

| Measure | Count |
| --- | ---: |
| English idioms/proverbs with `literal_terms` | 104 |
| Literal-term links | 112 |
| Unique target entries | 45 |
| Entries containing a body-part term | 69 |
| Entries containing an animal term | 23 |
| Entries containing a colour term | 12 |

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

## What was not done

- No `theme` or `secondary_themes` values were changed.
- No literal word was duplicated.
- Terms with no dictionary entry yet (`worm`, `pigeon`, `albatross`, `sow`,
  `gold` as a noun) were left out of `literal_terms` rather than linked to a
  wrong sense.
- The pilot is English-only. Other languages need their own word-to-entry
  mapping.

## Next steps

1. Add `literal_terms` to the remaining English idioms with clear body-part,
   colour and animal words.
2. Extend the same field to proverbs and fixed expressions in other languages.
3. Use the target entries' themes to build practice groups such as
   “idioms with body parts”, “idioms with colours” and “idioms with animals”.
4. Show `literal_terms` in the idiom card next to `literal_meaning`.

## Verification

- `npm run build`
- `npm run validate` (including the new literal-term link check)
- all 14 test suites pass
