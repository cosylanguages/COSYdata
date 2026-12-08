# Needs review: en-pos-defects (en)

Part-of-speech audit of existing English entries whose definition starts with an infinitive ("To ...") but whose `form` is noun, adjective or adverb.

**Fixed in this change (41):** `form`/`id` corrected to verb, phrasal_verb or idiom, old ids recorded in `shared/id-aliases.json`, noun-only fields and self-referencing derivatives removed, daily calendars re-pointed. Five of them also had an empty `transcription`; IPA was added (`empower`, `fine-tune`, `overachieve`, `refine`, `underperform`).

**Not defects (excluded):** adverbs and phrases whose definition starts with the preposition "to" (e.g. `very`, `quite`, `highly`, `much`, `most`, `a lot`, `upstairs`).

**Status update (2026-12-08):** all entries in sections 1 and 2 are now fixed; their old IDs are aliases in `shared/id-aliases.json`. The section 3 verb forms are also recorded. The tables below are kept as a record of the review.

## 1. Collisions: a verb entry with the same id already exists (32)

These were extra *senses* (or duplicates) of existing verbs. They were fixed in a later pass; the old IDs are aliases in `shared/id-aliases.json`.

| Current id | Level | Definition |
| --- | --- | --- |
| `en:troubleshoot:noun` (existing: `en:troubleshoot:verb`) | B1 | To trace and correct faults in a mechanical or electronic system. |
| `en:disagree:adjective` (existing: `en:disagree:verb`) | B1 | To hold or express a different opinion from someone else on topic. |
| `en:get:noun` (existing: `en:get:verb`) | A2 | To receive, obtain, or reach a relationship state. |
| `en:make:noun` (existing: `en:make:verb`) | A2 | To form a friendship or connection with someone. |
| `en:propose:noun` (existing: `en:propose:verb`) | A2 | To ask someone to marry you. |
| `en:hire:noun` (existing: `en:hire:verb`) | A2 | To employ someone for a job. |
| `en:relax:noun` (existing: `en:relax:verb`) | A2 | To make or become less tense or anxious. |
| `en:look:adjective` (existing: `en:look:verb`) | A2 | To have a particular appearance or expression. |
| `en:complain:noun` (existing: `en:complain:verb`) | A2 | To express dissatisfaction or annoyance about something. |
| `en:solve:noun` (existing: `en:solve:verb`) | A2 | To find an answer or solution to a problem. |
| `en:blame:noun` (existing: `en:blame:verb`) | A2 | To feel or say that someone is responsible. |
| `en:collect:noun` (existing: `en:collect:verb`) | A2 | To gather items together as a hobby. |
| `en:understand:noun` (existing: `en:understand:verb`) | A2 | To perceive the intended meaning of something. |
| `en:download:noun` (existing: `en:download:verb`) | A2 | To copy data from the internet to a device. |
| `en:connect:noun` (existing: `en:connect:verb`) | A2 | To join or link to an internet network. |
| `en:double:noun` (existing: `en:double:verb`) | A2 | To become twice as much or twice as many. |
| `en:lie:noun` (existing: `en:lie:verb`) | A2 | To rest your body flat on a surface. |
| `en:protect:noun` (existing: `en:protect:verb`) | A2 | To keep safe from harm, damage, or loss. |
| `en:shout:noun` (existing: `en:shout:verb`) | A2 | To speak or cry out in a very loud voice. |
| `en:whisper:noun` (existing: `en:whisper:verb`) | A2 | To speak very quietly using your breath. |
| `en:misunderstand:noun` (existing: `en:misunderstand:verb`) | A2 | To fail to understand the correct meaning. |
| `en:interrupt:noun` (existing: `en:interrupt:verb`) | A2 | To stop someone while they are speaking. |
| `en:express:noun` (existing: `en:express:verb`) | A2 | To show or make known a feeling or opinion. |
| `en:mention:noun` (existing: `en:mention:verb`) | A2 | To speak or write about something briefly. |
| `en:fit:noun` (existing: `en:fit:verb`) | A2 | To be the right size and shape for someone. |
| `en:reserve:noun` (existing: `en:reserve:verb`) | A2 | To arrange for a room or seat in advance. |
| `en:cancel:noun` (existing: `en:cancel:verb`) | A2 | To decide that a planned event will not happen. |
| `en:think:adjective` (existing: `en:think:verb`) | C1 | To hold a particular opinion, belief, or intellectual judgment regarding a speci |
| `en:change:adjective` (existing: `en:change:verb`) | C1 | To make or become different in nature, form, state, or strategic direction. |
| `en:show:adjective` (existing: `en:show:verb`) | C1 | To allow something to be seen, or display evidence confirming a theory or fact. |
| `en:say:adjective` (existing: `en:say:verb`) | C1 | To express an opinion, fact, or formal assertion verbally or in written form. |
| `en:adjudicate:noun` (existing: `en:adjudicate:verb`) | C1 | To make a formal judgment or decision about a disputed matter or legal claim. |

## 2. Multi-word entries whose correct form is unclear (25)

Verb + particle/preposition (phrasal_verb), collocation (phrase) or idiom? They were fixed in a later pass; the old IDs are aliases in `shared/id-aliases.json`.

| Current id | Level | Definition |
| --- | --- | --- |
| `en:get-to-know:noun` | B1 | To become acquainted with someone gradually over time through interaction. |
| `en:bond-with:noun` | B1 | To establish a close relationship or connection with someone through shared acti |
| `en:connect-with:noun` | B1 | To form a good relationship or emotional rapport with someone. |
| `en:click-with-someone:noun` | B1 | To immediately like and understand someone upon meeting them. |
| `en:stay-in-touch:noun` | B1 | To maintain regular communication with someone after moving or parting. |
| `en:immerse-yourself:noun` | B1 | To involve yourself completely in an activity, culture, or language. |
| `en:adapt-to:noun` | B1 | To adjust your behavior or routine to suit new conditions. |
| `en:adjust-to:noun` | B1 | To become accustomed to a new situation by making minor changes. |
| `en:hone-a-skill:adjective` | B2 | to refine, polish, or perfect an ability or capability through practice and dedi |
| `en:master-a-skill:adjective` | B2 | to acquire complete knowledge, command, or supreme proficiency in a specific cap |
| `en:excel-at:adjective` | B2 | to be exceptionally good at or proficient in performing a specific activity or s |
| `en:fall-in-love:noun` | A2 | To begin experiencing strong romantic feelings. |
| `en:get-married:noun` | A2 | To become husband and wife in ceremony. |
| `en:get-divorced:noun` | A2 | To officially end a legal marriage. |
| `en:care-about:noun` | A2 | To feel affection or concern for someone. |
| `en:get-in-touch:noun` | A2 | To communicate with someone by call or message. |
| `en:keep-in-touch:noun` | A2 | To maintain regular contact with someone. |
| `en:lose-touch:noun` | A2 | To cease communication with someone over time. |
| `en:be-yourself:noun` | A2 | To act naturally and authentically according to your own values rather than conf |
| `en:look-like:adjective` | A2 | To have a similar appearance to someone or something else. |
| `en:skip-class:noun` | A2 | To deliberately not attend a scheduled lesson. |
| `en:get-upset:adjective` | A2 | To become unhappy, worried, or angry. |
| `en:feel-like:adjective` | A2 | To have an inclination or desire for. |
| `en:save-money:noun` | A2 | To keep money for future use or pay less. |
| `en:spend-money:noun` | A2 | To pay out money to buy items. |

## 3. Verb forms added (2026-12-08)

Added `past_tense`, `past_participle` and `present_participle` for `breed` (bred), `oversleep` (overslept) and `spoil` (spoiled / spoilt).
