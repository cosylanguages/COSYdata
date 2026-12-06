# Russian idiom duplicates and malformed headwords

- Task: idiom and fixed-expression audit
- Language: Russian (`ru`)
- Date: 2026-12-06
- Status: analysis only; no entries removed yet

The same idiom recurs as a base form, as a spelling variant, and as an
artificial extension with an object or a context. Several of the `:idiom`
variants also contain a malformed headword while the correct form sits in a
parallel `:phrase` entry. The pairs below should be merged, not kept as separate
units. Each removal needs an alias to the surviving ID and a rebuild of the
daily calendars over the tracked range.

## 1. `попасть впросак`

| ID | Word | Level | Problem |
| --- | --- | --- | --- |
| `ru:popast-v-prosak:idiom` | попасть в просак | A2 | wrong spelling; correct form is one word |
| `ru:popast-v-prosak:phrase` | попасть впросак | A2 | correct form, duplicate |
| `ru:popast-v-prosak-po-neznaniyu:idiom` | попасть в просак по незнанию | B1 | wrong spelling; artificial extension |
| `ru:popast-v-prosak-pered-publikoy:idiom` | попасть в просак перед публикой | B2 | wrong spelling; artificial extension |
| `ru:popast-v-prosak-pered-pressoy:idiom` | попасть в просак перед прессой | C1 | wrong spelling; artificial extension |

Keep one A2 entry with the headword `попасть впросак`; remove the other four.

## 2. `мотать / намотать на ус`

| ID | Word | Level | Problem |
| --- | --- | --- | --- |
| `ru:motat-na-usa:idiom` | мотать на уса | A2 | wrong plural |
| `ru:motat-na-usa:phrase` | мотать на ус | A2 | correct form, duplicate |
| `ru:namotat-na-usy:idiom` | намотать на усы | A2 | wrong plural |
| `ru:namotat-na-us:phrase` | намотать на ус | A2 | correct form |
| `ru:motat-na-usy-pravila:idiom` | мотать на усы правила | B1 | wrong plural; artificial extension |

Keep `мотать на ус` and `намотать на ус` if both aspect forms are wanted;
remove the malformed and extended variants.

## 3. `наступить на любимую мозоль`

| ID | Word | Level | Problem |
| --- | --- | --- | --- |
| `ru:nastupit-na-lyubimyy-mozol:idiom` | наступить на любимый мозоль | A2 | wrong gender |
| `ru:nastupit-na-lyubimyi-mozol:phrase` | наступить на любимую мозоль | A2 | correct form |

Keep the correct entry; remove the malformed one.

## 4. `держать в узде`

| ID | Word | Level | Problem |
| --- | --- | --- | --- |
| `ru:derzhat-v-uezde:idiom` | держать в уезде | A2 | wrong word (`уезд` instead of `узда`) |
| `ru:derzhat-v-uezde:phrase` | держать в узде | A2 | correct form, duplicate |
| `ru:derzhat-v-uzde:idiom` | держать в узде | C2 | correct form, duplicate at a different level |

Keep one entry, preferably A2 because the idiom is common; remove the other two.

## 5. `сколько лет, сколько зим`

| ID | Word | Level | Problem |
| --- | --- | --- | --- |
| `ru:skolko-let-skolko-zim:idiom` | сколько лет сколько зим | B1 | base form |
| `ru:skolko-let-skolko-zim-vstrecha:idiom` | сколько лет сколько зим встреча | B2 | artificial extension |
| `ru:skolko-let-skolko-zim-istoriya:idiom` | сколько лет сколько зим история | C1 | artificial extension |

Keep the B1 base form; remove the two extensions.

## 6. `кусать локти`

| ID | Word | Level | Problem |
| --- | --- | --- | --- |
| `ru:kusat-lokti:idiom` | кусать локти | A2 | base form |
| `ru:kusat-lokti-ot-dosady:idiom` | кусать локти от досады | B1 | artificial extension |
| `ru:kusat-lokti-ot-upushchennoy-vygody:idiom` | кусать локти от упущенной выгоды | B2 | artificial extension |
| `ru:kusat-lokti-ot-upushchennogo-shansa:idiom` | кусать локти от упущенного шанса | C1 | artificial extension |

Keep the base form; remove the extensions.

## 7. `мозолить глаза`

| ID | Word | Level | Problem |
| --- | --- | --- | --- |
| `ru:mozolit-glaza:idiom` | мозолить глаза | B1 | base form |
| `ru:mozolit-glaza-rukovodstvu:idiom` | мозолить глаза руководству | B2 | artificial extension |
| `ru:mozolit-glaza-v-parlamente:idiom` | мозолить глаза в парламенте | C1 | artificial extension |

Keep the base form; remove the extensions.

## Proposed order

1. Merge families 1–4 first; they contain actual spelling errors.
2. Merge families 5–7; they are stylistic duplicates with no new meaning.
3. Add one alias per removed ID in `shared/id-aliases.json`.
4. Rebuild indexes, relations, exports and definition index.
5. Rebuild daily calendars over the tracked range:
   `npm run build:daily -- --from 2026-09-01 --months 20`.
6. Run `npm run validate` and the full test suite.
