/**
 * COSYdictionary Dictionary UI Engine
 *
 * Framework-free, reusable ES module for rendering an Oxford/Cambridge-style
 * dictionary browsing experience for any language dataset in COSYdictionary.
 *
 * Search-first architecture:
 * - On initial load, loads ONLY vocabulary/<lang>/search-index.json (lightweight metadata).
 * - No "browse all" view exists — entry points are strictly search, letter, category, level, domain, favorites, and recent.
 * - Full word entries (definitions, examples, audio, synonyms, etc.) are fetched on demand via resolveVocab().
 */

import { resolveVocab, hydrateVocabElements } from './vocab-resolver.js';
import { cefrLevels, viewDefinitions, viewExamples } from './cefr-views.js';

// Section labels in the shared taxonomy carry a leading emoji. The hand-set
// dictionary page uses typographic section marks instead, so strip only the
// leading symbol and keep the translated words.
function cleanLabel(value, fallback) {
  return String(value || fallback).replace(/^[^\p{L}\p{N}]+/u, '');
}


const TAXONOMY_LOCALIZATIONS = {
  en: {
    titleSuffix: "Dictionary",
    words: "words",
    wordSingular: "word",
    subThemeSingular: "sub-theme",
    showingResults: "Showing {shown} of {total} {word}",
    searchDefinitionsLabel: "Search definitions & related words",
    ecosystemTitle: "COSYlanguages Ecosystem",
    ecosystemDesc: "Explore connected tools, learning modules, and manuals in the COSY ecosystem:",
    definitionUnavailable: "Definition unavailable.",
    savedWords: "{count} saved word(s)",
    recentWords: "{count} word(s)",
    showFewerCategories: "Show fewer categories",
    showAllCategories: "Show all {count} categories",
    searchPlaceholder: "Search words...",
    language: "Language",
    variety: "Variety",
    switchLanguage: "Switch dictionary language",
    chooseVariety: "Choose the regional variety",
    searchWords: "Search words",
    clearSearch: "Clear search",
    searchSuggestions: "Search suggestions",
    languageName: "English",
    titleTemplate: "{language} Dictionary",
    catalogue: "← The catalogue",
    theme: "Theme",
    switchTheme: "Switch theme",
    exportList: "Export my list (CSV)",
    addFavorite: "Add to favorites",
    removeFavorite: "Remove from favorites",
    loadingIndex: "Loading {lang} dictionary index...",
    emojiAttribution: "Emojis designed by <a href=\"https://openmoji.org\" target=\"_blank\" rel=\"noopener\">OpenMoji</a> – <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>.",
    primaryCategoryTitle: "🎯 Primary Category: CEFR Proficiency Level",
    primaryCategorySubtitle: "Select a level to practice all vocabulary curated specifically for your proficiency stage:",
    secondaryCategoryTitle: "📚 Secondary Category: Lexical Themes & Sub-Themes",
    secondaryCategorySubtitle: "Explore vocabulary grouped by communicative topics and detailed sub-themes:",
    browseAlphabetTitle: "🔤 Browse by Alphabet",
    browseTrackTitle: "Browse by Course Track",
    myList: "My List",
    recentlyViewed: "Recently Viewed",
    wordOfTheDay: "Word of the Day",
    idiomOfTheDay: "Idiom of the Day",
    brainstorm: "Brainstorm",
    brainstormSubtitle: "A random handful of words from every level.",
    brainstormHint: "Pick a word to open it.",
    shuffle: "Shuffle",
    fetchingDefinition: "Fetching definition...",
    backToHome: "← Back to Dictionary Home",
    searchResultsFor: "Search Results for",
    wordsStartingWith: "Words starting with",
    category: "Category",
    level: "CEFR Level",
    track: "Course Track",
    subThemesIn: "Sub-Themes in",
    themesInLevel: "Themes in Level",
    allSubThemes: "All Sub-Themes",
    allThemes: "All Themes",
    filterResults: "Filter Results:",
    allLevels: "All CEFR Levels",
    allForms: "All Parts of Speech",
    noMatchingWords: "No matching words found for this selection.",
    showMore: "Show More",
    remaining: "remaining",
    subThemesCount: "sub-themes",
    levelPrefix: "Level",
    subTheme: "Sub-theme",
    domain: "Domain",
    formsLabel: "Forms",
    viewDetails: "View Details",
    hideDetails: "Hide Details",
    fetchingDetails: "Fetching full definition & examples...",
    playAudio: "Play audio",
    listen: "Listen",
    regionalUsage: "Regional usage",
    regionalVariants: "Regional variants",
    current: "Current",
    addToList: "Add to My List",
    preferredVariety: "Preferred variety",
    myFavorites: "My Saved Favorites",
    recentlyViewedWords: "Recently Viewed Words",
    showingVarietyForms: "Showing {variety} forms where available.",
    formFilters: {
      ALL: "All Parts of Speech",
      noun: "Nouns",
      verb: "Verbs",
      adjective: "Adjectives",
      adverb: "Adverbs",
      phrase: "Phrases",
      idiom: "Idioms",
      pronoun: "Pronouns",
      determiner: "Determiners",
      preposition: "Prepositions",
      conjunction: "Conjunctions",
      interjection: "Interjections",
      number: "Numbers",
      proverb: "Proverbs"
    },
    formFieldLabels: {
      feminine: "Feminine",
      feminine_plural: "Feminine plural",
      masculine_plural: "Masculine plural",
      neuter: "Neuter",
      neuter_plural: "Neuter plural",
      plural: "Plural"
    },
    searchDefinitionsSuffix: " (definitions & related words included)",
    synonyms: "Synonyms",
    antonyms: "Antonyms",
    wordFamily: "Word family",
    practiseInCosytools: "Practise in COSYtools",
    cosytoolsFor: "COSYtools for",
    entries: "entries",
    open: "Open",
    cosytoolsTypes: {
      conjugation: "Verb conjugation",
      gender: "Noun gender",
      case: "Noun cases",
      'gender-case': "Gender & cases",
      prepositions: "Prepositions",
      syntax: "Syntax",
      speaking: "Speaking practice"
    },
    toolStatuses: {
      stable: "stable",
      beta: "beta",
      experimental: "experimental"
    }
  },
  fr: {
    titleSuffix: "Dictionnaire",
    words: "mots",
    wordSingular: "mot",
    subThemeSingular: "sous-thème",
    showingResults: "Affichage de {shown} sur {total} {word}",
    searchDefinitionsLabel: "Rechercher dans les définitions et mots associés",
    ecosystemTitle: "Écosystème COSYlanguages",
    ecosystemDesc: "Explorez les outils, modules d'apprentissage et manuels connectés de l'écosystème COSY :",
    definitionUnavailable: "Définition indisponible.",
    savedWords: "{count} mot(s) enregistré(s)",
    recentWords: "{count} mot(s)",
    showFewerCategories: "Afficher moins de catégories",
    showAllCategories: "Afficher les {count} catégories",
    searchPlaceholder: "Rechercher des mots...",
    language: "Langue",
    variety: "Variété",
    switchLanguage: "Changer la langue du dictionnaire",
    chooseVariety: "Choisir la variété régionale",
    searchWords: "Rechercher des mots",
    clearSearch: "Effacer la recherche",
    searchSuggestions: "Suggestions de recherche",
    languageName: "français",
    titleTemplate: "Dictionnaire français",
    catalogue: "← Le catalogue",
    theme: "Thème",
    switchTheme: "Changer de thème",
    exportList: "Exporter ma liste (CSV)",
    addFavorite: "Ajouter aux favoris",
    removeFavorite: "Retirer des favoris",
    loadingIndex: "Chargement de l'index du dictionnaire {lang}...",
    emojiAttribution: "Emojis conçus par <a href=\"https://openmoji.org\" target=\"_blank\" rel=\"noopener\">OpenMoji</a> – <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>.",
    languageNames: {
      en: "Anglais",
      fr: "Français",
      it: "Italien",
      de: "Allemand",
      ru: "Russe",
      el: "Grec",
      es: "Espagnol",
      pt: "Portugais",
      br: "Breton",
      cv: "Tchouvache",
      hy: "Arménien",
      ka: "Géorgien",
      ba: "Bachkir",
      tt: "Tatar"
    },
    primaryCategoryTitle: "🎯 Catégorie principale: Niveau CECRL",
    primaryCategorySubtitle: "Sélectionnez un niveau pour pratiquer le vocabulaire adapté à votre étape d apprentissage:",
    secondaryCategoryTitle: "📚 Catégorie secondaire: Thèmes lexicaux & Sous-thèmes",
    secondaryCategorySubtitle: "Explorez le vocabulaire regroupé par thèmes de communication et sous-thèmes détaillés:",
    browseAlphabetTitle: "🔤 Parcourir par ordre alphabétique",
    browseTrackTitle: "Parcourir par parcours de cours",
    myList: "Ma liste",
    recentlyViewed: "Vus récemment",
    wordOfTheDay: "Mot du jour",
    idiomOfTheDay: "Expression du jour",
    brainstorm: "Remue-méninges",
    brainstormSubtitle: "Une poignée de mots au hasard dans tous les niveaux.",
    brainstormHint: "Choisissez un mot pour l’ouvrir.",
    shuffle: "Mélanger",
    fetchingDefinition: "Chargement de la définition...",
    backToHome: "← Retour à l accueil du dictionnaire",
    searchResultsFor: "Résultats de recherche pour",
    wordsStartingWith: "Mots commençant par",
    category: "Catégorie",
    level: "Niveau CECRL",
    track: "Parcours de cours",
    subThemesIn: "Sous-thèmes dans",
    themesInLevel: "Thèmes au niveau",
    allSubThemes: "Tous les sous-thèmes",
    allThemes: "Tous les thèmes",
    filterResults: "Filtrer les résultats:",
    allLevels: "Tous les niveaux",
    allForms: "Toutes les catégories grammaticales",
    noMatchingWords: "Aucun mot correspondant trouvé pour cette sélection.",
    showMore: "Afficher plus",
    remaining: "restants",
    subThemesCount: "sous-thèmes",
    levelPrefix: "Niveau",
    subTheme: "Sous-thème",
    domain: "Domaine",
    formsLabel: "Formes",
    viewDetails: "Voir les détails",
    hideDetails: "Masquer les détails",
    fetchingDetails: "Chargement de la définition complète et des exemples...",
    playAudio: "Écouter",
    listen: "Écouter",
    regionalUsage: "Usage régional",
    regionalVariants: "Variantes régionales",
    current: "Actuelle",
    addToList: "Ajouter à ma liste",
    preferredVariety: "Variété préférée",
    myFavorites: "Mes favoris enregistrés",
    recentlyViewedWords: "Mots récemment consultés",
    showingVarietyForms: "Affichage des formes de {variety} lorsqu'elles existent.",
    formFilters: {
      ALL: "Toutes les catégories grammaticales",
      noun: "Noms",
      verb: "Verbes",
      adjective: "Adjectifs",
      adverb: "Adverbes",
      phrase: "Locutions",
      idiom: "Expressions",
      pronoun: "Pronoms",
      determiner: "Déterminants",
      preposition: "Prépositions",
      conjunction: "Conjonctions",
      interjection: "Interjections",
      number: "Nombres",
      proverb: "Proverbes"
    },
    formFieldLabels: {
      feminine: "Féminin",
      feminine_plural: "Féminin pluriel",
      masculine_plural: "Masculin pluriel",
      neuter: "Neutre",
      neuter_plural: "Neutre pluriel",
      plural: "Pluriel"
    },
    searchDefinitionsSuffix: " (définitions et mots associés inclus)",
    synonyms: "Synonymes",
    antonyms: "Antonymes",
    wordFamily: "Famille de mots",
    practiseInCosytools: "Pratiquer dans COSYtools",
    cosytoolsFor: "COSYtools pour",
    entries: "entrées",
    open: "Ouvrir",
    cosytoolsTypes: {
      conjugation: "Conjugaison",
      gender: "Genre des noms",
      case: "Cas des noms",
      'gender-case': "Genre et cas",
      prepositions: "Prépositions",
      syntax: "Syntaxe",
      speaking: "Expression orale"
    },
    toolStatuses: {
      stable: "stable",
      beta: "bêta",
      experimental: "expérimental"
    },
    subThemes: {
      abstract_concepts: "Concepts abstraits",
      adverbs: "Adverbes",
      appliances: "Appareils électroménagers",
      artificial_intelligence: "Intelligence artificielle",
      asking_giving_directions: "Demander et donner des directions",
      auxiliaries_modals: "Auxiliaires et modaux",
      banking: "Banque",
      body_parts: "Parties du corps",
      body_substances: "Substances corporelles",
      building_types: "Types de bâtiments",
      cardinal_directions: "Points cardinaux",
      cardinal_numbers: "Nombres cardinaux",
      character: "Caractère",
      chores: "Tâches ménagères",
      commerce: "Commerce",
      common_things: "Objets courants",
      communication_tech: "Technologies de communication",
      community: "Communauté",
      conditions: "Conditions",
      conjunctions_connectors: "Conjonctions et connecteurs",
      countries_regions: "Pays et régions",
      court_procedures: "Procédures judiciaires",
      culture: "Culture",
      cybersecurity: "Cybersécurité",
      daily_routines: "Routines quotidiennes",
      days_months_seasons: "Jours, mois et saisons",
      epistemology: "Épistémologie",
      ethics_morality: "Éthique et morale",
      everyday_wear: "Vêtements du quotidien",
      existentialism: "Existentialisme",
      extended_family: "Famille élargie",
      finance: "Finance",
      fitness_hygiene: "Forme et hygiène",
      frequency_duration: "Fréquence et durée",
      furniture: "Meubles",
      general: "Général",
      games_hobbies: "Jeux et loisirs",
      government: "Gouvernement",
      greetings: "Salutations",
      home_fixtures: "Équipements de la maison",
      immediate_family: "Famille proche",
      legal_system: "Système juridique",
      logic: "Logique",
      meals: "Repas",
      medical_care: "Soins médicaux",
      mental_cognition: "Cognition mentale",
      miscellaneous: "Divers",
      money_currency: "Monnaie et devises",
      nationalities_languages: "Nationalités et langues",
      negative_feelings: "Sentiments négatifs",
      office_business: "Bureau et affaires",
      "official-documents": "Documents officiels",
      ontology: "Ontologie",
      ordinal_numbers: "Nombres ordinaux",
      personal_items: "Objets personnels",
      personality_traits: "Traits de personnalité",
      physical_actions: "Actions physiques",
      physical_appearance: "Apparence physique",
      physical_movement: "Mouvements physiques",
      places_destinations: "Lieux et destinations",
      plants_trees: "Plantes et arbres",
      pollution: "Pollution",
      positive_feelings: "Sentiments positifs",
      precipitation_sky: "Précipitations et ciel",
      prepositions_spatial: "Prépositions spatiales",
      professions_jobs: "Professions et métiers",
      pronouns: "Pronoms",
      quality_condition: "Qualité et état",
      relationships: "Relations",
      rights: "Droits",
      rooms_spaces: "Pièces et espaces",
      snacks_sweets: "En-cas et sucreries",
      social_expressions: "Expressions sociales",
      social_interaction: "Interaction sociale",
      social_structures: "Structures sociales",
      sports: "Sports",
      stores_shops: "Magasins",
      time_periods: "Périodes",
      transactions_pricing: "Transactions et prix",
      vacation_lodging: "Hébergement de vacances",
      vehicles_transportation: "Véhicules et transport",
      'greetings-and-politeness': "Salutations et politesse",
      'language-attitudes': "Attitudes linguistiques",
      'minority-languages': "Langues minoritaires",
      'national-holidays': "Fêtes nationales",
      'regional-varieties': "Variétés régionales",
      web_social_media: "Web et réseaux sociaux"
    },
    domains: {
      general: "Général",
      exam: "Examen",
      exam_preparation: "Préparation d'examen",
      professional: "Professionnel",
      spoken: "Oral",
      travel: "Voyage",
      travelling: "Voyage",
      relocation: "Installation",
      general_adjectives: "Adjectifs généraux",
      "Général": "Général",
      "Examen": "Examen",
      "Préparation d'examen": "Préparation d'examen",
      "Professionnel": "Professionnel",
      "Oral": "Oral",
      "Voyage": "Voyage",
      "Installation": "Installation",
      "Adjectifs généraux": "Adjectifs généraux"
    },
    forms: {
      noun: "Nom",
      verb: "Verbe",
      adjective: "Adjectif",
      adverb: "Adverbe",
      pronoun: "Pronom",
      determiner: "Déterminant",
      article: "Article",
      preposition: "Préposition",
      postposition: "Postposition",
      conjunction: "Conjonction",
      particle: "Particule",
      interjection: "Interjection",
      numeral: "Adjectif numéral",
      number: "Nombre",
      phrase: "Locution",
      idiom: "Expression",
      proverb: "Proverbe",
      sentence: "Phrase",
      phrasal_verb: "Verbe à particule",
      prepositional_verb: "Verbe prépositionnel"
    },
    pos: {
      noun: "Nom",
      verb: "Verbe",
      adjective: "Adjectif",
      adverb: "Adverbe",
      pronoun: "Pronom",
      determiner: "Déterminant",
      article: "Article",
      preposition: "Préposition",
      postposition: "Postposition",
      conjunction: "Conjonction",
      particle: "Particule",
      interjection: "Interjection",
      numeral: "Adjectif numéral",
      clause: "Proposition",
      sentence: "Phrase"
    },
    unitTypes: {
      word: "Mot",
      compound: "Composé",
      collocation: "Collocation",
      phrasal_verb: "Verbe à particule",
      prepositional_verb: "Verbe prépositionnel",
      idiom: "Expression",
      proverb: "Proverbe",
      saying: "Dicton",
      formula: "Formule",
      connector: "Connecteur",
      binomial: "Binôme",
      simile: "Comparaison",
      sentence: "Phrase",
      expression: "Expression"
    },
    genders: {
      masculine: "Masculin",
      feminine: "Féminin",
      neuter: "Neutre",
      common: "Commun",
      plural: "Pluriel"
    },
    countabilities: {
      countable: "Dénombrable",
      uncountable: "Indénombrable",
      pluralia_tantum: "Pluralia tantum",
      invariable: "Invariable",
      false_plural: "Faux pluriel"
    },
    transitivities: {
      intransitive: "Intransitif",
      transitive: "Transitif",
      ditransitive: "Ditransitif",
      ambitransitive: "Ambitransitif",
      impersonal: "Impersonnel",
      copular: "Copulatif",
      complex_transitive: "Transitif complexe",
      prepositional: "Prépositionnel"
    },
    registers: {
      formal: "Formel",
      neutral: "Neutre",
      informal: "Informel",
      slang: "Argot",
      vulgar: "Vulgaire",
      dated: "Vieilli",
      literary: "Littéraire"
    },
    numberTypes: {
      cardinal: "Cardinal",
      ordinal: "Ordinal",
      multiplicative: "Multiplicatif",
      fractional: "Fractionnaire",
      collective: "Collectif"
    },
    themes: {
      housing: "Logement & Maison",
      family: "Famille & Proches",
      food: "Nourriture & Boissons",
      work: "Travail & Professions",
      education: "Éducation & Écoles",
      health: "Santé & Corps",
      travel: "Voyages & Transport",
      shopping: "Achats & Commerces",
      money: "Argent & Finance",
      time: "Temps & Calendrier",
      weather: "Météo & Climat",
      nature: "Nature & Environnement",
      technology: "Technologie & Médias",
      communication: "Communication",
      sports: "Sports & Loisirs",
      arts: "Arts & Culture",
      emotions: "Émotions & Sentiments",
      descriptors: "Descriptions & Adjectifs",
      actions: "Actions & Verbes",
      society: "Société & Politique",
      law: "Droit & Justice",
      business: "Affaires & Commerce",
      science: "Science",
      customs: "Coutumes & Traditions",
      internet: "Internet & Réseaux sociaux",
      objects: "Objets du quotidien",
      numbers: "Nombres & Mesures",
      general: "Vocabulaire général",
      activities: "Activités",
      administration: "Administration",
      animals: "Animaux",
      body: "Corps",
      clothing: "Vêtements",
      colors: "Couleurs",
      crime: "Criminalité",
      environment: "Environnement",
      geography: "Géographie",
      grammar: "Grammaire",
      leisure: "Loisirs",
      measurement: "Mesures",
      media: "Médias",
      navigation: "Navigation",
      personality: "Personnalité",
      philosophy: "Philosophie",
      politics: "Politique",
      religion: "Religion",
      shapes: "Formes",
      transport: "Transport"
    }
  },
  ru: {
    titleSuffix: "Словарь",
    words: "слов",
    searchPlaceholder: "Поиск слов...",
    language: "Язык",
    primaryCategoryTitle: "🎯 Основная категория: Уровень владения CEFR",
    primaryCategorySubtitle: "Выберите уровень для практики лексики вашего этапа обучения:",
    secondaryCategoryTitle: "📚 Вторичная категория: Лексические темы и подтемы",
    secondaryCategorySubtitle: "Изучайте слова, сгруппированные по коммуникативным темам и детальным подтемам:",
    browseAlphabetTitle: "🔤 Просмотр по алфавиту",
    browseTrackTitle: "Просмотр по курсам",
    myList: "Мой список",
    recentlyViewed: "Недавно просмотренные",
    wordOfTheDay: "Слово дня",
    idiomOfTheDay: "Идиома дня",
    brainstorm: "Мозговой штурм",
    brainstormSubtitle: "Случайная подборка слов со всех уровней.",
    brainstormHint: "Выберите слово, чтобы открыть его.",
    shuffle: "Перемешать",
    fetchingDefinition: "Загрузка определения...",
    backToHome: "← Назад на главную словаря",
    searchResultsFor: "Результаты поиска по запросу",
    wordsStartingWith: "Слова на букву",
    category: "Категория",
    level: "Уровень CEFR",
    track: "Курс",
    subThemesIn: "Подтемы в категории",
    themesInLevel: "Темы уровня",
    allSubThemes: "Все подтемы",
    allThemes: "Все темы",
    filterResults: "Фильтр результатов:",
    allLevels: "Все уровни",
    allForms: "Все части речи",
    noMatchingWords: "Слова по данному запросу не найдены.",
    showMore: "Показать еще",
    subThemesCount: "подтем",
    levelPrefix: "Уровень",
    subTheme: "Подтема",
    theme: "Тема",
    domain: "Сфера",
    themes: {
      housing: "Жилье и дом",
      family: "Семья и родственники",
      food: "Еда и напитки",
      work: "Работа и профессии",
      education: "Образование и учеба",
      health: "Здоровье и медицина",
      travel: "Путешествия и туризм",
      transport: "Транспорт",
      shopping: "Покупки и магазины",
      money: "Деньги и финансы",
      time: "Время и календарь",
      weather: "Погода и климат",
      nature: "Природа и животные",
      technology: "Технологии и интернет",
      communication: "Общение и речь",
      sports: "Спорт и фитнес",
      arts: "Искусство и культура",
      emotions: "Чувства и эмоции",
      descriptors: "Описание и свойства",
      actions: "Действия и глаголы",
      society: "Общество и политика",
      law: "Право и закон",
      business: "Бизнес и коммерция",
      science: "Наука",
      city: "Город и места",
      objects: "Предметы и вещи",
      numbers: "Числа и счет",
      activities: "Занятия и хобби",
      animals: "Животные",
      body: "Тело",
      clothing: "Одежда и обувь",
      colors: "Цвета",
      environment: "Окружающая среда",
      geography: "География и страны",
      grammar: "Грамматика",
      leisure: "Досуг",
      measurement: "Меры и измерения",
      media: "СМИ и медиа",
      navigation: "Навигация",
      philosophy: "Философия",
      politics: "Политика",
      internet: "Интернет и соцсети",
      shapes: "Формы и фигуры",
      general: "Общие слова"
    },
    subThemes: {
      daily_routines: "Повседневные дела",
      general: "Общее",
      daily_life: "Повседневная жизнь",
      body_parts: "Части тела",
      courtesy: "Вежливость",
      greetings: "Приветствия",
      social_expressions: "Социальные выражения",
      physical_appearance: "Внешность",
      quality_condition: "Качество и состояние",
      classroom_language: "Язык класса",
      negative_feelings: "Негативные чувства",
      positive_feelings: "Позитивные чувства",
      extended_family: "Расширенная семья",
      immediate_family: "Ближайшая семья",
      relationships: "Отношения",
      meals: "Приёмы пищи",
      abstract_concepts: "Абстрактные понятия",
      common_things: "Обычные вещи",
      miscellaneous: "Разное",
      nationalities_languages: "Национальности и языки",
      adverbs: "Наречия",
      auxiliaries_modals: "Вспомогательные и модальные слова",
      conjunctions_connectors: "Союзы и связки",
      prepositions_spatial: "Пространственные предлоги",
      pronouns: "Местоимения",
      conditions: "Состояния",
      fitness_hygiene: "Фитнес и гигиена",
      medical_care: "Медицинская помощь",
      appliances: "Бытовая техника",
      building_types: "Типы зданий",
      chores: "Домашние дела",
      furniture: "Мебель",
      home_fixtures: "Домашние приспособления",
      rooms_spaces: "Комнаты и пространства",
      court_procedures: "Судебные процедуры",
      legal_system: "Правовая система",
      rights: "Права",
      sports: "Спорт",
      finance: "Финансы",
      plants_trees: "Растения и деревья",
      asking_giving_directions: "Как спросить и указать дорогу",
      cardinal_directions: "Стороны света",
      cardinal_numbers: "Количественные числительные",
      ordinal_numbers: "Порядковые числительные",
      personal_items: "Личные вещи",
      epistemology: "Эпистемология",
      ethics_morality: "Этика и мораль",
      existentialism: "Экзистенциализм",
      logic: "Логика",
      ontology: "Онтология",
      government: "Правительство",
      money_currency: "Деньги и валюта",
      community: "Сообщество",
      culture: "Культура",
      artificial_intelligence: "Искусственный интеллект",
      cybersecurity: "Кибербезопасность",
      days_months_seasons: "Дни, месяцы и времена года",
      vehicles_transportation: "Транспортные средства",
      precipitation_sky: "Осадки и небо",
      professions_jobs: "Профессии и работа",
      banking: "Банковское дело",
      body_substances: "Вещества в организме",
      communication_tech: "Связь и коммуникации",
      devices_hardware: "Устройства и техника",
      drinks: "Напитки",
      frequency_duration: "Частота и длительность",
      geometric_shapes: "Геометрические фигуры",
      illness_symptoms: "Болезни и симптомы",
      mental_cognition: "Мышление и восприятие",
      office_business: "Офис и бизнес",
      payments: "Платежи",
      personality_traits: "Черты характера",
      physical_actions: "Физические действия",
      physical_movement: "Движение",
      places_destinations: "Места и направления",
      social_interaction: "Социальное взаимодействие",
      time_periods: "Периоды времени",
      web_social_media: "Социальные сети",
      landscape_features: "Ландшафт и рельеф",
      pollution: "Загрязнение",
      temperature_climate: "Температура и климат",
      transit_booking: "Поездки и бронирование",
      entertainment_arts: "Искусство и развлечения",
      games_hobbies: "Игры и хобби"
    },
    domains: {
      general: "Общее",
      travelling: "Путешествия",
      relocation: "Переезд",
      spoken: "Разговорная речь",
      exam_preparation: "Подготовка к экзамену",
      professional: "Профессиональная речь"
    },
    forms: {
      noun: "Существительное",
      verb: "Глагол",
      adjective: "Прилагательное",
      adverb: "Наречие",
      phrase: "Фраза",
      idiom: "Идиома",
      preposition: "Предлог",
      conjunction: "Союз",
      interjection: "Междометие",
      pronoun: "Местоимение",
      number: "Числительное",
      numeral: "Числительное",
      particle: "Частица",
      predicative: "Предикатив",
      phrasal_verb: "Фразовый глагол",
      prepositional_verb: "Предложный глагол",
      proverb: "Пословица",
      collocation: "Словосочетание",
      expression: "Выражение",
      modal: "Модальное слово",
      auxiliary: "Вспомогательный глагол"
    },
    playAudio: "Прослушать",
    listen: "Слушать",
    regionalUsage: "Региональное употребление",
    regionalVariants: "Региональные варианты",
    current: "Текущий",
    addToList: "Добавить в мой список",
    formsLabel: "Формы",
    formFieldLabels: {
      feminine: "Женский род",
      feminine_plural: "Женский род, мн. ч.",
      masculine_plural: "Мужской род, мн. ч.",
      neuter: "Средний род",
      neuter_plural: "Средний род, мн. ч.",
      plural: "Множественное число"
    },
    shortFormsLabel: "Краткие формы",
    shortFormLabels: {
      masculine: "Мужской род",
      feminine: "Женский род",
      neuter: "Средний род",
      plural: "Множественное число"
    },
    feminine: "Женский род",
    femininePlural: "Женский род, мн. ч.",
    masculinePlural: "Мужской род, мн. ч.",
    neuter: "Средний род",
    neuterPlural: "Средний род, мн. ч.",
    plural: "Множественное число",
    synonyms: "Синонимы",
    antonyms: "Антонимы",
    allPartsOfSpeech: "Все части речи",
    nouns: "Существительные",
    verbs: "Глаголы",
    adjectives: "Прилагательные",
    adverbs: "Наречия",
    phrases: "Фразы",
    idioms: "Идиомы",
    viewDetails: "Показать подробности",
    hideDetails: "Скрыть подробности",
    preferredVariety: "Предпочитаемый вариант",
    showingForms: "Показаны формы: {variety}, где они доступны.",
    transliteration: "Транслитерация"
  },

  es: {
    titleSuffix: "Diccionario",
    words: "palabras",
    searchPlaceholder: "Buscar palabras...",
    language: "Idioma",
    primaryCategoryTitle: "🎯 Categoría principal: Nivel de competencia MCER",
    primaryCategorySubtitle: "Seleccione un nivel para practicar el vocabulario de su etapa de aprendizaje:",
    secondaryCategoryTitle: "📚 Categoría secundaria: Temas léxicos y Subtemas",
    secondaryCategorySubtitle: "Explore el vocabulario agrupado por temas de comunicación y subtemas detallados:",
    browseAlphabetTitle: "🔤 Buscar por orden alfabético",
    browseTrackTitle: "Buscar por curso",
    myList: "Mi lista",
    recentlyViewed: "Vistos recientemente",
    wordOfTheDay: "Palabra del día",
    idiomOfTheDay: "Expresión del día",
    brainstorm: "Lluvia de ideas",
    brainstormSubtitle: "Un puñado de palabras al azar de todos los niveles.",
    brainstormHint: "Elige una palabra para abrirla.",
    shuffle: "Mezclar",
    fetchingDefinition: "Cargando definición...",
    backToHome: "← Volver al inicio del diccionario",
    searchResultsFor: "Resultados de búsqueda para",
    wordsStartingWith: "Palabras que empiezan con",
    category: "Categoría",
    level: "Nivel MCER",
    track: "Curso",
    subThemesIn: "Subtemas en",
    themesInLevel: "Temas en el nivel",
    allSubThemes: "Todos los subtemas",
    allThemes: "Todos los temas",
    filterResults: "Filtrar resultados:",
    allLevels: "Todos los niveles",
    allForms: "Todas las categorías gramaticales",
    noMatchingWords: "No se encontraron palabras para esta selección.",
    showMore: "Mostrar más",
    subThemesCount: "subtemas",
    levelPrefix: "Nivel",
    subTheme: "Subtema",
    theme: "Tema",
    domain: "Ámbito",
    subThemes: {
      abstract_concepts: "Conceptos abstractos",
      appliances: "Electrodomésticos",
      asking_giving_directions: "Pedir y dar direcciones",
      banking: "Banca",
      body_parts: "Partes del cuerpo",
      building_types: "Tipos de edificios",
      cardinal_directions: "Puntos cardinales",
      cardinal_numbers: "Números cardinales",
      character: "Carácter",
      chores: "Tareas domésticas",
      classroom_language: "Lenguaje de clase",
      classroom_objects: "Objetos de clase",
      common_things: "Objetos comunes",
      communication_tech: "Tecnología de comunicación",
      community: "Comunidad",
      conditions: "Condiciones",
      conjunctions_connectors: "Conjunciones y conectores",
      courtesy: "Cortesía",
      culture: "Cultura",
      daily_life: "Vida cotidiana",
      daily_routines: "Rutinas diarias",
      days_months_seasons: "Días, meses y estaciones",
      demographics: "Demografía",
      devices_hardware: "Dispositivos y hardware",
      drinks: "Bebidas",
      entertainment_arts: "Entretenimiento y arte",
      everyday_wear: "Ropa diaria",
      extended_family: "Familia extensa",
      farm_animals: "Animales de granja",
      finance: "Finanzas",
      fitness_hygiene: "Fitness e higiene",
      frequency_duration: "Frecuencia y duración",
      furniture: "Muebles",
      games_hobbies: "Juegos y aficiones",
      general: "General",
      geometric_shapes: "Formas geométricas",
      greetings: "Saludos",
      hobbies: "Aficiones",
      home_fixtures: "Instalaciones del hogar",
      illness_symptoms: "Enfermedades y síntomas",
      immediate_family: "Familia directa",
      insects: "Insectos",
      landscape_features: "Accidentes geográficos",
      meals: "Comidas",
      medical_care: "Atención médica",
      mental_cognition: "Cognición mental",
      miscellaneous: "Varios",
      money_currency: "Dinero y moneda",
      nationalities_languages: "Nacionalidades e idiomas",
      negative_feelings: "Sentimientos negativos",
      office_business: "Oficina y negocios",
      "official-documents": "Documentos oficiales",
      ordinal_numbers: "Números ordinales",
      payments: "Pagos",
      personal_items: "Objetos personales",
      personality_traits: "Rasgos de personalidad",
      physical_actions: "Acciones físicas",
      physical_appearance: "Apariencia física",
      physical_movement: "Movimiento físico",
      places_destinations: "Lugares y destinos",
      plants_trees: "Plantas y árboles",
      positive_feelings: "Sentimientos positivos",
      precipitation_sky: "Precipitación y cielo",
      prepositions_spatial: "Preposiciones espaciales",
      professions_jobs: "Profesiones y oficios",
      pronouns: "Pronombres",
      quality_condition: "Cualidades y estados",
      relationships: "Relaciones",
      rooms_spaces: "Habitaciones y espacios",
      school_subjects: "Asignaturas escolares",
      seasons_atmosphere: "Estaciones y atmósfera",
      size_dimension: "Tamaño y dimensiones",
      snacks_sweets: "Aperitivos y dulces",
      social_expressions: "Expresiones sociales",
      social_interaction: "Interacción social",
      social_structures: "Estructuras sociales",
      stores_shops: "Tiendas y comercios",
      temperature_climate: "Temperatura y clima",
      time_periods: "Períodos de tiempo",
      transactions_pricing: "Transacciones y precios",
      transit_booking: "Tránsito y reservas",
      transport: "Transporte",
      units_scales: "Unidades y escalas",
      vacation_lodging: "Vacaciones y alojamiento",
      vehicles_transportation: "Vehículos y transporte",
      workplace_locations: "Lugares de trabajo"
    },
    themes: {
      housing: "Vivienda y Hogar",
      family: "Familia y Relaciones",
      food: "Comida y Bebida",
      work: "Trabajo y Profesiones",
      education: "Educación y Estudios",
      health: "Salud y Cuerpo",
      travel: "Viajes y Transporte",
      shopping: "Compras y Tiendas",
      money: "Dinero y Finanzas",
      time: "Tiempo y Calendario",
      weather: "Tiempo y Clima",
      nature: "Naturaleza y Medio Ambiente",
      technology: "Tecnología y Medios",
      communication: "Comunicación",
      sports: "Deportes y Ocio",
      arts: "Arte y Cultura",
      emotions: "Emociones y Sentimientos",
      descriptors: "Descripciones y Adjetivos",
      actions: "Acciones y Verbos",
      society: "Sociedad y Política",
      law: "Derecho y Justicia",
      business: "Negocios y Comercio",
      science: "Ciencia",
      city: "Ciudad y Lugares",
      objects: "Objetos cotidianos",
      numbers: "Números y Medidas",
      activities: "Actividades",
      administration: "Administración",
      animals: "Animales",
      body: "Cuerpo",
      clothing: "Ropa",
      colors: "Colores",
      crime: "Crimen",
      geography: "Geografía",
      grammar: "Gramática",
      leisure: "Ocio",
      measurement: "Medidas",
      media: "Medios",
      navigation: "Navegación",
      personality: "Personalidad",
      philosophy: "Filosofía",
      shapes: "Formas",
      transport: "Transporte",
      general: "Vocabulario general"
    }
  },
  pt: {
    titleSuffix: "Dicionário",
    words: "palavras",
    searchPlaceholder: "Pesquisar palavras...",
    language: "Idioma",
    primaryCategoryTitle: "🎯 Categoria principal: Nível de proficiência QCE",
    primaryCategorySubtitle: "Selecione um nível para praticar o vocabulário adequado à sua etapa de aprendizagem:",
    secondaryCategoryTitle: "📚 Categoria secundária: Temas lexicais e Subtemas",
    secondaryCategorySubtitle: "Explore o vocabulário agrupado por tópicos comunicativos e subtemas detalhados:",
    browseAlphabetTitle: "🔤 Procurar por ordem alfabética",
    browseTrackTitle: "Procurar por curso",
    myList: "Minha lista",
    recentlyViewed: "Vistos recentemente",
    wordOfTheDay: "Palavra do dia",
    idiomOfTheDay: "Expressão do dia",
    brainstorm: "Chuva de ideias",
    brainstormSubtitle: "Um punhado de palavras aleatórias de todos os níveis.",
    brainstormHint: "Escolha uma palavra para abri-la.",
    shuffle: "Misturar",
    fetchingDefinition: "A carregar definição...",
    backToHome: "← Voltar ao início do dicionário",
    searchResultsFor: "Resultados da pesquisa para",
    wordsStartingWith: "Palavras que começam por",
    category: "Categoria",
    level: "Nível QCE",
    track: "Curso",
    subThemesIn: "Subtemas em",
    themesInLevel: "Temas no nível",
    allSubThemes: "Todos os subtemas",
    allThemes: "Todos os temas",
    filterResults: "Filtrar resultados:",
    allLevels: "Todos os níveis",
    allForms: "Todas as classes gramaticais",
    noMatchingWords: "Nenhuma palavra encontrada para esta seleção.",
    showMore: "Mostrar mais",
    subThemesCount: "subtemas",
    levelPrefix: "Nível",
    subTheme: "Subtópico",
    theme: "Tema",
    domain: "Domínio",
    subThemes: {
      abstract_concepts: "Conceitos abstratos",
      academic_roles: "Funções académicas",
      appliances: "Eletrodomésticos",
      artificial_intelligence: "Inteligência artificial",
      auxiliaries_modals: "Auxiliares e modais",
      banking: "Banca",
      body_parts: "Partes do corpo",
      building_types: "Tipos de edifícios",
      cardinal_numbers: "Números cardinais",
      chores: "Tarefas domésticas",
      classroom_objects: "Objetos de sala de aula",
      commerce: "Comércio",
      common_things: "Objetos comuns",
      communication_tech: "Tecnologias de comunicação",
      community: "Comunidade",
      conditions: "Condições",
      conjunctions_connectors: "Conjunções e conectores",
      countries_regions: "Países e regiões",
      courtesy: "Cortesia",
      culture: "Cultura",
      cybersecurity: "Cibersegurança",
      daily_life: "Vida quotidiana",
      daily_routines: "Rotinas diárias",
      days_months_seasons: "Dias, meses e estações",
      demographics: "Demografia",
      devices_hardware: "Dispositivos e hardware",
      dimensions_weight: "Dimensões e peso",
      drinks: "Bebidas",
      entertainment_arts: "Entretenimento e arte",
      events: "Eventos",
      everyday_wear: "Vestuário diário",
      extended_family: "Família alargada",
      farm_animals: "Animais de quinta",
      finance: "Finanças",
      frequency_duration: "Frequência e duração",
      furniture: "Mobiliário",
      games_hobbies: "Jogos e passatempos",
      general: "Geral",
      geometric_shapes: "Formas geométricas",
      greetings: "Saudações",
      home_fixtures: "Instalações da casa",
      illness_symptoms: "Doenças e sintomas",
      immediate_family: "Família direta",
      insects: "Insetos",
      landscape_features: "Elementos da paisagem",
      learning_activities: "Atividades de aprendizagem",
      "legal-english": "Inglês jurídico",
      legal_system: "Sistema jurídico",
      meals: "Refeições",
      medical_care: "Cuidados médicos",
      mental_cognition: "Cognição mental",
      miscellaneous: "Diversos",
      nationalities_languages: "Nacionalidades e línguas",
      negative_feelings: "Sentimentos negativos",
      office_business: "Escritório e negócios",
      "official-documents": "Documentos oficiais",
      ordinal_numbers: "Números ordinais",
      payments: "Pagamentos",
      personal_items: "Objetos pessoais",
      personality_traits: "Traços de personalidade",
      physical_actions: "Ações físicas",
      physical_appearance: "Aparência física",
      physical_movement: "Movimento físico",
      places_destinations: "Locais e destinos",
      plants_trees: "Plantas e árvores",
      pollution: "Poluição",
      positive_feelings: "Sentimentos positivos",
      precipitation_sky: "Precipitação e céu",
      prepositions_spatial: "Preposições espaciais",
      professions_jobs: "Profissões e ofícios",
      pronouns: "Pronomes",
      quality_condition: "Qualidades e estados",
      relationships: "Relações",
      rooms_spaces: "Quartos e espaços",
      school_subjects: "Disciplinas escolares",
      seasons_atmosphere: "Estações e atmosfera",
      size_dimension: "Tamanho e dimensões",
      snacks_sweets: "Snacks e doces",
      social_expressions: "Expressões sociais",
      social_interaction: "Interação social",
      social_structures: "Estruturas sociais",
      sports: "Desporto",
      stores_shops: "Lojas e estabelecimentos",
      temperature_climate: "Temperatura e clima",
      time_periods: "Períodos de tempo",
      transactions_pricing: "Transações e preços",
      transit_booking: "Trânsito e reservas",
      transport: "Transporte",
      units_scales: "Unidades e escalas",
      vacation_lodging: "Férias e alojamento",
      vehicles_transportation: "Veículos e transporte",
      workplace_locations: "Locais de trabalho"
    },
    themes: {
      housing: "Habitação e Casa",
      family: "Família e Relações",
      food: "Alimentação e Bebidas",
      work: "Trabalho e Profissões",
      education: "Educação e Estudos",
      health: "Saúde e Corpo",
      travel: "Viagens e Transporte",
      shopping: "Compras e Lojas",
      money: "Dinheiro e Finanças",
      time: "Tempo e Calendário",
      weather: "Tempo e Clima",
      nature: "Natureza e Ambiente",
      technology: "Tecnologia e Media",
      communication: "Comunicação",
      sports: "Desporto e Lazer",
      arts: "Arte e Cultura",
      emotions: "Emoções e Sentimentos",
      descriptors: "Descrições e Adjetivos",
      actions: "Ações e Verbos",
      society: "Sociedade e Política",
      law: "Direito e Justiça",
      business: "Negócios e Comércio",
      science: "Ciência",
      city: "Cidade e Locais",
      objects: "Objetos do dia a dia",
      numbers: "Números e Medidas",
      activities: "Atividades",
      colors: "Cores",
      leisure: "Lazer",
      measurement: "Medidas",
      media: "Media",
      navigation: "Navegação",
      personality: "Personalidade",
      shapes: "Formas",
      transport: "Transporte",
      crime: "Crime e Justiça",
      philosophy: "Filosofia",
      grammar: "Gramática",
      administration: "Administração",
      animals: "Animais",
      body: "Corpo",
      clothing: "Vestuário",
      environment: "Ambiente",
      geography: "Geografia",
      general: "Vocabulário geral"
    }
  },
  de: {
    titleSuffix: "Wörterbuch",
    words: "Wörter",
    searchPlaceholder: "Wörter suchen...",
    language: "Sprache",
    primaryCategoryTitle: "🎯 Hauptkategorie: GER-Kompetenzstufe",
    primaryCategorySubtitle: "Wählen Sie eine Stufe, um den Wortschatz Ihrer Lernphase zu üben:",
    secondaryCategoryTitle: "📚 Sekundärkategorie: Lexikalische Themen & Unterthemen",
    secondaryCategorySubtitle: "Entdecken Sie den Wortschatz nach kommunikativen Themen und detaillierten Unterthemen:",
    browseAlphabetTitle: "🔤 Alphabetisch durchsuchen",
    browseTrackTitle: "Nach Kurs durchsuchen",
    myList: "Meine Liste",
    recentlyViewed: "Zuletzt angesehen",
    wordOfTheDay: "Wort des Tages",
    idiomOfTheDay: "Redewendung des Tages",
    brainstorm: "Brainstorming",
    brainstormSubtitle: "Eine zufällige Auswahl von Wörtern aus allen Stufen.",
    brainstormHint: "Wähle ein Wort, um es zu öffnen.",
    shuffle: "Mischen",
    fetchingDefinition: "Definition wird geladen...",
    backToHome: "← Zurück zur Wörterbuch-Startseite",
    searchResultsFor: "Suchergebnisse für",
    wordsStartingWith: "Wörter mit Anfangsbuchstabe",
    category: "Kategorie",
    level: "GER-Stufe",
    track: "Kurs",
    subThemesIn: "Unterthemen in",
    themesInLevel: "Themen in Stufe",
    allSubThemes: "Alle Unterthemen",
    allThemes: "Alle Themen",
    filterResults: "Ergebnisse filtern:",
    allLevels: "Alle GER-Stufen",
    allForms: "Alle Wortarten",
    noMatchingWords: "Keine passenden Wörter für diese Auswahl gefunden.",
    showMore: "Mehr anzeigen",
    subThemesCount: "Unterthemen",
    levelPrefix: "Stufe",
    subTheme: "Unterthema",
    theme: "Thema",
    domain: "Bereich",
    subThemes: {
      abstract_concepts: "Abstrakte Konzepte",
      adverbs: "Adverbien",
      appliances: "Haushaltsgeräte",
      asking_giving_directions: "Nach dem Weg fragen und Wege beschreiben",
      auxiliaries_modals: "Hilfs- und Modalverben",
      banking: "Bankwesen",
      body_parts: "Körperteile",
      building_types: "Gebäudetypen",
      cardinal_directions: "Himmelsrichtungen",
      cardinal_numbers: "Kardinalzahlen",
      chores: "Hausarbeit",
      classroom_objects: "Unterrichtsgegenstände",
      common_things: "Alltagsdinge",
      communication_tech: "Kommunikationstechnik",
      community: "Gemeinschaft",
      conjunctions_connectors: "Konjunktionen und Konnektoren",
      courtesy: "Höflichkeit",
      daily_life: "Alltagsleben",
      daily_routines: "Tagesablauf",
      days_months_seasons: "Tage, Monate und Jahreszeiten",
      devices_hardware: "Geräte und Hardware",
      dimensions_weight: "Maße und Gewicht",
      drinks: "Getränke",
      entertainment_arts: "Unterhaltung und Kunst",
      everyday_wear: "Alltagskleidung",
      extended_family: "Erweiterte Familie",
      farm_animals: "Nutztiere",
      finance: "Finanzen",
      fitness_hygiene: "Fitness und Hygiene",
      frequency_duration: "Häufigkeit und Dauer",
      furniture: "Möbel",
      games_hobbies: "Spiele und Hobbys",
      general: "Allgemein",
      greetings: "Begrüßungen",
      home_fixtures: "Hausinstallationen",
      illness_symptoms: "Krankheiten und Symptome",
      landscape_features: "Landschaftsformen",
      learning_activities: "Lernaktivitäten",
      legal_system: "Rechtssystem",
      meals: "Mahlzeiten",
      medical_care: "Medizinische Versorgung",
      mental_cognition: "Denken und Wahrnehmung",
      miscellaneous: "Verschiedenes",
      money_currency: "Geld und Währung",
      nationalities_languages: "Nationalitäten und Sprachen",
      negative_feelings: "Negative Gefühle",
      office_business: "Büro und Geschäft",
      ordinal_numbers: "Ordinalzahlen",
      payments: "Zahlungen",
      personal_items: "Persönliche Gegenstände",
      personality_traits: "Persönlichkeitsmerkmale",
      physical_actions: "Körperliche Handlungen",
      physical_appearance: "Körperliches Aussehen",
      physical_movement: "Körperliche Bewegung",
      places_destinations: "Orte und Reiseziele",
      plants_trees: "Pflanzen und Bäume",
      positive_feelings: "Positive Gefühle",
      precipitation_sky: "Niederschlag und Himmel",
      prepositions_spatial: "Räumliche Präpositionen",
      primary_colors: "Grundfarben",
      professions_jobs: "Berufe und Tätigkeiten",
      pronouns: "Pronomen",
      quality_condition: "Eigenschaften und Zustände",
      rooms_spaces: "Räume und Bereiche",
      school_subjects: "Schulfächer",
      snacks_sweets: "Snacks und Süßigkeiten",
      social_expressions: "Soziale Ausdrücke",
      social_interaction: "Soziale Interaktion",
      social_structures: "Soziale Strukturen",
      sports: "Sport",
      stores_shops: "Geschäfte und Läden",
      temperature_climate: "Temperatur und Klima",
      time_periods: "Zeiträume",
      transactions_pricing: "Transaktionen und Preise",
      transit_booking: "Transit und Buchung",
      transport: "Transport",
      units_scales: "Einheiten und Skalen",
      vacation_lodging: "Urlaub und Unterkunft",
      vehicles_transportation: "Fahrzeuge und Beförderung",
      workplace_locations: "Arbeitsorte"
    },
    themes: {
      housing: "Wohnen & Haus",
      family: "Familie & Beziehungen",
      food: "Essen & Trinken",
      work: "Arbeit & Berufe",
      education: "Bildung & Schule",
      health: "Gesundheit & Körper",
      travel: "Reisen & Verkehr",
      shopping: "Einkaufen & Geschäfte",
      money: "Geld & Finanzen",
      time: "Zeit & Kalender",
      weather: "Wetter & Klima",
      nature: "Natur & Umwelt",
      technology: "Technologie & Medien",
      communication: "Kommunikation",
      sports: "Sport & Freizeit",
      arts: "Kunst & Kultur",
      emotions: "Emotionen & Gefühle",
      descriptors: "Beschreibungen & Adjektive",
      actions: "Aktionen & Verben",
      society: "Gesellschaft & Politik",
      law: "Recht & Justiz",
      business: "Wirtschaft & Handel",
      science: "Wissenschaft",
      city: "Stadt & Orte",
      objects: "Alltagsgegenstände",
      numbers: "Zahlen & Maße",
      activities: "Aktivitäten",
      animals: "Tiere",
      body: "Körper",
      clothing: "Kleidung",
      colors: "Farben",
      environment: "Umwelt",
      geography: "Geografie",
      grammar: "Grammatik",
      leisure: "Freizeit",
      measurement: "Maße",
      media: "Medien",
      navigation: "Navigation",
      transport: "Transport",
      general: "Allgemeiner Wortschatz"
    }
  },
  it: {
    titleSuffix: "Dizionario",
    words: "parole",
    searchPlaceholder: "Cerca parole...",
    language: "Lingua",
    primaryCategoryTitle: "🎯 Categoria principale: Livello di competenza QCER",
    primaryCategorySubtitle: "Seleziona un livello per praticare il vocabolario adatto alla tua fase di apprendimento:",
    secondaryCategoryTitle: "📚 Categoria secondaria: Temi lessicali e Sottotemi",
    secondaryCategorySubtitle: "Esplora il vocabolario raggruppato per argomenti comunicativi e sottotemi dettagliati:",
    browseAlphabetTitle: "🔤 Sfoglia in ordine alfabetico",
    browseTrackTitle: "Sfoglia per corso",
    myList: "La mia lista",
    recentlyViewed: "Visti di recente",
    wordOfTheDay: "Parola del giorno",
    idiomOfTheDay: "Espressione del giorno",
    brainstorm: "Brainstorming",
    brainstormSubtitle: "Una manciata di parole casuali da tutti i livelli.",
    brainstormHint: "Scegli una parola per aprirla.",
    shuffle: "Mescola",
    fetchingDefinition: "Caricamento definizione...",
    backToHome: "← Torna alla pagina iniziale del dizionario",
    searchResultsFor: "Risultati della ricerca per",
    wordsStartingWith: "Parole che iniziano con",
    category: "Categoria",
    level: "Livello QCER",
    track: "Corso",
    subThemesIn: "Sottotemi in",
    themesInLevel: "Temi nel livello",
    allSubThemes: "Tutti i sottotemi",
    allThemes: "Tutti i temi",
    filterResults: "Filtra risultati:",
    allLevels: "Tutti i livelli",
    allForms: "Tutte le parti del discorso",
    noMatchingWords: "Nessuna parola trovata per questa selezione.",
    showMore: "Mostra altro",
    subThemesCount: "sottotemi",
    levelPrefix: "Livello",
    subTheme: "Sottotema",
    theme: "Tema",
    domain: "Ambito",
    subThemes: {
      abstract_concepts: "Concetti astratti",
      adverbs: "Avverbi",
      appliances: "Elettrodomestici",
      artificial_intelligence: "Intelligenza artificiale",
      asking_giving_directions: "Chiedere e dare indicazioni",
      auxiliaries_modals: "Ausiliari e modali",
      banking: "Banca",
      body_parts: "Parti del corpo",
      building_types: "Tipi di edifici",
      cardinal_numbers: "Numeri cardinali",
      chores: "Faccende domestiche",
      classroom_language: "Linguaggio di classe",
      common_things: "Oggetti comuni",
      communication_tech: "Tecnologie di comunicazione",
      conditions: "Condizioni",
      conjunctions_connectors: "Congiunzioni e connettivi",
      courtesy: "Cortesia",
      culture: "Cultura",
      cybersecurity: "Cybersicurezza",
      daily_life: "Vita quotidiana",
      daily_routines: "Routine quotidiane",
      days_months_seasons: "Giorni, mesi e stagioni",
      descriptors: "Descrittori",
      devices_hardware: "Dispositivi e hardware",
      dimensions_weight: "Dimensioni e peso",
      drinks: "Bevande",
      entertainment_arts: "Intrattenimento e arte",
      epistemology: "Epistemologia",
      ethics_morality: "Etica e moralità",
      events: "Eventi",
      everyday_wear: "Abbigliamento quotidiano",
      existentialism: "Esistenzialismo",
      extended_family: "Famiglia estesa",
      finance: "Finanza",
      fitness_hygiene: "Fitness e igiene",
      frequency_duration: "Frequenza e durata",
      furniture: "Mobili",
      games_hobbies: "Giochi e hobby",
      general: "Generale",
      geometric_shapes: "Forme geometriche",
      greetings: "Saluti",
      home_fixtures: "Impianti domestici",
      immediate_family: "Famiglia stretta",
      landscape_features: "Elementi del paesaggio",
      learning_activities: "Attività di apprendimento",
      "legal-contracts": "Contratti legali",
      legal_system: "Sistema giuridico",
      logic: "Logica",
      management: "Gestione",
      meals: "Pasti",
      medical_care: "Assistenza medica",
      mental_cognition: "Cognizione mentale",
      miscellaneous: "Varie",
      money_currency: "Denaro e valuta",
      nationalities_languages: "Nazionalità e lingue",
      negative_feelings: "Sentimenti negativi",
      offenses: "Reati",
      office_business: "Ufficio e affari",
      "official-documents": "Documenti ufficiali",
      ontology: "Ontologia",
      ordinal_numbers: "Numeri ordinali",
      payments: "Pagamenti",
      "personal-data-forms": "Dati personali e moduli",
      personal_items: "Oggetti personali",
      personality_traits: "Tratti della personalità",
      physical_actions: "Azioni fisiche",
      physical_appearance: "Aspetto fisico",
      physical_movement: "Movimento fisico",
      places_destinations: "Luoghi e destinazioni",
      plants_trees: "Piante e alberi",
      positive_feelings: "Sentimenti positivi",
      precipitation_sky: "Precipitazioni e cielo",
      prepositions_spatial: "Preposizioni spaziali",
      professions_jobs: "Professioni e mestieri",
      pronouns: "Pronomi",
      quality_condition: "Qualità e condizioni",
      relationships: "Relazioni",
      rooms_spaces: "Stanze e spazi",
      social_expressions: "Espressioni sociali",
      social_interaction: "Interazione sociale",
      sports: "Sport",
      stores_shops: "Negozi e botteghe",
      temperature_climate: "Temperatura e clima",
      time_periods: "Periodi di tempo",
      transactions_pricing: "Transazioni e prezzi",
      transit_booking: "Transito e prenotazioni",
      units_scales: "Unità e scale",
      vacation_lodging: "Vacanze e alloggio",
      vehicles_transportation: "Veicoli e trasporti",
      web_social_media: "Web e social media"
    },
    themes: {
      housing: "Casa e Abitazione",
      family: "Famiglia e Relazioni",
      food: "Cibo e Bevande",
      work: "Lavoro e Professioni",
      education: "Istruzione e Scuola",
      health: "Salute e Corpo",
      travel: "Viaggi e Trasporti",
      shopping: "Acquisti e Negozi",
      money: "Denaro e Finanza",
      time: "Tempo e Calendario",
      weather: "Tempo e Clima",
      nature: "Natura e Ambiente",
      technology: "Tecnologia e Media",
      communication: "Comunicazione",
      sports: "Sport e Tempo libero",
      arts: "Arte e Cultura",
      emotions: "Emozioni e Sentimenti",
      descriptors: "Descrizioni e Aggettivi",
      actions: "Azioni e Verbi",
      society: "Società e Politica",
      law: "Diritto e Giustizia",
      business: "Affari e Commercio",
      science: "Scienza",
      city: "Città e Luoghi",
      objects: "Oggetti quotidiani",
      numbers: "Numeri e Misure",
      activities: "Attività",
      administration: "Amministrazione",
      animals: "Animali",
      body: "Corpo",
      clothing: "Abbigliamento",
      colors: "Colori",
      crime: "Criminalità",
      environment: "Ambiente",
      geography: "Geografia",
      grammar: "Grammatica",
      internet: "Internet",
      leisure: "Tempo libero",
      measurement: "Misure",
      media: "Media",
      navigation: "Navigazione",
      personality: "Personalità",
      philosophy: "Filosofia",
      politics: "Politica",
      religion: "Religione",
      shapes: "Forme",
      transport: "Trasporti",
      general: "Vocabolario generale"
    }
  },


  hy: {
    titleSuffix: "Բառարան",
    words: "բառ",
    searchPlaceholder: "Որոնել բառեր...",
    language: "Լեզու",
    primaryCategoryTitle: "🎯 Հիմնական կատեգորիա՝ CEFR իմացության մակարդակ",
    primaryCategorySubtitle: "Ընտրեք մակարդակը՝ ձեր ուսումնական փուլին համապատասխան բառապաշար պրակտիկա անելու համար․",
    secondaryCategoryTitle: "📚 Երկրորդական կատեգորիա՝ Բառապաշարային թեմաներ և ենթաթեմաներ",
    secondaryCategorySubtitle: "Ուսումնասիրեք բառապաշարը՝ խմբավորված ըստ հաղորդակցական թեմաների և մանրամասն ենթաթեմաների․",
    browseAlphabetTitle: "🔤 Որոնել ըստ այբուբենի",
    browseTrackTitle: "Որոնել ըստ դասընթացի",
    myList: "Իմ ցուցակը",
    recentlyViewed: "Վերջերս դիտված",
    wordOfTheDay: "Օրվա բառը",
    idiomOfTheDay: "Օրվա արտահայտությունը",
    brainstorm: "Մտքերի փոթորիկ",
    brainstormSubtitle: "Պատահական բառեր բոլոր մակարդակներից։",
    brainstormHint: "Ընտրեք բառը՝ այն բացելու համար։",
    shuffle: "Խառնել",
    fetchingDefinition: "Բացատրության բեռնում...",
    backToHome: "← Վերադառնալ բառարանի գլխավոր էջ",
    searchResultsFor: "Որոնման արդյունքները՝",
    wordsStartingWith: "Տառով սկսվող բառեր՝",
    category: "Կատեգորիա",
    level: "CEFR մակարդակ",
    track: "Դասընթաց",
    subThemesIn: "Ենթաթեմաներ՝",
    themesInLevel: "Մակարդակի թեմաներ՝",
    allSubThemes: "Բոլոր ենթաթեմաները",
    allThemes: "Բոլոր թեմաները",
    filterResults: "Զտել արդյունքները․",
    allLevels: "Բոլոր մակարդակները",
    allForms: "Բոլոր խոսքի մասերը",
    noMatchingWords: "Այս ընտրությամբ համապատասխան բառեր չեն գտնվել․",
    showMore: "Ցույց տալ ավելին",
    subThemesCount: "ենթաթեմա",
    levelPrefix: "Մակարդակ",
    subTheme: "Ենթաթեմա",
    theme: "Թեմա",
    domain: "Ոլորտ",
    subThemes: {
      auxiliaries_modals: "Օժանդակ և եղանակավոր բայեր",
      building_types: "Շենքերի տեսակներ",
      cardinal_numbers: "Քանակական թվականներ",
      character: "Բնավորություն",
      conjunctions_connectors: "Շաղկապներ և կապեր",
      courtesy: "Քաղաքավարություն",
      daily_routines: "Ամենօրյա ռեժիմ",
      days_months_seasons: "Օրեր, ամիսներ և եղանակներ",
      frequency_duration: "Հաճախականություն և տևողություն",
      furniture: "Կահույք",
      general: "Ընդհանուր",
      home_fixtures: "Տան սարքավորումներ",
      immediate_family: "Մերձավոր ընտանիք",
      mental_cognition: "Մտավոր ճանաչողություն",
      miscellaneous: "Զանազան",
      nationalities_languages: "Ազգություններ և լեզուներ",
      negative_feelings: "Բացասական զգացմունքներ",
      office_business: "Գրասենյակ և բիզնես",
      ordinal_numbers: "Դասական թվականներ",
      positive_feelings: "Դրական զգացմունքներ",
      precipitation_sky: "Տեղումներ և երկինք",
      prepositions_spatial: "Տարածական կապեր",
      pronouns: "Դերանուններ",
      relationships: "Հարաբերություններ",
      rooms_spaces: "Սենյակներ և տարածքներ",
      seasons_atmosphere: "Եղանակներ և մթնոլորտ",
      social_expressions: "Սոցիալական արտահայտություններ",
      social_interaction: "Սոցիալական փոխազդեցություն"
    },
    transcription: "Արտասանություն",
    transliteration: "Տառադարձություն",
    themes: {
      housing: "Բնակարան և Տուն",
      family: "Ընտանիք և Ազգականներ",
      food: "Սնունդ և Ըմպելիքներ",
      work: "Աշխատանք և Մասնագիտություններ",
      education: "Կրթություն և Դպրոց",
      health: "Առողջություն և Մարմին",
      travel: "Ճանապարհորդություն և Տրանսպորտ",
      shopping: "Գնումներ և Խանութներ",
      money: "Փող և Ֆինանսներ",
      time: "Ժամանակ և Օրացույց",
      weather: "Եղանակ և Կլիմա",
      nature: "Բնություն և Շրջակա միջավայր",
      technology: "Տեխնոլոգիա և Մեդիա",
      communication: "Հաղորդակցություն",
      sports: "Սպորտ և Ժամանց",
      arts: "Արվեստ և Մշակույթ",
      emotions: "Զգացմունքներ և Հույզեր",
      descriptors: "Նկարագրություն և Ածականներ",
      actions: "Գործողություններ և Բայեր",
      society: "Հասարակություն և Քաղաքականություն",
      law: "Օրենք և Արդարադատություն",
      business: "Բիզնես և Առևտուր",
      science: "Գիտություն",
      politics: "Քաղաքականություն",
      environment: "Շրջակա միջավայր",
      crime: "Հանցագործություն",
      city: "Քաղաք և Վայրեր",
      objects: "Արտադրական և Կենցաղային իրեր",
      numbers: "Թվեր և Չափումներ",
      animals: "Կենդանիներ",
      clothing: "Հագուստ",
      geography: "Աշխարհագրություն",
      grammar: "Քերականություն",
      media: "Լրատվամիջոցներ",
      personality: "Անհատականություն",
      transport: "Տրանսպորտ",
      general: "Ընդհանուր բառապաշար"
    }
  },
  ka: {
    titleSuffix: "ლექსიკონი",
    words: "სიტყვა",
    wordSingular: "სიტყვა",
    subThemeSingular: "ქვეთემა",
    showingResults: "ნაჩვენებია {shown} / {total} {word}",
    searchDefinitionsLabel: "განმარტებებისა და დაკავშირებული სიტყვების ძიება",
    ecosystemTitle: "COSYlanguages ეკოსისტემა",
    ecosystemDesc: "გამოიკვლიეთ დაკავშირებული ხელსაწყოები, სასწავლო მოდულები და სახელმძღვანელოები COSY ეკოსისტემაში:",
    definitionUnavailable: "განმარტება მიუწვდომელია.",
    savedWords: "{count} შენახული სიტყვა",
    recentWords: "{count} სიტყვა",
    showFewerCategories: "ნაკლები კატეგორიის ჩვენება",
    showAllCategories: "ყველა {count} კატეგორიის ჩვენება",
    searchPlaceholder: "სიტყვების ძიება...",
    language: "ენა",
    variety: "ვარიანტი",
    switchLanguage: "ლექსიკონის ენის შეცვლა",
    chooseVariety: "აირჩიეთ რეგიონული ვარიანტი",
    searchWords: "სიტყვების ძიება",
    clearSearch: "ძიების გასუფთავება",
    searchSuggestions: "ძიების შემოთავაზებები",
    languageName: "ქართული",
    languageNames: {
      en: "ინგლისური",
      fr: "ფრანგული",
      it: "იტალიური",
      de: "გერმანული",
      ru: "რუსული",
      el: "ბერძნული",
      es: "ესპანური",
      pt: "პორტუგალიური",
      br: "ბრეტონული",
      cv: "ჩუვაშური",
      hy: "სომხური",
      ka: "ქართული",
      ba: "ბაშკირული",
      tt: "თათრული"
    },
    titleTemplate: "ქართული ენის ლექსიკონი",
    catalogue: "← კატალოგი",
    theme: "თემა",
    switchTheme: "თემის შეცვლა",
    exportList: "ჩემი სიის ექსპორტი (CSV)",
    addFavorite: "რჩეულებში დამატება",
    removeFavorite: "რჩეულებიდან წაშლა",
    loadingIndex: "იტვირთება {lang} ლექსიკონის ინდექსი...",
    emojiAttribution: "ემოჯიები შექმნილია <a href=\"https://openmoji.org\" target=\"_blank\" rel=\"noopener\">OpenMoji</a> — <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>.",
    primaryCategoryTitle: "🎯 ძირითადი კატეგორია: CEFR დონე",
    primaryCategorySubtitle: "აირჩიეთ დონე თქვენი სწავლის ეტაპისთვის განკუთვნილი ლექსიკის პრაქტიკისთვის:",
    secondaryCategoryTitle: "📚 მეორადი კატეგორია: ლექსიკური თემები და ქვეთემები",
    secondaryCategorySubtitle: "იხილეთ საკომუნიკაციო თემებისა და დეტალური ქვეთემების მიხედვით დაჯგუფებული ლექსიკა:",
    browseAlphabetTitle: "🔤 ანბანის მიხედვით ძიება",
    browseTrackTitle: "კურსების მიხედვით ძიება",
    myList: "ჩემი სიები",
    recentlyViewed: "ბოლოს ნანახი",
    wordOfTheDay: "დღის სიტყვა",
    idiomOfTheDay: "დღის იდიომა",
    brainstorm: "იდეების შტორმი",
    brainstormSubtitle: "შემთხვევითი სიტყვები ყველა დონიდან.",
    brainstormHint: "აირჩიეთ სიტყვა გასახსნელად.",
    shuffle: "არევა",
    fetchingDefinition: "განმარტების ჩატვირთვა...",
    backToHome: "← ლექსიკონის მთავარ გვერდზე დაბრუნება",
    searchResultsFor: "ძიების შედეგები:",
    wordsStartingWith: "სიტყვები ასოთი:",
    category: "კატეგორია",
    level: "CEFR დონე",
    track: "კურსი",
    subThemesIn: "ქვეთემები თემაში",
    themesInLevel: "დონის თემები",
    allSubThemes: "ყველა ქვეთემა",
    allThemes: "ყველა თემა",
    filterResults: "შედეგების ფილტრი:",
    allLevels: "ყველა დონე",
    allForms: "მეტყველების ყველა ნაწილი",
    noMatchingWords: "შესაბამისი სიტყვები ვერ მოიძებნა.",
    showMore: "მეტის ჩვენება",
    remaining: "დარჩენილი",
    subThemesCount: "ქვეთემა",
    levelPrefix: "დონე",
    subTheme: "ქვეთემა",
    domain: "სფერო",
    formsLabel: "ფორმები",
    viewDetails: "დეტალების ნახვა",
    hideDetails: "დეტალების დამალვა",
    fetchingDetails: "სრული განმარტებისა და მაგალითების ჩატვირთვა...",
    playAudio: "აუდიოს დაკვრა",
    listen: "მოსმენა",
    regionalUsage: "რეგიონული გამოყენება",
    regionalVariants: "რეგიონული ვარიანტები",
    current: "მიმდინარე",
    addToList: "ჩემს სიაში დამატება",
    preferredVariety: "სასურველი ვარიანტი",
    myFavorites: "ჩემი შენახული რჩეულები",
    recentlyViewedWords: "ბოლოს ნანახი სიტყვები",
    showingVarietyForms: "ნაჩვენებია {variety} ფორმები, სადაც შესაძლებელია.",
    searchDefinitionsSuffix: " (განმარტებები და დაკავშირებული სიტყვები)",
    synonyms: "სინონიმები",
    antonyms: "ანტონიმები",
    wordFamily: "სიტყვების ოჯახი",
    practiseInCosytools: "ივარჯიშეთ COSYtools-ში",
    cosytoolsFor: "COSYtools ენისთვის",
    entries: "ჩანაწერი",
    open: "გახსნა",
    transliteration: "ტრანსლიტერაცია",
    copyright: "საავტორო უფლებები (c) 2025-2026 COSY Languages. ყველა უფლება დაცულია.",
    formFilters: {
      ALL: "მეტყველების ყველა ნაწილი",
      noun: "არსებითი სახელი",
      verb: "ზმნა",
      adjective: "ზედსართავი სახელი",
      adverb: "ზმნიზედა",
      phrase: "ფრაზა",
      idiom: "იდიომა",
      pronoun: "ნაცვალსახელი",
      determiner: "განმსაზღვრელი",
      preposition: "წინდებული",
      conjunction: "კავშირი",
      interjection: "შორისდებული",
      number: "რიცხვი",
      proverb: "ანდაზა",
      suffix: "სუფიქსი",
      particle: "ნაწილაკი"
    },
    formFieldLabels: {
      feminine: "მდედრობითი",
      feminine_plural: "მდედრობითი მრავლობითი",
      masculine_plural: "მამრობითი მრავლობითი",
      neuter: "საშუალო",
      neuter_plural: "საშუალო მრავლობითი",
      plural: "მრავლობითი"
    },
    cosytoolsTypes: {
      conjugation: "ზმნის უღლება",
      'gender-case': "გენდერი და ბრუნება",
      prepositions: "წინდებულები",
      syntax: "სინტაქსი",
      speaking: "საუბრის პრაქტიკა"
    },
    toolStatuses: {
      stable: "სტაბილური",
      beta: "ბეტა",
      experimental: "ექსპერიმენტული",
      stub: "მონახაზი"
    },
    subThemes: {
      building_types: "შენობების ტიპები",
      cardinal_numbers: "რაოდენობითი რიცხვები",
      conjunctions_connectors: "კავშირები და დამაკავშირებელი სიტყვები",
      courtesy: "თავაზიანობა",
      daily_routines: "ყოველდღიური რუტინა",
      days_months_seasons: "დღეები, თვეები და სეზონები",
      devices_hardware: "მოწყობილობები და ტექნიკა",
      frequency_duration: "სიხშირე და ხანგრძლივობა",
      furniture: "ავეჯი",
      general: "ზოგადი",
      greetings: "მისალმებები",
      home_fixtures: "სახლის მოწყობილობები",
      immediate_family: "ახლო ოჯახი",
      mental_cognition: "გონებრივი შემეცნება",
      miscellaneous: "სხვადასხვა",
      nationalities_languages: "ეროვნებები და ენები",
      negative_feelings: "ნეგატიური გრძნობები",
      office_business: "ოფისი და ბიზნესი",
      ordinal_numbers: "რიგობითი რიცხვები",
      payments: "გადახდები",
      physical_actions: "ფიზიკური მოქმედებები",
      plants_trees: "მცენარეები და ხეები",
      positive_feelings: "პოზიტიური გრძნობები",
      precipitation_sky: "ნალექი და ცა",
      prepositions_spatial: "სივრცითი წინდებულები",
      pronouns: "ნაცვალსახელები",
      relationships: "ურთიერთობები",
      rooms_spaces: "ოთახები და სივრცეები",
      seasons_atmosphere: "სეზონები და ატმოსფერო",
      social_expressions: "სოციალური გამოთქმები",
      hobbies: "ჰობი",
      events: "ღონისძიებები",
      entertainment_arts: "გართობა და ხელოვნება",
      places_destinations: "ადგილები და მიმართულებები",
      units_scales: "ერთეულები და სკალები",
      dimensions_weight: "ზომები და წონა",
      cardinal_directions: "ძირითადი მიმართულებები",
      personal_items: "პირადი ნივთები",
      appliances: "საყოფაცხოვრებო ტექნიკა",
      personality_traits: "ხასიათის თვისებები",
      character: "ხასიათი",
      behavior: "ქცევა",
      geometric_shapes: "გეომეტრიული ფიგურები",
      stores_shops: "მაღაზიები",
      transactions_pricing: "გარიგებები და ფასები",
      demographics: "დემოგრაფია",
      community: "საზოგადოება",
      culture: "კულტურა",
      sports: "სპორტი",
      games_hobbies: "თამაშები და ჰობი",
      farm_animals: "ფერმის ცხოველები",
      body_parts: "სხეულის ნაწილები",
      everyday_wear: "ყოველდღიური ტანსაცმელი",
      learning_activities: "სასწავლო აქტივობები",
      academic_roles: "აკადემიური როლები",
      classroom_objects: "საკლასო ნივთები",
      extended_family: "გაფართოებული ოჯახი",
      medical_care: "სამედიცინო დახმარება",
      illness_symptoms: "ავადმყოფობის სიმპტომები",
      finance: "ფინანსები",
      cybersecurity: "კიბერუსაფრთხოება",
      time_periods: "დროის მონაკვეთები",
      transit_booking: "ტრანზიტი და ჯავშანი",
      professions_jobs: "პროფესიები და სამუშაოები",
      commerce: "კომერცია",
      offenses: "დანაშაულები",
      abstract_concepts: "აბსტრაქტული ცნებები",
      ethics_morality: "ეთიკა და ზნეობა",
      existentialism: "ეგზისტენციალიზმი",
      ontology: "ონტოლოგია",
      social_structures: "სოციალური სტრუქტურები",
      management: "მენეჯმენტი",
      biology: "ბიოლოგია",
      celebrations: "დღესასწაულები",
      accessories: "აქსესუარები",
      rooms: "ოთახები",
      banking: "საბანკო საქმე",
      landscape_features: "ლანდშაფტის ელემენტები",
      kitchen_items: "სამზარეულოს ნივთები",
      vehicles: "სატრანსპორტო საშუალებები",
      accommodation: "განთავსება",
      professions: "პროფესიები",
      workplace: "სამუშაო ადგილი",
      social_interaction: "სოციალური ურთიერთობა",
      size_dimension: "ზომა და განზომილება",
      vacation_lodging: "დასასვენებელი განთავსება",
      workplace_locations: "სამუშაო ადგილები",
      insects: "მწერები",
      descriptors: "აღწერითი ფერები",
      quality_condition: "ხარისხი და მდგომარეობა",
      drinks: "სასმელები",
      meals: "კერძები",
      snacks_sweets: "საჭმელები და ტკბილეული",
      adverbs: "ზმნიზედები",
      conditions: "მდგომარეობები",
      body_substances: "სხეულის სითხეები",
      temperature_climate: "ტემპერატურა და კლიმატი",
      daily_life: "ყოველდღიური ცხოვრება"
    },
    domains: {
      general: "ზოგადი",
      spoken: "სალაპარაკო",
      travel: "მოგზაურობა",
      professional: "პროფესიული"
    },
    forms: {
      noun: "არსებითი სახელი",
      verb: "ზმნა",
      adjective: "ზედსართავი სახელი",
      number: "რიცხვი",
      phrase: "ფრაზა",
      interjection: "შორისდებული",
      idiom: "იდიომა",
      adverb: "ზმნიზედა",
      suffix: "სუფიქსი",
      conjunction: "კავშირი",
      particle: "ნაწილაკი",
      pronoun: "ნაცვალსახელი"
    },
    themes: {
      housing: "საცხოვრებელი და სახლი",
      family: "ოჯახი და ურთიერთობები",
      food: "საკვები და სასმელი",
      work: "სამუშაო და პროფესიები",
      education: "განათლება და სკოლა",
      body: "სხეული",
      health: "ჯანმრთელობა და სხეული",
      travel: "მოგზაურობა და ტრანსპორტი",
      shopping: "ყიდვა და მაღაზიები",
      money: "ფული და ფინანსები",
      time: "დრო და კალენდარი",
      weather: "ამინდი და კლიმატი",
      nature: "ბუნება და გარემო",
      technology: "ტექნოლოგია და მედია",
      communication: "კომუნიკაცია",
      sports: "სპორტი და დასვენება",
      arts: "ხელოვნება და კულტურა",
      emotions: "ემოციები და გრძნობები",
      descriptors: "აღწერა და ზედსართავი სახელები",
      actions: "მოქმედებები და ზმნები",
      society: "საზოგადოება და პოლიტიკა",
      law: "სამართალი და კანონი",
      business: "ბიზნესი და კომერცია",
      science: "მეცნიერება",
      city: "ქალაქი და ადგილები",
      objects: "ყოველდღიური ნივთები",
      numbers: "რიცხვები და ზომები",
      general: "ზოგადი ლექსიკა",
      grammar: "გრამატიკა",
      animals: "ცხოველები",
      clothing: "ტანსაცმელი",
      geography: "გეოგრაფია",
      media: "მედია",
      transport: "ტრანსპორტი",
      activities: "საქმიანობები და ჰობი",
      colors: "ფერები",
      leisure: "დასვენება და გართობა",
      measurement: "ზომები და გაზომვა",
      navigation: "ნავიგაცია",
      personality: "პიროვნება და ხასიათი",
      shapes: "ფორმები და ფიგურები",
      crime: "დანაშაული და სამართალი",
      philosophy: "ფილოსოფია"
    }
  },
  br: {
    titleSuffix: "Geriadur",
    words: "ger",
    searchPlaceholder: "Klask gerioù...",
    language: "Yezh",
    primaryCategoryTitle: "🎯 Rann bennañ: Live ampartiz CECRL",
    primaryCategorySubtitle: "Pabait ul live evit pleustriñ war ar geriaoueg dereat evit ho pazenn deskiñ:",
    secondaryCategoryTitle: "📚 Rann eilrenk: Danvezioù geriaoueg & Is-danvezioù",
    secondaryCategorySubtitle: "Explorit ar geriaoueg renket hervez temoù kehentiñ hag is-temoù munut:",
    browseAlphabetTitle: "🔤 Furchal hervez an lizherenneg",
    browseTrackTitle: "Furchal hervez ar c hurs",
    myList: "Ma roll",
    recentlyViewed: "Gwelet nevez zo",
    wordOfTheDay: "Ger an deiz",
    idiomOfTheDay: "Tro-lavar an deiz",
    brainstorm: "Stern-brez",
    brainstormSubtitle: "Un dornad gerioù dre zegouezh eus an holl liveoù.",
    brainstormHint: "Dibabit ur ger evit e zigeriñ.",
    shuffle: "Meskañ",
    fetchingDefinition: "Kargañ an termenadur...",
    backToHome: "← Distreiñ da bajenn degemer ar geriadur",
    searchResultsFor: "Disoc h ar c hlask evit",
    wordsStartingWith: "Gerioù o kregiñ gant",
    category: "Rann",
    level: "Live CECRL",
    track: "Kurs",
    subThemesIn: "Is-danvezioù e",
    themesInLevel: "Danvezioù el live",
    allSubThemes: "An holl is-danvezioù",
    allThemes: "An holl dhanvezioù",
    filterResults: "Silañ an disoc hoù:",
    allLevels: "An holl liveoù",
    allForms: "An holl rannoù frazenn",
    noMatchingWords: "Kavet ebet ger a glot gant ar c hlask-mañ.",
    showMore: "Diskouez muioc h",
    subThemesCount: "is-danvez",
    levelPrefix: "Live",
    subTheme: "Is-tem",
    theme: "Tem",
    domain: "Domini",
    subThemes: {
      abstract_concepts: "Meizadoù difetis",
      cardinal_numbers: "Niveroù kardinal",
      common_things: "Traoù pemdez",
      community: "Kumuniezh",
      conjunctions_connectors: "Kevreñvarioù ha liammoù",
      daily_life: "Buhez pemdez",
      daily_routines: "Boazioù pemdez",
      days_months_seasons: "Deizioù, mizioù ha koulzoù-amzer",
      farm_animals: "Loened-feurm",
      furniture: "Arrebeuri",
      general: "Hollek",
      mental_cognition: "Spered hag anaoudegezh",
      nationalities_languages: "Broadelezhioù ha yezhoù",
      negative_feelings: "Santroù fall",
      office_business: "Burev ha kenwerzh",
      ordinal_numbers: "Niveroù urzhiañ",
      places_destinations: "Lec'hioù ha palioù",
      positive_feelings: "Santroù mat",
      prepositions_spatial: "Araogennoù lec'hel",
      professions_jobs: "Micherioù",
      pronouns: "Raganvioù",
      quality_condition: "Perzhioù ha stad",
      rooms_spaces: "Kambroù ha lec'hioù",
      social_expressions: "Lavarioù sokial",
      social_interaction: "Etregwezhañ sokial",
      stores_shops: "Stalioù",
      temperature_climate: "Gwrezverk ha hin"
    },
    themes: {
      housing: "Lojeiz & Ti",
      family: "Lec h-familh & Darempredoù",
      food: "Bouvroù & Evalnoù",
      work: "Lec h-labour & Micherioù",
      education: "Deskadurezh & Skol",
      health: "Yec hed & Corf",
      travel: "Beajoù & Treuzdougerezh",
      shopping: "Prenañ & Stalioù",
      money: "Arc hant & Postoù-arc hant",
      time: "Amzer & Kalendrier",
      weather: "Amzer & Hin",
      nature: "Naturez & Endro",
      technology: "Teknologiezh & Mediaoù",
      communication: "Kehentiñ",
      sports: "Sport & Dudi",
      arts: "Arzoù & Kulturelezh",
      emotions: "Santimantoù",
      descriptors: "Taolenoù & Anvioù-gwan",
      actions: "Oberoù & Verboù",
      society: "Kevredigezh & Politikerezh",
      law: "Gwir & Justis",
      business: "Komerz & Aferioù",
      science: "Skiant",
      city: "Kêr & Lec hioù",
      objects: "Traoù pemdeziek",
      numbers: "Niveroù & Muzulioù",
      animals: "Loened",
      clothing: "Dilhad",
      colors: "Livioù",
      geography: "Douaroniezh",
      grammar: "Yezhadur",
      media: "Mediaoù",
      general: "Geriaoueg hollek"
    }
  },


  el: {
    titleSuffix: "Λεξικό",
    words: "λέξεις",
    searchPlaceholder: "Αναζήτηση λέξεων...",
    language: "Γλώσσα",
    primaryCategoryTitle: "🎯 Κύρια κατηγορία: Επίπεδο γλωσσομάθειας CEFR",
    primaryCategorySubtitle: "Επιλέξτε ένα επίπεδο για να εξασκηθείτε στο λεξιλόγιο του σταδίου εκμάθησής σας:",
    secondaryCategoryTitle: "📚 Δευτερεύουσα κατηγορία: Λεξικά θέματα & Υποθέματα",
    secondaryCategorySubtitle: "Εξερευνήστε το λεξιλόγιο ομαδοποιημένο ανά επικοινωνιακά θέματα και λεπτομερή υποθέματα:",
    browseAlphabetTitle: "🔤 Περιήγηση ανά αλφάβητο",
    browseTrackTitle: "Περιήγηση ανά ενότητα",
    myList: "Η λίστα μου",
    recentlyViewed: "Πρόσφατα προβεβλημένα",
    wordOfTheDay: "Λέξη της ημέρας",
    idiomOfTheDay: "Ιδιωματισμός της ημέρας",
    brainstorm: "Ιδεοθύελλα",
    brainstormSubtitle: "Μια τυχαία χούφτα λέξεων από όλα τα επίπεδα.",
    brainstormHint: "Επιλέξτε μια λέξη για να την ανοίξετε.",
    shuffle: "Ανακάτεμα",
    fetchingDefinition: "Φόρτωση ορισμού...",
    backToHome: "← Επιστροφή στην αρχική λεξικού",
    searchResultsFor: "Αποτελέσματα αναζήτησης για",
    wordsStartingWith: "Λέξεις που αρχίζουν από",
    category: "Κατηγορία",
    level: "Επίπεδο CEFR",
    track: "Ενότητα",
    subThemesIn: "Υποθέματα στο",
    themesInLevel: "Θέματα στο επίπεδο",
    allSubThemes: "Όλα τα υποθέματα",
    allThemes: "Όλα τα θέματα",
    filterResults: "Φιλτράρισμα αποτελεσμάτων:",
    allLevels: "Όλα τα επίπεδα",
    allForms: "Όλα τα μέρη του λόγου",
    noMatchingWords: "Δεν βρέθηκαν λέξεις για αυτή την επιλογή.",
    showMore: "Εμφάνιση περισσότερων",
    subThemesCount: "υποθέματα",
    levelPrefix: "Επίπεδο",
    subTheme: "Υποθέμα",
    theme: "Θέμα",
    domain: "Τομέας",
    subThemes: {
      abstract_concepts: "Αφηρημένες έννοιες",
      adverbs: "Επιρρήματα",
      appliances: "Οικιακές συσκευές",
      artificial_intelligence: "Τεχνητή νοημοσύνη",
      asking_giving_directions: "Ερώτηση και καθοδήγηση δρόμου",
      auxiliaries_modals: "Βοηθητικά και τροπικά ρήματα",
      banking: "Τραπεζικές υπηρεσίες",
      body_parts: "Μέρη του σώματος",
      building_types: "Τύποι κτιρίων",
      cardinal_directions: "Προσανατολισμοί",
      cardinal_numbers: "Απόλυτοι αριθμοί",
      chores: "Οικιακές εργασίες",
      classroom_language: "Γλώσσα της τάξης",
      classroom_objects: "Αντικείμενα τάξης",
      commerce: "Εμπόριο",
      common_things: "Καθημερινά αντικείμενα",
      communication_tech: "Τεχνολογία επικοινωνίας",
      community: "Κοινότητα",
      conditions: "Συνθήκες",
      conjunctions_connectors: "Σύνδεσμοι και συνδετικά",
      court_procedures: "Δικαστικές διαδικασίες",
      courtesy: "Ευγένεια",
      culture: "Πολιτισμός",
      cybersecurity: "Κυβερνοασφάλεια",
      daily_life: "Καθημερινή ζωή",
      daily_routines: "Καθημερινές συνήθειες",
      days_months_seasons: "Ημέρες, μήνες και εποχές",
      demographics: "Δημογραφικά στοιχεία",
      devices_hardware: "Συσκευές και υλικό",
      dimensions_weight: "Διαστάσεις και βάρος",
      drinks: "Ποτά",
      entertainment_arts: "Ψυχαγωγία και τέχνη",
      epistemology: "Επιστημολογία",
      ethics_morality: "Ηθική και ηθικότητα",
      events: "Γεγονότα",
      everyday_wear: "Καθημερινά ρούχα",
      existentialism: "Υπαρξισμός",
      extended_family: "Ευρύτερη οικογένεια",
      farm_animals: "Ζώα φάρμας",
      finance: "Χρηματοοικονομικά",
      fitness_hygiene: "Φυσική κατάσταση και υγιεινή",
      frequency_duration: "Συχνότητα και διάρκεια",
      furniture: "Έπιπλα",
      games_hobbies: "Παιχνίδια και χόμπι",
      general: "Γενικά",
      geometric_shapes: "Γεωμετρικά σχήματα",
      government: "Κυβέρνηση",
      greetings: "Χαιρετισμοί",
      hobbies: "Χόμπι",
      home_fixtures: "Οικιακές εγκαταστάσεις",
      illness_symptoms: "Ασθένειες και συμπτώματα",
      immediate_family: "Στενή οικογένεια",
      insects: "Έντομα",
      landscape_features: "Χαρακτηριστικά τοπίου",
      learning_activities: "Μαθησιακές δραστηριότητες",
      legal_system: "Νομικό σύστημα",
      logic: "Λογική",
      meals: "Γεύματα",
      medical_care: "Ιατρική περίθαλψη",
      mental_cognition: "Νοητική γνώση",
      miscellaneous: "Διάφορα",
      money_currency: "Χρήματα και νόμισμα",
      nationalities_languages: "Εθνικότητες και γλώσσες",
      negative_feelings: "Αρνητικά συναισθήματα",
      offenses: "Αδικήματα",
      office_business: "Γραφείο και επιχειρήσεις",
      ontology: "Οντολογία",
      ordinal_numbers: "Τακτικοί αριθμοί",
      payments: "Πληρωμές",
      personal_items: "Προσωπικά αντικείμενα",
      personality_traits: "Χαρακτηριστικά προσωπικότητας",
      physical_actions: "Σωματικές ενέργειες",
      physical_appearance: "Σωματική εμφάνιση",
      physical_movement: "Σωματική κίνηση",
      places_destinations: "Μέρη και προορισμοί",
      plants_trees: "Φυτά και δέντρα",
      pollution: "Ρύπανση",
      positive_feelings: "Θετικά συναισθήματα",
      precipitation_sky: "Κατακρημνίσεις και ουρανός",
      prepositions_spatial: "Τοπικές προθέσεις",
      professions_jobs: "Επαγγέλματα και εργασίες",
      pronouns: "Αντωνυμίες",
      quality_condition: "Ποιότητες και καταστάσεις",
      relationships: "Σχέσεις",
      rooms_spaces: "Δωμάτια και χώροι",
      school_subjects: "Σχολικά μαθήματα",
      size_dimension: "Μέγεθος και διαστάσεις",
      snacks_sweets: "Σνακ και γλυκά",
      social_expressions: "Κοινωνικές εκφράσεις",
      social_interaction: "Κοινωνική αλληλεπίδραση",
      social_structures: "Κοινωνικές δομές",
      sports: "Αθλήματα",
      stores_shops: "Καταστήματα",
      temperature_climate: "Θερμοκρασία και κλίμα",
      time_periods: "Χρονικές περίοδοι",
      transactions_pricing: "Συναλλαγές και τιμές",
      transit_booking: "Διέλευση και κρατήσεις",
      transport: "Μεταφορές",
      units_scales: "Μονάδες και κλίμακες",
      vacation_lodging: "Διακοπές και διαμονή",
      vehicles_transportation: "Οχήματα και μεταφορές"
    },
    themes: {
      housing: "Σπίτι & Κατοικία",
      family: "Οικογένεια & Σχέσεις",
      food: "Φαγητό & Ποτά",
      work: "Εργασία & Επαγγέλματα",
      education: "Εκπαίδευση & Σχολείο",
      health: "Υγεία & Σώμα",
      travel: "Ταξίδια & Μεταφορές",
      shopping: "Αγορές & Καταστήματα",
      money: "Χρήματα & Οικονομικά",
      time: "Χρόνος & Ημερολόγιο",
      weather: "Καιρός & Κλίμα",
      nature: "Φύση & Περιβάλλον",
      technology: "Τεχνολογία & Μέσα",
      communication: "Επικοινωνία",
      sports: "Αθλητισμός & Ψυχαγωγία",
      arts: "Τέχνη & Πολιτισμός",
      emotions: "Συναισθήματα",
      descriptors: "Περιγραφές & Επίθετα",
      actions: "Ενέργειες & Ρήματα",
      society: "Κοινωνία & Πολιτική",
      law: "Δίκαιο & Δικαιοσύνη",
      business: "Επιχειρήσεις & Εμπόριο",
      science: "Επιστήμη",
      city: "Πόλη & Τοποθεσίες",
      objects: "Καθημερινά αντικείμενα",
      numbers: "Αριθμοί & Μέτρα",
      activities: "Δραστηριότητες",
      animals: "Ζώα",
      body: "Σώμα",
      clothing: "Ρούχα",
      colors: "Χρώματα",
      crime: "Έγκλημα",
      environment: "Περιβάλλον",
      geography: "Γεωγραφία",
      grammar: "Γραμματική",
      leisure: "Ελεύθερος χρόνος",
      measurement: "Μετρήσεις",
      media: "Μέσα ενημέρωσης",
      navigation: "Πλοήγηση",
      personality: "Προσωπικότητα",
      philosophy: "Φιλοσοφία",
      politics: "Πολιτική",
      religion: "Θρησκεία",
      shapes: "Σχήματα",
      transport: "Μεταφορές",
      general: "Γενικό λεξιλόγιο"
    }
  },
  ba: {
    titleSuffix: "Hүҙлек",
    words: "һүҙ",
    searchPlaceholder: "Һүҙҙәрҙе эҙләү...",
    language: "Тел",
    primaryCategoryTitle: "🎯 Төп категория: CEFR белем дәрәжәһе",
    primaryCategorySubtitle: "Уҡыу дәрәжәгеҙгә туры килгән һүҙҙәрҙе һайлап өйрәнегеҙ:",
    secondaryCategoryTitle: "📚 Икенселек категория: Лексик темалар һәм ярҙамсы темалар",
    secondaryCategorySubtitle: "Темалар һәм җентекле ярҙамсы темалар буйынса төркөмләнгән һүҙҙәр:",
    browseAlphabetTitle: "🔤 Алфавит буйынса ҡарау",
    browseTrackTitle: "Курстар буйынса ҡарау",
    myList: "Минең исемлек",
    recentlyViewed: "Һуңғы ҡаралғандар",
    wordOfTheDay: "Көн һүҙе",
    idiomOfTheDay: "Көн идиомаһы",
    brainstorm: "Фекер һөжүме",
    brainstormSubtitle: "Бөтә кимәлдәрҙән осраҡлы һүҙҙәр.",
    brainstormHint: "Һүҙҙе асыу өсөн һайлағыҙ.",
    shuffle: "Ҡатнаштырыу",
    fetchingDefinition: "Аңлатма йөкләнә...",
    backToHome: "← Һүҙлектең баш биренә ҡайтыу",
    searchResultsFor: "Эҙләү нәтижәләре:",
    wordsStartingWith: "Бу хәрефкә башланған һүҙҙәр:",
    category: "Категория",
    level: "CEFR дәрәжәһе",
    track: "Курс",
    subThemesIn: "Ярҙамсы темалар:",
    themesInLevel: "Дәрәжә темалары:",
    allSubThemes: "БАРЛЫҠ ярҙамсы темалар",
    allThemes: "БАРЛЫҠ темалар",
    filterResults: "Нәтижәләрҙе һөҙөү:",
    allLevels: "БАРЛЫҠ дәрәжәләр",
    allForms: "БАРЛЫҠ һүҙ төркөмдәре",
    noMatchingWords: "Бу һайлау буйынса бер ниндәй һүҙ ҙә табылманы.",
    showMore: "Күберәк күрһәтеү",
    subThemesCount: "ярҙамсы тема",
    levelPrefix: "Дәрәжә",
    subTheme: "Ярты тема",
    theme: "Тема",
    domain: "Өлкә",
    themes: {
      housing: "Торлаҡ һәм өй",
      family: "Ғаилә һәм ҙур туғандар",
      food: "Ашамлыҡтар һәм эсемлектәр",
      work: "Эш һәм һөнәрҙәр",
      education: "Мәғариф һәм уҡыу",
      health: "Һаулыҡ һәм тән",
      travel: "Sәйәхәт һәм транспорт",
      shopping: "Һатып алыуҙар",
      money: "Аҡса һәм финанс",
      time: "Вакыт һәм календарь",
      weather: "Һауа торошо",
      nature: "Тәбиғәт",
      technology: "Технологиялар",
      communication: "Аралашыу",
      sports: "Спорт",
      arts: "Сәнғәт һәм мәҙәниәт",
      emotions: "Хис-тойғолар",
      descriptors: "Сифаттар",
      actions: "Хәрәкәттәр һәм ҡылғандар",
      society: "Йәмғиәт",
      law: "Закон һәм хоҡуҡ",
      business: "Бизнес",
      science: "Фән",
      city: "Ҡала һәм урындар",
      objects: "Нәмәләр",
      numbers: "Һандар",
      general: "Уртаҡ һүҙҙәр"
    }
  },
  cv: {
    titleSuffix: "Сăмахсар",
    words: "сăмах",
    searchPlaceholder: "Сăмахсене шырав...",
    language: "Чĕлхе",
    primaryCategoryTitle: "🎯 Тĕп категори: CEFR пĕлӳ шайĕ",
    primaryCategorySubtitle: "Вĕренӳ шайне тивĕçлĕ сăмахсене суйласа вĕренĕр:",
    secondaryCategoryTitle: "📚 Иккĕмĕш категори: Лексика темисемпе кĕçĕн темисем",
    secondaryCategorySubtitle: "Калаçу темисемпе уйрăм кĕçĕн темасемпе ушкăнланă сăмахсем:",
    browseAlphabetTitle: "🔤 Алфавитпа пăхасси",
    browseTrackTitle: "Курссемпе пăхасси",
    myList: "Ман ят-йыш",
    recentlyViewed: "Ողջу пăхнисем",
    wordOfTheDay: "Кун сăмахĕ",
    idiomOfTheDay: "Кун идиоми",
    brainstorm: "Шухăшсен çаврашки",
    brainstormSubtitle: "Тĕрлĕ шайри случайлă сăмахсем.",
    brainstormHint: "Сăмаха уçма суйлăр.",
    shuffle: "Хутăштар",
    fetchingDefinition: "Ăнлантарăва тиевĕ...",
    backToHome: "← Сăмахсарăн тĕп страницене таврăнасси",
    searchResultsFor: "Шырав результатсем:",
    wordsStartingWith: "Çак саспаллипе пуçланакан сăмахсем:",
    category: "Категори",
    level: "CEFR шайĕ",
    track: "Курс",
    subThemesIn: "Кĕçĕн темасем:",
    themesInLevel: "Шай темисем:",
    allSubThemes: "ПĔТĔМ кĕçĕн темасем",
    allThemes: "ПĔТĔМ темасем",
    filterResults: "Результатсене сăрасси:",
    allLevels: "ПĔТĔМ шайсем",
    allForms: "ПĔТĔМ сăмах пайĕсем",
    noMatchingWords: "Çак суйлавпа пĕр сăмах та тупăнмарĕ.",
    showMore: "Нумайрах кăтартасси",
    subThemesCount: "кĕçĕн тема",
    levelPrefix: "Шай",
    subTheme: "Подтема",
    theme: "Тема",
    domain: "Сфера",
    themes: {
      housing: "Çึрт-çĕр тата кил",
      family: "Çемье тата тăвансем",
      food: "Çисен-ĕçесси",
      work: "Ĕç тата профессисем",
      education: "Вĕренӳ тата шкул",
      health: "Сыллăх тата кĕлетке",
      travel: "Çулçӳрев тата транспорт",
      shopping: "Тултарса илнисем",
      money: "Укçα тата финанс",
      time: "Вăхăт тата календарь",
      weather: "Çанталăк",
      nature: "Çутçантăлăк",
      technology: "Технологисем",
      communication: "Калаçу",
      sports: "Спорт",
      arts: "Укçα тата культура",
      emotions: "Duilăх тата туйăмсем",
      descriptors: "Пахалавсем",
      actions: "Ĕç-хĕл тата глаголсем",
      society: "Pынсем тата общество",
      law: "Закон тата право",
      business: "Бизнес",
      science: "Ăслăлăх",
      city: "Хула тата вырăнсем",
      objects: "Япаласем",
      numbers: "Хисепсем",
      general: "Пĕтĕмĕшле сăмахсем"
    }
  },

  tt: {
    titleSuffix: "Сүзлек",
    words: "сүз",
    searchPlaceholder: "Сүзләрне эзләү...",
    language: "Тел",
    primaryCategoryTitle: "🎯 Төп категория: CEFR белем дәрәҗәсе",
    primaryCategorySubtitle: "Бүгенге белем дәрәҗәгезгә туры килгән сүзләрне сайлап өйрәнегез:",
    secondaryCategoryTitle: "📚 Икенчел категория: Лексик темалар һәм ярдәмче темалар",
    secondaryCategorySubtitle: "Сөйләм темалары һәм җентекле ярдәмче темалар буенча төркемләнгән сүзләр:",
    browseAlphabetTitle: "🔤 Алфавит буенча карау",
    browseTrackTitle: "Курслар буенча карау",
    myList: "Минем исемлек",
    recentlyViewed: "Соңгы каралганнар",
    wordOfTheDay: "Көн сүзе",
    idiomOfTheDay: "Көн идиомасы",
    brainstorm: "Фикер һөҗүме",
    brainstormSubtitle: "Барлык дәрәҗәләрдән очраклы сүзләр.",
    brainstormHint: "Сүзне ачу өчен сайлагыз.",
    shuffle: "Кушарга",
    fetchingDefinition: "Аныклама йөкләнә...",
    backToHome: "← Сүзлекнең баш биренә кайту",
    searchResultsFor: "Эзләү нәтиҗәләре:",
    wordsStartingWith: "Бу хәрефкә башланган сүзләр:",
    category: "Категория",
    level: "CEFR дәрәҗәсе",
    track: "Курс",
    subThemesIn: "Ярдәмче темалар:",
    themesInLevel: "Дәрәҗә темалары:",
    allSubThemes: "БАРЛЫК ярдәмче темалар",
    allThemes: "БАРЛЫК темалар",
    filterResults: "Нәтиҗәләрне сүзү:",
    allLevels: "БАРЛЫК дәрәҗәләр",
    allForms: "БАРЛЫК сүз төркемнәре",
    noMatchingWords: "Бу сайлау буенча бернинди сүз дә табылмады.",
    showMore: "Күбрәк күрсәтү",
    subThemesCount: "ярдәмче тема",
    levelPrefix: "Дәрәҗә",
    subTheme: "Ярты тема",
    theme: "Тема",
    domain: "Өлкә",
    themes: {
      housing: "Торак һәм өй",
      family: "Гаилә һәм туганнар",
      food: "Ит-сүт һәм ашамлыклар",
      work: "Эш һәм һөнәрләр",
      education: "Мәгариф һәм уку",
      health: "Сәламәтлек",
      travel: "Сәяхәт",
      shopping: "Сатып алулар",
      money: "Акча һәм финанс",
      time: "Вакыт һәм календарь",
      weather: "Һава торышы",
      nature: "Табигать",
      technology: "Технологияләр",
      communication: "Сөйләшү һәм аралашу",
      sports: "Спорт",
      arts: "Сәнгать һәм мәдәният",
      emotions: "Хисләр һәм тойгылар",
      descriptors: "Сыйфатлар",
      actions: "Хәрәкәтләр һәм фигыльләр",
      society: "Cәмгыять",
      law: "Cайлау һәм закон",
      business: "Бизнес",
      science: "Фән",
      city: "Шәһәр һәм урыннар",
      objects: "Нәрcәләр",
      numbers: "Саннар",
      general: "Гомуми сүзләр"
    }
  }
};

// Relations come from the entry itself. vocabulary/ is the source of truth, so the
// page fetches no lexicon: the published shared/data/vocabulary-relations.json is
// compiled from these same entries for sibling projects that have no entries.
const RELATION_PLACEHOLDERS = new Set(["no_antonym", "no_synonym", "no_antonyms", "no_synonyms"]);

function entryRelations(list) {
  if (!Array.isArray(list)) return [];
  const kept = [];
  for (const item of list) {
    if (typeof item !== "string") continue;
    const value = item.trim();
    if (!value || RELATION_PLACEHOLDERS.has(value.toLowerCase())) continue;
    kept.push(value);
  }
  return kept;
}

function getI18n(lang) {
  return TAXONOMY_LOCALIZATIONS[lang] || TAXONOMY_LOCALIZATIONS["en"];
}

function formatSlugLabelLocalized(str, lang, kind) {
  if (!str) return "";
  const i18n = getI18n(lang);
  const maps = {
    theme: i18n.themes,
    subTheme: i18n.subThemes,
    domain: i18n.domains,
    form: i18n.forms
  };
  const map = maps[kind];
  if (map && map[str]) return map[str];
  for (const candidate of [i18n.themes, i18n.subThemes, i18n.domains, i18n.forms]) {
    if (candidate && candidate[str]) return candidate[str];
  }
  return str
    .replace(/_/g, " ")
    .replace(/-/g, " ")
    .replace(/(^|\s)(\p{L})/gu, (_, sep, c) => sep + c.toUpperCase());
}

function pluralLabel(count, singular, plural) {
  return count > 1 ? plural : singular;
}

function localizedSlug(map, str) {
  if (!str) return "";
  if (map && map[str]) return map[str];
  if (str.includes(" ") || str !== str.toLowerCase()) return str;
  return formatSlugLabel(str);
}

function formatThemeLabel(str, lang) {
  return localizedSlug(getI18n(lang).themes, str);
}

function formatSubThemeLabel(str, lang) {
  return localizedSlug(getI18n(lang).subThemes, str);
}

function formatDomainLabel(str, lang) {
  return localizedSlug(getI18n(lang).domains, str);
}

function formatFormLabel(str, lang) {
  return localizedSlug(getI18n(lang).forms, str);
}

function formatUnitTypeLabel(str, lang) {
  return localizedSlug(getI18n(lang).unitTypes, str);
}

const GRAMMAR_LABELS = {
  en: {
    grammar: 'Grammar', article: 'Article', gender: 'Gender', plural: 'Plural',
    countability: 'Countability', transitivity: 'Transitivity', valency: 'Valency',
    auxiliary: 'Auxiliary', separable: 'Separable', case: 'Case',
    comparative: 'Comparative', superlative: 'Superlative',
    presentForms: 'Present forms', participle: 'Participle', yes: 'Yes', no: 'No',
    genders: { masculine: 'Masculine', feminine: 'Feminine', neuter: 'Neuter', common: 'Common', plural: 'Plural' },
    countabilities: { countable: 'Countable', uncountable: 'Uncountable', pluralia_tantum: 'Pluralia tantum', invariable: 'Invariable', false_plural: 'False plural' },
    transitivities: { intransitive: 'Intransitive', transitive: 'Transitive', ditransitive: 'Ditransitive', ambitransitive: 'Ambitransitive', impersonal: 'Impersonal', copular: 'Copular', complex_transitive: 'Complex transitive', prepositional: 'Prepositional' }
  },
  de: {
    grammar: 'Grammatik', article: 'Artikel', gender: 'Genus', plural: 'Plural',
    countability: 'Zählbarkeit', transitivity: 'Transitivität', valency: 'Valenz',
    auxiliary: 'Hilfsverb', separable: 'Trennbar', case: 'Kasus',
    comparative: 'Komparativ', superlative: 'Superlativ',
    presentForms: 'Präsensformen', participle: 'Partizip', yes: 'Ja', no: 'Nein',
    genders: { masculine: 'Maskulinum', feminine: 'Femininum', neuter: 'Neutrum', common: 'Utrum', plural: 'Plural' },
    countabilities: { countable: 'zählbar', uncountable: 'nicht zählbar', pluralia_tantum: 'Pluraletantum', invariable: 'unveränderlich', false_plural: 'falscher Plural' },
    transitivities: { intransitive: 'intransitiv', transitive: 'transitiv', ditransitive: 'ditransitiv', ambitransitive: 'ambitransitiv', impersonal: 'unpersönlich', copular: 'kopulativ', complex_transitive: 'komplex transitiv', prepositional: 'präpositional' }
  },
  fr: {
    grammar: 'Grammaire', article: 'Article', gender: 'Genre', plural: 'Pluriel',
    countability: 'Comptabilité', transitivity: 'Transitivité', valency: 'Valence',
    auxiliary: 'Auxiliaire', separable: 'Séparable', case: 'Cas',
    comparative: 'Comparatif', superlative: 'Superlatif',
    presentForms: 'Formes du présent', participle: 'Participe', yes: 'Oui', no: 'Non',
    genders: { masculine: 'Masculin', feminine: 'Féminin', neuter: 'Neutre', common: 'Commun', plural: 'Pluriel' },
    countabilities: { countable: 'Dénombrable', uncountable: 'Indénombrable', pluralia_tantum: 'Pluralia tantum', invariable: 'Invariable', false_plural: 'Faux pluriel' },
    transitivities: { intransitive: 'Intransitif', transitive: 'Transitif', ditransitive: 'Ditransitif', ambitransitive: 'Ambitransitif', impersonal: 'Impersonnel', copular: 'Copulatif', complex_transitive: 'Transitif complexe', prepositional: 'Prépositionnel' }
  },
  es: {
    grammar: 'Gramática', article: 'Artículo', gender: 'Género', plural: 'Plural',
    countability: 'Contabilidad', transitivity: 'Transitividad', valency: 'Valencia',
    auxiliary: 'Auxiliar', separable: 'Separable', case: 'Caso',
    comparative: 'Comparativo', superlative: 'Superlativo',
    presentForms: 'Formas del presente', participle: 'Participio', yes: 'Sí', no: 'No',
    genders: { masculine: 'Masculino', feminine: 'Femenino', neuter: 'Neutro', common: 'Común', plural: 'Plural' },
    countabilities: { countable: 'Contable', uncountable: 'Incontable', pluralia_tantum: 'Pluralia tantum', invariable: 'Invariable', false_plural: 'Falso plural' },
    transitivities: { intransitive: 'Intransitivo', transitive: 'Transitivo', ditransitive: 'Ditransitivo', ambitransitive: 'Ambitransitivo', impersonal: 'Impersonal', copular: 'Copulativo', complex_transitive: 'Transitivo complejo', prepositional: 'Preposicional' }
  },
  it: {
    grammar: 'Grammatica', article: 'Articolo', gender: 'Genere', plural: 'Plurale',
    countability: 'Numerabilità', transitivity: 'Transitività', valency: 'Valenza',
    auxiliary: 'Ausiliare', separable: 'Separabile', case: 'Caso',
    comparative: 'Comparativo', superlative: 'Superlativo',
    presentForms: 'Forme del presente', participle: 'Participio', yes: 'Sì', no: 'No',
    genders: { masculine: 'Maschile', feminine: 'Femminile', neuter: 'Neutro', common: 'Comune', plural: 'Plurale' },
    countabilities: { countable: 'Numerabile', uncountable: 'Non numerabile', pluralia_tantum: 'Pluralia tantum', invariable: 'Invariabile', false_plural: 'Falso plurale' },
    transitivities: { intransitive: 'Intransitivo', transitive: 'Transitivo', ditransitive: 'Ditransitivo', ambitransitive: 'Ambitransitivo', impersonal: 'Impersonale', copular: 'Copulativo', complex_transitive: 'Transitivo complesso', prepositional: 'Preposizionale' }
  },
  pt: {
    grammar: 'Gramática', article: 'Artigo', gender: 'Género', plural: 'Plural',
    countability: 'Contabilidade', transitivity: 'Transitividade', valency: 'Valência',
    auxiliary: 'Auxiliar', separable: 'Separável', case: 'Caso',
    comparative: 'Comparativo', superlative: 'Superlativo',
    presentForms: 'Formas do presente', participle: 'Particípio', yes: 'Sim', no: 'Não',
    genders: { masculine: 'Masculino', feminine: 'Feminino', neuter: 'Neutro', common: 'Comum', plural: 'Plural' },
    countabilities: { countable: 'Contável', uncountable: 'Incontável', pluralia_tantum: 'Pluralia tantum', invariable: 'Invariável', false_plural: 'Falso plural' },
    transitivities: { intransitive: 'Intransitivo', transitive: 'Transitivo', ditransitive: 'Ditransitivo', ambitransitive: 'Ambitransitivo', impersonal: 'Impessoal', copular: 'Copulativo', complex_transitive: 'Transitivo complexo', prepositional: 'Preposicional' }
  },
  ru: {
    grammar: 'Грамматика', article: 'Артикль', gender: 'Род', plural: 'Множественное число',
    countability: 'Исчисляемость', transitivity: 'Переходность', valency: 'Валентность',
    auxiliary: 'Вспомогательный глагол', separable: 'Отделяемый', case: 'Падеж',
    comparative: 'Сравнительная степень', superlative: 'Превосходная степень',
    presentForms: 'Формы настоящего времени', participle: 'Причастие', yes: 'Да', no: 'Нет',
    genders: { masculine: 'Мужской', feminine: 'Женский', neuter: 'Средний', common: 'Общий', plural: 'Множественный' },
    countabilities: { countable: 'Исчисляемое', uncountable: 'Неисчисляемое', pluralia_tantum: 'Pluralia tantum', invariable: 'Неизменяемое', false_plural: 'Ложное множественное' },
    transitivities: { intransitive: 'Непереходный', transitive: 'Переходный', ditransitive: 'Двупереходный', ambitransitive: 'Лабильный', impersonal: 'Безличный', copular: 'Связочный', complex_transitive: 'Сложно-переходный', prepositional: 'Предложный' }
  },
  el: {
    grammar: 'Γραμματική', article: 'Άρθρο', gender: 'Γένος', plural: 'Πληθυντικός',
    countability: 'Μετρησιμότητα', transitivity: 'Μεταβατικότητα', valency: 'Σύνταξη',
    auxiliary: 'Βοηθητικό ρήμα', separable: 'Διαχωρίσιμο', case: 'Πτώση',
    comparative: 'Συγκριτικός', superlative: 'Υπερθετικός',
    presentForms: 'Τύποι ενεστώτα', participle: 'Μετοχή', yes: 'Ναι', no: 'Όχι',
    genders: { masculine: 'Αρσενικό', feminine: 'Θηλυκό', neuter: 'Ουδέτερο', common: 'Κοινό', plural: 'Πληθυντικό' },
    countabilities: { countable: 'Μετρήσιμο', uncountable: 'Μη μετρήσιμο', pluralia_tantum: 'Pluralia tantum', invariable: 'Άκλιτο', false_plural: 'Ψευδής πληθυντικός' },
    transitivities: { intransitive: 'Αμετάβατο', transitive: 'Μεταβατικό', ditransitive: 'Διμεταβατικό', ambitransitive: 'Αμφιμεταβατικό', impersonal: 'Απρόσωπο', copular: 'Συνδετικό', complex_transitive: 'Σύνθετα μεταβατικό', prepositional: 'Προθετικό' }
  },
  hy: {
    grammar: 'Քերականություն', article: 'Հոդ', gender: 'Սեռ', plural: 'Հոգնակի',
    countability: 'Հաշվելիություն', transitivity: 'Անցողականություն', valency: 'Վալենտականություն',
    auxiliary: 'Օժանդակ բայ', separable: 'Անջատվող', case: 'Հոլով',
    comparative: 'Համեմատական', superlative: 'Գերադրական',
    presentForms: 'Ներկա ժամանակի ձևեր', participle: 'Դերբայ', yes: 'Այո', no: 'Ոչ',
    genders: { masculine: 'Արական', feminine: 'Իգական', neuter: 'Չեզոք', common: 'Ընդհանուր', plural: 'Հոգնակի' },
    countabilities: { countable: 'Հաշվելի', uncountable: 'Անհաշվելի', pluralia_tantum: 'Pluralia tantum', invariable: 'Անփոփոխ', false_plural: 'Կեղծ հոգնակի' },
    transitivities: { intransitive: 'Անանցողական', transitive: 'Անցողական', ditransitive: 'Երկակի անցողական', ambitransitive: 'Երկուսն էլ', impersonal: 'Անանձնական', copular: 'Հանգույց', complex_transitive: 'Բարդ անցողական', prepositional: 'Կապային' }
  },
  ka: {
    grammar: 'გრამატიკა', article: 'არტიკლი', gender: 'სქესი', plural: 'მრავლობითი',
    countability: 'თვლადობა', transitivity: 'გარდამავლობა', valency: 'ვალენტობა',
    auxiliary: 'დამხმარე ზმნა', separable: 'განცალკევებადი', case: 'ბრუნვა',
    comparative: 'შედარებითი', superlative: 'აღმატებითი',
    presentForms: 'აწმყო დროის ფორმები', participle: 'მიმღეობა', yes: 'დიახ', no: 'არა',
    genders: { masculine: 'მამრობითი', feminine: 'მდედრობითი', neuter: 'საშუალო', common: 'საერთო', plural: 'მრავლობითი' },
    countabilities: { countable: 'თვლადი', uncountable: 'უთვლადი', pluralia_tantum: 'Pluralia tantum', invariable: 'უცვლელი', false_plural: 'ცრუ მრავლობითი' },
    transitivities: { intransitive: 'გარდაუვალი', transitive: 'გარდამავალი', ditransitive: 'ორმაგად გარდამავალი', ambitransitive: 'ორმხრივი გარდამავალი', impersonal: 'უპირო', copular: 'დამაკავშირებელი', complex_transitive: 'რთული გარდამავალი', prepositional: 'წინდებულებიანი' }
  }
};

const CASE_ABBREVIATIONS = {
  nominative: 'NOM', accusative: 'ACC', dative: 'DAT', genitive: 'GEN',
  instrumental: 'INS', prepositional: 'PREP', locative: 'LOC', vocative: 'VOC'
};

function grammarLabel(lang, key) {
  return (GRAMMAR_LABELS[lang] || GRAMMAR_LABELS.en)[key] || GRAMMAR_LABELS.en[key] || key;
}

function grammarTerm(lang, kind, value) {
  const custom = (GRAMMAR_LABELS[lang] || GRAMMAR_LABELS.en)[kind];
  if (custom && custom[value]) return custom[value];
  return localizedSlug(getI18n(lang)[kind], value);
}

function formatCaseLabel(value) {
  if (!value) return '';
  const values = Array.isArray(value) ? value : [value];
  return values.map((item) => CASE_ABBREVIATIONS[String(item).toLowerCase()] || item).join(' / ');
}

function formatGenderLabel(str, lang) {
  return grammarTerm(lang, 'genders', str);
}

function formatCountabilityLabel(str, lang) {
  return grammarTerm(lang, 'countabilities', str);
}

function formatTransitivityLabel(str, lang) {
  return grammarTerm(lang, 'transitivities', str);
}

function formatRegisterLabel(str, lang) {
  return localizedSlug(getI18n(lang).registers, str);
}

function formatNumberTypeLabel(str, lang) {
  return localizedSlug(getI18n(lang).numberTypes, str);
}

const DEFAULT_BASE_URL = 'https://cosylanguages.github.io/COSYdictionary/';
const ALL_CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const KNOWN_DOMAINS = [
  'general',
  'travelling',
  'relocation',
  'spoken',
  'exam_preparation',
  'professional',
  'Général',
  'Examen',
  "Préparation d'examen",
  'Professionnel',
  'Oral',
  'Voyage',
  'Installation',
  'Adjectifs généraux'
];
const PAGE_SIZE = 60;

const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'French' },
  { code: 'it', name: 'Italian' },
  { code: 'de', name: 'German' },
  { code: 'ru', name: 'Russian' },
  { code: 'el', name: 'Greek' },
  { code: 'es', name: 'Spanish' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'br', name: 'Breton' },
  { code: 'cv', name: 'Chuvash' },
  { code: 'hy', name: 'Armenian' },
  { code: 'ka', name: 'Georgian' },
  { code: 'ba', name: 'Bashkir' },
  { code: 'tt', name: 'Tatar' }
];

const ECOSYSTEM_REPOS = [
  { name: 'COSYlanguages', desc: 'Learning Platform', descFr: "Plateforme d'apprentissage", pagesUrl: 'https://cosylanguages.github.io/COSYlanguages/' },
  { name: 'COSYmanuals', desc: 'Grammar Manuals', descFr: 'Manuels de grammaire', pagesUrl: 'https://cosylanguages.github.io/COSYmanuals/' },
  { name: 'COSYgames', desc: 'Language Games', descFr: 'Jeux de langue', pagesUrl: 'https://cosylanguages.github.io/COSYgames/' },
  { name: 'COSYtools', desc: 'Language Tools', descFr: 'Outils linguistiques', pagesUrl: 'https://cosylanguages.github.io/COSYtools/' }
];

// Helper: Favorites in localStorage
function getFavorites(lang) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = window.localStorage.getItem(`cosydictionary:favorites:${lang}`);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    }
  } catch (err) {
    // Ignore storage error
  }
  return new Set();
}

function saveFavorites(lang, favoritesSet) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(`cosydictionary:favorites:${lang}`, JSON.stringify(Array.from(favoritesSet)));
    }
  } catch (err) {
    // Ignore storage error
  }
}

// Helper: Recently Viewed in localStorage
function getRecentlyViewed(lang) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = window.localStorage.getItem(`cosydictionary:recently-viewed:${lang}`);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    }
  } catch (err) {
    // Ignore storage error
  }
  return [];
}

function saveRecentlyViewed(lang, list) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(`cosydictionary:recently-viewed:${lang}`, JSON.stringify(list.slice(0, 30)));
    }
  } catch (err) {
    // Ignore storage error
  }
}

function addRecentlyViewed(lang, entryId) {
  let list = getRecentlyViewed(lang).filter((id) => id !== entryId);
  list.unshift(entryId);
  saveRecentlyViewed(lang, list);
}

// Helper: Learner's preferred regional variety
function getVariety(lang) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(`cosydictionary:variety:${lang}`) || null;
    }
  } catch (err) {
    // Ignore storage error
  }
  return null;
}

function saveVariety(lang, code) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(`cosydictionary:variety:${lang}`, code);
    }
  } catch (err) {
    // Ignore storage error
  }
}

// Helper: Deterministic daily pick. An empty salt keeps the original Word of the Day result.
function getDailyPick(entries, salt) {
  if (!entries || entries.length === 0) return null;
  const today = new Date().toISOString().slice(0, 10);
  const seed = salt ? `${today}:${salt}` : today;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const index = Math.abs(hash) % entries.length;
  return entries[index];
}

// Helper: Deterministic Word of the Day
function getWordOfTheDay(entries) {
  return getDailyPick(entries, '');
}

// Helper: Idiom candidates, with a phrase fallback for languages without idioms.
function getIdiomCandidates(entries) {
  if (!Array.isArray(entries)) return [];
  for (const form of ['idiom', 'proverb', 'phrase', 'expression']) {
    const matches = entries.filter((entry) => {
      const kind = entry && (entry.form || entry.unit_type || entry.pos);
      return typeof kind === 'string' && kind.toLowerCase() === form;
    });
    if (matches.length) return matches;
  }
  return [];
}

// Helper: Text normalization for search matching
function normalizeText(text) {
  if (!text) return '';
  return String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

// An entry belongs to the CEFR levels that have a view in cefr_views.
function entryLevels(entry) {
  return entry ? cefrLevels(entry) : [];
}

// Helper: Format category / domain slug
function formatSlugLabel(str) {
  if (!str) return '';
  return str
    .replace(/_/g, ' ')
    .replace(/-/g, ' ')
    .replace(/(^|\s)(\p{L})/gu, (_, sep, c) => sep + c.toUpperCase());
}

// Helper: Escape HTML
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Helper: resolve the preferred-variety IPA or the base transcription
function transcriptionText(entry, preferredKey) {
  if (!entry) return '';
  const key = preferredKey ? String(preferredKey).toLowerCase() : '';
  if (key && entry.transcription_variants && typeof entry.transcription_variants[key] === 'string') {
    return entry.transcription_variants[key];
  }
  return typeof entry.transcription === 'string' ? entry.transcription : '';
}

/**
 * Loads vocabulary search index for a given language.
 */
async function loadSearchIndex(lang, baseUrl) {
  const normalizedBaseUrl = (baseUrl || DEFAULT_BASE_URL).replace(/\/?$/, '/');
  const searchIndexUrl = `${normalizedBaseUrl}vocabulary/${lang}/search-index.json`;

  try {
    const res = await fetch(searchIndexUrl);
    if (!res.ok) {
      console.warn(`[COSYdictionary UI] Failed to load search-index.json for '${lang}' (${res.status})`);
      return { entries: [], entryMap: new Map(), letters: [], categories: [], levels: [], domains: [] };
    }

    const data = await res.json();
    const entries = Array.isArray(data) ? data : [];
    const entryMap = new Map();
    const letterSet = new Set();
    const categorySet = new Set();
    const subCategoryMap = new Map(); // theme -> Set of sub_themes
    const levelSet = new Set();
    const levelThemeMap = new Map(); // level -> Set of themes
    const domainSet = new Set();

    for (const entry of entries) {
      if (!entry || !entry.id) continue;
      entryMap.set(entry.id, entry);

      // Letter
      if (entry.word) {
        const normWord = normalizeText(entry.word);
        const firstChar = normWord.charAt(0).toUpperCase();
        if (/[A-Z]/.test(firstChar)) {
          letterSet.add(firstChar);
        } else if (firstChar) {
          letterSet.add('#');
        }
      }

      // Theme / Category & Sub-theme
      if (entry.theme) {
        categorySet.add(entry.theme);
        if (entry.sub_theme) {
          if (!subCategoryMap.has(entry.theme)) {
            subCategoryMap.set(entry.theme, new Set());
          }
          subCategoryMap.get(entry.theme).add(entry.sub_theme);
        }
      }

      // CEFR Level (all levels the entry belongs to, not only its lowest)
      for (const lvl of entryLevels(entry)) {
        levelSet.add(lvl);
        if (entry.theme) {
          if (!levelThemeMap.has(lvl)) {
            levelThemeMap.set(lvl, new Set());
          }
          levelThemeMap.get(lvl).add(entry.theme);
        }
      }

      // Domain
      if (entry.domain && typeof entry.domain === 'string') {
        const doms = entry.domain.split(',').map((d) => d.trim());
        for (const d of doms) {
          if (d) domainSet.add(d);
        }
      }
    }

    const letters = Array.from(letterSet).sort();
    const categories = Array.from(categorySet).sort();
    const levels = ALL_CEFR_LEVELS.filter((l) => levelSet.has(l));
    const domains = KNOWN_DOMAINS.filter((d) => domainSet.has(d));
    for (const d of domainSet) {
      if (!domains.includes(d)) domains.push(d);
    }

    return { entries, entryMap, letters, categories, subCategoryMap, levels, levelThemeMap, domains };
  } catch (err) {
    console.warn(`[COSYdictionary UI] Error loading search index for '${lang}':`, err);
    return { entries: [], entryMap: new Map(), letters: [], categories: [], subCategoryMap: new Map(), levels: [], levelThemeMap: new Map(), domains: [] };
  }
}

/**
 * Loads the regional variety registry.
 */
async function loadRegionalForms(baseUrl) {
  const normalizedBaseUrl = (baseUrl || DEFAULT_BASE_URL).replace(/\/?$/, '/');
  try {
    const res = await fetch(`${normalizedBaseUrl}shared/regional-forms.json`);
    if (!res.ok) {
      console.warn(`[COSYdictionary UI] Failed to load regional-forms.json (${res.status})`);
      return null;
    }
    return await res.json();
  } catch (err) {
    console.warn('[COSYdictionary UI] Error loading regional-forms.json:', err);
    return null;
  }
}

/**
 * Loads the generated OpenMoji grapheme-to-hexcode map.
 */
async function loadOpenMojiMap(baseUrl) {
  const normalizedBaseUrl = (baseUrl || DEFAULT_BASE_URL).replace(/\/?$/, '/');
  try {
    const res = await fetch(`${normalizedBaseUrl}shared/emoji/openmoji/map.json`);
    if (!res.ok) {
      console.warn(`[COSYdictionary UI] Failed to load OpenMoji map (${res.status})`);
      return null;
    }
    return await res.json();
  } catch (err) {
    console.warn('[COSYdictionary UI] Error loading OpenMoji map:', err);
    return null;
  }
}

/**
 * Loads the COSYtools catalog snapshot. The full conjugation, gender/declension
 * and preposition engines live in COSYtools; this file only records where they are.
 */
async function loadCosytoolsCatalog(baseUrl) {
  const normalizedBaseUrl = (baseUrl || DEFAULT_BASE_URL).replace(/\/?$/, '/');
  try {
    const res = await fetch(`${normalizedBaseUrl}shared/cosytools-catalog.json`);
    if (!res.ok) {
      console.warn(`[COSYdictionary UI] Failed to load cosytools-catalog.json (${res.status})`);
      return null;
    }
    return await res.json();
  } catch (err) {
    console.warn('[COSYdictionary UI] Error loading cosytools-catalog.json:', err);
    return null;
  }
}

const COSYTOOLS_TYPE_LABELS = {
  conjugation: 'Verb conjugation',
  gender: 'Noun gender',
  nouns: 'Nouns & articles',
  case: 'Noun cases',
  'gender-case': 'Gender & cases',
  prepositions: 'Prepositions',
  syntax: 'Syntax',
  speaking: 'Speaking practice'
};
const COSYTOOLS_TYPE_ORDER = ['conjugation', 'gender', 'nouns', 'case', 'gender-case', 'prepositions', 'syntax', 'speaking'];

function cosytoolsUrl(catalog, tool) {
  const base = String(catalog.base_url || 'https://cosylanguages.github.io/COSYtools/').replace(/\/?$/, '/');
  return base + String(tool.entry_url || '').replace(/^\/+/, '');
}

function cosytoolsToolsForLanguage(catalog, lang) {
  if (!catalog || !Array.isArray(catalog.tools)) return [];
  return catalog.tools
    .filter((tool) => tool.language === lang)
    .sort((a, b) => COSYTOOLS_TYPE_ORDER.indexOf(a.type) - COSYTOOLS_TYPE_ORDER.indexOf(b.type) || a.id.localeCompare(b.id));
}

function cosytoolsToolsForEntry(catalog, lang, form) {
  const tools = cosytoolsToolsForLanguage(catalog, lang);
  if (form === 'verb' || form === 'phrasal_verb') {
    return tools.filter((tool) => tool.type === 'conjugation' || tool.type === 'prepositions');
  }
  if (form === 'noun') return tools.filter((tool) => ['gender', 'nouns', 'case', 'gender-case'].includes(tool.type));
  if (form === 'adjective') return tools.filter((tool) => tool.type === 'prepositions');
  return [];
}

function renderCosytoolsLinks(catalog, tools, title, lang) {
  if (!catalog || !tools.length) return '';
  const i18n = getI18n(lang);
  const typeLabels = { ...COSYTOOLS_TYPE_LABELS, ...(i18n.cosytoolsTypes || {}) };
  const statusLabels = i18n.toolStatuses || {};
  const links = tools.map((tool) => {
    const count = tool.entry_counts && Number.isFinite(tool.entry_counts.total) ? ` · ${tool.entry_counts.total} ${i18n.entries || 'entries'}` : '';
    return `<a class="cosy-dict-tool-link" href="${escapeHtml(cosytoolsUrl(catalog, tool))}" target="_blank" rel="noopener noreferrer">
      <span class="cosy-dict-tool-name">${escapeHtml(typeLabels[tool.type] || tool.title || tool.type)}</span>
      <span class="cosy-dict-tool-meta">${escapeHtml(statusLabels[tool.status] || tool.status || '')}${count}</span>
    </a>`;
  }).join('');
  return `<div class="cosy-dict-tools">
    <div class="cosy-dict-tools-title">${escapeHtml(title)}</div>
    <div class="cosy-dict-tools-list">${links}</div>
  </div>`;
}

/**
 * Initializes the Dictionary UI Engine on a target container.
 */
export { formatThemeLabel, formatSubThemeLabel };

export async function initDictionaryUI(container, options = {}) {
  const targetEl = typeof container === 'string' ? document.querySelector(container) : container;
  if (!targetEl) {
    console.error('[COSYdictionary UI] Target container not found.');
    return;
  }
  if (targetEl.getAttribute('data-dictionary-initialized') === 'true') return;
  targetEl.setAttribute('data-dictionary-initialized', 'true');

  const lang = options.lang || targetEl.getAttribute('data-dictionary-lang') || targetEl.getAttribute('data-lang') || 'en';

  // English lexical verbs are displayed with the infinitive marker; the stored
  // word stays bare so ids, examples, derivatives and exports keep working.
  function displayWord(entry) {
    if (!entry || !entry.word) return '';
    const word = String(entry.word);
    const language = entry.language || lang;
    if (language !== 'en' || (entry.form !== 'verb' && entry.form !== 'phrasal_verb')) return word;
    if (entry.verb_form && entry.verb_form !== 'infinitive') return word;
    return /^to\s/i.test(word) ? word : `to ${word}`;
  }

  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.lang = lang;
  }

  let defaultRelativeBase = './';
  if (typeof window !== 'undefined' && window.location && window.location.pathname) {
    if (window.location.pathname.includes('/vocabulary/')) {
      defaultRelativeBase = '../../';
    }
  }

  const baseUrl = options.baseUrl || targetEl.getAttribute('data-base-url') || defaultRelativeBase;
  const cosytoolsCatalog = await loadCosytoolsCatalog(baseUrl);
  const i18n = getI18n(lang);
  const languageName = i18n.languageName || (SUPPORTED_LANGUAGES.find((item) => item.code === lang) || {}).name || lang.toUpperCase();

  const homeLink = document.querySelector('.cosy-dict-home-link');
  if (homeLink) {
    const label = homeLink.querySelector('span') || homeLink;
    label.textContent = i18n.catalogue || '← The catalogue';
  }
  const attributionEl = document.querySelector('.cosy-dict-attribution');
  if (attributionEl && i18n.emojiAttribution) attributionEl.innerHTML = i18n.emojiAttribution;

  // Render initial loading state
  targetEl.classList.add('cosy-dict-container');
  targetEl.innerHTML = `
    <div class="cosy-dict-loading" role="status" aria-live="polite">
      <div class="cosy-dict-spinner" aria-hidden="true"></div>
      <p>${(i18n.loadingIndex || 'Loading {lang} dictionary index...').replace('{lang}', lang.toUpperCase())}</p>
    </div>
  `;

  // Fetch lightweight search index only
  const { entries, entryMap, letters, categories, levels, domains, subCategoryMap, levelThemeMap } = await loadSearchIndex(lang, baseUrl);

  // Regional variety state. The registry names the teaching standard for the
  // language and the varieties a learner may switch to.
  const regionalForms = await loadRegionalForms(baseUrl);
  const languageVarieties = regionalForms && regionalForms.languages ? regionalForms.languages[lang] : null;
  const varietyOptions = languageVarieties && Array.isArray(languageVarieties.variants) ? languageVarieties.variants : [];
  const varietyByCode = new Map(varietyOptions.map((v) => [v.code, v]));
  let preferredVariety = getVariety(lang);
  if (!preferredVariety || !varietyByCode.has(preferredVariety)) {
    preferredVariety = languageVarieties && languageVarieties.default
      ? languageVarieties.default
      : (varietyOptions[0] ? varietyOptions[0].code : null);
  }

  // Sibling entries for each regional variant, built from the reciprocal links
  // in the search index.
  const variantSiblings = new Map();
  for (const entry of entries) {
    if (Array.isArray(entry.regional_equivalents) && entry.regional_equivalents.length) {
      const siblings = entry.regional_equivalents.map((id) => entryMap.get(id)).filter(Boolean);
      if (siblings.length) variantSiblings.set(entry.id, siblings);
    }
  }

  function entryForVariety(entry) {
    if (!entry || !preferredVariety) return entry;
    if (Array.isArray(entry.region) && entry.region.includes(preferredVariety)) return entry;
    const siblings = variantSiblings.get(entry.id) || [];
    return siblings.find((s) => Array.isArray(s.region) && s.region.includes(preferredVariety)) || entry;
  }

  // OpenMoji graphics are used when the map has a record; otherwise the native
  // Unicode glyph is shown. Composite strings are split into grapheme clusters.
  const openmojiData = await loadOpenMojiMap(baseUrl);
  const openmojiMap = openmojiData && openmojiData.map ? openmojiData.map : {};

  function splitEmojiGraphemes(value) {
    if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
      return Array.from(
        new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value),
        (part) => part.segment
      );
    }
    return Array.from(value);
  }

  function emojiHtml(emoji, options = {}) {
    if (!emoji) return '';
    const normalizedBaseUrl = (baseUrl || DEFAULT_BASE_URL).replace(/\/?$/, '/');
    const className = options.className ? ` ${escapeHtml(options.className)}` : '';
    const parts = splitEmojiGraphemes(emoji).map((grapheme) => {
      const hexcode = openmojiMap[grapheme] || openmojiMap[grapheme.replace(/\uFE0F/g, '')];
      if (hexcode) {
        return `<img class="cosy-emoji" src="${escapeHtml(normalizedBaseUrl)}shared/emoji/openmoji/color/svg/${encodeURIComponent(hexcode)}.svg" alt="" aria-hidden="true" loading="lazy" decoding="async">`;
      }
      return `<span class="cosy-emoji cosy-emoji-native" aria-hidden="true">${escapeHtml(grapheme)}</span>`;
    });
    return `<span class="cosy-emoji-group${className}">${parts.join('')}</span>`;
  }

  function emojiElement(emoji) {
    const span = document.createElement('span');
    span.className = 'cosy-dict-emoji';
    span.innerHTML = emojiHtml(emoji);
    return span;
  }

  // An entry may carry its own artwork (`image`) instead of an emoji. The plate is the
  // same, so a drawn picture and an OpenMoji icon sit at the same size.
  function imageHtml(image) {
    if (!image) return '';
    const normalizedBaseUrl = (baseUrl || DEFAULT_BASE_URL).replace(/\/?$/, '/');
    const src = /^(?:https?:)?\/\//.test(image) ? image : normalizedBaseUrl + image.replace(/^\//, '');
    return `<img class="cosy-dict-image" src="${escapeHtml(src)}" alt="" aria-hidden="true" loading="lazy" decoding="async">`;
  }

  function entryGlyphElement(entry) {
    if (!entry || !entry.image) return emojiElement(entry && entry.emoji);
    const span = document.createElement('span');
    span.className = 'cosy-dict-emoji cosy-dict-emoji--image';
    span.innerHTML = imageHtml(entry.image);
    return span;
  }

  const favorites = getFavorites(lang);
  if (entries.length) {
    let pruned = false;
    for (const id of Array.from(favorites)) {
      if (!entryMap.has(id)) {
        favorites.delete(id);
        pruned = true;
      }
    }
    if (pruned) saveFavorites(lang, favorites);
  }
  if (!entries.length) {
    targetEl.innerHTML = `<div class="cosy-dict-empty" role="alert">Unable to load the ${escapeHtml(lang.toUpperCase())} dictionary index. Please try again later.</div>`;
    return;
  }

  const recentIds = getRecentlyViewed(lang);
  if (recentIds.length) {
    const validRecentIds = recentIds.filter((id) => entryMap.has(id));
    if (validRecentIds.length !== recentIds.length) saveRecentlyViewed(lang, validRecentIds);
  }

  const wotdLightweight = entryForVariety(getWordOfTheDay(entries));

  targetEl.innerHTML = '';

  // Active UI Navigation State
  // mode: 'home' | 'letter' | 'category' | 'level' | 'domain' | 'favorites' | 'recent' | 'brainstorm' | 'search'
  let activeState = {
    mode: 'home',
    value: null,
    subValue: null,
    searchQuery: '',
    visibleCount: PAGE_SIZE,
    expandedEntryId: null,
    filterLevel: 'ALL',
    filterForm: 'ALL',
    filterSubTheme: 'ALL',
    showAllCategories: false,
    searchDefinitions: false,
    brainstormSeed: 0,
    dailyView: 'word'
  };

  function navKeyFor(state) {
    return [state.mode, state.value || '', state.subValue || '', state.filterLevel || '', state.filterForm || '', state.filterSubTheme || ''].join('|');
  }

  function readUrlState() {
    if (typeof window === 'undefined' || !window.location) return {};
    const params = new URLSearchParams(window.location.search);
    const entryId = params.get('entry');
    const searchDefinitions = params.get('defs') === '1';
    if (entryId && entryMap.has(entryId)) {
      const entry = entryMap.get(entryId);
      return { mode: 'search', searchQuery: displayWord(entry), expandedEntryId: entryId, searchDefinitions };
    }
    const query = (params.get('q') || '').trim();
    if (query) return { mode: 'search', searchQuery: query, expandedEntryId: null, searchDefinitions };
    if (params.get('brainstorm') === '1') return { mode: 'brainstorm', brainstormSeed: Date.now() };
    const level = (params.get('level') || '').toUpperCase();
    const theme = params.get('theme');
    if (level && ALL_CEFR_LEVELS.includes(level)) {
      return { mode: 'level', value: level, subValue: categories.includes(theme) ? theme : null };
    }
    if (theme && categories.includes(theme)) {
      const subTheme = params.get('subtheme');
      const validSubThemes = subCategoryMap.get(theme);
      return { mode: 'category', value: theme, subValue: subTheme && validSubThemes && validSubThemes.has(subTheme) ? subTheme : null };
    }
    const letter = (params.get('letter') || '').toUpperCase();
    if (letter && letters.includes(letter)) return { mode: 'letter', value: letter };
    const domain = params.get('domain');
    if (domain && domains.includes(domain)) return { mode: 'domain', value: domain };
    return {};
  }

  function syncUrl() {
    if (typeof window === 'undefined' || !window.location || !window.history) return;
    const params = new URLSearchParams();
    if (activeState.mode === 'search' && activeState.searchQuery) {
      params.set('q', activeState.searchQuery);
      if (activeState.expandedEntryId) params.set('entry', activeState.expandedEntryId);
      if (activeState.searchDefinitions) params.set('defs', '1');
    } else if (activeState.mode === 'letter' && activeState.value) {
      params.set('letter', activeState.value);
    } else if (activeState.mode === 'category' && activeState.value) {
      params.set('theme', activeState.value);
      if (activeState.subValue) params.set('subtheme', activeState.subValue);
    } else if (activeState.mode === 'level' && activeState.value) {
      params.set('level', activeState.value);
      if (activeState.subValue) params.set('theme', activeState.subValue);
    } else if (activeState.mode === 'brainstorm') {
      params.set('brainstorm', '1');
    } else if (activeState.mode === 'domain' && activeState.value) {
      params.set('domain', activeState.value);
    }
    const search = params.toString();
    const next = `${window.location.pathname}${search ? `?${search}` : ''}`;
    const navKey = navKeyFor(activeState);
    const shouldPush = !initialUrlSync && navKey !== lastNavKey;
    if (next !== `${window.location.pathname}${window.location.search}`) {
      try {
        window.history[shouldPush ? 'pushState' : 'replaceState'](null, '', next);
      } catch (err) {
        // Ignore history errors in restricted contexts.
      }
    }
    lastNavKey = navKey;
    initialUrlSync = false;
  }

  Object.assign(activeState, readUrlState());
  let lastNavKey = navKeyFor(activeState);
  let initialUrlSync = true;

  let definitionIndex = null;
  let definitionIndexPromise = null;
  let definitionIndexError = false;

  async function ensureDefinitionIndex() {
    if (definitionIndex) return definitionIndex;
    if (!definitionIndexPromise) {
      const base = (baseUrl || DEFAULT_BASE_URL).replace(/\/?$/, '/');
      definitionIndexPromise = fetch(`${base}shared/data/definition-index/${lang}.json`)
        .then((response) => {
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          return response.json();
        })
        .then((data) => {
          definitionIndex = new Map(
            (Array.isArray(data) ? data : [])
              .filter((item) => item && item.id)
              .map((item) => [item.id, {
                word: item.word || '',
                definitions: Array.isArray(item.definitions) ? item.definitions : [],
                synonyms: Array.isArray(item.synonyms) ? item.synonyms : [],
                antonyms: Array.isArray(item.antonyms) ? item.antonyms : []
              }])
          );
          return definitionIndex;
        })
        .catch((err) => {
          console.warn('[COSYdictionary UI] Failed to load definition index:', err);
          definitionIndexError = true;
          definitionIndex = new Map();
          return definitionIndex;
        });
    }
    return definitionIndexPromise;
  }

  // Cache resolved full entries so we don't refetch
  const resolvedFullEntries = new Map();

  // Render Main Shell
  // Header Landmark
  const headerEl = document.createElement('header');
  headerEl.className = 'cosy-dict-header';

  const titleRow = document.createElement('div');
  titleRow.className = 'cosy-dict-title-row';

  const titleEl = document.createElement('h1');
  titleEl.className = 'cosy-dict-title';
  const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === lang) || { name: lang.toUpperCase() };
  const formFilters = i18n.formFilters || {
    ALL: i18n.allForms,
    noun: 'Nouns',
    verb: 'Verbs',
    adjective: 'Adjectives',
    adverb: 'Adverbs',
    phrase: 'Phrases',
    idiom: 'Idioms',
    pronoun: 'Pronouns',
    determiner: 'Determiners',
    preposition: 'Prepositions',
    conjunction: 'Conjunctions',
    interjection: 'Interjections',
    number: 'Numbers',
    proverb: 'Proverbs'
  };
  const formFieldLabels = i18n.formFieldLabels || {
    feminine: 'Feminine',
    feminine_plural: 'Feminine plural',
    masculine_plural: 'Masculine plural',
    neuter: 'Neuter',
    neuter_plural: 'Neuter plural',
    plural: 'Plural'
  };
  titleEl.textContent = (i18n.titleTemplate || '{language} Dictionary').replace('{language}', i18n.languageName || langObj.name);

  const wordCountBadge = document.createElement('span');
  wordCountBadge.className = 'cosy-dict-word-count';
  wordCountBadge.textContent = `${entries.length.toLocaleString()} ${pluralLabel(entries.length, i18n.wordSingular || "word", i18n.words || "words")}`;
  titleEl.appendChild(wordCountBadge);

  titleRow.appendChild(titleEl);

  if (varietyOptions.length > 1) {
    const varietySelectWrapper = document.createElement('div');
    varietySelectWrapper.className = 'cosy-dict-lang-switcher cosy-dict-variety-switcher';
    varietySelectWrapper.innerHTML = `
      <label for="cosy-variety-select" class="cosy-dict-lang-label">${i18n.variety || 'Variety'}:</label>
      <select id="cosy-variety-select" class="cosy-dict-lang-select" aria-label="${i18n.chooseVariety || 'Choose the regional variety'}">
        ${varietyOptions.map(
          (v) => `<option value="${escapeHtml(v.code)}" ${v.code === preferredVariety ? 'selected' : ''}>${escapeHtml(v.label)}</option>`
        ).join('')}
      </select>
    `;
    const varietySelect = varietySelectWrapper.querySelector('#cosy-variety-select');
    varietySelect.addEventListener('change', (e) => {
      preferredVariety = e.target.value;
      saveVariety(lang, preferredVariety);
      activeState.visibleCount = PAGE_SIZE;
      renderApp();
    });
    titleRow.appendChild(varietySelectWrapper);
  }

  headerEl.appendChild(titleRow);

  // Hero Search Section
  const searchHeroSection = document.createElement('section');
  searchHeroSection.className = 'cosy-dict-search-hero';
  searchHeroSection.setAttribute('role', 'search');

  searchHeroSection.innerHTML = `
    <div class="cosy-dict-search-box">
      <span class="cosy-dict-search-icon" aria-hidden="true"></span>
      <input type="text" class="cosy-dict-search-input" id="cosy-hero-search-input" placeholder="${i18n.searchPlaceholder || "Search words..."}" aria-label="${i18n.searchWords || 'Search words'}" role="combobox" aria-autocomplete="list" aria-controls="cosy-autocomplete-list" aria-expanded="false" autofocus autocomplete="off" />
      <button type="button" class="cosy-dict-search-clear-btn" aria-label="${i18n.clearSearch || 'Clear search'}" style="display: none;">×</button>
      <div class="cosy-dict-autocomplete" id="cosy-autocomplete-list" style="display: none;" role="listbox" aria-label="${i18n.searchSuggestions || 'Search suggestions'}"></div>
    </div>
    <label class="cosy-dict-definition-search">
      <input type="checkbox" id="cosy-search-definitions" ${activeState.searchDefinitions ? 'checked' : ''} />
      <span>${i18n.searchDefinitionsLabel || "Search definitions & related words"}</span>
    </label>
  `;

  const searchInput = searchHeroSection.querySelector('#cosy-hero-search-input');
  const clearSearchBtn = searchHeroSection.querySelector('.cosy-dict-search-clear-btn');
  const autocompleteList = searchHeroSection.querySelector('#cosy-autocomplete-list');
  const searchDefinitionsCheckbox = searchHeroSection.querySelector('#cosy-search-definitions');
  if (activeState.mode === 'search' && activeState.searchQuery) {
    searchInput.value = activeState.searchQuery;
    clearSearchBtn.style.display = 'block';
  }
  if (activeState.searchDefinitions) await ensureDefinitionIndex();

  let selectedAutocompleteIndex = -1;

  function hideAutocomplete() {
    autocompleteList.style.display = 'none';
    autocompleteList.innerHTML = '';
    selectedAutocompleteIndex = -1;
    searchInput.setAttribute('aria-expanded', 'false');
    searchInput.removeAttribute('aria-activedescendant');
  }

  function markAutocompleteSelection(items) {
    items.forEach((item, idx) => {
      const active = idx === selectedAutocompleteIndex;
      item.classList.toggle('is-selected', active);
      item.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const activeItem = items[selectedAutocompleteIndex];
    if (activeItem) searchInput.setAttribute('aria-activedescendant', activeItem.id);
    else searchInput.removeAttribute('aria-activedescendant');
  }

  function renderAutocompleteSuggestions(query) {
    if (!query || query.length < 2) {
      hideAutocomplete();
      return;
    }

    const norm = normalizeText(query);
    const seen = new Set();
    const matches = entries
      .map((e) => entryForVariety(e))
      .filter((e) => {
        if (!e || !e.word || seen.has(e.id)) return false;
        if (!normalizeText(e.word).includes(norm) && !normalizeText(displayWord(e)).includes(norm)) return false;
        seen.add(e.id);
        return true;
      })
      .slice(0, 6);

    if (matches.length === 0) {
      hideAutocomplete();
      return;
    }

    autocompleteList.innerHTML = matches
      .map(
        (m, idx) => `
        <div class="cosy-dict-autocomplete-item" id="cosy-autocomplete-option-${idx}" data-autocomplete-idx="${idx}" data-entry-id="${escapeHtml(m.id)}" role="option" aria-selected="false">
          <div class="cosy-dict-autocomplete-left">
            ${m.emoji ? emojiHtml(m.emoji, { className: 'cosy-dict-autocomplete-emoji' }) : ''}
            <span class="cosy-dict-autocomplete-word">${escapeHtml(displayWord(m))}</span>
          </div>
          <div class="cosy-dict-autocomplete-badges">
            ${m.form ? `<span class="cosy-dict-badge cosy-dict-badge-form">${escapeHtml(formatSlugLabelLocalized(m.form, lang, 'form'))}</span>` : ''}
            ${m.level ? `<span class="cosy-dict-badge cosy-dict-badge-level cosy-dict-level-${escapeHtml(m.level.toLowerCase())}">${escapeHtml(m.level)}</span>` : ''}
          </div>
        </div>
      `
      )
      .join('');

    autocompleteList.style.display = 'block';
    selectedAutocompleteIndex = -1;
    searchInput.setAttribute('aria-expanded', 'true');
    searchInput.removeAttribute('aria-activedescendant');

    autocompleteList.querySelectorAll('.cosy-dict-autocomplete-item').forEach((item) => {
      item.addEventListener('click', () => {
        const entryId = item.getAttribute('data-entry-id');
        const selectedEntry = entryMap.get(entryId);
        if (selectedEntry) {
          clearTimeout(searchDebounceTimer);
          searchInput.value = displayWord(selectedEntry);
          activeState.mode = 'search';
          activeState.searchQuery = displayWord(selectedEntry);
          activeState.expandedEntryId = selectedEntry.id;
          hideAutocomplete();
          renderApp();
          if (!resolvedFullEntries.has(selectedEntry.id)) {
            resolveVocab(selectedEntry.id, { baseUrl }).then((full) => {
              if (!full) return;
              resolvedFullEntries.set(selectedEntry.id, full);
              if (activeState.expandedEntryId === selectedEntry.id) renderApp();
            });
          }
        }
      });
    });
  }

  // Keyboard navigation for autocomplete
  searchInput.addEventListener('keydown', (e) => {
    const items = autocompleteList.querySelectorAll('.cosy-dict-autocomplete-item');
    if (autocompleteList.style.display === 'block' && items.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedAutocompleteIndex = (selectedAutocompleteIndex + 1) % items.length;
        markAutocompleteSelection(items);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedAutocompleteIndex = (selectedAutocompleteIndex - 1 + items.length) % items.length;
        markAutocompleteSelection(items);
      } else if (e.key === 'Enter' && selectedAutocompleteIndex >= 0) {
        e.preventDefault();
        items[selectedAutocompleteIndex].click();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        hideAutocomplete();
      } else if (e.key === 'Escape') {
        hideAutocomplete();
      }
    }
  });

  document.addEventListener('click', (e) => {
    if (!searchHeroSection.contains(e.target)) hideAutocomplete();
  });

  searchDefinitionsCheckbox.addEventListener('change', async (e) => {
    activeState.searchDefinitions = e.target.checked;
    if (e.target.checked) {
      e.target.disabled = true;
      await ensureDefinitionIndex();
      e.target.disabled = false;
      if (definitionIndexError) e.target.title = 'Definition index could not be loaded.';
    }
    activeState.visibleCount = PAGE_SIZE;
    if (activeState.mode === 'search') renderApp();
  });

  // Debounce search input
  let searchDebounceTimer = null;
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    clearSearchBtn.style.display = query ? 'block' : 'none';

    renderAutocompleteSuggestions(query);

    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      if (query.length >= 2) {
        activeState.mode = 'search';
        activeState.searchQuery = query;
        activeState.visibleCount = PAGE_SIZE;
        activeState.expandedEntryId = null;
        renderApp();
      } else if (query.length < 2 && activeState.mode === 'search') {
        activeState.mode = 'home';
        activeState.searchQuery = '';
        activeState.visibleCount = PAGE_SIZE;
        activeState.expandedEntryId = null;
        renderApp();
      }
    }, 250);
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearSearchBtn.style.display = 'none';
    hideAutocomplete();
    if (activeState.mode === 'search') {
      activeState.mode = 'home';
      activeState.searchQuery = '';
      activeState.visibleCount = PAGE_SIZE;
      activeState.expandedEntryId = null;
      renderApp();
    }
    searchInput.focus();
  });

  headerEl.appendChild(searchHeroSection);
  targetEl.appendChild(headerEl);

  // CEFR level rail: a persistent switcher that stays within reach on every view.
  const levelRail = document.createElement('nav');
  levelRail.className = 'cosy-dict-level-rail';
  levelRail.setAttribute('aria-label', i18n.level || 'CEFR Level');
  const levelCounts = new Map(
    ALL_CEFR_LEVELS.map((lvl) => [lvl, entries.filter((entry) => entryLevels(entry).includes(lvl)).length])
  );
  levelRail.innerHTML = `
    <span class="cosy-dict-level-rail-label">${escapeHtml(i18n.level || 'CEFR Level')}</span>
    <div class="cosy-dict-level-rail-track">
      ${ALL_CEFR_LEVELS.map((lvl) => `
        <button type="button" class="cosy-dict-level-pill cosy-dict-level-${lvl.toLowerCase()}" data-level-rail="${lvl}" aria-pressed="false">
          <span class="cosy-dict-level-pill-code">${lvl}</span>
          <span class="cosy-dict-level-pill-count">${levelCounts.get(lvl).toLocaleString()}</span>
        </button>
      `).join('')}
      <button type="button" class="cosy-dict-level-pill cosy-dict-level-brainstorm" data-level-rail="BRAINSTORM" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v2" /><path d="M5.6 5.6 7 7" /><path d="M3 12h2" /><path d="M19 12h2" /><path d="m17 7 1.4-1.4" /><path d="M9.5 9.5a3.5 3.5 0 0 1 5 0c1.4 1.4 1.4 3.6 0 5L12 17l-2.5-2.5c-1.4-1.4-1.4-3.6 0-5Z" /><path d="M12 17v4" /></svg>
        <span>${escapeHtml(i18n.brainstorm || 'Brainstorm')}</span>
      </button>
    </div>
  `;
  levelRail.querySelectorAll('[data-level-rail]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-level-rail');
      if (value === 'BRAINSTORM') {
        activeState.mode = 'brainstorm';
        activeState.value = null;
        activeState.subValue = null;
        activeState.brainstormSeed = Date.now();
      } else {
        activeState.mode = 'level';
        activeState.value = value;
        activeState.subValue = null;
        activeState.brainstormSeed = 0;
      }
      activeState.searchQuery = '';
      activeState.visibleCount = PAGE_SIZE;
      activeState.expandedEntryId = null;
      activeState.filterLevel = 'ALL';
      activeState.filterForm = 'ALL';
      activeState.filterSubTheme = 'ALL';
      searchInput.value = '';
      clearSearchBtn.style.display = 'none';
      renderApp();
    });
  });
  targetEl.appendChild(levelRail);

  // Main Content Landmark
  const mainEl = document.createElement('main');
  mainEl.className = 'cosy-dict-main';
  targetEl.appendChild(mainEl);

  // Ecosystem Footer Landmark
  const footerEl = document.createElement('footer');
  footerEl.className = 'cosy-dict-footer';
  footerEl.setAttribute('role', 'contentinfo');
  footerEl.innerHTML = `
    <div class="cosy-dict-footer-content">
      <h3 class="cosy-dict-footer-title">${i18n.ecosystemTitle || "COSYlanguages Ecosystem"}</h3>
      <p class="cosy-dict-footer-desc">${i18n.ecosystemDesc || "Explore connected tools, learning modules, and manuals in the COSY ecosystem:"}</p>
      <div class="cosy-dict-ecosystem-links">
        ${ECOSYSTEM_REPOS.map(
          (repo) => `
          <a href="${repo.pagesUrl}" class="cosy-dict-eco-link" target="_blank" rel="noopener noreferrer">
            <strong>${repo.name}</strong>
            <span>${lang === "fr" && repo.descFr ? repo.descFr : repo.desc}</span>
          </a>
        `
        ).join('')}
      </div>
      ${renderCosytoolsLinks(cosytoolsCatalog, cosytoolsToolsForLanguage(cosytoolsCatalog, lang), `${i18n.cosytoolsFor || 'COSYtools for'} ${languageName}`, lang)}
      <div class="cosy-dict-tools">
        <div class="cosy-dict-tools-title">Word Lab</div>
        <div class="cosy-dict-tools-list">
          <a class="cosy-dict-tool-link" href="https://cosylanguages.github.io/COSYdictionary/products/word-lab/?lang=${lang}" target="_blank" rel="noopener noreferrer">
            <span class="cosy-dict-tool-name">Word Lab</span>
            <span class="cosy-dict-tool-meta">${escapeHtml(languageName)}</span>
          </a>
        </div>
      </div>
      <div class="cosy-dict-tools">
        <div class="cosy-dict-tools-title">COSYpractice</div>
        <div class="cosy-dict-tools-list">
          <a class="cosy-dict-tool-link" href="https://cosylanguages.github.io/COSYpractice/practice/${lang}/" target="_blank" rel="noopener noreferrer">
            <span class="cosy-dict-tool-name">Practice Studio</span>
            <span class="cosy-dict-tool-meta">${escapeHtml(languageName)}</span>
          </a>
        </div>
      </div>
      <p style="margin-top: 24px; font-size: 13px; color: var(--cosy-dict-text-muted, #666);">${escapeHtml(i18n.copyright || "Copyright (c) 2025-2026 COSY Languages. All rights reserved.")}</p>
    </div>
  `;
  targetEl.appendChild(footerEl);

  // Render App State
  function syncLevelRail() {
    const activeValue = activeState.mode === 'level'
      ? activeState.value
      : activeState.mode === 'brainstorm' ? 'BRAINSTORM' : null;
    levelRail.querySelectorAll('[data-level-rail]').forEach((btn) => {
      const active = btn.getAttribute('data-level-rail') === activeValue;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderApp() {
    mainEl.innerHTML = '';

    if (activeState.mode === 'home') {
      renderHomeView();
    } else if (activeState.mode === 'brainstorm') {
      renderBrainstormView();
    } else {
      renderResultsView();
    }
    syncLevelRail();
    syncUrl();
  }

  window.addEventListener('popstate', () => {
    const nextState = readUrlState();
    Object.assign(activeState, {
      mode: 'home',
      value: null,
      subValue: null,
      searchQuery: '',
      visibleCount: PAGE_SIZE,
      expandedEntryId: null,
      filterLevel: 'ALL',
      filterForm: 'ALL',
      filterSubTheme: 'ALL',
      searchDefinitions: false
    }, nextState);
    if (activeState.mode === 'search' && activeState.searchQuery) {
      searchInput.value = activeState.searchQuery;
      clearSearchBtn.style.display = 'block';
    } else {
      searchInput.value = '';
      clearSearchBtn.style.display = 'none';
    }
    searchDefinitionsCheckbox.checked = !!activeState.searchDefinitions;
    lastNavKey = navKeyFor(activeState);
    initialUrlSync = false;
    renderApp();
    if (activeState.searchDefinitions && !definitionIndex) {
      ensureDefinitionIndex().then(() => renderApp());
    }
  });

  function renderDailyCard() {
    if (!wotdLightweight) return;

    const wotdSection = document.createElement('section');
    wotdSection.className = 'cosy-dict-wotd';
    const wordLabel = i18n.wordOfTheDay || 'Word of the Day';
    const idiomLabel = i18n.idiomOfTheDay || 'Idiom of the Day';
    const loadingLabel = i18n.fetchingDefinition || 'Fetching definition...';
    const unavailableLabel = i18n.definitionUnavailable || 'Definition unavailable.';
    wotdSection.setAttribute('aria-label', `${wordLabel} / ${idiomLabel}`);

    function dailyCardHtml(entry) {
      const level = entry.level || entry.introduced_at || '';
      const def = viewDefinitions(entry, level)[0] || '';
      const ex = viewExamples(entry, level)[0] || '';
      const ipa = transcriptionText(entry);
      return `
        <div class="cosy-dict-wotd-header">
          ${entry.emoji ? emojiHtml(entry.emoji, { className: 'cosy-dict-wotd-emoji' }) : ''}
          <strong class="cosy-dict-wotd-word">${escapeHtml(displayWord(entry))}</strong>
${ipa ? `<span class="cosy-dict-ipa">${escapeHtml(ipa)}</span>` : (entry.transliteration ? `<span class="cosy-dict-ipa cosy-dict-translit" title="${escapeHtml(i18n.transliteration || 'Transliteration')}">${escapeHtml(entry.transliteration)}</span>` : '')}
          <span class="cosy-dict-badge cosy-dict-badge-form">${escapeHtml(formatSlugLabelLocalized(entry.form || entry.pos || entry.unit_type || '', lang, 'form'))}</span>
          <span class="cosy-dict-badge cosy-dict-badge-level cosy-dict-level-${escapeHtml((level || 'a1').toLowerCase())}">${escapeHtml(level)}</span>
        </div>
        ${def ? `<p class="cosy-dict-wotd-def">${escapeHtml(def)}</p>` : ''}
        ${ex ? `<blockquote class="cosy-dict-wotd-ex">"${escapeHtml(ex)}"</blockquote>` : ''}
      `;
    }

    let wordHtml = dailyCardHtml(wotdLightweight);
    let idiomHtml = null;
    let currentView = 'word';
    let idiomRequested = false;

    wotdSection.innerHTML = `
      <div class="cosy-dict-wotd-top">
        <div class="cosy-dict-wotd-badge" id="cosy-daily-badge">${escapeHtml(wordLabel)}</div>
        <button type="button" class="cosy-dict-idiom-toggle">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h13l-3-3" /><path d="M20 17H7l3 3" /></svg>
          <span class="cosy-dict-idiom-toggle-label">${escapeHtml(idiomLabel)}</span>
        </button>
      </div>
      <div class="cosy-dict-wotd-card" id="cosy-wotd-card-body" aria-live="polite">${wordHtml}</div>
    `;

    mainEl.appendChild(wotdSection);

    const cardBody = wotdSection.querySelector('#cosy-wotd-card-body');
    const badge = wotdSection.querySelector('#cosy-daily-badge');
    const toggle = wotdSection.querySelector('.cosy-dict-idiom-toggle');
    const toggleLabel = wotdSection.querySelector('.cosy-dict-idiom-toggle-label');
    const allIdioms = getIdiomCandidates(entries);
    const idiomCandidates = allIdioms.length > 1
      ? allIdioms.filter((entry) => entry && entry.id !== wotdLightweight.id)
      : allIdioms;

    function pulseCard() {
      cardBody.classList.remove('is-swapping');
      void cardBody.offsetWidth;
      cardBody.classList.add('is-swapping');
    }
    cardBody.addEventListener('animationend', () => cardBody.classList.remove('is-swapping'));

    function setMode(mode) {
      currentView = mode;
      activeState.dailyView = mode;
      const isIdiom = mode === 'idiom';
      wotdSection.classList.toggle('is-idiom', isIdiom);
      badge.textContent = isIdiom ? idiomLabel : wordLabel;
      toggleLabel.textContent = isIdiom ? wordLabel : idiomLabel;
      cardBody.innerHTML = (isIdiom ? idiomHtml : wordHtml) || `<p class="cosy-dict-wotd-loading">${escapeHtml(loadingLabel)}</p>`;
      pulseCard();
    }

    function loadIdiom() {
      const pick = entryForVariety(getDailyPick(idiomCandidates, `idiom:${lang}`));
      if (!pick) {
        idiomHtml = `<p class="cosy-dict-wotd-loading">${escapeHtml(unavailableLabel)}</p>`;
        if (currentView === 'idiom') setMode('idiom');
        return;
      }

      idiomHtml = dailyCardHtml(pick);
      if (currentView === 'idiom') setMode('idiom');

      resolveVocab(pick.id, { baseUrl })
        .then((fullIdiom) => {
          if (!fullIdiom) throw new Error('Idiom entry unavailable');
          resolvedFullEntries.set(fullIdiom.id, fullIdiom);
          idiomHtml = dailyCardHtml(fullIdiom);
          if (currentView === 'idiom') setMode('idiom');
        })
        .catch((err) => {
          console.warn('[COSYdictionary UI] Failed to resolve Idiom of the Day entry:', err);
          if (!idiomHtml) idiomHtml = `<p class="cosy-dict-wotd-loading">${escapeHtml(unavailableLabel)}</p>`;
          if (currentView === 'idiom') setMode('idiom');
        });
    }

    if (!idiomCandidates.length) {
      toggle.hidden = true;
    } else {
      toggle.addEventListener('click', () => {
        const next = currentView === 'word' ? 'idiom' : 'word';
        setMode(next);
        if (next === 'idiom' && !idiomRequested) {
          idiomRequested = true;
          loadIdiom();
        }
      });
      if (activeState.dailyView === 'idiom') {
        idiomRequested = true;
        setMode('idiom');
        loadIdiom();
      }
    }

    // Enrich the lightweight Word of the Day with its full entry.
    resolveVocab(wotdLightweight.id, { baseUrl })
      .then((fullWotd) => {
        if (!fullWotd) return;
        resolvedFullEntries.set(fullWotd.id, fullWotd);
        wordHtml = dailyCardHtml(fullWotd);
        if (currentView === 'word') setMode('word');
      })
      .catch((err) => {
        console.warn('[COSYdictionary UI] Failed to resolve full Word of the Day entry:', err);
      });
  }

  /**
   * Home View: Entry points ONLY (Letter, Category, Level, Domain, Favorites, Recent, WOTD)
   */
  function renderHomeView() {
    // 1. Word of the Day Banner
    renderDailyCard();

    // 2. Primary Category Level (Level 1): CEFR Level Cards (A1–C2)
    if (levels.length > 0) {
      const levelSection = document.createElement('section');
      levelSection.className = 'cosy-dict-browse-section';
      levelSection.innerHTML = `
        <h2 class="cosy-dict-section-title">${escapeHtml(cleanLabel(i18n.primaryCategoryTitle, "Primary Category: CEFR Proficiency Level"))}</h2>
        <p class="cosy-dict-section-subtitle" style="margin-bottom: 12px; color: var(--cosy-dict-text-muted); font-size: 14px;">${i18n.primaryCategorySubtitle || "Select a level:"}</p>
        <div class="cosy-dict-level-grid">
          ${levels
            .map((lvl) => {
              const count = entries.filter((e) => entryLevels(e).includes(lvl)).length;
              return `
                <button type="button" class="cosy-dict-level-card cosy-dict-level-${lvl.toLowerCase()}" data-level="${lvl}">
                  <strong>${escapeHtml(i18n.levelPrefix || "Level")} ${lvl}</strong>
                  <span>${count.toLocaleString()} ${pluralLabel(count, i18n.wordSingular || "word", i18n.words || "words")}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;

      levelSection.querySelectorAll('.cosy-dict-level-card').forEach((cardBtn) => {
        cardBtn.addEventListener('click', () => {
          activeState.mode = 'level';
          activeState.value = cardBtn.getAttribute('data-level');
          activeState.subValue = null;
          activeState.visibleCount = PAGE_SIZE;
          activeState.expandedEntryId = null;
          activeState.filterLevel = 'ALL';
          activeState.filterForm = 'ALL';
          activeState.filterSubTheme = 'ALL';
          renderApp();
        });
      });

      mainEl.appendChild(levelSection);
    }

    // 3. Secondary Category Level (Level 2 & Level 3): Lexical Themes & Sub-Themes
    if (categories.length > 0) {
      const isNarrow = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 700px)').matches;
      const visibleCategories = isNarrow && !activeState.showAllCategories ? categories.slice(0, 12) : categories;
      const catSection = document.createElement('section');
      catSection.className = 'cosy-dict-browse-section';
      catSection.innerHTML = `
        <h2 class="cosy-dict-section-title">${escapeHtml(cleanLabel(i18n.secondaryCategoryTitle, "Secondary Category: Lexical Themes & Sub-Themes"))}</h2>
        <p class="cosy-dict-section-subtitle" style="margin-bottom: 12px; color: var(--cosy-dict-text-muted); font-size: 14px;">${i18n.secondaryCategorySubtitle || "Explore vocabulary:"}</p>
        <div class="cosy-dict-tile-grid">
          ${visibleCategories
            .map((cat) => {
              const count = entries.filter((e) => e.theme === cat).length;
              const subSet = subCategoryMap.get(cat);
              const subCount = subSet ? subSet.size : 0;
              return `
                <button type="button" class="cosy-dict-tile-card" data-category="${cat}">
                  <span class="cosy-dict-tile-name">${escapeHtml(formatSlugLabelLocalized(cat, lang, 'theme'))}</span>
                  <span class="cosy-dict-tile-count">${count.toLocaleString()} ${pluralLabel(count, i18n.wordSingular || "word", i18n.words || "words")} ${subCount > 0 ? `(${subCount} ${pluralLabel(subCount, i18n.subThemeSingular || "sub-theme", i18n.subThemesCount || "sub-themes")})` : ''}</span>
                </button>
              `;
            })
            .join('')}
        </div>
        ${isNarrow && categories.length > 12 ? `<button type="button" class="cosy-dict-show-all-btn" id="cosy-show-all-categories">${activeState.showAllCategories ? (i18n.showFewerCategories || 'Show fewer categories') : (i18n.showAllCategories || 'Show all {count} categories').replace('{count}', categories.length)}</button>` : ''}
      `;

      const showAllBtn = catSection.querySelector('#cosy-show-all-categories');
      if (showAllBtn) {
        showAllBtn.addEventListener('click', () => {
          activeState.showAllCategories = !activeState.showAllCategories;
          renderApp();
        });
      }

      catSection.querySelectorAll('.cosy-dict-tile-card').forEach((cardBtn) => {
        cardBtn.addEventListener('click', () => {
          activeState.mode = 'category';
          activeState.value = cardBtn.getAttribute('data-category');
          activeState.subValue = null;
          activeState.visibleCount = PAGE_SIZE;
          activeState.expandedEntryId = null;
          activeState.filterLevel = 'ALL';
          activeState.filterForm = 'ALL';
          activeState.filterSubTheme = 'ALL';
          renderApp();
        });
      });

      mainEl.appendChild(catSection);
    }

    // 4. Browse-by-Letter Row (A–Z)
    if (letters.length > 0) {
      const letterSection = document.createElement('section');
      letterSection.className = 'cosy-dict-browse-section';
      letterSection.innerHTML = `
        <h2 class="cosy-dict-section-title">${escapeHtml(cleanLabel(i18n.browseAlphabetTitle, "Browse by Alphabet"))}</h2>
        <div class="cosy-dict-letter-row">
          ${letters
            .map((ltr) => `<button type="button" class="cosy-dict-letter-btn" data-letter="${ltr}">${ltr}</button>`)
            .join('')}
        </div>
      `;

      letterSection.querySelectorAll('.cosy-dict-letter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeState.mode = 'letter';
          activeState.value = btn.getAttribute('data-letter');
          activeState.subValue = null;
          activeState.visibleCount = PAGE_SIZE;
          activeState.expandedEntryId = null;
          activeState.filterLevel = 'ALL';
          activeState.filterForm = 'ALL';
          activeState.filterSubTheme = 'ALL';
          renderApp();
        });
      });

      mainEl.appendChild(letterSection);
    }

    // 5. User Saved & Recent Quick Entry Points
    const recents = getRecentlyViewed(lang);
    if (favorites.size > 0 || recents.length > 0) {
      const userSection = document.createElement('section');
      userSection.className = 'cosy-dict-user-section';
      userSection.innerHTML = `
        <div class="cosy-dict-user-cards">
          <button type="button" class="cosy-dict-user-card" id="cosy-favorites-btn">
            <span class="cosy-dict-user-icon">★</span>
            <div class="cosy-dict-user-info">
              <strong>${escapeHtml(i18n.myList || "My List")}</strong>
              <span>${(i18n.savedWords || "{count} saved word(s)").replace("{count}", favorites.size)}</span>
            </div>
          </button>
          <button type="button" class="cosy-dict-user-card" id="cosy-recents-btn">
            <span class="cosy-dict-user-icon">↺</span>
            <div class="cosy-dict-user-info">
              <strong>${escapeHtml(i18n.recentlyViewed || "Recently Viewed")}</strong>
              <span>${(i18n.recentWords || "{count} word(s)").replace("{count}", recents.length)}</span>
            </div>
          </button>
        </div>
      `;

      userSection.querySelector('#cosy-favorites-btn').addEventListener('click', () => {
        activeState.mode = 'favorites';
        activeState.value = null;
        activeState.subValue = null;
        activeState.visibleCount = PAGE_SIZE;
        activeState.expandedEntryId = null;
        activeState.filterLevel = 'ALL';
        activeState.filterForm = 'ALL';
        activeState.filterSubTheme = 'ALL';
        renderApp();
      });

      userSection.querySelector('#cosy-recents-btn').addEventListener('click', () => {
        activeState.mode = 'recent';
        activeState.value = null;
        activeState.subValue = null;
        activeState.visibleCount = PAGE_SIZE;
        activeState.expandedEntryId = null;
        activeState.filterLevel = 'ALL';
        activeState.filterForm = 'ALL';
        activeState.filterSubTheme = 'ALL';
        renderApp();
      });

      mainEl.appendChild(userSection);
    }

    // 6. Browse-by-Domain Tiles
    if (domains.length > 0) {
      const domSection = document.createElement('section');
      domSection.className = 'cosy-dict-browse-section';
      domSection.innerHTML = `
        <h2 class="cosy-dict-section-title">${escapeHtml(i18n.browseTrackTitle || "Browse by Course Track")}</h2>
        <div class="cosy-dict-domain-grid">
          ${domains
            .map((dom) => {
              const count = entries.filter((e) => (e.domain || '').includes(dom)).length;
              return `
                <button type="button" class="cosy-dict-domain-card" data-domain="${dom}">
                  <strong>${escapeHtml(formatSlugLabelLocalized(dom, lang, 'domain'))}</strong>
                  <span>${count.toLocaleString()} ${pluralLabel(count, i18n.wordSingular || "word", i18n.words || "words")}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;

      domSection.querySelectorAll('.cosy-dict-domain-card').forEach((cardBtn) => {
        cardBtn.addEventListener('click', () => {
          activeState.mode = 'domain';
          activeState.value = cardBtn.getAttribute('data-domain');
          activeState.visibleCount = PAGE_SIZE;
          activeState.expandedEntryId = null;
          renderApp();
        });
      });

      mainEl.appendChild(domSection);
    }
  }

  /**
   * Brainstorm View: a colorful, shuffled handful of words from every CEFR level.
   */
  function renderBrainstormView() {
    const seed = activeState.brainstormSeed || 1;
    const seededRandom = (value) => {
      let state = value >>> 0;
      return () => {
        state += 0x6d2b79f5;
        let r = Math.imul(state ^ (state >>> 15), 1 | state);
        r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
        return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
      };
    };
    const seededShuffle = (items, value) => {
      const random = seededRandom(value);
      const copy = items.slice();
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    const seen = new Set();
    const levelGroups = ALL_CEFR_LEVELS.map((level) => {
      const pool = entries.filter((entry) => entry && entry.word && entryLevels(entry).includes(level) && !seen.has(entry.id));
      const picks = seededShuffle(pool, seed + level.charCodeAt(0) * 97 + level.charCodeAt(1)).slice(0, 6);
      picks.forEach((entry) => seen.add(entry.id));
      return { level, picks };
    }).filter((group) => group.picks.length > 0);

    const brainstormLabel = i18n.brainstorm || 'Brainstorm';
    const section = document.createElement('section');
    section.className = 'cosy-dict-brainstorm';
    section.innerHTML = `
      <div class="cosy-dict-brainstorm-head">
        <div class="cosy-dict-brainstorm-heading">
          <button type="button" class="cosy-dict-back-btn" id="cosy-brainstorm-back">${escapeHtml(i18n.backToHome || '← Back to Dictionary Home')}</button>
          <h2 class="cosy-dict-brainstorm-title">${escapeHtml(brainstormLabel)}</h2>
          <p class="cosy-dict-brainstorm-subtitle">${escapeHtml(i18n.brainstormSubtitle || 'A random handful of words from every level.')}</p>
        </div>
        <button type="button" class="cosy-dict-brainstorm-shuffle" id="cosy-brainstorm-shuffle">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h3l3 5 3-5h3" /><path d="M4 17h3l3-5 3 5h3" /><path d="m16 4 4 3-4 3" /><path d="m16 14 4 3-4 3" /></svg>
          <span>${escapeHtml(i18n.shuffle || 'Shuffle')}</span>
        </button>
      </div>
      <p class="cosy-dict-brainstorm-hint">${escapeHtml(i18n.brainstormHint || 'Pick a word to open it.')}</p>
      <div class="cosy-dict-brainstorm-levels">
        ${levelGroups.map(({ level, picks }) => `
          <section class="cosy-dict-brainstorm-level-group" aria-labelledby="cosy-brainstorm-level-${level}">
            <div class="cosy-dict-brainstorm-level-head">
              <h3 class="cosy-dict-brainstorm-level-title" id="cosy-brainstorm-level-${level}">${escapeHtml(i18n.levelPrefix || 'Level')} ${escapeHtml(level)}</h3>
              <span class="cosy-dict-brainstorm-level-count">${picks.length} ${pluralLabel(picks.length, i18n.wordSingular || 'word', i18n.words || 'words')}</span>
            </div>
            <div class="cosy-dict-brainstorm-grid">
              ${picks.map((entry) => {
                const definition = viewDefinitions(entry, level)[0] || viewDefinitions(entry, entryLevels(entry)[0])[0] || '';
                const form = formatSlugLabelLocalized(entry.form || entry.pos || entry.unit_type || '', lang, 'form');
                const emoji = entry.emoji ? `<span class="cosy-dict-brainstorm-emoji">${emojiHtml(entry.emoji)}</span>` : '';
                return `
                  <button type="button" class="cosy-dict-brainstorm-tile cosy-dict-level-${level.toLowerCase()}" data-brainstorm-id="${escapeHtml(entry.id)}">
                    <span class="cosy-dict-brainstorm-tile-top">
                      ${emoji}
                      <span class="cosy-dict-brainstorm-word">${escapeHtml(displayWord(entry))}</span>
                      <span class="cosy-dict-brainstorm-level">${escapeHtml(level)}</span>
                    </span>
                    <span class="cosy-dict-brainstorm-form">${escapeHtml(form)}</span>
                    ${definition ? `<span class="cosy-dict-brainstorm-def">${escapeHtml(definition)}</span>` : ''}
                  </button>
                `;
              }).join('')}
            </div>
          </section>
        `).join('')}
      </div>
    `;

    section.querySelector('#cosy-brainstorm-back').addEventListener('click', () => {
      activeState.mode = 'home';
      activeState.value = null;
      activeState.subValue = null;
      activeState.searchQuery = '';
      activeState.visibleCount = PAGE_SIZE;
      activeState.expandedEntryId = null;
      activeState.filterLevel = 'ALL';
      activeState.filterForm = 'ALL';
      activeState.filterSubTheme = 'ALL';
      searchInput.value = '';
      clearSearchBtn.style.display = 'none';
      renderApp();
    });

    section.querySelector('#cosy-brainstorm-shuffle').addEventListener('click', () => {
      activeState.brainstormSeed = Date.now();
      renderApp();
    });

    section.querySelectorAll('[data-brainstorm-id]').forEach((tile) => {
      tile.addEventListener('click', () => {
        const entry = entryMap.get(tile.getAttribute('data-brainstorm-id'));
        if (!entry) return;
        activeState.mode = 'search';
        activeState.searchQuery = displayWord(entry);
        activeState.expandedEntryId = entry.id;
        activeState.visibleCount = PAGE_SIZE;
        activeState.filterLevel = 'ALL';
        activeState.filterForm = 'ALL';
        activeState.filterSubTheme = 'ALL';
        searchInput.value = activeState.searchQuery;
        clearSearchBtn.style.display = 'block';
        addRecentlyViewed(lang, entry.id);
        renderApp();
        if (!resolvedFullEntries.has(entry.id)) {
          resolveVocab(entry.id, { baseUrl }).then((full) => {
            if (!full) return;
            resolvedFullEntries.set(entry.id, full);
            if (activeState.expandedEntryId === entry.id) renderApp();
          });
        }
      });
    });

    mainEl.appendChild(section);
  }

  /**
   * Scoped Results View: Filtered from search-index.json, bounded to 60 per page
   */
  function renderResultsView() {
    // Determine filtered lightweight entries
    let filtered = [];
    let titleText = '';

    if (activeState.mode === 'search') {
      const normQuery = normalizeText(activeState.searchQuery);
      titleText = `${i18n.searchResultsFor} "${escapeHtml(activeState.searchQuery)}"${activeState.searchDefinitions ? (i18n.searchDefinitionsSuffix || ' (definitions & related words included)') : ''}`;
      filtered = entries.filter((e) => {
        if (!normQuery) return false;
        if (normalizeText(e.word).includes(normQuery) || normalizeText(displayWord(e)).includes(normQuery)) return true;
        if (Array.isArray(e.derivatives) && e.derivatives.some((d) => d && normalizeText(d.term).includes(normQuery))) return true;
        if (e.tags && Array.isArray(e.tags)) {
          if (e.tags.some((t) => normalizeText(t).includes(normQuery))) return true;
        }
        if (e.theme && normalizeText(e.theme).includes(normQuery)) return true;
        if (activeState.searchDefinitions && definitionIndex) {
          const details = definitionIndex.get(e.id);
          if (details) {
            const related = [...details.definitions, ...details.synonyms, ...details.antonyms];
            if (related.some((value) => normalizeText(value).includes(normQuery))) return true;
          }
        }
        return false;
      });
    } else if (activeState.mode === 'letter') {
      const targetLtr = activeState.value;
      titleText = `${i18n.wordsStartingWith} "${targetLtr}"`;
      filtered = entries.filter((e) => {
        if (!e.word) return false;
        const norm = normalizeText(e.word);
        const first = norm.charAt(0).toUpperCase();
        if (targetLtr === '#') {
          return !/[A-Z]/.test(first);
        }
        return first === targetLtr;
      });
    } else if (activeState.mode === 'category') {
      titleText = `${i18n.category}: ${formatThemeLabel(activeState.value, lang)}${activeState.subValue ? ` → ${formatSubThemeLabel(activeState.subValue, lang)}` : ''}`;
      filtered = entries.filter((e) => {
        if (e.theme !== activeState.value) return false;
        if (activeState.subValue && e.sub_theme !== activeState.subValue) return false;
        return true;
      });
    } else if (activeState.mode === 'level') {
      titleText = `${i18n.level}: ${activeState.value}${activeState.subValue ? ` → ${i18n.category}: ${formatThemeLabel(activeState.subValue, lang)}` : ''}`;
      filtered = entries.filter((e) => {
        if (!entryLevels(e).includes(activeState.value)) return false;
        if (activeState.subValue && e.theme !== activeState.subValue) return false;
        return true;
      });
    } else if (activeState.mode === 'domain') {
      titleText = `${i18n.track}: ${formatDomainLabel(activeState.value, lang)}`;
      filtered = entries.filter((e) => (e.domain || '').includes(activeState.value));
    } else if (activeState.mode === 'favorites') {
      titleText = `${i18n.myFavorites || 'My Saved Favorites'} (${favorites.size})`;
      filtered = entries.filter((e) => favorites.has(e.id));
    } else if (activeState.mode === 'recent') {
      const recents = getRecentlyViewed(lang);
      titleText = `${i18n.recentlyViewedWords || 'Recently Viewed Words'} (${recents.length})`;
      filtered = recents.map((id) => entryMap.get(id)).filter(Boolean);
    }

    // Multi-Facet Filter Application
    if (activeState.filterLevel !== 'ALL') {
      filtered = filtered.filter((e) => e && entryLevels(e).includes(activeState.filterLevel));
    }
    if (activeState.filterForm !== 'ALL') {
      filtered = filtered.filter((e) => e && (e.form || e.pos || e.unit_type) === activeState.filterForm);
    }
    if (activeState.filterSubTheme !== 'ALL') {
      filtered = filtered.filter((e) => e && e.sub_theme === activeState.filterSubTheme);
    }

    // Put exact and prefix matches first. The index is sorted by ID, which is
    // stable but not useful when a short query matches a longer compound.
    if (activeState.mode === 'search') {
      const normQuery = normalizeText(activeState.searchQuery);
      const score = (entry) => {
        if (!entry) return 3;
        const word = normalizeText(entry.word || '');
        const display = normalizeText(displayWord(entry));
        if (word === normQuery || display === normQuery) return 0;
        if (word.startsWith(normQuery) || display.startsWith(normQuery)) return 1;
        return 2;
      };
      filtered = filtered
        .map((entry, index) => ({ entry, index, score: score(entry) }))
        .sort((a, b) => a.score - b.score || a.index - b.index)
        .map((item) => item.entry);
    }

    // Pin the learner's regional form to the top of a search result set.
    if (activeState.mode === 'search' && preferredVariety) {
      const rank = (e) => {
        if (!e) return 2;
        if (Array.isArray(e.region) && e.region.includes(preferredVariety)) return 0;
        if (Array.isArray(e.regional_equivalents)) {
          const sibling = e.regional_equivalents
            .map((id) => entryMap.get(id))
            .find((s) => s && Array.isArray(s.region) && s.region.includes(preferredVariety));
          if (sibling) return 1;
        }
        return 2;
      };
      filtered = filtered
        .map((e, index) => ({ e, index, rank: rank(e) }))
        .sort((a, b) => a.rank - b.rank || a.index - b.index)
        .map((item) => item.e);
    }

    // Show the learner's preferred variety in place of the main form where a
    // verified equivalent exists. Saved and recently viewed entries keep the
    // exact entry the learner stored.
    if (activeState.mode !== 'favorites' && activeState.mode !== 'recent' && preferredVariety) {
      const seen = new Set();
      filtered = filtered
        .map((e) => entryForVariety(e))
        .filter((e) => {
          if (!e || seen.has(e.id)) return false;
          seen.add(e.id);
          return true;
        });
    }

    // Results Header Bar with Back Button
    const headerBar = document.createElement('div');
    headerBar.className = 'cosy-dict-results-header';
    headerBar.innerHTML = `
      <button type="button" class="cosy-dict-back-btn" id="cosy-back-to-home">${escapeHtml(i18n.backToHome || "← Back to Dictionary Home")}</button>
      <h2 class="cosy-dict-results-title">${titleText}</h2>
      <div class="cosy-dict-results-status" role="status" aria-live="polite">${(i18n.showingResults || "Showing {shown} of {total} words").replace("{shown}", Math.min(activeState.visibleCount, filtered.length).toLocaleString()).replace("{total}", filtered.length.toLocaleString()).replace("{word}", pluralLabel(filtered.length, i18n.wordSingular || "word", i18n.words || "words"))}</div>
    `;

    headerBar.querySelector('#cosy-back-to-home').addEventListener('click', () => {
      activeState.mode = 'home';
      activeState.value = null;
      activeState.subValue = null;
      activeState.searchQuery = '';
      activeState.visibleCount = PAGE_SIZE;
      activeState.expandedEntryId = null;
      activeState.filterLevel = 'ALL';
      activeState.filterForm = 'ALL';
      activeState.filterSubTheme = 'ALL';
      searchInput.value = '';
      clearSearchBtn.style.display = 'none';
      renderApp();
    });

    mainEl.appendChild(headerBar);

    if (activeState.mode === 'level') renderDailyCard();

    if (varietyOptions.length > 1 && preferredVariety && languageVarieties && preferredVariety !== languageVarieties.default) {
      const variety = varietyByCode.get(preferredVariety);
      const banner = document.createElement('div');
      banner.className = 'cosy-dict-variety-banner';
      banner.textContent = (i18n.showingVarietyForms || 'Showing {variety} forms where available.').replace('{variety}', variety ? variety.label : preferredVariety);
      mainEl.appendChild(banner);
    }

    // Hierarchical Exploration Chips Section
    if (activeState.mode === 'category' && activeState.value) {
      const subThemesSet = subCategoryMap.get(activeState.value);
      if (subThemesSet && subThemesSet.size > 0) {
        const subNavSection = document.createElement('div');
        subNavSection.className = 'cosy-dict-subnav';

        let subNavHtml = `<div class="cosy-dict-subnav-label">${i18n.subThemesIn} ${escapeHtml(formatThemeLabel(activeState.value, lang))}:</div>`;
        subNavHtml += `<div class="cosy-dict-subnav-chips">`;
        subNavHtml += `<button type="button" class="cosy-dict-chip ${!activeState.subValue ? 'is-active' : ''}" data-subnav="ALL">${escapeHtml(i18n.allSubThemes || "All Sub-Themes")}</button>`;

        for (const st of Array.from(subThemesSet).sort()) {
          const stCount = entries.filter((e) => e.theme === activeState.value && e.sub_theme === st).length;
          const isActive = activeState.subValue === st;
          subNavHtml += `<button type="button" class="cosy-dict-chip ${isActive ? 'is-active' : ''}" data-subnav="${st}">${escapeHtml(formatSlugLabelLocalized(st, lang, 'subTheme'))} (${stCount})</button>`;
        }
        subNavHtml += `</div>`;
        subNavSection.innerHTML = subNavHtml;

        subNavSection.querySelectorAll('[data-subnav]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-subnav');
            activeState.subValue = val === 'ALL' ? null : val;
            activeState.visibleCount = PAGE_SIZE;
            renderApp();
          });
        });

        mainEl.appendChild(subNavSection);
      }
    } else if (activeState.mode === 'level' && activeState.value) {
      const themesSet = levelThemeMap.get(activeState.value);
      if (themesSet && themesSet.size > 0) {
        const subNavSection = document.createElement('div');
        subNavSection.className = 'cosy-dict-subnav';

        let subNavHtml = `<div class="cosy-dict-subnav-label">${i18n.themesInLevel} ${activeState.value}:</div>`;
        subNavHtml += `<div class="cosy-dict-subnav-chips">`;
        subNavHtml += `<button type="button" class="cosy-dict-chip ${!activeState.subValue ? 'is-active' : ''}" data-subnav-theme="ALL">${escapeHtml(i18n.allThemes || "All Themes")}</button>`;

        for (const th of Array.from(themesSet).sort()) {
          const thCount = entries.filter((e) => e.level === activeState.value && e.theme === th).length;
          const isActive = activeState.subValue === th;
          subNavHtml += `<button type="button" class="cosy-dict-chip ${isActive ? 'is-active' : ''}" data-subnav-theme="${th}">${escapeHtml(formatSlugLabelLocalized(th, lang, 'theme'))} (${thCount})</button>`;
        }
        subNavHtml += `</div>`;
        subNavSection.innerHTML = subNavHtml;

        subNavSection.querySelectorAll('[data-subnav-theme]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-subnav-theme');
            activeState.subValue = val === 'ALL' ? null : val;
            activeState.visibleCount = PAGE_SIZE;
            renderApp();
          });
        });

        mainEl.appendChild(subNavSection);
      }
    }

    // Extract available sub-themes in current pre-filtered dataset for toolbar filter dropdown
    const availableSubThemes = Array.from(new Set(filtered.map((e) => e && e.sub_theme).filter(Boolean))).sort();

    // Multi-Facet Filter Toolbar Controls
    const filterToolbar = document.createElement('div');
    filterToolbar.className = 'cosy-dict-filter-toolbar';
    filterToolbar.innerHTML = `
      <span class="cosy-dict-filter-label">${i18n.filterResults}</span>
      <select class="cosy-dict-filter-select" id="cosy-filter-level-select" aria-label="${i18n.level}">
        <option value="ALL" ${activeState.filterLevel === 'ALL' ? 'selected' : ''}>${i18n.allLevels}</option>
        ${ALL_CEFR_LEVELS.map((lvl) => `<option value="${lvl}" ${activeState.filterLevel === lvl ? 'selected' : ''}>${i18n.levelPrefix} ${lvl}</option>`).join('')}
      </select>
      <select class="cosy-dict-filter-select" id="cosy-filter-form-select" aria-label="${i18n.allForms}">
        <option value="ALL" ${activeState.filterForm === 'ALL' ? 'selected' : ''}>${formFilters.ALL}</option>
        <option value="noun" ${activeState.filterForm === 'noun' ? 'selected' : ''}>${formFilters.noun}</option>
        <option value="verb" ${activeState.filterForm === 'verb' ? 'selected' : ''}>${formFilters.verb}</option>
        <option value="adjective" ${activeState.filterForm === 'adjective' ? 'selected' : ''}>${formFilters.adjective}</option>
        <option value="adverb" ${activeState.filterForm === 'adverb' ? 'selected' : ''}>${formFilters.adverb}</option>
        <option value="phrase" ${activeState.filterForm === 'phrase' ? 'selected' : ''}>${formFilters.phrase}</option>
        <option value="idiom" ${activeState.filterForm === 'idiom' ? 'selected' : ''}>${formFilters.idiom}</option>
        <option value="pronoun" ${activeState.filterForm === 'pronoun' ? 'selected' : ''}>${formFilters.pronoun}</option>
        <option value="determiner" ${activeState.filterForm === 'determiner' ? 'selected' : ''}>${formFilters.determiner}</option>
        <option value="preposition" ${activeState.filterForm === 'preposition' ? 'selected' : ''}>${formFilters.preposition}</option>
        <option value="conjunction" ${activeState.filterForm === 'conjunction' ? 'selected' : ''}>${formFilters.conjunction}</option>
        <option value="interjection" ${activeState.filterForm === 'interjection' ? 'selected' : ''}>${formFilters.interjection}</option>
        <option value="number" ${activeState.filterForm === 'number' ? 'selected' : ''}>${formFilters.number}</option>
        <option value="proverb" ${activeState.filterForm === 'proverb' ? 'selected' : ''}>${formFilters.proverb}</option>
      </select>
      ${
        availableSubThemes.length > 0
          ? `
        <select class="cosy-dict-filter-select" id="cosy-filter-subtheme-select" aria-label="${i18n.subTheme}">
          <option value="ALL" ${activeState.filterSubTheme === 'ALL' ? 'selected' : ''}>${i18n.allSubThemes}</option>
          ${availableSubThemes.map((st) => `<option value="${st}" ${activeState.filterSubTheme === st ? 'selected' : ''}>${escapeHtml(formatSubThemeLabel(st, lang))}</option>`).join('')}
        </select>
      `
          : ''
      }
    `;

    filterToolbar.querySelector('#cosy-filter-level-select').addEventListener('change', (e) => {
      activeState.filterLevel = e.target.value;
      activeState.visibleCount = PAGE_SIZE;
      renderApp();
    });

    const subThemeSelect = filterToolbar.querySelector('#cosy-filter-subtheme-select');
    if (subThemeSelect) {
      subThemeSelect.addEventListener('change', (e) => {
        activeState.filterSubTheme = e.target.value;
        activeState.visibleCount = PAGE_SIZE;
        renderApp();
      });
    }

    filterToolbar.querySelector('#cosy-filter-form-select').addEventListener('change', (e) => {
      activeState.filterForm = e.target.value;
      activeState.visibleCount = PAGE_SIZE;
      renderApp();
    });

    // Add Export Favorites button if viewing Favorites
    if (activeState.mode === 'favorites' && favorites.size > 0) {
      const exportBtn = document.createElement('button');
      exportBtn.type = 'button';
      exportBtn.className = 'cosy-dict-export-btn';
      exportBtn.innerHTML = i18n.exportList || 'Export my list (CSV)';
      exportBtn.addEventListener('click', () => {
        const favEntries = Array.from(favorites).map((id) => entryMap.get(id)).filter(Boolean);
        if (favEntries.length === 0) return;

        let csvLines = ['ID,Headword,Form,Level,Theme'];
        for (const entry of favEntries) {
          const row = [
            `"${entry.id || ''}"`,
            `"${(entry.word || '').replace(/"/g, '""')}"`,
            `"${(entry.form || entry.pos || entry.unit_type || '').replace(/"/g, '""')}"`,
            `"${(entry.level || '').replace(/"/g, '""')}"`,
            `"${(entry.theme || '').replace(/"/g, '""')}"`
          ].join(',');
          csvLines.push(row);
        }

        const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `cosydictionary_favorites_${lang}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      });
      filterToolbar.appendChild(exportBtn);
    }

    mainEl.appendChild(filterToolbar);

    if (filtered.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'cosy-dict-empty';
      emptyEl.textContent = i18n.noMatchingWords || 'No matching words found for this selection.';
      mainEl.appendChild(emptyEl);
      return;
    }

    // Slice to bounded page limit (~60 entries max per view)
    const visibleEntries = filtered.slice(0, activeState.visibleCount);

    const listContainer = document.createElement('div');
    listContainer.className = 'cosy-dict-results-list';

    for (const entry of visibleEntries) {
      const isExpanded = activeState.expandedEntryId === entry.id;
      const card = createLightweightCard(entry, {
        isExpanded,
        favorites,
        onToggleFavorite: (id, isFav) => {
          if (isFav) favorites.add(id);
          else favorites.delete(id);
          saveFavorites(lang, favorites);
          renderApp();
        },
        onExpand: async (id) => {
          if (activeState.expandedEntryId === id) {
            activeState.expandedEntryId = null;
            renderApp();
            return;
          }

          activeState.expandedEntryId = id;
          addRecentlyViewed(lang, id);
          renderApp();

          // On-demand resolution of full entry
          if (!resolvedFullEntries.has(id)) {
            const full = await resolveVocab(id, { baseUrl });
            if (full) {
              resolvedFullEntries.set(id, full);
              if (activeState.expandedEntryId === id) {
                renderApp();
              }
            }
          }
        }
      });

      listContainer.appendChild(card);
    }

    mainEl.appendChild(listContainer);

    // "Show More" Capped Pagination Button if results > visibleCount
    if (filtered.length > activeState.visibleCount) {
      const loadMoreContainer = document.createElement('div');
      loadMoreContainer.className = 'cosy-dict-load-more-container';

      const loadMoreBtn = document.createElement('button');
      loadMoreBtn.type = 'button';
      loadMoreBtn.className = 'cosy-dict-load-more-btn';
      loadMoreBtn.textContent = `${i18n.showMore || 'Show More'} (${filtered.length - activeState.visibleCount} ${i18n.remaining || 'remaining'})`;

      loadMoreBtn.addEventListener('click', () => {
        activeState.visibleCount += PAGE_SIZE;
        renderApp();
      });

      loadMoreContainer.appendChild(loadMoreBtn);
      mainEl.appendChild(loadMoreContainer);
    }

    // Hydrate DOM elements if needed
    hydrateVocabElements(mainEl, { baseUrl });
  }

  function grammarGlanceItems(entry, lang) {
    const form = entry.form || entry.pos || '';
    const items = [];
    const push = (value, title) => {
      if (value === undefined || value === null || String(value).trim() === '') return;
      items.push({ value: String(value), title: title || '' });
    };

    if (form === 'noun') {
      if (entry.article) push(entry.article, grammarLabel(lang, 'article'));
      else if (entry.gender) push(formatGenderLabel(entry.gender, lang), grammarLabel(lang, 'gender'));
      if (entry.plural_form) push(`${grammarLabel(lang, 'plural')}: ${entry.plural_form}`, grammarLabel(lang, 'plural'));
    } else if (form === 'verb' || form === 'phrasal_verb') {
      if (entry.transitivity) push(formatTransitivityLabel(entry.transitivity, lang), grammarLabel(lang, 'transitivity'));
      if (Array.isArray(entry.valency) && entry.valency.length) {
        push(`+ ${entry.valency.join(', ')}`, grammarLabel(lang, 'valency'));
      }
      if (entry.auxiliary) push(entry.auxiliary, grammarLabel(lang, 'auxiliary'));
      if (entry.separable === true) push(grammarLabel(lang, 'separable'), grammarLabel(lang, 'separable'));
      if (entry.governs_case) push(`+ ${formatCaseLabel(entry.governs_case)}`, grammarLabel(lang, 'case'));
    } else if (form === 'postposition') {
      const governs = entry.morphology?.governs_case ?? entry.governs_case;
      if (governs) push(`+ ${formatCaseLabel(governs)}`, grammarLabel(lang, 'case'));
    } else if (form === 'adjective' || form === 'adverb') {
      const comparative = entry.morphology?.comparative ?? entry.comparative;
      const superlative = entry.morphology?.superlative ?? entry.superlative;
      if (comparative) push(comparative, grammarLabel(lang, 'comparative'));
      if (superlative) push(superlative, grammarLabel(lang, 'superlative'));
    }
    return items;
  }

  function renderGrammarBlock(entry, lang) {
    const form = entry.form || entry.pos || '';
    const rows = [];
    const add = (label, value) => {
      if (value === undefined || value === null || String(value).trim() === '') return;
      rows.push([label, String(value)]);
    };

    if (form === 'noun') {
      add(grammarLabel(lang, 'article'), entry.article);
      add(grammarLabel(lang, 'gender'), entry.gender ? formatGenderLabel(entry.gender, lang) : '');
      add(grammarLabel(lang, 'plural'), entry.plural_form);
      add(grammarLabel(lang, 'countability'), entry.countability ? formatCountabilityLabel(entry.countability, lang) : '');
    } else if (form === 'verb' || form === 'phrasal_verb') {
      add(grammarLabel(lang, 'transitivity'), entry.transitivity ? formatTransitivityLabel(entry.transitivity, lang) : '');
      add(grammarLabel(lang, 'valency'), Array.isArray(entry.valency) && entry.valency.length ? entry.valency.join(', ') : '');
      add(grammarLabel(lang, 'auxiliary'), entry.auxiliary);
      add(grammarLabel(lang, 'separable'), typeof entry.separable === 'boolean' ? grammarLabel(lang, entry.separable ? 'yes' : 'no') : '');
      add(grammarLabel(lang, 'case'), entry.governs_case ? formatCaseLabel(entry.governs_case) : '');
      if (entry.present_forms && typeof entry.present_forms === 'object') {
        add(grammarLabel(lang, 'presentForms'), Object.values(entry.present_forms).filter(Boolean).join(' · '));
      }
      add(grammarLabel(lang, 'participle'), entry.present_participle);
    } else if (form === 'postposition') {
      const governs = entry.morphology?.governs_case ?? entry.governs_case;
      add(grammarLabel(lang, 'case'), governs ? formatCaseLabel(governs) : '');
    } else if (form === 'adjective' || form === 'adverb') {
      add(grammarLabel(lang, 'comparative'), entry.morphology?.comparative ?? entry.comparative);
      add(grammarLabel(lang, 'superlative'), entry.morphology?.superlative ?? entry.superlative);
    }

    if (!rows.length) return '';
    return `<div class="cosy-dict-grammar-block"><div class="cosy-dict-grammar-title">${escapeHtml(grammarLabel(lang, 'grammar'))}</div><dl>${rows
      .map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`)
      .join('')}</dl></div>`;
  }

  /**
   * Creates a Lightweight Card Element with On-Demand Expanded Details.
   */
  function createLightweightCard(lightweightEntry, context) {
    const { isExpanded, favorites, onToggleFavorite, onExpand } = context;
    const isFav = favorites.has(lightweightEntry.id);
    const fullEntry = resolvedFullEntries.get(lightweightEntry.id);
    const i18n = getI18n(lang);

    const card = document.createElement('article');
    card.className = `cosy-dict-card ${isExpanded ? 'is-expanded' : ''}`;
    card.setAttribute('data-entry-id', lightweightEntry.id);
    const posKey = lightweightEntry.form || lightweightEntry.pos;
    if (posKey) card.setAttribute('data-form', posKey);

    // Card Header Row
    const header = document.createElement('div');
    header.className = 'cosy-dict-card-header';

    const titleGroup = document.createElement('div');
    titleGroup.className = 'cosy-dict-title-group';

    if (lightweightEntry.image || lightweightEntry.emoji) {
      titleGroup.appendChild(entryGlyphElement(lightweightEntry));
    }

    const wordSpan = document.createElement('h3');
    wordSpan.className = 'cosy-dict-headword';
    wordSpan.textContent = displayWord(lightweightEntry) || lightweightEntry.id;
    titleGroup.appendChild(wordSpan);

    if (lightweightEntry.sense_label) {
      const senseSpan = document.createElement('span');
      senseSpan.className = 'cosy-dict-sense-label';
      senseSpan.textContent = lightweightEntry.sense_label;
      titleGroup.appendChild(senseSpan);
    }

    const formKey = lightweightEntry.form || lightweightEntry.pos || lightweightEntry.unit_type;
    if (formKey) {
      const formBadge = document.createElement('span');
      formBadge.className = 'cosy-dict-badge cosy-dict-badge-form';
      formBadge.textContent = formatSlugLabelLocalized(formKey, lang, 'form');
      titleGroup.appendChild(formBadge);
    }

    if (lightweightEntry.level) {
      const lvlBadge = document.createElement('span');
      lvlBadge.className = `cosy-dict-badge cosy-dict-badge-level cosy-dict-level-${lightweightEntry.level.toLowerCase()}`;
      lvlBadge.textContent = lightweightEntry.level;
      titleGroup.appendChild(lvlBadge);
    }

    if (Array.isArray(lightweightEntry.region) && lightweightEntry.region.length) {
      for (const code of lightweightEntry.region) {
        const variety = varietyByCode.get(code);
        const regionBadge = document.createElement('span');
        regionBadge.className = 'cosy-dict-badge cosy-dict-badge-region';
        regionBadge.textContent = variety ? variety.short : code;
        titleGroup.appendChild(regionBadge);
      }
    }

    header.appendChild(titleGroup);

    // Actions Group: Star Favorite + Expand Details Button
    const actionsGroup = document.createElement('div');
    actionsGroup.className = 'cosy-dict-card-actions';

    const favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = `cosy-dict-star-btn ${isFav ? 'is-favorite' : ''}`;
    favBtn.setAttribute('aria-label', isFav ? (i18n.removeFavorite || 'Remove from favorites') : (i18n.addFavorite || 'Add to favorites'));
    favBtn.setAttribute('aria-pressed', isFav ? 'true' : 'false');
    favBtn.textContent = isFav ? '★' : '☆';
    favBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      onToggleFavorite(lightweightEntry.id, !isFav);
    });

    const expandBtn = document.createElement('button');
    expandBtn.type = 'button';
    expandBtn.className = 'cosy-dict-expand-btn';
    expandBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    expandBtn.setAttribute('aria-controls', `cosy-entry-details-${String(lightweightEntry.id).replace(/[^a-zA-Z0-9_-]/g, '-')}`);
    expandBtn.textContent = isExpanded ? `${i18n.hideDetails || 'Hide Details'} ▲` : `${i18n.viewDetails || 'View Details'} ▼`;
    expandBtn.addEventListener('click', () => {
      onExpand(lightweightEntry.id);
    });

    actionsGroup.appendChild(favBtn);
    actionsGroup.appendChild(expandBtn);
    header.appendChild(actionsGroup);

    card.appendChild(header);

    const glanceItems = grammarGlanceItems(lightweightEntry, lang);
    if (glanceItems.length) {
      const glance = document.createElement('div');
      glance.className = 'cosy-dict-grammar-glance';
      for (const item of glanceItems) {
        const chip = document.createElement('span');
        chip.className = 'cosy-dict-grammar-chip';
        chip.textContent = item.value;
        if (item.title) chip.title = item.title;
        glance.appendChild(chip);
      }
      card.appendChild(glance);
    }

    if (varietyOptions.length > 1 && preferredVariety && languageVarieties && preferredVariety !== languageVarieties.default && variantSiblings.has(lightweightEntry.id)) {
      const varietyNote = document.createElement('div');
      varietyNote.className = 'cosy-dict-variety-note';
      const label = varietyByCode.get(preferredVariety)?.label || preferredVariety;
      varietyNote.textContent = `${i18n.preferredVariety || 'Preferred variety'}: ${label}`;
      card.appendChild(varietyNote);
    }

    // Category, Sub-Theme & Domain Tags Row
    if (lightweightEntry.domain || lightweightEntry.theme || lightweightEntry.sub_theme) {
      const tagsRow = document.createElement('div');
      tagsRow.className = 'cosy-dict-tags-row';
      if (lightweightEntry.theme) {
        tagsRow.innerHTML += `<span class="cosy-dict-tag-chip">${i18n.category}: ${escapeHtml(formatThemeLabel(lightweightEntry.theme, lang))}</span>`;
      }
      if (lightweightEntry.sub_theme) {
        tagsRow.innerHTML += `<span class="cosy-dict-tag-chip cosy-dict-tag-subtheme" style="background: rgba(65, 107, 73, 0.1); color: var(--cosy-dict-accent, #416b49);">${i18n.subTheme}: ${escapeHtml(formatSubThemeLabel(lightweightEntry.sub_theme, lang))}</span>`;
      }
      if (lightweightEntry.domain) {
        const doms = lightweightEntry.domain.split(',').map((d) => d.trim());
        for (const d of doms) {
          if (d) {
            tagsRow.innerHTML += `<span class="cosy-dict-tag-chip cosy-dict-tag-domain">${i18n.domain}: ${escapeHtml(formatDomainLabel(d, lang))}</span>`;
          }
        }
      }
      card.appendChild(tagsRow);
    }

    // Expanded Detailed Content (On-Demand)
    if (isExpanded) {
      const detailsBox = document.createElement('div');
      detailsBox.className = 'cosy-dict-expanded-details';
      detailsBox.id = `cosy-entry-details-${String(lightweightEntry.id).replace(/[^a-zA-Z0-9_-]/g, '-')}`;

      if (!fullEntry) {
        detailsBox.innerHTML = `
          <div class="cosy-dict-loading-details">
            <div class="cosy-dict-spinner" aria-hidden="true"></div>
            <span>${i18n.fetchingDetails || 'Fetching full definition & examples...'}</span>
          </div>
        `;
      } else {
        // Render Resolved Full Entry Details
        let html = '';

        // IPA & Audio
        const preferredKey = preferredVariety ? preferredVariety.toLowerCase() : null;
        const displayIpa = transcriptionText(fullEntry, preferredKey);
        const displayTranslit = fullEntry.transliteration;
        if (displayIpa || displayTranslit || fullEntry.audio) {
          html += `<div class="cosy-dict-meta-row">`;
          if (displayIpa) {
            const ipaText = displayIpa.startsWith('/') && displayIpa.endsWith('/')
              ? displayIpa
              : `/ ${displayIpa} /`;
            html += `<span class="cosy-dict-ipa">${escapeHtml(ipaText)}</span>`;
          } else if (displayTranslit) {
            html += `<span class="cosy-dict-ipa cosy-dict-translit" title="${escapeHtml(i18n.transliteration || 'Transliteration')}">${escapeHtml(displayTranslit)}</span>`;
          }
          if (fullEntry.audio) {
            html += `<button type="button" class="cosy-dict-audio-btn" data-audio-url="${escapeHtml(fullEntry.audio)}">${escapeHtml(i18n.playAudio || "Play audio")}</button>`;
          } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            html += `<button type="button" class="cosy-dict-audio-btn" data-speech-text="${escapeHtml(displayWord(fullEntry))}">${escapeHtml(i18n.listen || "Listen")}</button>`;
          }
          html += `</div>`;
        }

        // Secondary part-of-speech role (e.g. an idiom used as a verb).
        if (fullEntry.pos && fullEntry.pos !== fullEntry.form) {
          const posLabel = formatSlugLabelLocalized(fullEntry.pos, lang, 'form');
          html += `<div class="cosy-dict-meta-row cosy-dict-pos-row"><span class="cosy-dict-badge cosy-dict-badge-pos">${escapeHtml(posLabel)}</span></div>`;
        }

        // Grammar at a glance: article, gender, plural, verb profile.
        html += renderGrammarBlock(fullEntry, lang);

        // Definitions
        const viewLevel = fullEntry.level || fullEntry.introduced_at;
        const definitions = viewDefinitions(fullEntry, viewLevel);
        if (definitions.length > 0) {
          html += `<ol class="cosy-dict-definitions">`;
          for (const def of definitions) {
            html += `<li>${escapeHtml(def)}</li>`;
          }
          html += `</ol>`;
        }

        // Regional usage notes for entries without a linked sibling form.
        const siblingVariants = variantSiblings.get(fullEntry.id) || [];
        if (siblingVariants.length === 0 && fullEntry.regional_notes && typeof fullEntry.regional_notes === 'object') {
          const notes = Object.entries(fullEntry.regional_notes);
          if (notes.length) {
            html += `<div class="cosy-dict-regional-notes">`;
            html += `<div class="cosy-dict-regional-notes-title">${escapeHtml(i18n.regionalUsage || "Regional usage")}</div>`;
            for (const [code, note] of notes) {
              const label = varietyByCode.get(code)?.label || code;
              html += `<div class="cosy-dict-regional-note"><span class="cosy-dict-regional-note-region">${escapeHtml(label)}:</span> ${escapeHtml(note)}</div>`;
            }
            html += `</div>`;
          }
        }

        // Example Sentences
        const examples = viewExamples(fullEntry, viewLevel);
        if (examples.length > 0) {
          html += `<div class="cosy-dict-examples">`;
          for (const ex of examples) {
            html += `<blockquote class="cosy-dict-example-item">"${escapeHtml(ex)}"</blockquote>`;
          }
          html += `</div>`;
        }

        // Regional variants
        const variantEntries = [fullEntry, ...(variantSiblings.get(fullEntry.id) || [])];
        const uniqueVariants = [];
        const seenVariantIds = new Set();
        for (const variant of variantEntries) {
          if (!variant || !variant.id || seenVariantIds.has(variant.id)) continue;
          seenVariantIds.add(variant.id);
          uniqueVariants.push(variant);
        }
        if (uniqueVariants.length > 1) {
          html += `<div class="cosy-dict-variants">`;
          html += `<div class="cosy-dict-variants-title">${escapeHtml(i18n.regionalVariants || "Regional variants")}</div>`;
          for (const variant of uniqueVariants) {
            const codes = Array.isArray(variant.region) ? variant.region : [];
            const labels = codes.map((code) => (varietyByCode.get(code)?.label || code)).join(' / ') || 'Regional';
            const isCurrent = variant.id === fullEntry.id;
            const isPreferred = preferredVariety && codes.includes(preferredVariety);
            const note = variant.regional_notes && preferredVariety ? variant.regional_notes[preferredVariety] : null;
            html += `<div class="cosy-dict-variant-row${isPreferred ? ' is-preferred' : ''}">`;
            html += `<span class="cosy-dict-variant-region">${escapeHtml(labels)}</span>`;
            html += `<span class="cosy-dict-variant-word">${escapeHtml(displayWord(variant))}</span>`;
            const variantPron = transcriptionText(variant) || variant.transliteration;
            if (variantPron) {
              html += `<span class="cosy-dict-variant-ipa">${escapeHtml(variantPron)}</span>`;
            }
            if (isCurrent) {
              html += `<span class="cosy-dict-variant-current">${escapeHtml(i18n.current || "Current")}</span>`;
            } else {
              html += `<button type="button" class="cosy-dict-variant-add" data-variant-add="${escapeHtml(variant.id)}">${escapeHtml(i18n.addToList || "Add to My List")}</button>`;
            }
            if (note) {
              html += `<div class="cosy-dict-variant-note">${escapeHtml(note)}</div>`;
            }
            html += `</div>`;
          }
          html += `</div>`;
        }

        const formFields = [
          [formFieldLabels.feminine, fullEntry.feminine],
          [formFieldLabels.feminine_plural, fullEntry.feminine_plural],
          [formFieldLabels.masculine_plural, fullEntry.masculine_plural],
          [formFieldLabels.neuter, fullEntry.neuter],
          [formFieldLabels.neuter_plural, fullEntry.neuter_plural],
          [formFieldLabels.plural, fullEntry.plural_form]
        ].filter(([, value]) => typeof value === 'string' && value.trim().length > 0);
        if (formFields.length > 0) {
          html += `<div class="cosy-dict-chips-row"><div class="cosy-dict-chip-group"><span class="cosy-dict-chip-label">${i18n.formsLabel || 'Forms'}:</span>`;
          for (const [label, value] of formFields) {
            html += `<span class="cosy-dict-chip cosy-dict-chip-form">${escapeHtml(label)}: ${escapeHtml(value)}</span>`;
          }
          html += `</div></div>`;
        }

        const shortFormLabels = i18n.shortFormLabels || {
          masculine: 'Masculine',
          feminine: 'Feminine',
          neuter: 'Neuter',
          plural: 'Plural'
        };
        const shortForms = fullEntry.short_forms && typeof fullEntry.short_forms === 'object'
          ? [
            [shortFormLabels.masculine, fullEntry.short_forms.masculine],
            [shortFormLabels.feminine, fullEntry.short_forms.feminine],
            [shortFormLabels.neuter, fullEntry.short_forms.neuter],
            [shortFormLabels.plural, fullEntry.short_forms.plural]
          ].filter(([, value]) => typeof value === 'string' && value.trim().length > 0)
          : [];
        if (shortForms.length > 0) {
          html += `<div class="cosy-dict-chips-row"><div class="cosy-dict-chip-group"><span class="cosy-dict-chip-label">${i18n.shortFormsLabel || 'Short forms'}:</span>`;
          for (const [label, value] of shortForms) {
            html += `<span class="cosy-dict-chip cosy-dict-chip-form">${escapeHtml(label)}: ${escapeHtml(value)}</span>`;
          }
          html += `</div></div>`;
        }

        const relationWords = (ids) => (Array.isArray(ids) ? ids : [])
          .map((id) => entryMap.get(id)?.word || '')
          .filter(Boolean);
        const synonyms = entryRelations([...relationWords(fullEntry.synonym_ids), ...(fullEntry.unresolved_synonyms || [])]);
        const antonyms = entryRelations([...relationWords(fullEntry.antonym_ids), ...(fullEntry.unresolved_antonyms || [])]);
        if (synonyms.length > 0 || antonyms.length > 0) {
          html += `<div class="cosy-dict-chips-row">`;
          if (synonyms.length > 0) {
            html += `<div class="cosy-dict-chip-group"><span class="cosy-dict-chip-label">${escapeHtml(i18n.synonyms || "Synonyms")}:</span>`;
            for (const syn of synonyms) {
              html += `<span class="cosy-dict-chip cosy-dict-chip-synonym">${escapeHtml(syn)}</span>`;
            }
            html += `</div>`;
          }
          if (antonyms.length > 0) {
            html += `<div class="cosy-dict-chip-group"><span class="cosy-dict-chip-label">${escapeHtml(i18n.antonyms || "Antonyms")}:</span>`;
            for (const ant of antonyms) {
              html += `<span class="cosy-dict-chip cosy-dict-chip-antonym">${escapeHtml(ant)}</span>`;
            }
            html += `</div>`;
          }
          html += `</div>`;
        }

        const derivatives = Array.isArray(fullEntry.derivatives)
          ? fullEntry.derivatives.filter((item) => item && typeof item.term === 'string' && item.term.trim().length > 0)
          : [];
        if (derivatives.length > 0) {
          const formOrder = { noun: 0, verb: 1, adjective: 2, adverb: 3 };
          const orderedDerivatives = derivatives.slice().sort((a, b) => {
            const aGerund = /ing$/i.test(a.term) ? 1 : 0;
            const bGerund = /ing$/i.test(b.term) ? 1 : 0;
            if (aGerund !== bGerund) return aGerund - bGerund;
            const aLinked = a.entry ? 1 : 0;
            const bLinked = b.entry ? 1 : 0;
            if (aLinked !== bLinked) return bLinked - aLinked;
            const aForm = formOrder[a.form] ?? 9;
            const bForm = formOrder[b.form] ?? 9;
            if (aForm !== bForm) return aForm - bForm;
            return a.term.localeCompare(b.term);
          });
          html += `<div class="cosy-dict-chips-row"><div class="cosy-dict-chip-group"><span class="cosy-dict-chip-label">${i18n.wordFamily || 'Word family'}:</span>`;
          for (const item of orderedDerivatives) {
            const suffix = item.form ? ` (${escapeHtml(formatFormLabel(item.form, lang))})` : '';
            const label = `${escapeHtml(item.term)}${suffix}`;
            const note = item.meaning_shift ? escapeHtml(item.meaning_shift) : '';
            if (item.entry) {
              const title = note ? `${note} — ${i18n.open || 'Open'} ${escapeHtml(item.term)}` : `${i18n.open || 'Open'} ${escapeHtml(item.term)}`;
              html += `<button type="button" class="cosy-dict-chip cosy-dict-chip-derivative cosy-dict-chip-link" data-derivative-entry="${escapeHtml(item.entry)}" data-derivative-term="${escapeHtml(item.term)}" title="${title}">${label}</button>`;
            } else {
              const title = note ? ` title="${note}"` : '';
              html += `<span class="cosy-dict-chip cosy-dict-chip-derivative"${title}>${label}</span>`;
            }
          }
          html += `</div></div>`;
        }

        const entryTools = cosytoolsToolsForEntry(cosytoolsCatalog, lang, fullEntry.form || fullEntry.pos);
        if (entryTools.length) {
          html += renderCosytoolsLinks(cosytoolsCatalog, entryTools, i18n.practiseInCosytools || 'Practise in COSYtools', lang);
        }

        detailsBox.innerHTML = html;

        detailsBox.querySelectorAll('[data-variant-add]').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const variantId = btn.getAttribute('data-variant-add');
            if (!variantId) return;
            favorites.add(variantId);
            saveFavorites(lang, favorites);
            renderApp();
          });
        });

        detailsBox.querySelectorAll('[data-derivative-entry]').forEach((chip) => {
          chip.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetId = chip.getAttribute('data-derivative-entry');
            const targetTerm = chip.getAttribute('data-derivative-term');
            if (!targetId || !targetTerm) return;
            const targetEntry = entryMap.get(targetId);
            const query = targetEntry && targetEntry.word ? targetEntry.word : targetTerm;
            searchInput.value = query;
            activeState.mode = 'search';
            activeState.searchQuery = query;
            activeState.expandedEntryId = targetId;
            activeState.visibleCount = Math.max(activeState.visibleCount || 60, 120);
            renderApp();
            if (!resolvedFullEntries.has(targetId)) {
              resolveVocab(targetId, { baseUrl }).then((full) => {
                if (!full) return;
                resolvedFullEntries.set(targetId, full);
                if (activeState.expandedEntryId === targetId) renderApp();
              });
            }
            requestAnimationFrame(() => {
              const target = document.querySelector(`[data-entry-id="${targetId}"]`);
              if (target) target.scrollIntoView({ block: 'center' });
            });
          });
        });

        // Speech locale mapping table for 14 ISO languages
        const speechLocales = {
          en: 'en-US',
          fr: 'fr-FR',
          it: 'it-IT',
          de: 'de-DE',
          ru: 'ru-RU',
          el: 'el-GR',
          es: 'es-ES',
          pt: 'pt-PT',
          hy: 'hy-AM',
          ka: 'ka-GE',
          br: 'fr-FR',
          cv: 'ru-RU',
          ba: 'ru-RU',
          tt: 'ru-RU'
        };

        // Audio Handler
        const audioBtn = detailsBox.querySelector('.cosy-dict-audio-btn');
        if (audioBtn) {
          audioBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const audioUrl = audioBtn.getAttribute('data-audio-url');
            const speechText = audioBtn.getAttribute('data-speech-text');
            if (audioUrl) {
              new Audio(audioUrl).play().catch((err) => console.warn(err));
            } else if (speechText && typeof window !== 'undefined' && 'speechSynthesis' in window) {
              window.speechSynthesis.cancel();
              const u = new SpeechSynthesisUtterance(speechText);
              const preferredSpeech = preferredVariety && varietyByCode.get(preferredVariety)
                ? varietyByCode.get(preferredVariety).speech
                : null;
              u.lang = preferredSpeech || speechLocales[lang] || lang;
              window.speechSynthesis.speak(u);
            }
          });
        }
      }

      card.appendChild(detailsBox);
    }

    return card;
  }

  // Initial App Render
  renderApp();
}

// Auto-initialize on DOM ready
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const autoInit = () => {
    const els = document.querySelectorAll('[data-dictionary-lang]');
    els.forEach((el) => {
      if (!el.hasAttribute('data-dictionary-initialized')) initDictionaryUI(el);
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoInit);
  } else {
    autoInit();
  }
}
