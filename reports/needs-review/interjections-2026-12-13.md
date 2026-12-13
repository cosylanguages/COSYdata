# Interjection review queue — 2026-12-13

## Context

The 2026-12-13 audit scanned all **417** `pos: "interjection"` entries. **416** have at
least one non-standalone example; only `ka:gmadlobt:interjection` uses the standalone
`გმადლობთ!`. **25** entries carry `status: "needs_review"`, and **12** of those match the
17-item list in `interjections-2026-12-05.md`.

The 13 entries below carry `status: "needs_review"` and have non-standalone examples, but
were absent from the 2026-12-05 list. They are queued here for a native-speaker check of the
example (and, for the multiword formulas, of the `pos` / `unit_type` split).

## Entries to review

| Entry | File | `form` | Example | Concern |
| --- | --- | --- | --- | --- |
| `hy:barev:interjection` | `vocabulary/hy/a1/communication.json` | `interjection` | `Բարև, իմ սիրելի բարեկամ, ինչպե՞ս ես։` | Non-standalone example; confirm the sentence or rewrite as a standalone utterance. |
| `hy:cteso-tyo-n:interjection` | `vocabulary/hy/a1/communication.json` | `interjection` | `Ցտեսություն, մինչ նոր հանդիպում վաղը առավոտյան։` | Non-standalone example; confirm the sentence or rewrite as a standalone utterance. |
| `hy:shnorhakalo-tyo-n:interjection` | `vocabulary/hy/a1/communication.json` | `interjection` | `Մեծ շնորհակալություն Ձեզ լավ օգնության համար։` | Non-standalone example; confirm the sentence or rewrite as a standalone utterance. |
| `hy:bari-lo-ys:phrase` | `vocabulary/hy/a1/communication.json` | `phrase` | `Բարի լույս, բոլորին մաղթում եմ լավ օր։` | Multiword greeting with `pos: interjection`; confirm `pos`/`unit_type` and the example. |
| `hy:oh:interjection` | `vocabulary/hy/a1/communication.json` | `interjection` | `Օհ, ես դա չգիտեի։` | Non-standalone example; confirm the sentence or rewrite as a standalone utterance. |
| `hy:akh:interjection` | `vocabulary/hy/a1/communication.json` | `interjection` | `Ախ, մոռացա բանալիներս։` | Non-standalone example; confirm the sentence or rewrite as a standalone utterance. |
| `hy:vay:interjection` | `vocabulary/hy/a1/communication.json` | `interjection` | `Վայ, ոտքս ցավում է։` | Non-standalone example; confirm the sentence or rewrite as a standalone utterance. |
| `hy:och:interjection` | `vocabulary/hy/a1/grammar.json` | `interjection` | `Ոչ, ես չեմ ուզում թեյ խմել։` | Non-standalone example; confirm the sentence or rewrite as a standalone utterance. |
| `it:cordiali-saluti:phrase` | `vocabulary/it/b1/communication.json` | `phrase` | `Cordiali saluti, Maria Rossi.` | Multiword sign-off with `pos: interjection`; confirm `pos`/`unit_type` and the example. |
| `it:in-bocca-al-lupo:idiom` | `vocabulary/it/b2/communication.json` | `idiom` | `In bocca al lupo per il tuo colloquio di lavoro!` | Idiom used as a formula with `pos: interjection`; confirm `pos`/`unit_type` and the example. |
| `ka:shens-pirs-shakari:idiom` | `vocabulary/ka/b1/communication.json` | `idiom` | `შენს პირს შაქარი, მართლაც ასე მოხდა!` | Idiom used as a formula with `pos: interjection`; confirm `pos`/`unit_type` and the example. |
| `ka:sheni-chirime:idiom` | `vocabulary/ka/b2/communication.json` | `idiom` | `შენი ჭირიმე, ერთი წუთით დამელოდე.` | Idiom used as a formula with `pos: interjection`; confirm `pos`/`unit_type` and the example. |
| `br:noz-vat:phrase` | `vocabulary/br/a1/communication.json` | `phrase` | `Noz vat d'an holl!` | Multiword formula with `pos: interjection`; confirm `pos`/`unit_type` and the example. |

## Stale IDs in the 2026-12-05 queue

The 2026-12-05 report also lists five IDs that no longer carry `status: "needs_review"` in
the data:

- `ba:ah`
- `ba:ay`
- `ba:hay`
- `ba:uy`
- `br:aiou`

Confirm whether these were resolved in a later batch or need to be re-flagged.

## Decision needed

1. Decide whether interjection examples should be standalone utterances or natural sentences.
2. Decide whether the six multiword formulas above should keep `pos: "interjection"` or use a
   `pos`/`unit_type` pair that matches their structure.

No dictionary entries were changed by this audit.
