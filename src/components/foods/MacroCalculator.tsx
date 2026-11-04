import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { LanguageMenu } from '../LanguageMenu';
import { Segmented } from '../ui/Segmented';
import { inputFont, Text } from '../ui/Text';
import { formatAmount, formatNumber, splitName } from '../../data/format';
import {
  ACTIVITY_LEVELS,
  ADULT_AGE,
  BODY_LIMITS,
  CM_PER_INCH,
  GOALS,
  KCAL_PER_GRAM,
  KG_PER_POUND,
  MACRO_KEYS,
  type Goal,
  type MacroKey,
  type MacroTargets,
} from '../../data/macros';
import { NUTRIENTS, NUTRIENTS_BY_KEY } from '../../data/nutrients';
import { CAPTION, DISPLAY } from '../../fonts';
import { dirIcon, t } from '../../i18n';
import {
  ageOf,
  dailyTargetOf,
  foodUnitOf,
  heightCmOf,
  heightUnitOf,
  inRange,
  updateProfile,
  useMacroTargets,
  usePerson,
  useProfile,
  weightKgOf,
} from '../../profile';
import { onShell, shellColor, usePalette, type Palette } from '../../theme';

/** Digits, plus one decimal point where allowed; a decimal comma becomes a point. */
function numberText(text: string, decimal: boolean): string {
  const cleaned = text.replace(',', '.').replace(decimal ? /[^0-9.]/g : /[^0-9]/g, '');
  const [whole, ...fraction] = cleaned.split('.');
  return fraction.length ? `${whole}.${fraction.join('')}` : whole;
}

/** "5 ft 11 in" for a height in cm. */
function feetAndInches(cm: number): string {
  const inches = Math.round(cm / CM_PER_INCH);
  return t('{feet} ft {inches} in', { feet: Math.floor(inches / 12), inches: inches % 12 });
}

/** The share of each macronutrient's color: the darker, the more of your calories it gives. */
function macroColor(key: MacroKey, palette: Palette): string {
  return { protein: palette.food, carbs: `${palette.food}99`, fat: `${palette.food}4d`, fiber: 'transparent' }[key];
}

/**
 * Works out the calories, protein, carbs, fat and fiber a person needs each day from their body,
 * activity and goal. The details are saved as they're typed, and the numbers update straight away.
 * On its own screen it also lists the vitamins and minerals needed and how it all works; `compact`
 * (in the food tracker) stops at the results, with `onDone` to put it away.
 */
export function MacroCalculator({ compact = false, onDone }: { compact?: boolean; onDone?: () => void }) {
  const palette = usePalette();
  const profile = useProfile();
  const targets = useMacroTargets();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const us = profile.units === 'us';
  const feet = heightUnitOf(profile) === 'ftin';
  const { age, heightCm, weightKg } = BODY_LIMITS;

  return (
    <View style={styles.content}>
      <Text style={[styles.intro, { color: palette.textMuted }]}>
        {t('Adjust the macronutrients to your body. Fill in your details for an estimate of what you need each day.')}
      </Text>

      <Text style={[styles.sectionTitle, { color: palette.text }]}>{t('Your details')}</Text>

      <SettingsRow onPress={() => setSettingsOpen(true)} />

      <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
        <NumberRow
          label={t('Age')}
          first
          error={inRange(ageOf(profile), age) ? null : t('This calculator is for ages {min} to {max}.', age)}
        >
          <NumberInput label={t('Age')} unit={t('years')} value={profile.age} onChange={(text) => updateProfile(() => ({ age: text }))} />
        </NumberRow>
        <NumberRow
          label={t('Height')}
          error={
            inRange(heightCmOf(profile), heightCm)
              ? null
              : feet
                ? t('Between {min} and {max}.', { min: feetAndInches(heightCm.min), max: feetAndInches(heightCm.max) })
                : t('Between {min} and {max} cm.', heightCm)
          }
        >
          {feet ? (
            <>
              <NumberInput
                label={t('Height')}
                unit={t('ft')}
                narrow
                value={profile.heightFt}
                onChange={(text) => updateProfile(() => ({ heightFt: text }))}
              />
              <NumberInput
                label={t('Height')}
                unit={t('in')}
                narrow
                value={profile.heightIn}
                onChange={(text) => updateProfile(() => ({ heightIn: text }))}
              />
            </>
          ) : (
            <NumberInput label={t('Height')} unit={t('cm')} value={profile.heightCm} onChange={(text) => updateProfile(() => ({ heightCm: text }))} />
          )}
        </NumberRow>
        <NumberRow
          label={t('Weight')}
          error={
            inRange(weightKgOf(profile), weightKg)
              ? null
              : us
                ? t('Between {min} and {max} lb.', {
                    min: Math.round(weightKg.min / KG_PER_POUND),
                    max: Math.round(weightKg.max / KG_PER_POUND),
                  })
                : t('Between {min} and {max} kg.', weightKg)
          }
        >
          <NumberInput
            label={t('Weight')}
            unit={t(us ? 'lb' : 'kg')}
            decimal
            value={profile.weight}
            onChange={(text) => updateProfile(() => ({ weight: text }))}
          />
        </NumberRow>
      </View>

      <Labeled label={t('How active are you?')}>
        <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
          {ACTIVITY_LEVELS.map((level, i) => {
            const active = profile.activity === level.value;
            return (
              <Pressable
                key={level.value}
                onPress={() => updateProfile(() => ({ activity: level.value }))}
                accessibilityRole="radio"
                accessibilityState={{ checked: active }}
                style={({ pressed }) => [
                  styles.option,
                  i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
                  pressed && { backgroundColor: palette.cardPressed },
                ]}
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={[styles.optionName, { color: palette.text }]}>{t(level.label)}</Text>
                  <Text style={[styles.optionDetail, { color: palette.textMuted }]}>{t(level.detail)}</Text>
                </View>
                <Ionicons
                  name={active ? 'radio-button-on' : 'radio-button-off'}
                  size={22}
                  color={active ? palette.food : palette.textMuted}
                />
              </Pressable>
            );
          })}
        </View>
      </Labeled>

      <Labeled label={t('Your goal')}>
        <Segmented
          options={GOALS.map((option) => ({ ...option, label: t(option.label) }))}
          value={profile.goal} color={palette.food} onChange={(goal) => updateProfile(() => ({ goal }))} />
      </Labeled>

      {/* The results under the details they come from, ahead of the vitamins and minerals. */}
      <Results targets={targets} goal={profile.goal} growing={ageOf(profile) < ADULT_AGE} />

      {compact ? (
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !targets }}
          disabled={!targets}
          onPress={onDone}
          style={({ pressed }) => [styles.button, { backgroundColor: shellColor(palette, 'food'), opacity: !targets ? 0.4 : pressed ? 0.88 : 1 }]}
        >
          <Text style={[styles.buttonLabel, { color: onShell(palette) }]}>{t('Done')}</Text>
        </Pressable>
      ) : (
        <>
          <MicronutrientNeeds />

          <Pressable
            accessibilityRole="button"
            onPress={() => (router.canGoBack() ? router.back() : router.navigate('/eat'))}
            style={({ pressed }) => [styles.back, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card }]}
          >
            <Ionicons name={dirIcon('arrow-back')} size={18} color={palette.text} />
            <Text style={[styles.backLabel, { color: palette.text }]}>{t('Go back')}</Text>
          </Pressable>

          <HowItWorks />
        </>
      )}
      {settingsOpen && <LanguageMenu open onClose={() => setSettingsOpen(false)} />}
    </View>
  );
}

/** How the numbers are worked out, and what they're not. */
function HowItWorks() {
  const palette = usePalette();
  return (
      <View style={[styles.how, { borderColor: palette.border }]}>
        <Text style={[styles.howTitle, { color: palette.food }]}>{t('How it’s worked out')}</Text>
        <Text style={[styles.note, { color: palette.textMuted }]}>
          {t(
            'Calories: the energy your body uses at rest (the Mifflin–St Jeor equation), times how active you are. Losing fat takes off 20%; building muscle adds 10%.',
          )}
        </Text>
        <Text style={[styles.note, { color: palette.textMuted }]}>
          {t(
            'Protein: 1.0–1.8 g per kg of body weight, more the more active you are, and at least 1.6 g while losing fat or building muscle. Fat: about 30% of the calories. Carbohydrates: the rest. Fiber: 14 g per 1,000 kcal.',
          )}
        </Text>
        <Text style={[styles.note, { color: palette.textMuted }]}>
          {t(
            'Vitamins and minerals: the US Dietary Reference Intakes for your age and sex (the RDA, or the Adequate Intake where there is none). Essential amino acids: the WHO’s needs per kg of body weight.',
          )}
        </Text>
        <Text style={[styles.note, { color: palette.textMuted }]}>
          {t(
            'These are estimates for healthy adults. If your weight doesn’t change the way you expect over 2–3 weeks, adjust by about 200 kcal. Not medical advice: if you’re pregnant, breastfeeding or have a health condition, ask a doctor or dietitian.',
          )}
        </Text>
      </View>
  );
}

/** The sex and units from the settings, which open from here to change them. */
function SettingsRow({ onPress }: { onPress: () => void }) {
  const palette = usePalette();
  const profile = useProfile();
  const units = [
    t(profile.units === 'us' ? 'lb' : 'kg'),
    t(heightUnitOf(profile) === 'ftin' ? 'ft · in' : 'cm'),
    t(foodUnitOf(profile) === 'oz' ? 'oz' : 'g'),
  ];
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.settings, { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border }]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.optionName, { color: palette.text }]}>{t('Sex and units')}</Text>
        <Text style={[styles.optionDetail, { color: profile.sex ? palette.textMuted : palette.text }]}>
          {profile.sex
            ? [t(profile.sex === 'female' ? 'Female' : 'Male'), ...units].join(' · ')
            : t('Set your sex: the calorie formula and the vitamins and minerals you need depend on it.')}
        </Text>
      </View>
      <Text style={[styles.change, { color: palette.food }]}>{t('Change')}</Text>
    </Pressable>
  );
}

/** How much of each vitamin and mineral a day the person needs, by their age and sex. */
function MicronutrientNeeds() {
  const palette = usePalette();
  const person = usePerson();

  const groups = [
    { listed: 'vitamin', title: 'Vitamins' },
    { listed: 'mineral', title: 'Minerals' },
  ] as const;
  return (
    <View style={{ gap: 10 }}>
      <Text style={[styles.sectionTitle, { color: palette.text }]}>{t('Vitamins and minerals')}</Text>
      <Text style={[styles.small, { color: palette.textMuted }]}>
        {t(
          person.sex && person.age !== null
            ? 'What you need each day for your age and sex. The food tracker and the food pages measure against these.'
            : person.sex
              ? 'Fill in your age to see exactly what you need each day. Until then, these are for an adult of 31 to 50.'
              : person.age !== null
                ? 'Set your sex to see exactly what you need each day. Until then, each is the larger of the needs of men and women.'
                : 'Fill in your sex and age to see what you need each day. Until then, these are the standard Daily Values.',
        )}
      </Text>
      {groups.map(({ listed, title }) => (
        <Labeled key={listed} label={t(title)}>
          <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
            {NUTRIENTS.filter((def) => def.listed === listed && !def.limit).map((def, i) => {
              const target = dailyTargetOf(def, null, person);
              if (!target) return null;
              const { name, alias } = splitName(t(def.name));
              return (
                <Pressable
                  key={def.key}
                  onPress={() => router.push({ pathname: '/foods/nutrient/[key]', params: { key: def.key } })}
                  style={({ pressed }) => [
                    styles.need,
                    i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
                    pressed && { backgroundColor: palette.cardPressed },
                  ]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.needName, { color: palette.text }]} numberOfLines={1}>
                      {name}
                    </Text>
                    {alias && (
                      <Text style={[styles.optionDetail, { color: palette.textMuted }]} numberOfLines={1}>
                        {alias}
                      </Text>
                    )}
                  </View>
                  <Text style={[styles.needAmount, { color: palette.text }]} numberOfLines={1}>
                    {formatAmount(target.amount, def.unit)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Labeled>
      ))}
    </View>
  );
}

/** The calories for the goal, how they split into protein, carbs and fat, and the fiber to go with them. */
/** The daily needs; `growing` for someone under 18, whose needs come from the teenage equation. */
function Results({ targets, goal, growing }: { targets: MacroTargets | null; goal: Goal; growing: boolean }) {
  const palette = usePalette();

  if (!targets) {
    return (
      <View style={[styles.results, { backgroundColor: palette.foodSoft }]}>
        <Text style={[styles.resultsLabel, { color: palette.textMuted }]}>{t('Your daily needs')}</Text>
        <Text style={[styles.note, { color: palette.text }]}>
          {t('Fill in your details above to see the calories, protein, carbs, fat and fiber you need each day.')}
        </Text>
      </View>
    );
  }

  const { kcal, maintenance, grams } = targets;
  const kcalOf = (key: Exclude<MacroKey, 'fiber'>) => grams[key] * KCAL_PER_GRAM[key];
  const total = kcalOf('protein') + kcalOf('carbs') + kcalOf('fat');
  const share = (key: Exclude<MacroKey, 'fiber'>) => Math.round((kcalOf(key) / total) * 100);
  const difference = Math.abs(kcal - maintenance);
  const aim =
    goal === 'maintain'
      ? t('Keeps your weight steady.')
      : growing && goal === 'lose'
        ? t('You’re still growing, so these calories keep your weight steady: eating less to lose weight isn’t advised at your age without a doctor.')
        : difference === 0
          ? t('Your body needs this much just to stay the same weight, so eating less isn’t advised without a doctor.')
          : t(
              goal === 'lose'
                ? '{difference} kcal under the {maintenance} that keep your weight steady, for a slow, steady loss.'
                : '{difference} kcal over the {maintenance} that keep your weight steady. Pair it with strength training.',
              { difference: formatNumber(difference), maintenance: formatNumber(maintenance) },
            );

  return (
    <View style={[styles.results, { backgroundColor: palette.card, borderColor: palette.border, borderWidth: 1 }]}>
      <Text style={[styles.resultsLabel, { color: palette.textMuted }]}>{t('Your daily needs')}</Text>
      <View style={styles.kcalRow}>
        <Text style={[styles.kcal, { color: palette.text }]}>{formatNumber(kcal)}</Text>
        <Text style={[styles.kcalUnit, { color: palette.textMuted }]}>{t('kcal a day')}</Text>
      </View>
      <Text style={[styles.note, { color: palette.textMuted }]}>{aim}</Text>
      {growing && (
        <Text style={[styles.note, { color: palette.textMuted }]}>
          {t('Worked out with the formula for teenagers, which allows for growing.')}
        </Text>
      )}
      {goal === 'lose' && targets.bmi < 18.5 && (
        <View style={[styles.warning, { backgroundColor: palette.foodSoft }]}>
          <Ionicons name="alert-circle-outline" size={18} color={palette.text} />
          <Text style={[styles.note, { flex: 1, color: palette.text }]}>
            {t('Your weight is already under the healthy range for your height. Losing more isn’t advised: talk to a doctor.')}
          </Text>
        </View>
      )}

      {/* How the calories split between protein, carbs and fat. */}
      <View style={[styles.split, { backgroundColor: palette.cardPressed }]}>
        {(['protein', 'carbs', 'fat'] as const).map((key) => (
          <View key={key} style={{ flex: kcalOf(key), backgroundColor: macroColor(key, palette) }} />
        ))}
      </View>

      <View>
        {MACRO_KEYS.map((key, i) => (
          <Pressable
            key={key}
            onPress={() => router.push({ pathname: '/foods/nutrient/[key]', params: { key } })}
            accessibilityRole="button"
            accessibilityHint={t('Shows the foods richest in {nutrient}', { nutrient: t(NUTRIENTS_BY_KEY[key].name).toLowerCase() })}
            style={({ pressed }) => [
              styles.macro,
              i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
              pressed && { opacity: 0.6 },
            ]}
          >
            <View style={[styles.dot, { backgroundColor: macroColor(key, palette), borderColor: palette.food }]} />
            <View style={{ flex: 1, gap: 1 }}>
              <Text style={[styles.macroName, { color: palette.text }]}>{t(NUTRIENTS_BY_KEY[key].name)}</Text>
              <Text style={[styles.macroDetail, { color: palette.textMuted }]}>
                {key === 'fiber'
                  ? t('For digestion and feeling full')
                  : key === 'protein'
                    ? t('{perKg} g per kg · {share}% of calories', { perKg: targets.proteinPerKg, share: share(key) })
                    : t('{share}% of calories', { share: share(key) })}
              </Text>
            </View>
            <Text style={[styles.grams, { color: palette.text }]}>{formatAmount(grams[key], 'g')}</Text>
            <Ionicons name={dirIcon('chevron-forward')} size={16} color={palette.textMuted} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

function Labeled({ label, note, children }: { label: string; note?: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={{ gap: 8 }}>
      <Text style={[styles.label, { color: palette.textMuted }]}>{label}</Text>
      {children}
      {note && <Text style={[styles.small, { color: palette.textMuted }]}>{note}</Text>}
    </View>
  );
}

function NumberRow({
  label,
  first = false,
  error,
  children,
}: {
  label: string;
  first?: boolean;
  /** Shown under the row when the number is out of range. */
  error: string | null;
  children: ReactNode;
}) {
  const palette = usePalette();
  return (
    <View style={[styles.numberRow, !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border }]}>
      <View style={styles.numberTop}>
        <Text style={[styles.optionName, { flex: 1, color: palette.text }]}>{label}</Text>
        {children}
      </View>
      {error && (
        <View style={styles.error}>
          <Ionicons name="alert-circle-outline" size={14} color={palette.textMuted} />
          <Text style={[styles.small, { color: palette.textMuted }]}>{error}</Text>
        </View>
      )}
    </View>
  );
}

function NumberInput({
  label,
  unit,
  value,
  decimal = false,
  narrow = false,
  onChange,
}: {
  label: string;
  unit: string;
  value: string;
  /** Allows a decimal point, e.g. 72.5 kg. */
  decimal?: boolean;
  /** Half of a pair, like feet and inches. */
  narrow?: boolean;
  onChange: (text: string) => void;
}) {
  const palette = usePalette();
  return (
    <View
      style={[
        styles.inputBox,
        narrow && styles.narrow,
        { backgroundColor: palette.background, borderColor: palette.border },
      ]}
    >
      <TextInput
        value={value}
        onChangeText={(text) => onChange(numberText(text, decimal))}
        keyboardType={decimal ? 'decimal-pad' : 'number-pad'}
        maxLength={5}
        placeholder="–"
        placeholderTextColor={palette.textMuted}
        selectTextOnFocus
        accessibilityLabel={t('{label} in {unit}', { label, unit })}
        style={[styles.input, { color: palette.text, fontFamily: inputFont('600') }]}
      />
      <Text style={[styles.unit, { color: palette.textMuted }]}>{unit}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: 18 },
  button: { minHeight: 48, borderRadius: 10, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  buttonLabel: { fontSize: 16, fontWeight: '700' },
  back: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 48, borderRadius: 10, borderWidth: 1 },
  backLabel: { fontSize: 16, fontWeight: '600' },
  intro: CAPTION,
  sectionTitle: { fontFamily: DISPLAY, fontSize: 24, lineHeight: 30, marginTop: 6 },
  label: CAPTION,
  small: { fontSize: 12, lineHeight: 17 },
  note: { fontSize: 14, lineHeight: 20 },
  list: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  option: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12 },
  optionName: { fontSize: 16, fontWeight: '600' },
  optionDetail: { fontSize: 13, lineHeight: 18 },
  numberRow: { paddingHorizontal: 14, paddingVertical: 10, gap: 6 },
  numberTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  error: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    width: 120,
  },
  narrow: { width: 84 },
  // No focus ring on the web; the box already shows where you're typing.
  input: {
    flex: 1,
    minWidth: 0,
    fontSize: 16,
    paddingVertical: 8,
    textAlign: 'right',
    outlineWidth: 0,
  },
  unit: { fontSize: 13 },
  results: { borderRadius: 10, padding: 16, gap: 10 },
  resultsLabel: CAPTION,
  kcalRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  kcal: { fontFamily: DISPLAY, fontSize: 44, lineHeight: 50 },
  kcalUnit: { fontSize: 15, fontWeight: '600' },
  warning: { flexDirection: 'row', gap: 8, borderRadius: 8, padding: 10 },
  split: { flexDirection: 'row', height: 8, borderRadius: 4, overflow: 'hidden', marginTop: 4 },
  macro: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 },
  dot: { width: 10, height: 10, borderRadius: 5, borderWidth: 1 },
  macroName: { fontSize: 16, fontWeight: '700' },
  macroDetail: { fontSize: 13 },
  grams: { fontSize: 16, fontWeight: '700' },
  settings: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 10, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 12 },
  change: { fontSize: 14, fontWeight: '700' },
  need: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 10 },
  needName: { fontSize: 15, fontWeight: '600' },
  needAmount: { fontSize: 15, fontWeight: '700', fontVariant: ['tabular-nums'] },
  how: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 16, gap: 8 },
  howTitle: CAPTION,
});
