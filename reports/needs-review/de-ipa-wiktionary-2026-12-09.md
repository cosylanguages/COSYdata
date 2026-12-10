# German IPA from Wiktionary

Date: 2026-12-09
Scope: German entries with no pronunciation field.

## Result

Before: 420 German entries had neither `transcription` nor `transliteration`.

After: **388 filled**, **32 remain**. The repository missing-pronunciation count is 32.

| Level | Filled | Remaining |
| --- | ---: | ---: |
| A1 | 285 | 3 |
| C2 | 103 | 29 |
| **Total** | **388** | **32** |

## Source and method

Primary source: German Wiktionary, `de.wiktionary.org`, page content fetched through the MediaWiki API on 2026-12-09. The pronunciation template is `{{Lautschrift|...}}`.

Secondary source for two entries with no German Wiktionary page: English Wiktionary, `en.wiktionary.org`, German-language section: `multipolar` `/mʊltipoˈlaːɐ̯/` and `fetischisieren` `/fetɪʃɪˈziːʁən/`.

Method:

1. Read only the German-language section of each page, not the whole page. This excludes dialectal, etymological and other-language pronunciations.
2. Extract every pronunciation value, remove template parameters and empty values, then deduplicate.
3. First pass: fill only when the German section produced **exactly one unique value**.
4. Second pass, A1 only: where several values remained, take the **first** German-section value, which is the standard/primary entry. Sense-specific verbs were checked against the definitions: `umziehen` (move house) uses `ˈʊmˌt͡siːən`, `wiederholen` (repeat) uses `ˌviːdɐˈhoːlən`, `kosten` (have a price) uses `ˈkɔstn̩`.
5. Third pass, C2: resolve the remaining stress variants. `atypisch` uses `aˈtypɪʃ`; `destabilisieren` uses `deʃtabiliˈziːʁən`; the `un-` adjectives keep the main stress on the root (`ʊnˈhaltbaːɐ̯`, `ʊnmɪsfɛɐ̯ˈʃtɛntlɪç`, `ʊnnaːxˈʔaːmlɪç`, `ˌʊnfɛɐ̯ˈʔaɪ̯nbaːɐ̯`), except `unveränderlich` where the main stress is on `än` (`ˌʊnfɛɐ̯ˈʔɛndɐlɪç`).
6. Leave entries with no page in either dictionary. These are mostly multiword phrases and several Latin/Greek terms.

Examples: `Frau` `/fʁaʊ̯/`, `Mensch` `/mɛnʃ/`, `Nacht` `/naxt/`, `anachronistisch` `/anakʁoˈnɪstɪʃ/`, `ubiquitär` `/ubikviˈtɛːɐ̯/`.

## Special cases

`de:alt:adjective` and `de:kalt:adjective` have valid IPA that equals the ID slug (`/alt/`, `/kalt/`). The quality audit calls that pattern pseudo-transcription, so both entries carry `status: needs_review` as the repository convention requires. They are not wrong; the status only documents the slug collision.

Two content defects found during the pass were corrected:

- `de:spurios:adjective` — headword changed from `spurios` to `spuriös`, example changed to `spuriöser`.
- `de:antithetisch:adjective` — example changed to contain the headword (`antithetische`).

## Remaining 32

Every remaining entry has no page with a usable pronunciation in either dictionary. The three A1 items are phrases; the 29 C2 items are multiword terms, Latin/Greek loans, or specialised adjectives and verbs.

| Level | ID | Word | Reason | Candidates |
| --- | --- | --- | --- | --- |
| A1 | `de:ins-bett-gehen:phrase` | ins Bett gehen | no page | — |
| A1 | `de:sich-leisten:phrase` | sich leisten | no page | — |
| A1 | `de:tut-mir-leid:phrase` | tut mir leid | no page | — |
| C2 | `de:abhngen-von:verb` | abhängen von | no page | — |
| C2 | `de:antithetisch:adjective` | antithetisch | no page | — |
| C2 | `de:apophase:noun` | Apophase | no page | — |
| C2 | `de:apophenie:noun` | Apophenie | no page | — |
| C2 | `de:basieren-auf:verb` | basieren auf | no page | — |
| C2 | `de:bathos:noun` | Bathos | no page | — |
| C2 | `de:dekonstruieren:verb` | dekonstruieren | no page | — |
| C2 | `de:dialektisieren:verb` | dialektisieren | no page | — |
| C2 | `de:elusiv:adjective` | elusiv | no page | — |
| C2 | `de:hegemonisieren:verb` | hegemonisieren | no page | — |
| C2 | `de:in-den-vordergrund-stellen:verb` | in den Vordergrund stellen | no page | — |
| C2 | `de:insidis:adjective` | insidiös | no page | — |
| C2 | `de:instanziieren:verb` | instanziieren | no page | — |
| C2 | `de:inzidentell:adjective` | inzidentell | no page | — |
| C2 | `de:jouissance:noun` | Jouissance | no page | — |
| C2 | `de:liberale-neutralitt:noun` | liberale Neutralität | no page | — |
| C2 | `de:liminal:adjective` | liminal | no page | — |
| C2 | `de:liminaler-raum:noun` | liminaler Raum | no page | — |
| C2 | `de:motivierte-kognition:noun` | motivierte Kognition | no page | — |
| C2 | `de:proaktives-prinzip:noun` | proaktives Prinzip | no page | — |
| C2 | `de:pronatalismus:noun` | Pronatalismus | no page | — |
| C2 | `de:ringen-mit:verb` | ringen mit | no page | — |
| C2 | `de:seminal:adjective` | seminal | no page | — |
| C2 | `de:sich-berufen-auf:verb` | sich berufen auf | no page | — |
| C2 | `de:spezis:adjective` | speziös | no page | — |
| C2 | `de:spurios:adjective` | spuriös | no page | — |
| C2 | `de:thanatos:noun` | Thanatos | no page | — |
| C2 | `de:verstoen-gegen:verb` | verstoßen gegen | no page | — |
| C2 | `de:vorsorgeprinzip:noun` | Vorsorgeprinzip | no page | — |
