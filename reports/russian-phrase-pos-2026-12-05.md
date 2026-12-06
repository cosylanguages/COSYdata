# Russian phrase part of speech, 2026-12-05

Added `pos` to all **177** Russian entries with `form: phrase` that lacked it.

| Part of speech | Entries |
| --- | ---: |
| adverb | 85 |
| sentence | 32 |
| verb | 23 |
| interjection | 14 |
| noun | 11 |
| adjective | 9 |
| conjunction | 3 |

The validator's `pos missing` count fell from 508 to **331**.

## Decisions

- Time, place and manner idioms use `adverb`: `бок о бок`,
  `день за днём`, `как по маслу`, `на всякий случай`,
  `с глазу на глаз`.
- Action idioms and classroom imperatives use `verb`: `береги себя`,
  `делать из мухи слона`, `идите прямо`, `откройте книгу`,
  `тянуть кота за хвост`.
- Proverbs and full clauses use `sentence`: `что посеешь, то и пожнёшь`,
  `первый блин комом`, `семь раз отмерь, один раз отрежь`,
  `время летит`.
- Greetings, wishes and polite replies use `interjection`:
  `до свидания`, `доброе утро`, `ни пуха ни пера`,
  `с удовольствием`, `не за что`.
- Noun phrases use `noun`: `экстренный случай`, `фирменное блюдо`,
  `повестка дня`, `коммунальные платежи`, `золотые руки`.
- State idioms use `adjective`: `не в своей тарелке`, `по плечу`,
  `по душе`, `ни при чём`, `не за горами`.
- `потому что`, `до тех пор пока` and `с тех пор как` use
  `conjunction`.

## Remaining POS gaps

| Language | Entries |
| --- | ---: |
| Italian | 97 |
| Armenian | 47 |
| Greek | 42 |
| Georgian | 36 |
| Bashkir | 22 |
| Breton | 21 |
| Tatar | 20 |
| German | 18 |
| Portuguese | 13 |
| Spanish | 11 |
| Chuvash | 1 |

English has 3 non-phrase entries left.

## Verification

- `npm run build`
- `npm run validate`
- all 14 test suites pass
