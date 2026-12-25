/**
 * COSYdictionary Ecosystem Type Definitions
 * TypeScript interfaces and declarations for data models and client API wrappers.
 */

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type LanguageCode =
  | 'en' | 'fr' | 'it' | 'de' | 'ru' | 'el' | 'es' | 'pt'
  | 'br' | 'cv' | 'hy' | 'ka' | 'ba' | 'tt';

export type GrammaticalForm =
  | 'noun' | 'verb' | 'adjective' | 'adverb' | 'pronoun' | 'preposition'
  | 'postposition' | 'conjunction' | 'interjection' | 'phrase' | 'number'
  | 'determiner' | 'particle' | 'phrasal_verb' | 'idiom';

export type Countability = 'countable' | 'uncountable' | 'pluralia_tantum' | 'invariable';

export type Gender = 'masculine' | 'feminine' | 'neuter';

export type DeterminerType =
  | 'article' | 'demonstrative' | 'possessive' | 'quantifier'
  | 'interrogative' | 'relative' | 'indefinite';

export interface Morphology {
  determiner_type?: DeterminerType;
  definiteness?: 'definite' | 'indefinite';
  gender?: Gender | 'common' | 'plural';
  number?: 'singular' | 'plural';
  value?: number;
  number_type?: 'cardinal' | 'ordinal' | 'multiplicative' | 'fractional' | 'collective';
  person?: 1 | 2 | 3;
  comparative?: string;
  superlative?: string;
  short_forms?: {
    masculine?: string;
    feminine?: string;
    neuter?: string;
    plural?: string;
  };
  position?: 'before_noun' | 'after_noun' | 'either';
  case?: 'nominative' | 'accusative' | 'dative' | 'genitive';
  contraction?: {
    preposition: string;
    article: string;
  };
  governs_case?: string | string[];
  case_forms?: Record<string, string>;
  person_forms?: {
    sg1?: string;
    sg2?: string;
    sg3?: string;
    sg3m?: string;
    sg3f?: string;
    pl1?: string;
    pl2?: string;
    pl3?: string;
  };
}

export type Register = 'formal' | 'neutral' | 'informal';

/**
 * A member of an entry's cross-part-of-speech word family.
 */
export interface VocabularyDerivative {
  term: string;
  form: GrammaticalForm;
  meaning_shift?: string;
  entry?: string;
}

/**
 * Per-CEFR-level content for a vocabulary entry.
 */
export interface CefrView {
  definitions: string[];
  examples?: string[];
  usage_note?: string;
  valency?: string[];
}

/**
 * Vocabulary Entry Model
 */
export interface VocabEntry {
  id: string;
  language: LanguageCode;
  word: string;
  form?: GrammaticalForm;
  unit_type?: string;
  pos?: string;
  morphology?: Morphology;
  level: CEFRLevel;
  introduced_at: CEFRLevel;
  cefr_views: Partial<Record<CEFRLevel, CefrView>>;
  sense?: string;
  sense_label?: string;
  theme: string;
  sub_theme?: string;
  secondary_themes?: string[];
  transcription?: string;
  transcription_variants?: Record<string, string>;
  valency?: string[];
  emoji?: string;
  synonym_ids?: string[];
  unresolved_synonyms?: string[];
  antonym_ids?: string[];
  unresolved_antonyms?: string[];
  see_also?: string[];
  concept?: string;
  translation_of?: string;
  gender?: Gender;
  feminine?: string;
  feminine_plural?: string;
  masculine_plural?: string;
  neuter?: string;
  neuter_plural?: string;
  article?: string;
  countability?: Countability;
  plural_form?: string;
  partitive?: string;
  register?: Register;
  scenario?: string;
  exam_board?: string;
  exam_level?: string;
  transliteration?: string;
  related_forms?: string[];
  derivatives?: VocabularyDerivative[];
  status?: 'published' | 'needs_review' | 'deprecated';
}

/**
 * Functional Phrase Model
 */
export interface FunctionalPhrase {
  id: string;
  language: LanguageCode;
  phrase: string;
  level: CEFRLevel;
  domain: string;
  situation: string;
  pragmatic_function: string;
  literal_translation?: string;
  natural_translation: string;
  cultural_note?: string;
  register?: Register;
  audio?: string;
  tags?: string[];
}

/**
 * Lesson Model
 */
export interface Lesson {
  id: string;
  course_id: string;
  unit_id: string;
  title: string;
  description: string;
  level: CEFRLevel;
  language: LanguageCode;
  target_vocabulary?: string[];
  functional_phrases?: string[];
  links?: {
    grammar?: Array<{ topic_id: string; manual_url: string }>;
    communication?: Array<{ phrase_id: string; manual_url: string }>;
  };
}

/**
 * Curriculum Competency Model
 */
export interface CurriculumCompetency {
  id: string;
  level: CEFRLevel;
  domain: string;
  subdomain: string;
  can_do_statement: string;
  descriptor_code: string;
  communicative_activities: string[];
}

/**
 * Daily Learning Entry Model
 */
export interface DailyEntry {
  id: string;
  language: LanguageCode;
  category: 'speaking' | 'writing' | 'idioms' | 'facts';
  title: string;
  content: string;
  translation?: string;
  example?: string;
  level?: CEFRLevel;
}

/**
 * Personal Saved Dictionary Item
 */
export interface DictionaryItem {
  id: string;
  word: string;
  addedAt: number;
  entry?: VocabEntry;
}

/**
 * Personal Dictionary Manager Interface
 */
export interface PersonalDictionary {
  list(): DictionaryItem[];
  has(id: string): boolean;
  add(entryOrId: VocabEntry | string): void;
  remove(id: string): void;
  exportJson(): string;
  importJson(jsonString: string | unknown): boolean;
  onChange(callback: (items: DictionaryItem[]) => void): () => void;
}

/**
 * resolveVocab Client Options
 */
export interface ResolveVocabOptions {
  baseUrl?: string;
  ttlMs?: number;
  fallback?: unknown;
  onError?: (err: Error) => void;
}

/**
 * Dictionary UI Options
 */
export interface DictionaryUIOptions {
  lang?: LanguageCode;
  baseUrl?: string;
}

/**
 * AutoDetect Options
 */
export interface AutoDetectOptions {
  lang?: LanguageCode;
  matchWord?: (word: string, lang?: string) => VocabEntry | VocabEntry[] | { id: string } | string | null | undefined;
}

/**
 * Popup Handler Options
 */
export interface PopupHandlerOptions {
  resolveEntry: (ref: string) => Promise<VocabEntry | null>;
  dictionary?: PersonalDictionary;
  onSuggestUrl?: string | ((entry: VocabEntry) => string);
}

/**
 * Hydrate Options
 */
export interface HydrateOptions extends AutoDetectOptions, PopupHandlerOptions {}
