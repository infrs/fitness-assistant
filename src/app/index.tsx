import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BODY_AREAS } from '../data/bodyMap';
import { EXERCISES } from '../data/exercises';
import { FOODS } from '../data/foods';
import { NUTRIENTS } from '../data/nutrients';
import { usePalette } from '../theme';

export default function Home() {
  const palette = usePalette();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: palette.text }]}>What do you want to work on?</Text>
        <Text style={[styles.subtitle, { color: palette.textMuted }]}>
          Pick a part of the body to train or feed, or start from a nutrient.
        </Text>

        <MenuCard
          href="/exercises"
          icon="barbell"
          color={palette.exercise}
          soft={palette.exerciseSoft}
          title="Exercises"
          description="Tap the muscles you want to train on a 3D body and get workouts for them."
          stat={`${EXERCISES.length} exercises · 17 muscle groups`}
        />
        <MenuCard
          href="/foods"
          icon="nutrition"
          color={palette.food}
          soft={palette.foodSoft}
          title="Nutrition by body part"
          description="Tap an organ to see which nutrients it needs and the foods richest in them."
          stat={`${BODY_AREAS.length} body areas`}
        />
        <MenuCard
          href="/foods/nutrients"
          icon="list"
          color={palette.food}
          soft={palette.foodSoft}
          title="Nutrients"
          description="Pick a nutrient your body needs and see the foods richest in it."
          stat={`${NUTRIENTS.filter((n) => n.listed).length} nutrients · ${FOODS.length} foods`}
        />

        <Pressable style={styles.about} accessibilityRole="link" onPress={() => router.push('/about')}>
          <Ionicons name="information-circle-outline" size={18} color={palette.textMuted} />
          <Text style={[styles.aboutLabel, { color: palette.textMuted }]}>About, sources & credits</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

interface MenuCardProps {
  href: Href;
  icon: ComponentProps<typeof Ionicons>['name'];
  color: string;
  soft: string;
  title: string;
  description: string;
  stat: string;
}

function MenuCard({ href, icon, color, soft, title, description, stat }: MenuCardProps) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(href)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
      ]}
    >
      <View style={[styles.iconBubble, { backgroundColor: soft }]}>
        <Ionicons name={icon} size={34} color={color} />
      </View>
      <View style={styles.cardText}>
        <Text style={[styles.cardTitle, { color: palette.text }]}>{title}</Text>
        <Text style={[styles.cardDescription, { color: palette.textMuted }]}>{description}</Text>
        <Text style={[styles.cardStat, { color }]}>{stat}</Text>
      </View>
      <Ionicons name="chevron-forward" size={22} color={palette.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 36, gap: 16 },
  title: { fontSize: 30, fontWeight: '800', letterSpacing: -0.5 },
  subtitle: { fontSize: 16, lineHeight: 22, marginBottom: 8 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
  },
  iconBubble: { width: 64, height: 64, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  cardText: { flex: 1, gap: 4 },
  cardTitle: { fontSize: 21, fontWeight: '700' },
  cardDescription: { fontSize: 14, lineHeight: 20 },
  cardStat: { fontSize: 13, fontWeight: '600', marginTop: 2 },
  about: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 16 },
  aboutLabel: { fontSize: 14, fontWeight: '500' },
});
