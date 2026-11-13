// The app's languages: English, and translations of the interface, the options, the
// descriptions, exercise instructions and foods. Names of exercises, muscles, bones, organs and
// aches stay in English unless the user picks names in their language too.
//
// English text is its own key: `t('Saved')` looks the text up in the language's lists and falls
// back to the English when there's no translation. The language follows the phone until it's
// picked on the home screen; picking one redraws the whole app, so `t` can be called anywhere in
// render.
//
// Each language has a folder with the same files (see ar/ for the full set): ui.ts for the
// interface, content.ts for descriptions, names.ts for anatomy and aches, and JSON files for
// exercise names, exercise instructions and foods. Only the language in use is loaded.

import { getLocales } from 'expo-localization';
import { AppState, Platform } from 'react-native';
import { createStore } from '../storage';

export type Language = 'en' | 'ar' | 'es' | 'pt' | 'fr' | 'de' | 'ja';

/** In the order the language menu lists them. */
export const LANGUAGES: readonly Language[] = ['en', 'ar', 'es', 'pt', 'fr', 'de', 'ja'];

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  ar: 'العربية',
  es: 'Español',
  pt: 'Português',
  fr: 'Français',
  de: 'Deutsch',
  ja: '日本語',
};

/** Things the app counts, as in "12 exercises". */
export type Noun = 'exercise' | 'muscle' | 'muscle group' | 'body area' | 'nutrient' | 'food' | 'video' | 'card';

/**
 * A noun's forms by plural category, with {n} for the number: { one: '{n} ejercicio', other:
 * '{n} ejercicios' }. Arabic has its own forms: see ar/ui.ts.
 */
export type NounForms = Record<string, string>;

/** One language's lists, loaded the first time the language is used. */
interface Pack {
  /** The interface, the descriptions and the foods (names and serving sizes), in one list. */
  text: Record<string, string>;
  /** Names that follow the language only when the user asks: anatomy and aches, then exercises. */
  names: Record<string, string>;
  nouns: Record<Noun, NounForms>;
  /** Everyday words for each muscle group, by its id, so searching finds them. */
  muscleGroupWords: Record<string, string>;
}

interface UiModule {
  UI: Record<string, string>;
  NOUNS: Record<Noun, NounForms>;
  MUSCLE_GROUP_WORDS: Record<string, string>;
}

function pack(
  ui: UiModule,
  content: { CONTENT: Record<string, string> },
  names: { NAMES: Record<string, string> },
  foods: Record<string, string>,
  exerciseNames: Record<string, string>,
): Pack {
  return {
    text: { ...foods, ...content.CONTENT, ...ui.UI },
    names: { ...exerciseNames, ...names.NAMES },
    nouns: ui.NOUNS,
    muscleGroupWords: ui.MUSCLE_GROUP_WORDS,
  };
}

// Written out per language: the bundler needs every require to name its file. require() rather
// than import, so only the language in use is loaded.
/* eslint-disable @typescript-eslint/no-require-imports */
const LOADERS: Record<Exclude<Language, 'en'>, () => Pack> = {
  ar: () =>
    pack(require('./ar/ui'), require('./ar/content'), require('./ar/names'), require('./ar/foods.json'), require('./ar/exercise-names.json')),
  es: () =>
    pack(require('./es/ui'), require('./es/content'), require('./es/names'), require('./es/foods.json'), require('./es/exercise-names.json')),
  pt: () =>
    pack(require('./pt/ui'), require('./pt/content'), require('./pt/names'), require('./pt/foods.json'), require('./pt/exercise-names.json')),
  fr: () =>
    pack(require('./fr/ui'), require('./fr/content'), require('./fr/names'), require('./fr/foods.json'), require('./fr/exercise-names.json')),
  de: () =>
    pack(require('./de/ui'), require('./de/content'), require('./de/names'), require('./de/foods.json'), require('./de/exercise-names.json')),
  ja: () =>
    pack(require('./ja/ui'), require('./ja/content'), require('./ja/names'), require('./ja/foods.json'), require('./ja/exercise-names.json')),
};
/* eslint-enable @typescript-eslint/no-require-imports */

const packs = new Map<Language, Pack>();

/** The lists for a language other than English. */
function packOf(language: Exclude<Language, 'en'>): Pack {
  let loaded = packs.get(language);
  if (!loaded) {
    loaded = LOADERS[language]();
    packs.set(language, loaded);
  }
  return loaded;
}

interface LanguageState {
  /** Null to follow the phone's language. */
  language: Language | null;
  /** Show the names of exercises, muscles, bones, organs and aches in the language too. */
  localNames: boolean;
  /** Saved by earlier versions, when Arabic was the only other language. */
  arabicNames?: boolean;
}

const store = createStore<LanguageState>('language-v1', { language: null, localNames: false });

export const loadLanguage = store.load;

export function useLanguageLoaded(): boolean {
  return store.useLoaded();
}

function isLanguage(code: string | null | undefined): code is Language {
  return (LANGUAGES as readonly (string | null | undefined)[]).includes(code);
}

function readPhoneLanguage(): Language {
  try {
    const code = getLocales()[0]?.languageCode;
    return isLanguage(code) ? code : 'en';
  } catch {
    return 'en';
  }
}

/**
 * The phone's language, asked of the phone once and kept. Asking builds the phone's whole list
 * of languages with their number formats, and every word on screen asks which language is in use
 * (through t, isRTL and Text): asked each time, as it was, it took most of the time a page took
 * to open, for anyone who hadn't picked a language. It's asked again as the app comes back to the
 * front, should it have been changed in the phone's settings meanwhile, and the app redrawn in it.
 */
let phone: Language | null = null;

function phoneLanguage(): Language {
  if (phone === null) phone = readPhoneLanguage();
  return phone;
}

AppState.addEventListener('change', (state) => {
  if (state !== 'active' || phone === null) return;
  const now = readPhoneLanguage();
  if (now === phone) return;
  phone = now;
  // Following the phone: the app redraws in its new language (see useLanguageSettings).
  if (!isLanguage(store.get().language)) void store.update((current) => ({ ...current }));
});

function localNamesOf(state: LanguageState): boolean {
  return state.localNames || (state.arabicNames ?? false);
}

export function getLanguage(): Language {
  const { language } = store.get();
  return isLanguage(language) ? language : phoneLanguage();
}

/** The language, and whether names are in it too; the app redraws when either changes. */
export function useLanguageSettings(): { language: Language; localNames: boolean } {
  const state = store.useValue();
  return { language: isLanguage(state.language) ? state.language : phoneLanguage(), localNames: localNamesOf(state) };
}

export function getLocalNames(): boolean {
  return localNamesOf(store.get());
}

export function setLanguage(language: Language, localNames: boolean) {
  store.update(() => ({ language, localNames, arabicNames: undefined }));
}

/** Arabic reads right to left, so the layout is mirrored. */
export function isRTL(): boolean {
  return getLanguage() === 'ar';
}

export function direction(): 'rtl' | 'ltr' {
  return isRTL() ? 'rtl' : 'ltr';
}

/**
 * Props for a view that starts a layout tree (the app, a modal) in the reading direction: the
 * direction style, which mirrors rows and start/end on phones, and on the web the `dir`
 * attribute react-native-web reads to place start and end.
 */
export function directionProps(): { style: { direction: 'rtl' | 'ltr' } } {
  const dir = direction();
  return { style: { direction: dir }, ...(Platform.OS === 'web' ? { dir } : null) };
}

/** Icons that point along the reading direction, mirrored for Arabic. */
const MIRRORED: Record<string, string> = {
  'chevron-forward': 'chevron-back',
  'chevron-back': 'chevron-forward',
  'arrow-forward': 'arrow-back',
  'arrow-back': 'arrow-forward',
  'arrow-undo': 'arrow-redo',
  'arrow-redo': 'arrow-undo',
  undo: 'redo',
  redo: 'undo',
};

export function dirIcon<T extends string>(name: T): T {
  return (isRTL() ? (MIRRORED[name] ?? name) : name) as T;
}

/** Between the items of a list written out, as in "Chest, Front delts". */
export function listSeparator(): string {
  const language = getLanguage();
  return language === 'ar' ? '، ' : language === 'ja' ? '、' : ', ';
}

type Vars = Record<string, string | number>;

/** Invisible marks that set a piece of text apart from the direction around it. */
const FIRST_STRONG_ISOLATE = String.fromCharCode(0x2068);
const POP_ISOLATE = String.fromCharCode(0x2069);

/**
 * English inside an Arabic sentence, set apart so it keeps its own order: without this,
 * "1/2 breast (86 g)" comes out as "breast 1/2 (86 g)".
 */
function isolate(value: string): string {
  return /[A-Za-z]/.test(value) ? `${FIRST_STRONG_ISOLATE}${value}${POP_ISOLATE}` : value;
}

/**
 * A plan session's name with a letter or number after it ("Legs B", "Full body C", "Squat day 2"),
 * translated by its first part when the whole isn't in the list; otherwise the English.
 */
function lettered(pack: Pack, text: string): string {
  const match = /^(.+) ([A-F]|\d{1,2})$/.exec(text);
  const base = match ? pack.text[match[1]] : undefined;
  return base && match ? `${base} ${match[2]}` : text;
}

/** The text in the app's language, with `{name}` placeholders filled in from `vars`. */
export function t(text: string, vars?: Vars): string {
  const language = getLanguage();
  const translated = language === 'en' ? text : (packOf(language).text[text] ?? lettered(packOf(language), text));
  if (!vars) return translated;
  const arabic = language === 'ar' && translated !== text;
  return translated.replace(/\{(\w+)\}/g, (match: string, key: string) => {
    if (!(key in vars)) return match;
    const value = String(vars[key]);
    return arabic ? isolate(value) : value;
  });
}

/**
 * Like `t`, for an English word that means different things in different places: "Back" is a
 * training area (الظهر) but also the button that turns the body around (الخلف). A language's
 * list has it as "context::text" when it needs telling apart.
 */
export function tc(context: string, text: string, vars?: Vars): string {
  const language = getLanguage();
  const key = `${context}::${text}`;
  return language !== 'en' && key in packOf(language).text ? t(key, vars) : t(text, vars);
}

/**
 * The name of an exercise, muscle group, muscle, bone, organ or ache: in the app's language when
 * the user picked names in it, otherwise the English (scientific) name.
 */
export function tn(name: string): string {
  const language = getLanguage();
  return language !== 'en' && getLocalNames() ? (packOf(language).names[name] ?? name) : name;
}

/** A name in the given language whatever the names setting, for the language menu's example. */
export function nameIn(language: Language, name: string): string {
  return language === 'en' ? name : (packOf(language).names[name] ?? name);
}

/**
 * Words to search by for a text in the app's language: its translation (of a food, say) and its
 * name in the language (of an exercise or muscle), whichever there are. Empty in English.
 */
export function searchWordsOf(text: string): string {
  const language = getLanguage();
  if (language === 'en') return '';
  const { text: texts, names } = packOf(language);
  return [texts[text], names[text]].filter(Boolean).join(' ');
}

/** Everyday words in the app's language for a muscle group, by its id. */
export function muscleGroupWordsOf(groupId: string): string {
  const language = getLanguage();
  return language === 'en' ? '' : (packOf(language).muscleGroupWords[groupId] ?? '');
}

const EN_PLURALS: Partial<Record<Noun, string>> = { 'muscle group': 'muscle groups' };

/** CLDR plural category for the languages with only "one" and "other". */
function pluralCategory(language: Language, n: number): 'one' | 'other' {
  if (language === 'ja') return 'other';
  // French and Portuguese use the singular for 0 too.
  if (language === 'fr' || language === 'pt') return n < 2 ? 'one' : 'other';
  return n === 1 ? 'one' : 'other';
}

/**
 * A number with its noun: "1 exercise", "12 exercises". Arabic changes the noun's form with
 * the number: تمرين واحد، تمرينان، ٣–١٠ تمارين، ١١–٩٩ تمرينًا، ١٠٠ تمرين.
 */
export function count(n: number, noun: Noun): string {
  const language = getLanguage();
  if (language === 'en') return `${n} ${n === 1 ? noun : (EN_PLURALS[noun] ?? `${noun}s`)}`;
  const forms = packOf(language).nouns[noun];
  if (language === 'ar') {
    const lastTwo = n % 100;
    if (n === 1) return forms.one;
    if (n === 2) return forms.two;
    if (lastTwo >= 3 && lastTwo <= 10) return `${n} ${forms.few}`;
    if (lastTwo >= 11) return `${n} ${forms.many}`;
    return `${n} ${forms.other}`;
  }
  return (forms[pluralCategory(language, n)] ?? forms.other).replace('{n}', String(n));
}
