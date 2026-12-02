# Shared definitions and examples left for native review

Date: 2026-12-02
Scope: A0–A1 entries that share a whole definition or a whole example sentence with another entry of the same language.

English, Spanish, French, German, Italian, Portuguese, Russian, Greek and Georgian are fixed (188 entries rewritten). The four languages below are left untouched on purpose: I can check a Greek or a Russian sentence against a dictionary, but I cannot verify Breton, Bashkir, Chuvash or Tatar usage. Rewriting them by guessing would replace a duplicate with a wrong sentence.

## Breton — 3 definition groups, 6 entries

| Shared text | Entries | Suggested split |
| --- | --- | --- |
| `Gant kalz talvoudegezh.` | `br:pouezus-1:adjective` (pouezus), `br:dedennus-1:adjective` (dedennus) | one definition each: weight/importance for *pouezus*, attraction/interest for *dedennus* |
| `Kaout plijadur gant un dra bennak.` | `br:karet-1:verb` (karet), `br:plijout-1:verb` (plijout) | *karet* is to love a person, *plijout* is to please or suit |
| `Kompren ster un dra bennak.` | `br:kompren-1:verb` (kompren), `br:comprenan-1:verb` (comprenan) | *kompren* is the infinitive, *comprenan* is a conjugated form; the definition should say which |

## Bashkir — 3 definition groups, 7 entries

| Shared text | Entries |
| --- | --- |
| `Күңелһеҙ.` | `ba:bik-nasar:adjective`, `ba:monglo:adjective`, `ba:kyzhykhyzh:adjective` |
| `Хатаһыҙ.` | `ba:doros:adjective`, `ba:kamil:adjective` |
| `Хәтерҙән сығарыу.` | `ba:onotou:verb`, `ba:onytyu:verb` |

## Chuvash — 8 definition groups and 19 example groups, 55 entries

Definitions: `cv:cyrna` / `cv:cyrsa-khurma`; `cv:ulatar` / `cv:kanash` / `cv:cemerle`; `cv:frangsiya` / `cv:germaniya`; `cv:cyrma` / `cv:cyrni`; `cv:ecleme` / `cv:ecleni`; `cv:kilme` / `cv:citekhme`; `cv:utma` / `cv:utni`; `cv:vylyama` / `cv:yultashpa-vylyama`.

Examples: the noun/verb and adjective/noun pairs that reuse one sentence, e.g. `cv:cumar` / `cv:cumar-cuma` (`Урамра çумăр çуать.`), `cv:ala` / `cv:cuyma`, `cv:kuc` / `cv:khura`, `cv:chei` / `cv:setle`, `cv:set` / `cv:ene`, `cv:panulmi` / `cv:kherle`, `cv:usal` / `cv:iyta`, `cv:mantar` / `cv:kushak`, `cv:kasakla` / `cv:keneke-vulama`, `cv:khevelle` / `cv:cantalak`, `cv:kepe` / `cv:takhanma`, `cv:chavash` / `cv:verenme`, `cv:verentekce` / `cv:verenni`, `cv:cyrma` / `cv:cyrni`, `cv:utma` / `cv:utni`, `cv:ucma` / `cv:alak`, `cv:tukhma` / `cv:urama-tukhma`, `cv:cunma` / `cv:kamaka`, `cv:apat-cime` / `cv:kantar`.

## Tatar — 3 definition groups and 1 example group, 9 entries

| Shared text | Entries |
| --- | --- |
| `Күңелсез.` | `tt:bik-nachar:adjective`, `tt:mongly:adjective`, `tt:kyzyksyz:adjective` |
| `Хатасыз.` | `tt:dores:adjective`, `tt:kamil:adjective` |
| `Берәр кешене яки нәрсәне нык ярату.` | `tt:tabynu:verb`, `tt:yaratu:verb` |
| example `Дус белән сөйләшү.` | `tt:belan:postposition`, `tt:soilashu:noun` |

## What a reviewer has to do

For each row: write one definition or example per entry, in the entry's own language, that describes that word only and contains the headword. Then `npm run build && npm run validate`.
