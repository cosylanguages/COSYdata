import fs from 'fs';

function withCefrViews(entry) {
  const { definitions, examples, usage_note, levels, ...rest } = entry;
  const view = { definitions };
  if (Array.isArray(examples)) view.examples = examples;
  if (typeof usage_note === 'string') view.usage_note = usage_note;
  return { ...rest, introduced_at: entry.level, cefr_views: { [entry.level]: view } };
}

const b1Abstract = [
  {
    id: "fr:developpement:noun",
    word: "développement",
    language: "fr",
    form: "noun",
    level: "B1",
    concept: "en:development:noun",
    definitions: ["l'action de faire croître, de progresser ou de se perfectionner au fil du temps"],
    examples: ["Le développement économique de la région favorise la création de nombreux emplois."],
    theme: "descriptors",
    sub_theme: "quality_condition",
    updated: "2025-05-20",
    transcription: "/de.vlɔp.mɑ̃/",
    emoji: "📈",
    gender: "masculine",
    article: "le",
    countability: "countable",
    plural_form: "développements",
    unresolved_synonyms: ["croissance", "progression"],
    unresolved_antonyms: ["déclin"]
  },
  {
    id: "fr:progres:noun",
    word: "progrès",
    language: "fr",
    form: "noun",
    level: "B1",
    concept: "en:progress:noun",
    definitions: ["une amélioration ou un changement positif vers un état supérieur"],
    examples: ["L'étudiante a fait des progrès remarquables en expression orale ce trimestre."],
    theme: "descriptors",
    sub_theme: "quality_condition",
    updated: "2025-05-20",
    transcription: "/pʁɔ.ɡʁɛ/",
    emoji: "🚀",
    gender: "masculine",
    article: "le",
    countability: "uncountable",
    unresolved_synonyms: ["amélioration", "avancement"],
    unresolved_antonyms: ["régression"]
  },
  {
    id: "fr:solution:noun",
    word: "solution",
    language: "fr",
    form: "noun",
    level: "B1",
    concept: "en:solution:noun",
    definitions: ["un moyen efficace de résoudre un problème ou une difficulté donnée"],
    examples: ["L'équipe a trouvé une solution rapide pour réparer la panne technique."],
    theme: "descriptors",
    sub_theme: "quality_condition",
    updated: "2025-05-20",
    transcription: "/sɔ.ly.sjɔ̃/",
    emoji: "💡",
    gender: "feminine",
    article: "la",
    countability: "countable",
    plural_form: "solutions",
    unresolved_synonyms: ["issue", "réponse"],
    no_antonym: true
  }
];

const b1Communication = [
  {
    id: "fr:debat:noun",
    word: "débat",
    language: "fr",
    form: "noun",
    level: "B1",
    concept: "en:debate:noun",
    definitions: ["une discussion organisée sur une question sujette à des opinions divergentes"],
    examples: ["Les candidats ont participé à un débat animé sur l'avenir de l'éducation."],
    theme: "communication",
    sub_theme: "social_interaction",
    updated: "2025-05-20",
    transcription: "/de.ba/",
    emoji: "💬",
    gender: "masculine",
    article: "le",
    countability: "countable",
    plural_form: "débats",
    unresolved_synonyms: ["discussion", "délibération"],
    no_antonym: true
  },
  {
    id: "fr:argument:noun",
    word: "argument",
    language: "fr",
    form: "noun",
    level: "B1",
    concept: "en:argument:noun",
    definitions: ["une preuve ou une raison présentée pour soutenir ou réfuter une affirmation"],
    examples: ["Son argument principal reposait sur des données scientifiques récentes et vérifiées."],
    theme: "communication",
    sub_theme: "social_interaction",
    updated: "2025-05-20",
    transcription: "/aʁ.ɡy.mɑ̃/",
    emoji: "📝",
    gender: "masculine",
    article: "l'",
    countability: "countable",
    plural_form: "arguments",
    unresolved_synonyms: ["preuve", "raisonnement"],
    no_antonym: true
  }
];

const b1Emotions = [
  {
    id: "fr:inquietude:noun",
    word: "inquiétude",
    language: "fr",
    form: "noun",
    level: "B1",
    concept: "en:anxiety:noun",
    definitions: ["un sentiment de crainte ou de trouble causé par l'incertitude"],
    examples: ["Son inquiétude a diminué lorsqu'elle a reçu le message rassurant de sa famille."],
    theme: "emotions",
    sub_theme: "personality_traits",
    updated: "2025-05-20",
    transcription: "/ɛ̃.kje.tyd/",
    emoji: "😟",
    gender: "feminine",
    article: "l'",
    countability: "countable",
    plural_form: "inquiétudes",
    unresolved_synonyms: ["anxiété", "préoccupation"],
    unresolved_antonyms: ["sérénité", "calme"]
  },
  {
    id: "fr:satisfaction:noun",
    word: "satisfaction",
    language: "fr",
    form: "noun",
    level: "B1",
    concept: "en:satisfaction:noun",
    definitions: ["un sentiment de plaisir résultant de l'accomplissement d'un désir ou besoin"],
    examples: ["Le client a exprimé sa grande satisfaction quant à la qualité du service."],
    theme: "emotions",
    sub_theme: "personality_traits",
    updated: "2025-05-20",
    transcription: "/sa.tis.fak.sjɔ̃/",
    emoji: "😊",
    gender: "feminine",
    article: "la",
    countability: "uncountable",
    unresolved_synonyms: ["contentement", "plaisir"],
    unresolved_antonyms: ["insatisfaction", "déception"]
  }
];

const b1Environment = [
  {
    id: "fr:biodiversite:noun",
    word: "biodiversité",
    language: "fr",
    form: "noun",
    level: "B1",
    concept: "en:biodiversity:noun",
    definitions: ["la variété des espèces vivantes et de leurs écosystèmes sur la Terre"],
    examples: ["La préservation des forêts tropicales est essentielle pour maintenir la biodiversité."],
    theme: "nature",
    sub_theme: "quality_condition",
    updated: "2025-05-20",
    transcription: "/bjɔ.di.vɛʁ.si.te/",
    emoji: "🌿",
    gender: "feminine",
    article: "la",
    countability: "uncountable",
    unresolved_synonyms: ["diversité biologique"],
    no_antonym: true
  },
  {
    id: "fr:durabilite:noun",
    word: "durabilité",
    language: "fr",
    form: "noun",
    level: "B1",
    concept: "en:sustainability:noun",
    definitions: ["le caractère de ce qui peut se maintenir sans épuiser les ressources naturelles"],
    examples: ["Les entreprises investissent de plus en plus dans la durabilité de leurs produits."],
    theme: "nature",
    sub_theme: "quality_condition",
    updated: "2025-05-20",
    transcription: "/dy.ʁa.bi.li.te/",
    emoji: "♻️",
    gender: "feminine",
    article: "la",
    countability: "uncountable",
    unresolved_synonyms: ["viabilité", "pérennité"],
    no_antonym: true
  },
  {
    id: "fr:durable:adjective",
    word: "durable",
    language: "fr",
    form: "adjective",
    level: "B1",
    concept: "en:sustainable:adjective",
    definitions: ["qui est conçu pour préserver l'environnement et durer dans le temps"],
    examples: ["Le développement durable cherche à concilier progrès économique et respect de la nature."],
    theme: "nature",
    sub_theme: "quality_condition",
    updated: "2025-05-20",
    transcription: "/dy.ʁabl/",
    emoji: "🌱",
    unresolved_synonyms: ["écologique", "pérenne"],
    unresolved_antonyms: ["éphémère"]
  }
];

const b1Linking = [
  {
    id: "fr:cependant:adverb",
    word: "cependant",
    language: "fr",
    form: "adverb",
    level: "B1",
    concept: "en:however:adverb",
    definitions: ["marque une opposition ou une nuance par rapport à ce qui précède"],
    examples: ["Le projet est très ambitieux, cependant les ressources financières restent limitées."],
    theme: "communication",
    sub_theme: "social_interaction",
    updated: "2025-05-20",
    transcription: "/sə.pɑ̃.dɑ̃/",
    emoji: "🔄",
    unresolved_synonyms: ["toutefois", "pourtant"],
    no_antonym: true
  },
  {
    id: "fr:néanmoins:adverb",
    word: "néanmoins",
    language: "fr",
    form: "adverb",
    level: "B1",
    concept: "en:nevertheless:adverb",
    definitions: ["exprime une restriction malgré ce qui a été affirmé précédemment"],
    examples: ["L'examen était difficile, néanmoins tous les étudiants bien préparés ont réussi."],
    theme: "communication",
    sub_theme: "social_interaction",
    updated: "2025-05-20",
    transcription: "/ne.ɑ̃.mwɛ̃/",
    emoji: "🔄",
    unresolved_synonyms: ["cependant", "malgré tout"],
    no_antonym: true
  }
];

const b1Technology = [
  {
    id: "fr:innovation:noun",
    word: "innovation",
    language: "fr",
    form: "noun",
    level: "B1",
    concept: "en:innovation:noun",
    definitions: ["l'introduction d’une nouveauté technologique, scientifique ou organisationnelle"],
    examples: ["Cette nouvelle application représente une innovation importante dans la gestion du temps."],
    theme: "technology",
    sub_theme: "quality_condition",
    updated: "2025-05-20",
    transcription: "/i.nɔ.va.sjɔ̃/",
    emoji: "💡",
    gender: "feminine",
    article: "l'",
    countability: "countable",
    plural_form: "innovations",
    unresolved_synonyms: ["nouveauté", "invention"],
    unresolved_antonyms: ["stagnation"]
  },
  {
    id: "fr:numerique:adjective",
    word: "numérique",
    language: "fr",
    form: "adjective",
    level: "B1",
    concept: "en:digital:adjective",
    definitions: ["qui utilise les technologies informatiques et le traitement de données informatisées"],
    examples: ["La transformation numérique des services publics simplifie les démarches des citoyens."],
    theme: "technology",
    sub_theme: "quality_condition",
    updated: "2025-05-20",
    transcription: "/ny.me.ʁik/",
    emoji: "💻",
    unresolved_synonyms: ["informatique", "digital"],
    unresolved_antonyms: ["analogique"]
  },
  {
    id: "fr:cybersecurite:noun",
    word: "cybersécurité",
    language: "fr",
    form: "noun",
    level: "B1",
    concept: "en:cybersecurity:noun",
    definitions: ["l'ensemble des mesures visant à protéger les systèmes informatiques contre les attaques"],
    examples: ["L'entreprise renforce sa cybersécurité pour protéger les données confidentielles de ses clients."],
    theme: "technology",
    sub_theme: "quality_condition",
    updated: "2025-05-20",
    transcription: "/si.bɛʁ.se.ky.ʁi.te/",
    emoji: "🔒",
    gender: "feminine",
    article: "la",
    countability: "uncountable",
    unresolved_synonyms: ["sécurité informatique"],
    no_antonym: true
  }
];

const b1Work = [
  {
    id: "fr:collaborer:verb",
    word: "collaborer",
    language: "fr",
    form: "verb",
    level: "B1",
    concept: "en:collaborate:verb",
    definitions: ["travailler conjointement avec d'autres personnes pour réaliser un projet commun"],
    examples: ["Les deux départements ont décidé de collaborer pour concevoir ce nouveau produit."],
    theme: "work",
    sub_theme: "social_interaction",
    updated: "2025-05-20",
    transcription: "/kɔ.la.bɔ.ʁe/",
    emoji: "🤝",
    unresolved_synonyms: ["coopérer", "s'associer"],
    no_antonym: true
  }
];

const b2Communication = [
  {
    id: "fr:persuasion:noun",
    word: "persuasion",
    language: "fr",
    form: "noun",
    level: "B2",
    concept: "en:persuasion:noun",
    definitions: ["l'action d'amener quelqu'un à croire ou à faire quelque chose par des arguments"],
    examples: ["Elle a fait preuve d'une grande force de persuasion lors des négociations internationales."],
    theme: "communication",
    sub_theme: "social_interaction",
    updated: "2025-05-20",
    transcription: "/pɛʁ.sɥa.zjɔ̃/",
    emoji: "🗣️",
    gender: "feminine",
    article: "la",
    countability: "uncountable",
    unresolved_synonyms: ["conviction", "influence"],
    unresolved_antonyms: ["dissuasion"]
  },
  {
    id: "fr:persuader:verb",
    word: "persuader",
    language: "fr",
    form: "verb",
    level: "B2",
    concept: "en:persuade:verb",
    definitions: ["amener une personne à adhérer pleinement à une idée ou une décision"],
    examples: ["Le candidat a réussi à persuader le jury grâce à la clarté de son exposé."],
    theme: "communication",
    sub_theme: "social_interaction",
    updated: "2025-05-20",
    transcription: "/pɛʁ.sɥa.de/",
    emoji: "🗣️",
    unresolved_synonyms: ["convaincre", "séduire"],
    unresolved_antonyms: ["dissuader"]
  }
];

const b2Economy = [
  {
    id: "fr:inflation:noun",
    word: "inflation",
    language: "fr",
    form: "noun",
    level: "B2",
    concept: "en:inflation:noun",
    definitions: ["la hausse générale et durable des prix des biens et des services"],
    examples: ["L'augmentation du taux d'inflation réduit le pouvoir d'achat des ménages."],
    theme: "shopping",
    sub_theme: "quality_condition",
    updated: "2025-05-20",
    transcription: "/ɛ̃.fla.sjɔ̃/",
    emoji: "📊",
    gender: "feminine",
    article: "l'",
    countability: "uncountable",
    unresolved_synonyms: ["cherté", "hausse des prix"],
    unresolved_antonyms: ["déflation"]
  },
  {
    id: "fr:investissement:noun",
    word: "investissement",
    language: "fr",
    form: "noun",
    level: "B2",
    concept: "en:investment:noun",
    definitions: ["l'affectation de capitaux à une opération économique pour en tirer un profit futur"],
    examples: ["Cet investissement stratégique permettra d'améliorer la productivité de l'usine."],
    theme: "shopping",
    sub_theme: "quality_condition",
    updated: "2025-05-20",
    transcription: "/ɛ̃.vɛs.tis.mɑ̃/",
    emoji: "💰",
    gender: "masculine",
    article: "l'",
    countability: "countable",
    unresolved_synonyms: ["placement", "financement"],
    no_antonym: true
  },
  {
    id: "fr:investir:verb",
    word: "investir",
    language: "fr",
    form: "verb",
    level: "B2",
    concept: "en:invest:verb",
    definitions: ["placer des ressources financières ou temporelles dans un projet à long terme"],
    examples: ["L'entreprise a décidé d'investir massivement dans la recherche et le développement."],
    theme: "shopping",
    sub_theme: "social_interaction",
    updated: "2025-05-20",
    transcription: "/ɛ̃.vɛs.tiʁ/",
    emoji: "💹",
    unresolved_synonyms: ["placer", "engager"],
    no_antonym: true
  }
];

const b2Society = [
  {
    id: "fr:diversite:noun",
    word: "diversité",
    language: "fr",
    form: "noun",
    level: "B2",
    concept: "en:diversity:noun",
    definitions: ["la présence de personnes d'origines et de cultures variées au sein d'un groupe"],
    examples: ["La diversité culturelle enrichit les échanges au sein de cette communauté."],
    theme: "communication",
    sub_theme: "social_interaction",
    updated: "2025-05-20",
    transcription: "/di.vɛʁ.si.te/",
    emoji: "🌍",
    gender: "feminine",
    article: "la",
    countability: "uncountable",
    unresolved_synonyms: ["pluralité", "variété"],
    unresolved_antonyms: ["uniformité"]
  },
  {
    id: "fr:inclusion:noun",
    word: "inclusion",
    language: "fr",
    form: "noun",
    level: "B2",
    concept: "en:inclusion:noun",
    definitions: ["la démarche visant à intégrer chaque individu pleinement dans la société"],
    examples: ["La politique d'inclusion garantit l'accès égal de tous aux opportunités professionnelles."],
    theme: "communication",
    sub_theme: "social_interaction",
    updated: "2025-05-20",
    transcription: "/ɛ̃.kly.zjɔ̃/",
    emoji: "🤝",
    gender: "feminine",
    article: "l'",
    countability: "uncountable",
    unresolved_synonyms: ["intégration"],
    unresolved_antonyms: ["exclusion"]
  },
  {
    id: "fr:egalite:noun",
    word: "égalité",
    language: "fr",
    form: "noun",
    level: "B2",
    concept: "en:equality:noun",
    definitions: ["le principe selon lequel tous les individus possèdent les mêmes droits et devoirs"],
    examples: ["L'égalité des chances est un pilier fondamental de la démocratie moderne."],
    theme: "communication",
    sub_theme: "social_interaction",
    updated: "2025-05-20",
    transcription: "/e.ɡa.li.te/",
    emoji: "⚖️",
    gender: "feminine",
    article: "l'",
    countability: "uncountable",
    unresolved_synonyms: ["équité", "parité"],
    unresolved_antonyms: ["inégalité"]
  }
];

fs.writeFileSync("vocabulary/fr/b1/abstract_concepts.json", JSON.stringify(b1Abstract.map(withCefrViews), null, 2) + "\n");
fs.writeFileSync("vocabulary/fr/b1/communication.json", JSON.stringify(b1Communication.map(withCefrViews), null, 2) + "\n");
fs.writeFileSync("vocabulary/fr/b1/emotions.json", JSON.stringify(b1Emotions.map(withCefrViews), null, 2) + "\n");
fs.writeFileSync("vocabulary/fr/b1/environment.json", JSON.stringify(b1Environment.map(withCefrViews), null, 2) + "\n");
fs.writeFileSync("vocabulary/fr/b1/linking_words.json", JSON.stringify(b1Linking.map(withCefrViews), null, 2) + "\n");
fs.writeFileSync("vocabulary/fr/b1/technology.json", JSON.stringify(b1Technology.map(withCefrViews), null, 2) + "\n");
fs.writeFileSync("vocabulary/fr/b1/work.json", JSON.stringify(b1Work.map(withCefrViews), null, 2) + "\n");

fs.writeFileSync("vocabulary/fr/b2/communication.json", JSON.stringify(b2Communication.map(withCefrViews), null, 2) + "\n");
fs.writeFileSync("vocabulary/fr/b2/economy.json", JSON.stringify(b2Economy.map(withCefrViews), null, 2) + "\n");
fs.writeFileSync("vocabulary/fr/b2/society.json", JSON.stringify(b2Society.map(withCefrViews), null, 2) + "\n");

console.log("Successfully wrote updated B1 and B2 vocabulary files.");
