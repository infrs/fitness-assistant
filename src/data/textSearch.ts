// Text matching shared by the food and exercise searches.

import { getLanguage, type Language } from '../i18n';

/**
 * A search index built the first time it's needed, and again when the language changes, since
 * it holds the names in the app's language.
 */
export function perLanguage<T>(build: () => T): () => T {
  let built: { language: Language; value: T } | null = null;
  return () => {
    const language = getLanguage();
    if (built?.language !== language) built = { language, value: build() };
    return built.value;
  };
}

/**
 * Lower case without accents, so "creme" finds "crème". Arabic loses its short vowels and
 * hamza marks too, and ة and ى become ه and ي, so "بروتين" finds "البروتين" however it's typed.
 */
export function normalize(text: string): string {
  // normalize() is slow on Android, and only text with accented letters needs it.
  const plain = /[\u0080-￿]/.test(text)
    ? text
        .normalize('NFD')
        .replace(/[̀-ًͯ-ٰٟـ]/g, '')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
    : text;
  return plain.toLowerCase();
}

export function wordsOf(query: string): string[] {
  return normalize(query).split(/\s+/).filter(Boolean);
}

/** Lower is better: names starting with the search, then containing it, then with every word. */
export function nameRank(name: string, words: string[]): number {
  const phrase = words.join(' ');
  return name.startsWith(phrase) ? 0 : name.includes(phrase) ? 1 : words.every((w) => name.includes(w)) ? 2 : 3;
}

/** A plain comparison of normalized names: localeCompare is slow on Android. */
export function compareNames(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}
