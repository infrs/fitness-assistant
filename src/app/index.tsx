import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { useState, type ComponentProps } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CreditsPanel } from '../components/CreditsPanel';
import { Sheen } from '../components/ui/Sheen';
import { SupporterBadge } from '../components/ui/SupporterBadge';
import { Text } from '../components/ui/Text';
import { BODY_AREAS } from '../data/bodyMap';
import { EXERCISES } from '../data/exercises';
import { FOODS } from '../data/foods';
import { MUSCLE_GROUP_INFO, SUB_MUSCLES } from '../data/muscles';
import { NUTRIENTS } from '../data/nutrients';
import { DISPLAY } from '../fonts';
import { useSaved } from '../saved';
import { perksOf, useSupport } from '../support/store';
import { isThemeUnlocked, THEMES, usePalette } from '../theme';

export default function Home() {
  const palette = usePalette();
  const support = useSupport();
  const saved = useSaved();
  const [creditsOpen, setCreditsOpen] = useState(false);
  const { badge } = perksOf(support);
  const unlockedThemes = THEMES.filter((t) => t.palette && isThemeUnlocked(t, support)).length;
  const allThemes = THEMES.filter((t) => t.palette).length;
  const savedCount = saved.exercises.length + saved.foods.length;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <View style={{ flex: 1 }}>{badge && <SupporterBadge badge={badge} />}</View>
          <TopButton
            icon="bookmark-outline"
            label={`Saved, ${savedCount} items`}
            count={savedCount}
            onPress={() => router.push('/saved')}
          />
          <TopButton icon="information-circle-outline" label="About and credits" onPress={() => setCreditsOpen(true)} />
        </View>
        <Text style={[styles.title, { color: palette.text }]}>What do you want to work on?</Text>
        <Text style={[styles.subtitle, { color: palette.textMuted }]}>
          Pick a part of the body to train or feed, or start from a nutrient.
        </Text>

        <MenuCard
          href="/body"
          icon="body"
          color={palette.exercise}
          title="Body Anatomy"
          description="Explore muscles, organs and bones in 3D. Pick muscles to get exercises, or organs to see the nutrients they need."
          stat={`${SUB_MUSCLES.length} muscles · ${BODY_AREAS.length} body areas`}
        />
        <MenuCard
          href="/exercises"
          icon="barbell"
          color={palette.exercise}
          title="Exercises"
          description="Pick a muscle group, then the exact muscle, and get the best exercises for it."
          stat={`${EXERCISES.length} exercises · ${MUSCLE_GROUP_INFO.length} muscle groups`}
        />
        <MenuCard
          href="/foods/nutrients"
          icon="nutrition"
          color={palette.food}
          title="Nutrients & Foods"
          description="Pick a nutrient your body needs and see the foods richest in it."
          stat={`${NUTRIENTS.filter((n) => n.listed).length} nutrients · ${FOODS.length} foods`}
        />
        <MenuCard
          href="/themes"
          icon="color-palette"
          color={palette.anatomy}
          title="Themes & badges"
          description="Unlock color themes, including Dark, by watching short videos. Or get a supporter badge."
          stat={`${unlockedThemes} of ${allThemes} themes unlocked`}
        />

        <Pressable style={styles.about} accessibilityRole="button" onPress={() => setCreditsOpen(true)}>
          <Ionicons name="information-circle-outline" size={18} color={palette.textMuted} />
          <Text style={[styles.aboutLabel, { color: palette.textMuted }]}>About, sources & credits</Text>
        </Pressable>
      </ScrollView>
      <CreditsPanel open={creditsOpen} onClose={() => setCreditsOpen(false)} />
    </SafeAreaView>
  );
}

/** A round icon button for the top of the home screen, with an optional count. */
function TopButton({
  icon,
  label,
  count = 0,
  onPress,
}: {
  icon: ComponentProps<typeof Ionicons>['name'];
  label: string;
  count?: number;
  onPress: () => void;
}) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.topButton,
        { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
      ]}
    >
      <Ionicons name={icon} size={22} color={palette.text} />
      {count > 0 && (
        <View style={[styles.count, { backgroundColor: palette.text }]}>
          <Text style={[styles.countLabel, { color: palette.background }]}>{count}</Text>
        </View>
      )}
    </Pressable>
  );
}

interface MenuCardProps {
  href: Href;
  icon: ComponentProps<typeof Ionicons>['name'];
  color: string;
  title: string;
  description: string;
  stat: string;
}

/** A centered menu card: icon, title, the description across the full width, then a stat. */
function MenuCard({ href, icon, color, title, description, stat }: MenuCardProps) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
      onPress={() => router.push(href)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
        pressed && styles.cardPressed,
      ]}
    >
      <View style={[styles.iconBubble, { backgroundColor: color }]}>
        <Sheen />
        <Ionicons name={icon} size={30} color={palette.onAccent} />
      </View>
      <Text style={[styles.cardTitle, { color: palette.text }]}>{title}</Text>
      <Text style={[styles.cardDescription, { color: palette.textMuted }]}>{description}</Text>
      <Text style={[styles.cardStat, { color }]}>{stat}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 16, gap: 18 },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 },
  topButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  count: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countLabel: { fontSize: 10, fontWeight: '700' },
  title: { fontFamily: DISPLAY, fontSize: 34, lineHeight: 42, textAlign: 'center', marginTop: 8 },
  subtitle: { fontSize: 16, lineHeight: 23, textAlign: 'center', marginBottom: 12, paddingHorizontal: 12 },
  // A rounded rectangle inset from the screen edges. Nothing inside may draw past it.
  card: {
    alignSelf: 'stretch',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 28,
    paddingHorizontal: 22,
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.04), 0 12px 32px rgba(0, 0, 0, 0.07)',
  },
  cardPressed: { transform: [{ scale: 0.985 }] },
  iconBubble: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 6,
  },
  // The texts take the card's full inner width, so they wrap inside it instead of being
  // measured at their natural width (which can overflow centered layouts on Android).
  cardTitle: { fontFamily: DISPLAY, fontSize: 26, textAlign: 'center', alignSelf: 'stretch' },
  cardDescription: { fontSize: 15, lineHeight: 23, textAlign: 'center', alignSelf: 'stretch' },
  cardStat: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1.6,
    textAlign: 'center',
    alignSelf: 'stretch',
    marginTop: 4,
  },
  about: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 16 },
  aboutLabel: { fontSize: 14, fontWeight: '500' },
});
