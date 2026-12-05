# Needs review: en-truncated-headwords (en)

Follow-up to the truncated-headword repair. Fixed in this change: `life`, `brain`, `net` (core meaning restored under the same id), 6 duplicates of existing compounds retired with aliases (`clinical`, `intellectual`, `civil`, `higher`, `self-directed`, `informed`), 5 entries renamed to their real compound (`developing nation`, `genetic diversity`, `organized crime`, `racial discrimination`, `ad infinitum`), and 7 core adjectives added.

## Left unchanged, needs a decision

These entries still have a definition that covers only one narrow collocation or domain, or carry the wrong part of speech. For an ordinary word the fix is usually a new sense entry with the core meaning (see `docs/polysemy.md`); for a modifier it is a rename to the compound. `non` is probably `sine qua non` (Latin; IPA not verified).

| Id | Level | Definition (shortened) |
| --- | --- | --- |
| `en:scale:noun` | B2 | Cost advantages gained by expanding operational volume. |
| `en:testing:noun` | B2 | the process of measuring knowledge, skill, or performance using formal examina |
| `en:fees:noun` | B2 | payments charged by educational institutions for instruction and access to fac |
| `en:trading:noun` | B2 | a market-based system permitting companies to buy and sell environmental emiss |
| `en:raising:noun` | B2 | The process of bringing up and educating a child. |
| `en:resistance:noun` | B2 | The internal psychological pushback experienced before undertaking a challengi |
| `en:standing:noun` | B2 | Remaining upright or maintaining a firm position despite pressure. |
| `en:trouble:verb` | B2 | Difficulty, distress, or problems that cause worry. |
| `en:response:noun` | B2 | an automatic, involuntary bodily reaction to an allergen or foreign biological |
| `en:error:noun` | B2 | the statistical measure of the difference between an estimated sample statisti |
| `en:premium:noun` | B2 | an amount to be paid for an insurance policy regularly |
| `en:status:noun` | B2 | the classification indicating whether a species is threatened, endangered, or  |
| `en:chain:noun` | B2 | a series of organisms each dependent on the next as a source of food |
| `en:services:noun` | B2 | the varied benefits that humans freely gain from the natural environment and h |
| `en:regime:adjective` | B2 | a government, especially an authoritarian one, that exercises strict political |
| `en:planning:noun` | B2 | a technical and political process concerned with the development and design of |
| `en:scale:verb` | B2 | To expand or adjust the size and capacity of a system or enterprise. |
| `en:regulation:noun` | B2 | municipal laws or regulations governing the purpose for which land or building |
| `en:working:noun` | B2 | Employment arrangements allowing flexibility regarding hours and location. |
| `en:corporate:adjective` | B2 | the shared values, beliefs, and attitudes that characterize an organization so |
| `en:license:noun` | C1 | Artistic freedom to deviate from strict facts, conventional rules, or literal  |
| `en:production:noun` | C1 | The process, management, or total presentation of a theatrical play, film, exh |
| `en:convention:noun` | C1 | An established custom, rule, or traditional technique widely accepted within a |
| `en:visual:noun` | C1 | Relating to the sense of sight or to artistic media perceived primarily throug |
| `en:strategic:noun` | C1 | Relating to the identification of long-term goals and the deliberate planning  |
| `en:corporate:noun` | C1 | Relating to large commercial business organizations, their unified administrat |
| `en:equity:noun` | C1 | The value of shares issued by a company, or fairness in financial distribution |
| `en:efficiency:noun` | C1 | The optimal allocation of scarce resources such that economic output is maximi |
| `en:chamber:noun` | C1 | An enclosed space or media environment where specific views are reinforced thr |
| `en:goals:noun` | C1 | Targeted milestones or deliberate environmental objectives established by inte |
| `en:practices:noun` | C1 | Established habits, procedures, or operational methods used within resource ma |
| `en:legacy:noun` | C1 | An enduring impact, body of work, or reputation transmitted from a predecessor |
| `en:circumstances:noun` | C1 | Conditions, facts, or context surrounding an event or action that influence it |
| `en:principles:noun` | C1 | Fundamental truths, rules, or ethical codes serving as the foundation for cond |
| `en:non:noun` | C2 | Essential legal requirement or foundational condition required to validate dip |

## Other notes

- `life` and `brain` moved from B2 to A2 and `net` from B2 to B1 because the repaired core meanings are basic vocabulary; levels are editorial estimates (no EVP lookup was available).
- `net` uses `/nɛt/` (as `set` does) so the quality audit does not mistake `/net/` for a copied slug.
- One published calendar day changed: 2026-09-30 (`word` slot) previously showed `en:net:noun`; the repaired entry is B1 and no longer fits that B2 slot, so the script replaced it.
- `racial` carried the IPA of "racial profiling" while its definition and example were about discrimination; the renamed entry has matching IPA.
