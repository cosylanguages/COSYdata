# PWA UI labels — native review

The install/offline controls in `shared/pwa.js` use short labels in the dictionary language. The labels for the languages below are the least certain; a native speaker should confirm them before the next release.

| Language | Labels used | Why review |
| --- | --- | --- |
| `ba` | Ҡушымтаны ҡуйыу; Офлайнда әҙер; Эҙләү офлайнда эшләй; Һүҙлекте офлайн йөкләү; Йөкләнә…; Төп экранға өҫтәү | Install/download wording and the “offline” phrasing are not confirmed by a Bashkir dictionary. |
| `cv` | Приложенине ларт; Офлайн режимра; Шырав офлайн режимра; Словаре офлайн йӑкӑн; Йӑкӑнать…; Тӗп экрана хуш | Several forms are Russian loans or shortened imperatives; confirm the Chuvash spelling and case. |
| `tt` | Кушымтаны урнаштыру; Офлайнда әзер; Эзләү офлайнда эшли; Сүзлекне офлайн йөкләү; Йөкләнә…; Төп экранга өстәү | Confirm the Tatar install and download verbs. |
| `br` | Staliañ an arload; Hegerz ez-line; Klask hegerz ez-line; Pellgargañ ar geriadur ez-line; O pellgargañ…; Ouzhpennañ d'ar skramm degemer | Confirm the Breton “offline” and “home screen” terms. |

The grammar labels in `shared/dictionary-ui.js` also fall back to English for `ba`, `br`, `cv` and `tt`. Their dictionary pages still work; only the labels in the expanded grammar block are English until a reviewed map is added.

The app icon label is English for Georgian and Armenian because the icon renderer's system font has no Georgian or Armenian glyphs and rendered them as boxes. The manifest name and the dictionary page title are localised; only the small label inside the PNG stays English until an icon font with those scripts is added.
