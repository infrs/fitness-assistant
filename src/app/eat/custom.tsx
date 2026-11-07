import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GRAMS_PER_OUNCE } from '../../components/eat/Amount';
import { foodInk } from '../../components/eat/TodayLog';
import { Segmented } from '../../components/ui/Segmented';
import { inputFont, Text, MAX_TEXT_SCALE } from '../../components/ui/Text';
import { NUTRIENT_SECTIONS, NUTRIENTS_BY_KEY, sectionNutrients, type NutrientKey } from '../../data/nutrients';
import { CAPTION, DISPLAY } from '../../fonts';
import { t } from '../../i18n';
import { getCustomFoods, removeCustomFood, saveCustomFood } from '../../customFoods';
import { useFoodUnit } from '../../profile';
import { onShell, shellColor, usePalette } from '../../theme';

/** What a label on a food usually gives: these show first, the rest under their sections. */
const MAIN: NutrientKey[] = ['protein', 'carbs', 'fat', 'fiber', 'sugars', 'saturatedFat', 'sodium'];

/** A typed number: digits and one point, a comma counting as one. */
const clean = (text: string) => {
  const [whole, ...rest] = text.replace(',', '.').replace(/[^\d.]/g, '').split('.');
  return rest.length ? `${whole}.${rest.join('').slice(0, 3)}` : whole;
};

/**
 * A food of your own: its name, a serving, and any nutrients you know, per serving or per 100 g,
 * as a label gives them. Only the name and the serving are needed; whatever's left empty counts
 * as unknown, not zero.
 */
export default function CustomFood() {
  const palette = usePalette();
  const params = useLocalSearchParams<{ id?: string; name?: string }>();
  const editing = params.id ? getCustomFoods().find((f) => f.id === Number(params.id)) : undefined;
  const [name, setName] = useState(editing?.name ?? params.name ?? '');
  const [servingLabel, setServingLabel] = useState(editing?.serving.label ?? '1 serving');
  // The serving's weight as typed, in grams or ounces as the settings say.
  const oz = useFoodUnit() === 'oz';
  const [size, setSize] = useState(() =>
    editing ? String(oz ? Math.round((editing.serving.grams / GRAMS_PER_OUNCE) * 10) / 10 : editing.serving.grams) : oz ? '3.5' : '100',
  );
  const [basis, setBasis] = useState<'serving' | '100g'>('serving');
  // Typed values as they are shown, per serving or per 100 g.
  const [values, setValues] = useState<Record<string, string>>(() => {
    if (!editing) return {};
    const scale = editing.serving.grams / 100;
    const round = (n: number) => String(Math.round(n * scale * 1000) / 1000);
    return {
      ...(editing.kcal !== null ? { kcal: round(editing.kcal) } : {}),
      ...Object.fromEntries(Object.entries(editing.per100g).map(([k, v]) => [k, round(v!)])),
    };
  });
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  // The multivitamin tip goes once it has filled the form in; it isn't shown for a searched-for name.
  const [vitaminTipDone, setVitaminTipDone] = useState(Boolean(params.name));
  const ink = foodInk(palette);
  const servingGrams = oz ? Number(size) * GRAMS_PER_OUNCE : Number(size);
  const ready = name.trim().length > 0 && servingGrams > 0;

  /** Switching per serving and per 100 g converts what's been typed. */
  const switchBasis = (next: 'serving' | '100g') => {
    if (next === basis || !(servingGrams > 0)) return setBasis(next);
    const factor = next === '100g' ? 100 / servingGrams : servingGrams / 100;
    setValues((v) => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x === '' ? '' : String(Math.round(Number(x) * factor * 1000) / 1000)])));
    setBasis(next);
  };

  const save = () => {
    const toPer100 = basis === 'serving' ? 100 / servingGrams : 1;
    const per100g: Partial<Record<NutrientKey, number>> = {};
    for (const [key, text] of Object.entries(values)) {
      if (key === 'kcal' || text === '' || Number.isNaN(Number(text))) continue;
      per100g[key as NutrientKey] = Number(text) * toPer100;
    }
    saveCustomFood({
      id: editing?.id,
      name: name.trim(),
      serving: { label: servingLabel.trim() || '1 serving', grams: servingGrams },
      kcal: values.kcal ? Number(values.kcal) * toPer100 : null,
      per100g,
    });
    router.back();
  };

  const field = (key: string, label: string, unit: string) => (
    <View key={key} style={[styles.row, { borderColor: palette.border }]}>
      <Text style={[styles.label, { color: palette.text }]} numberOfLines={2}>
        {label}
      </Text>
      <TextInput maxFontSizeMultiplier={MAX_TEXT_SCALE}
        value={values[key] ?? ''}
        onChangeText={(text) => setValues((v) => ({ ...v, [key]: clean(text) }))}
        keyboardType="decimal-pad"
        maxLength={8}
        placeholder="–"
        placeholderTextColor={palette.textMuted}
        accessibilityLabel={`${label}, ${unit}`}
        style={[styles.input, { color: palette.text, borderColor: palette.border, backgroundColor: palette.card, fontFamily: inputFont('600') }]}
      />
      <Text style={[styles.unit, { color: palette.textMuted }]}>{unit}</Text>
    </View>
  );

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.group}>
          <Text style={[styles.caption, { color: palette.textMuted }]}>{t('Name')}</Text>
          <TextInput maxFontSizeMultiplier={MAX_TEXT_SCALE}
            value={name}
            onChangeText={setName}
            placeholder={t('For example, Grandma’s lentil soup')}
            placeholderTextColor={palette.textMuted}
            maxLength={60}
            accessibilityLabel={t('Name')}
            style={[styles.nameInput, { color: palette.text, borderColor: palette.border, backgroundColor: palette.card }]}
          />
        </View>

        {!editing && !vitaminTipDone && (
          <View style={[styles.tip, { borderColor: palette.border, backgroundColor: palette.card }]}>
            <Ionicons name="bulb-outline" size={18} color={ink} style={styles.tipIcon} />
            <View style={styles.tipBody}>
              <Text style={[styles.tipText, { color: palette.text }]}>
                {t('Take a multivitamin? Add it here once, with the amounts on its label, and log it each day so its vitamins and minerals count.')}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setName(t('Multivitamin'));
                  setServingLabel(t('1 tablet'));
                  setSize(oz ? '0.05' : '1.5');
                  setBasis('serving');
                  setOpenSection('vitamin');
                  setVitaminTipDone(true);
                }}
                hitSlop={8}
                style={({ pressed }) => [styles.tipButton, { opacity: pressed ? 0.6 : 1 }]}
              >
                <Text style={[styles.tipButtonLabel, { color: ink }]}>{t('Set up a multivitamin')}</Text>
                <Ionicons name="arrow-forward" size={14} color={ink} />
              </Pressable>
            </View>
          </View>
        )}

        <View style={styles.group}>
          <Text style={[styles.caption, { color: palette.textMuted }]}>{t('A serving')}</Text>
          <View style={styles.servingRow}>
            <TextInput maxFontSizeMultiplier={MAX_TEXT_SCALE}
              value={servingLabel}
              onChangeText={setServingLabel}
              maxLength={30}
              accessibilityLabel={t('What a serving is')}
              style={[styles.servingInput, { color: palette.text, borderColor: palette.border, backgroundColor: palette.card, fontFamily: inputFont('500') }]}
            />
            <TextInput maxFontSizeMultiplier={MAX_TEXT_SCALE}
              value={size}
              onChangeText={(text) => setSize(clean(text))}
              keyboardType="decimal-pad"
              maxLength={6}
              accessibilityLabel={t(oz ? 'Ounces in a serving' : 'Grams in a serving')}
              style={[styles.input, { color: palette.text, borderColor: palette.border, backgroundColor: palette.card, fontFamily: inputFont('600') }]}
            />
            <Text style={[styles.unit, { color: palette.textMuted }]}>{t(oz ? 'oz' : 'g')}</Text>
          </View>
        </View>

        <View style={styles.group}>
          <Text style={[styles.caption, { color: palette.textMuted }]}>{t('Values, as on the label')}</Text>
          <Segmented
            options={[
              { value: 'serving', label: t('Per serving') },
              { value: '100g', label: t('Per 100 g') },
            ]}
            value={basis}
            color={palette.food}
            onChange={switchBasis}
          />
          <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
            {field('kcal', t('Calories'), t('kcal'))}
            {MAIN.map((key) => field(key, t(NUTRIENTS_BY_KEY[key].name), t(NUTRIENTS_BY_KEY[key].unit)))}
          </View>
          <Text style={[styles.note, { color: palette.textMuted }]}>{t('Leave a box empty if you don’t know it; it counts as unknown, not zero.')}</Text>
        </View>

        {NUTRIENT_SECTIONS.filter((s) => s.id !== 'macro').map((section) => {
          // In the order every other list has them (sectionNutrients), each once, in its own section.
          const list = sectionNutrients(section.id).filter((n) => n.listed === section.id && !MAIN.includes(n.key));
          if (!list.length) return null;
          const open = openSection === section.id;
          const filled = list.filter((n) => values[n.key]).length;
          return (
            <View key={section.id} style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded: open }}
                onPress={() => setOpenSection(open ? null : section.id)}
                style={({ pressed }) => [styles.sectionHead, pressed && { backgroundColor: palette.cardPressed }]}
              >
                <Text style={[styles.sectionTitle, { color: palette.text }]}>{t(section.title)}</Text>
                {filled > 0 && <Text style={[styles.filled, { color: ink }]}>{t('{n} filled in', { n: filled })}</Text>}
                <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={palette.textMuted} />
              </Pressable>
              {open && list.map((n) => field(n.key, t(n.name), t(n.unit)))}
            </View>
          );
        })}

        {editing && (
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              if (!deleting) return setDeleting(true);
              removeCustomFood(editing.id);
              router.back();
            }}
            style={styles.delete}
          >
            <Ionicons name="trash-outline" size={16} color={deleting ? palette.text : palette.textMuted} />
            <Text style={[styles.deleteLabel, { color: deleting ? palette.text : palette.textMuted }]}>
              {deleting ? t('Tap again to delete this food') : t('Delete this food')}
            </Text>
          </Pressable>
        )}
      </ScrollView>
      <View style={[styles.footer, { borderColor: palette.border, backgroundColor: palette.card }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !ready }}
          disabled={!ready}
          onPress={save}
          style={({ pressed }) => [styles.primary, { backgroundColor: ready ? shellColor(palette, 'food') : palette.cardPressed, opacity: pressed ? 0.88 : 1 }]}
        >
          <Text style={[styles.primaryLabel, { color: ready ? onShell(palette) : palette.textMuted }]}>{editing ? t('Save changes') : t('Save this food')}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32, gap: 20, width: '100%', maxWidth: 680, alignSelf: 'center' },
  group: { gap: 8 },
  caption: CAPTION,
  note: { fontSize: 13, lineHeight: 18 },
  tip: { flexDirection: 'row', gap: 10, borderWidth: 1, borderRadius: 10, padding: 12 },
  tipIcon: { marginTop: 1 },
  tipBody: { flex: 1, gap: 6 },
  tipText: { fontSize: 14, lineHeight: 20 },
  tipButton: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start', minHeight: 32 },
  tipButtonLabel: { fontSize: 14, fontWeight: '600' },
  nameInput: { fontFamily: DISPLAY, fontSize: 20, height: 52, borderWidth: 1, borderRadius: 8, paddingHorizontal: 14 },
  servingRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  servingInput: { flex: 1, flexBasis: 0, minWidth: 0, height: 48, borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, fontSize: 15 },
  list: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 6, borderTopWidth: StyleSheet.hairlineWidth },
  label: { flex: 1, fontFamily: DISPLAY, fontSize: 15, lineHeight: 20 },
  input: { width: 88, height: 44, borderWidth: 1, borderRadius: 8, textAlign: 'center', fontSize: 15 },
  unit: { width: 26, fontSize: 13, fontWeight: '600' },
  sectionHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, minHeight: 52 },
  sectionTitle: { flex: 1, fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  filled: { fontSize: 13, fontWeight: '600' },
  delete: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, minHeight: 48 },
  deleteLabel: { fontSize: 14, fontWeight: '600' },
  footer: { paddingHorizontal: 16, paddingVertical: 12, borderTopWidth: StyleSheet.hairlineWidth },
  primary: { alignItems: 'center', justifyContent: 'center', minHeight: 48, borderRadius: 8, width: '100%', maxWidth: 648, alignSelf: 'center' },
  primaryLabel: { fontSize: 15, fontWeight: '600' },
});
