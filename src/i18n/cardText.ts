// A card's title and text in the app's language (<language>/cards.json, by card id), loaded the
// first time a card is shown in that language rather than at startup. A card with no translation
// yet shows its English.

import type { CardDef } from '../data/cards';
import { getLanguage, type Language } from '.';

interface TranslatedCard {
  /** Title. */
  t: string;
  /** Body. */
  b: string;
}

type CardTexts = Record<string, TranslatedCard>;

// Written out per language: the bundler needs every require to name its file.
const LOADERS: Record<Exclude<Language, 'en'>, () => CardTexts> = {
  ar: () => require('./ar/cards.json'),
  es: () => require('./es/cards.json'),
  pt: () => require('./pt/cards.json'),
  fr: () => require('./fr/cards.json'),
  de: () => require('./de/cards.json'),
  ja: () => require('./ja/cards.json'),
};

const loaded = new Map<Language, CardTexts>();

export function cardText(card: CardDef): { title: string; body: string } {
  const language = getLanguage();
  if (language === 'en') return { title: card.title, body: card.body };
  let texts = loaded.get(language);
  if (!texts) {
    texts = LOADERS[language]();
    loaded.set(language, texts);
  }
  const translated = texts[card.id];
  return translated ? { title: translated.t, body: translated.b } : { title: card.title, body: card.body };
}
