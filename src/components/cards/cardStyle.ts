// How each category and kind of card looks: the atlas colour code (crimson for the muscle and
// training side, green for organs and food, sepia for bones and aches) plus an icon each.

import type MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { CARD_CATEGORIES, CARD_KINDS, type CardCategory, type CardKind } from '../../data/cards';
import { t } from '../../i18n';
import type { Palette, Section } from '../../theme';

type Icon = keyof typeof MaterialCommunityIcons.glyphMap;

const SECTION: Record<CardCategory, Exclude<Section, 'body'>> = {
  muscles: 'exercise',
  training: 'exercise',
  organs: 'food',
  nutrients: 'food',
  bones: 'anatomy',
  pains: 'anatomy',
};

export const CATEGORY_ICON: Record<CardCategory, Icon> = {
  muscles: 'arm-flex',
  bones: 'bone',
  organs: 'heart-pulse',
  pains: 'bandage',
  nutrients: 'food-apple',
  training: 'run',
};

export const KIND_ICON: Record<CardKind, Icon> = {
  fact: 'book-open-variant',
  tip: 'lightbulb-on-outline',
  myth: 'scale-balance',
};

/** The section of the app a category's colour comes from. */
export function categorySection(category: CardCategory): Exclude<Section, 'body'> {
  return SECTION[category];
}

/** A category's accent, for icons, markers and bars on paper. */
export function categoryColor(palette: Palette, category: CardCategory): string {
  return palette[SECTION[category]];
}

export function categoryName(category: CardCategory): string {
  return t(CARD_CATEGORIES.find((c) => c.id === category)?.name ?? category);
}

export function kindName(kind: CardKind): string {
  return t(CARD_KINDS.find((k) => k.id === kind)?.name ?? kind);
}
