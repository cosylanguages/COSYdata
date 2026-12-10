# Georgian transliteration conversion

Status: **convention change**, created 2026-12-09 when Georgian moved from IPA `transcription` to ASCII `transliteration`.

At the time of the convention change, all **942** then-existing Georgian entries carried `transliteration`; every Georgian entry added since follows the same scheme. No Georgian entry carries `transcription`; 659 `transcription` fields were removed (421 IPA values and 238 empty placeholders).

## Scheme

The conversion uses the national Georgian romanization, matching the Latin forms already used by Georgian IDs where those are regular:

| Georgian | Latin | Georgian | Latin | Georgian | Latin |
| --- | --- | --- | --- | --- | --- |
| ა | a | ბ | b | გ | g |
| დ | d | ე | e | ვ | v |
| ზ | z | თ | t | ი | i |
| კ | k | ლ | l | მ | m |
| ნ | n | ო | o | პ | p |
| ჟ | zh | რ | r | ს | s |
| ტ | t | უ | u | ფ | p |
| ქ | k | ღ | gh | ყ | q |
| შ | sh | ჩ | ch | ც | ts |
| ძ | dz | წ | ts | ჭ | ch |
| ხ | kh | ჯ | j | ჰ | h |

Spaces, hyphens and commas are preserved. Examples: `დედა` → `deda`, `შესაძლებლობა` → `shesadzlebloba`, `სჯობს გვიან, ვიდრე არასდროს` → `sjobs gvian, vidre arasdros`, `-ში` → `-shi`.

## Known limitations

This is a transliteration, not a phonemic transcription. The national romanization deliberately does not distinguish the ejective/aspirated pairs:

- `თ` and `ტ` both become `t`.
- `ფ` and `პ` both become `p`.
- `ქ` and `კ` both become `k`.
- `ც` and `წ` both become `ts`.
- `ჩ` and `ჭ` both become `ch`.

The ID slugs use a simplified scheme in a few places (`ღ` → `g` in `ka:mdzgoli:noun`, `ხ` → `k` in `ka:martshena:adjective`). The transliteration uses `gh` and `kh`, so it can differ from the ID slug. That is expected: the slug is an identifier, not a pronunciation guide.

## Review guidance

The mapping is deterministic and no entry was marked `status: needs_review` for this conversion. If a native speaker later wants a phonemic transcription, add it as a separate reviewed field or a new entry-level note; do not reintroduce `transcription` under the current Georgian policy.

Sources checked: the national system of romanization of Georgian (2002), https://en.wikipedia.org/wiki/Romanization_of_Georgian#National_system; the existing Georgian ID convention in this repository; `scripts/archive/migrations/migrate_ka_a1_gap.cjs`.
