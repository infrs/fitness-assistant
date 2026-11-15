import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { memo, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { LanguageMenu } from '../LanguageMenu';
import { Segmented } from '../ui/Segmented';
import { inputFont, Text, MAX_TEXT_SCALE } from '../ui/Text';
import { formatAmount, formatNumber, splitName } from '../../data/format';
import {
  ACTIVITY_LEVELS,
  ADULT_AGE,
  BODY_LIMITS,
  CM_PER_INCH,
  GOALS,
  KCAL_PER_GRAM,
  KCAL_PER_KG,
  KG_PER_POUND,
  MACRO_KEYS,
  PACES,
  paceKgOf,
  type Goal,
  type MacroKey,
} from '../../data/macros';
import { standardTargetOf, targetOf } from '../../data/dailyTargets';
import { NUTRIENT_SECTIONS, NUTRIENTS_BY_KEY, sectionNutrients, type NutrientDef, type NutrientKey } from '../../data/nutrients';
import { dayMonth } from '../../dates';
import { CAPTION, DISPLAY } from '../../fonts';
import { dirIcon, t } from '../../i18n';
import {
  ageOf,
  distanceUnitOf,
  foodUnitOf,
  heightCmOf,
  heightUnitOf,
  inRange,
  KCAL_LIMITS,
  setOwnNeed,
  setSex,
  SPLIT_KEYS,
  splitTotalOf,
  targetWeightKgOf,
  updateProfile,
  useMacroTargets,
  usePerson,
  useProfile,
  useProfileDetails,
  useProfileSelect,
  weightKgOf,
  type DailyTargets,
  type MacroSplitText,
  type ProfileState,
} from '../../profile';
import { onShell, shellColor, usePalette, type Palette } from '../../theme';
import { weightText, type WeightUnit } from '../../weightUnits';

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
  // Only the parts it shows itself, so a change to the rest doesn't draw the whole calculator again.
  const goal = useProfileSelect(goalOf);
  const growing = useProfileSelect(isGrowing);
  const targets = useMacroTargets();

  return (
    <View style={styles.content}>
      <Text style={[styles.intro, { color: palette.textMuted }]}>
        {t('Adjust the macronutrients to your body. Fill in your details for an estimate of what you need each day.')}
      </Text>

      <BodyDetails />

      {/* The results under the details they come from, ahead of the vitamins and minerals. */}
      <Results targets={targets} goal={goal} growing={growing} />

      <OwnGoals targets={targets} />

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
          <NutrientNeeds />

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
    </View>
  );
}

/**
 * The person's details the calculator works from: the units, sex, age, height, weight, how active
 * they are and their goal. Saved as they're typed; shared by the calculator and the profile.
 */
export const BodyDetails = memo(function BodyDetails({ simple = false }: { simple?: boolean }) {
  const palette = usePalette();
  // All of the details but the pace, which the pace picker under them follows by itself.
  const profile = useProfileDetails();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const us = profile.units === 'us';
  const feet = heightUnitOf(profile) === 'ftin';
  const { age, heightCm, weightKg } = BODY_LIMITS;
  return (
    <>
      <Text style={[styles.sectionTitle, { color: palette.text }]}>{t('Your details')}</Text>

      {!simple && <SettingsRow onPress={() => setSettingsOpen(true)} />}

      <Labeled label={t('Sex')}>
        <Segmented
          options={[
            { value: 'female' as const, label: t('Female') },
            { value: 'male' as const, label: t('Male') },
          ]}
          value={profile.sex}
          color={palette.food}
          onChange={setSex}
        />
      </Labeled>

      <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
        <NumberRow label={t('Age')} first error={inRange(ageOf(profile), age) ? null : t('This calculator is for ages {min} to {max}.', age)}>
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
                ? t('Between {min} and {max} lb.', { min: Math.round(weightKg.min / KG_PER_POUND), max: Math.round(weightKg.max / KG_PER_POUND) })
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
        {/* On the profile, the weight aimed for sits with the rest, whatever the goal. */}
        {simple && (
          <NumberRow
            label={t('Goal weight')}
            error={
              inRange(targetWeightKgOf(profile), weightKg)
                ? null
                : us
                  ? t('Between {min} and {max} lb.', { min: Math.round(weightKg.min / KG_PER_POUND), max: Math.round(weightKg.max / KG_PER_POUND) })
                  : t('Between {min} and {max} kg.', weightKg)
            }
          >
            <NumberInput
              label={t('Goal weight')}
              unit={t(us ? 'lb' : 'kg')}
              decimal
              placeholder={t('Optional')}
              value={profile.targetWeight ?? ''}
              onChange={(text) => updateProfile(() => ({ targetWeight: text }))}
            />
          </NumberRow>
        )}
      </View>

      {!simple && (
        <>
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
                    <Ionicons name={active ? 'radio-button-on' : 'radio-button-off'} size={22} color={active ? palette.food : palette.textMuted} />
                  </Pressable>
                );
              })}
            </View>
          </Labeled>

          <Labeled label={t('Your goal')}>
            <Segmented
              options={GOALS.map((option) => ({ ...option, label: t(option.label) }))}
              value={profile.goal}
              color={palette.food}
              onChange={(goal) => updateProfile(() => ({ goal }))}
            />
          </Labeled>
          {profile.goal !== 'maintain' && <PaceAndTarget />}
        </>
      )}
      {settingsOpen && <LanguageMenu open onClose={() => setSettingsOpen(false)} />}
    </>
  );
});

const goalOf = (profile: ProfileState) => profile.goal;
const isGrowing = (profile: ProfileState) => ageOf(profile) < ADULT_AGE;

/**
 * How fast to lose or gain, a week, in the person's own weight unit, and the weight they're aiming
 * for. Shown while the goal is to lose or to gain.
 */
function PaceAndTarget() {
  const palette = usePalette();
  const profile = useProfile();
  const goal = profile.goal === 'gain' ? 'gain' : 'lose';
  const unit: WeightUnit = profile.units === 'us' ? 'lb' : 'kg';
  const paces = PACES[goal];
  // The options in the unit the person weighs in, each as kilograms; the picked one is the nearest.
  const options = paces[unit].map((amount) => (unit === 'lb' ? amount * KG_PER_POUND : amount));
  const paceKg = paceKgOf(goal, profile.pace);
  const picked = options.reduce((best, kg, i) => (Math.abs(kg - paceKg) < Math.abs(options[best] - paceKg) ? i : best), 0);
  const dailyKcal = Math.round((paceKg * KCAL_PER_KG) / 7 / 10) * 10;
  const weightKg = weightKgOf(profile);
  const targetKg = targetWeightKgOf(profile);
  const wrongWay = !Number.isNaN(targetKg) && !Number.isNaN(weightKg) && (goal === 'lose' ? targetKg >= weightKg : targetKg <= weightKg);
  const outOfRange = !Number.isNaN(targetKg) && !inRange(targetKg, BODY_LIMITS.weightKg);

  return (
    <>
      <Labeled
        label={t(goal === 'lose' ? 'How fast to lose' : 'How fast to gain')}
        note={t(goal === 'lose' ? 'About {kcal} kcal a day less than your body uses.' : 'About {kcal} kcal a day more than your body uses.', {
          kcal: formatNumber(dailyKcal),
        })}
      >
        <Segmented
          options={paces[unit].map((amount, i) => ({
            value: String(i),
            label: t('{amount} a week', { amount: `${formatNumber(amount)} ${t(unit)}` }),
          }))}
          value={String(picked)}
          color={palette.food}
          onChange={(i) => updateProfile(() => ({ pace: options[Number(i)] }))}
        />
      </Labeled>
      <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
        <NumberRow
          label={t('Target weight')}
          first
          error={
            outOfRange
              ? unit === 'lb'
                ? t('Between {min} and {max} lb.', {
                    min: Math.round(BODY_LIMITS.weightKg.min / KG_PER_POUND),
                    max: Math.round(BODY_LIMITS.weightKg.max / KG_PER_POUND),
                  })
                : t('Between {min} and {max} kg.', BODY_LIMITS.weightKg)
              : wrongWay
                ? t(
                    goal === 'lose'
                      ? 'That’s not under your weight now. To gain, pick Build muscle.'
                      : 'That’s not over your weight now. To lose, pick Lose fat.',
                  )
                : null
          }
        >
          <NumberInput
            label={t('Target weight')}
            unit={t(unit)}
            decimal
            placeholder={t('Optional')}
            value={profile.targetWeight ?? ''}
            onChange={(text) => updateProfile(() => ({ targetWeight: text }))}
          />
        </NumberRow>
      </View>
    </>
  );
}

/**
 * How long the goal takes at the pace the calories come to: "about 12 weeks, around 3 Feb". Null
 * when there's no target, or it's the wrong way or already reached.
 */
function TimeToTarget({ paceKg }: { paceKg: number }) {
  const palette = usePalette();
  // Today, as the screen opened: what the weeks count from.
  const [today] = useState(() => Date.now());
  const profile = useProfile();
  const unit: WeightUnit = profile.units === 'us' ? 'lb' : 'kg';
  const weightKg = weightKgOf(profile);
  const targetKg = targetWeightKgOf(profile);
  if (Number.isNaN(targetKg) || !inRange(targetKg, BODY_LIMITS.weightKg) || Number.isNaN(weightKg) || paceKg === 0) return null;
  const toGo = targetKg - weightKg;
  if (Math.sign(toGo) !== Math.sign(paceKg)) return null;
  const weeks = Math.max(1, Math.ceil(toGo / paceKg));
  const when = dayMonth(new Date(today + weeks * 7 * 86400000));
  const heightM = heightCmOf(profile) / 100;
  const targetBmi = targetKg / (heightM * heightM);
  return (
    <>
      <View style={[styles.target, { backgroundColor: palette.foodSoft }]}>
        <Ionicons name="flag-outline" size={18} color={palette.food} />
        <Text style={[styles.note, { flex: 1, color: palette.text }]}>
          {t('{target} in about {weeks} weeks, around {date}.', { target: weightText(targetKg, unit), weeks: formatNumber(weeks), date: when })}
        </Text>
      </View>
      {paceKg < 0 && targetBmi < 18.5 && (
        <Text style={[styles.small, { color: palette.textMuted }]}>{t('That target is under the healthy weight range for your height.')}</Text>
      )}
    </>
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
          'Calories: the energy your body uses at rest (the Mifflin–St Jeor equation), times how active you are. A kilogram of body fat holds about 7,700 kcal (a pound, about 3,500), so losing 0.5 kg a week takes about 550 kcal a day less, and gaining takes more.',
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

/** The units from the settings, which open from here to change them. */
function SettingsRow({ onPress }: { onPress: () => void }) {
  const palette = usePalette();
  const profile = useProfile();
  const units = [
    t(profile.units === 'us' ? 'lb' : 'kg'),
    t(heightUnitOf(profile) === 'ftin' ? 'ft · in' : 'cm'),
    t(foodUnitOf(profile) === 'oz' ? 'oz' : 'g'),
    t(distanceUnitOf(profile) === 'mi' ? 'mi' : 'km'),
  ];
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.settings, { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border }]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.optionName, { color: palette.text }]}>{t('Units')}</Text>
        <Text style={[styles.optionDetail, { color: palette.textMuted }]}>{units.join(' · ')}</Text>
      </View>
      <Text style={[styles.change, { color: palette.food }]}>{t('Change')}</Text>
    </Pressable>
  );
}

/** The calories, and how they split between protein, carbs and fat, typed in by the user over the calculator's. */
function OwnGoals({ targets }: { targets: DailyTargets | null }) {
  const palette = usePalette();
  const profile = useProfile();
  const typedKcal = Number((profile.customKcal ?? '').replace(',', '.'));
  const kcalError = profile.customKcal && !inRange(typedKcal, KCAL_LIMITS) ? t('Between {min} and {max} kcal.', KCAL_LIMITS) : null;
  const calculatedKcal = targets?.calculated?.kcal;
  const split = profile.customSplit;
  const total = split ? splitTotalOf(split) : 100;
  const splitWrong = !!split && (Number.isNaN(total) || Math.abs(total - 100) > 0.01);

  // The split as it stands, in whole percents that add up to 100, to start typing over.
  const startSplit = (): MacroSplitText => {
    const shares = targets?.split ?? { protein: 20, carbs: 50, fat: 30 };
    const protein = Math.round(shares.protein);
    const fat = Math.round(shares.fat);
    return { protein: String(protein), carbs: String(100 - protein - fat), fat: String(fat) };
  };

  return (
    <View style={{ gap: 10 }}>
      <Text style={[styles.sectionTitle, { color: palette.text }]}>{t('Set your own')}</Text>
      <Text style={[styles.small, { color: palette.textMuted }]}>
        {t('Change the calories, or how they split between protein, carbs and fat. Leave a box empty to use the calculator’s.')}
      </Text>
      <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
        <NumberRow label={t('Calories')} first error={kcalError}>
          <NumberInput
            label={t('Calories')}
            unit={t('kcal')}
            placeholder={calculatedKcal ? String(calculatedKcal) : undefined}
            value={profile.customKcal ?? ''}
            onChange={(text) => updateProfile(() => ({ customKcal: text }))}
          />
        </NumberRow>
      </View>

      <Labeled label={t('Share of your calories')}>
        <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
          {SPLIT_KEYS.map((key, i) => (
            <NumberRow key={key} label={t(NUTRIENTS_BY_KEY[key].name)} first={i === 0} error={null}>
              <NumberInput
                label={t(NUTRIENTS_BY_KEY[key].name)}
                unit="%"
                narrow
                placeholder={targets ? String(Math.round(targets.split[key])) : undefined}
                value={split?.[key] ?? ''}
                onChange={(text) => updateProfile((current) => ({ customSplit: { ...(current.customSplit ?? startSplit()), [key]: text } }))}
              />
            </NumberRow>
          ))}
        </View>
      </Labeled>
      {split && (
        <View style={styles.error}>
          <Ionicons name={splitWrong ? 'alert-circle-outline' : 'checkmark-circle-outline'} size={14} color={palette.textMuted} />
          <Text style={[styles.small, { color: splitWrong ? palette.text : palette.textMuted }]}>
            {splitWrong
              ? t('These add up to {total}%. Make them add up to 100% to use them.', {
                  total: Number.isNaN(total) ? '–' : formatNumber(Math.round(total * 10) / 10),
                })
              : t('These add up to 100%.')}
          </Text>
        </View>
      )}

      {(profile.customKcal || split) && (
        <Pressable
          accessibilityRole="button"
          onPress={() => updateProfile(() => ({ customKcal: '', customSplit: null }))}
          style={({ pressed }) => [styles.reset, pressed && { opacity: 0.6 }]}
        >
          <Ionicons name="refresh" size={16} color={palette.food} />
          <Text style={[styles.change, { color: palette.food }]}>{t('Use the calculator’s numbers')}</Text>
        </Pressable>
      )}
    </View>
  );
}

/**
 * How much of each nutrient a day the person needs, by their age and sex, and with "Set your own"
 * a box on each to type their own amount over it.
 */
const NutrientNeeds = memo(function NutrientNeeds() {
  const palette = usePalette();
  const person = usePerson();
  // Only the needs typed in: a long list, kept as it is when the pace or the calories change.
  const customNeeds = useProfileSelect(customNeedsOf);
  const [editing, setEditing] = useState(false);
  const standard = { ...person, custom: undefined };
  const anyOwn = Object.values(customNeeds ?? {}).some(Boolean);

  // Each nutrient once, in the first section it shows in; protein, carbs and fat follow the calories above.
  const seen = new Set<NutrientKey>(['protein', 'carbs', 'fat']);
  const groups = NUTRIENT_SECTIONS.map((section) => ({
    section,
    defs: sectionNutrients(section.id).filter((def) => {
      if (seen.has(def.key) || !standardTargetOf(def, standard)) return false;
      seen.add(def.key);
      return true;
    }),
  })).filter((group) => group.defs.length > 0);

  return (
    <View style={{ gap: 10 }}>
      <View style={styles.needsHead}>
        <Text style={[styles.sectionTitle, { flex: 1, color: palette.text }]}>{t('Nutrients')}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => setEditing((on) => !on)}
          style={({ pressed }) => [styles.editButton, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card }]}
        >
          <Ionicons name={editing ? 'checkmark' : 'create-outline'} size={16} color={palette.food} />
          <Text style={[styles.change, { color: palette.food }]}>{t(editing ? 'Done' : 'Set your own')}</Text>
        </Pressable>
      </View>
      <Text style={[styles.small, { color: palette.textMuted }]}>
        {editing
          ? t(
              'Type your own amount for any nutrient. The food tracker and the food pages measure against it. Leave a box empty to use the need worked out for you.',
            )
          : t(
              person.sex && person.age !== null
                ? 'What you need each day for your age and sex. The food tracker and the food pages measure against these.'
                : person.sex
                  ? 'Fill in your age to see exactly what you need each day. Until then, these are for an adult of 31 to 50.'
                  : person.age !== null
                    ? 'Set your sex to see exactly what you need each day. Until then, each is the larger of the needs of men and women.'
                    : 'Fill in your sex and age to see what you need each day. Until then, these are the standard Daily Values.',
            )}
      </Text>
      {editing && anyOwn && (
        <Pressable
          accessibilityRole="button"
          onPress={() => updateProfile(() => ({ customNeeds: {} }))}
          style={({ pressed }) => [styles.reset, pressed && { opacity: 0.6 }]}
        >
          <Ionicons name="refresh" size={16} color={palette.food} />
          <Text style={[styles.change, { color: palette.food }]}>{t('Use the worked-out needs for all')}</Text>
        </Pressable>
      )}
      {groups.map(({ section, defs }) => (
        <Labeled key={section.id} label={t(section.title)}>
          <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
            {defs.map((def, i) => (
              <NeedRow key={def.key} def={def} first={i === 0} editing={editing} own={customNeeds?.[def.key] ?? ''} />
            ))}
          </View>
        </Labeled>
      ))}
    </View>
  );
});

const customNeedsOf = (profile: ProfileState) => profile.customNeeds;

/** One nutrient's daily need: the amount, or a box to type your own over it while editing. */
const NeedRow = memo(function NeedRow({ def, first, editing, own }: { def: NutrientDef; first: boolean; editing: boolean; own: string }) {
  const palette = usePalette();
  const person = usePerson();
  const standard = standardTargetOf(def, { ...person, custom: undefined });
  const target = targetOf(def, person);
  if (!standard || !target) return null;
  const { name, alias } = splitName(t(def.name));
  const isOwn = Number(own.replace(',', '.')) > 0;
  const nameBlock = (
    <View style={{ flex: 1 }}>
      <Text style={[styles.needName, { color: palette.text }]} numberOfLines={1}>
        {name}
      </Text>
      {alias && (
        <Text style={[styles.optionDetail, { color: palette.textMuted }]} numberOfLines={1}>
          {alias}
        </Text>
      )}
      {isOwn && !editing && <Text style={[styles.optionDetail, { color: palette.food }]}>{t('Your own')}</Text>}
    </View>
  );
  const rowStyle = [styles.need, !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border }];

  if (editing) {
    return (
      <View style={rowStyle}>
        {nameBlock}
        <NumberInput
          label={name}
          unit={t(def.unit)}
          decimal
          placeholder={formatNumber(standard.amount)}
          value={own}
          onChange={(text) => setOwnNeed(def.key, text)}
        />
      </View>
    );
  }
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/foods/nutrient/[key]', params: { key: def.key } })}
      style={({ pressed }) => [...rowStyle, pressed && { backgroundColor: palette.cardPressed }]}
    >
      {nameBlock}
      <View style={styles.amountBlock}>
        <Text style={[styles.needAmount, { color: palette.text }]} numberOfLines={1}>
          {target.limit ? t('At most {amount}', { amount: formatAmount(target.amount, def.unit) }) : formatAmount(target.amount, def.unit)}
        </Text>
        <VsAverage yours={target.amount} average={averageOf(def)} unit={t(def.unit)} />
      </View>
    </Pressable>
  );
});

/** The calories the Daily Values are set for: the usual adult's day, the "average" the results compare with. */
const AVERAGE_KCAL = 2000;
const NOBODY = { sex: null, age: null, weightKg: null } as const;

/** An average adult's day of a nutrient: the Daily Value, or the need of an adult of unknown sex and age. */
function averageOf(def: NutrientDef): number {
  return standardTargetOf(def, NOBODY)?.amount ?? 0;
}

/**
 * How a need compares with the average adult's: an arrow up or down and by how much, then the
 * average. Nothing when either is unknown.
 */
function VsAverage({ yours, average, unit, wide = false }: { yours: number; average: number; unit: string; wide?: boolean }) {
  const palette = usePalette();
  if (!(yours > 0) || !(average > 0)) return null;
  const change = Math.round((yours / average - 1) * 100);
  const avg = t('avg {amount}', { amount: `${formatNumber(average)} ${unit}` });
  return (
    <View
      style={[styles.vs, wide && styles.vsWide]}
      accessible
      accessibilityLabel={
        change === 0
          ? t('Same as average')
          : t('{percent}% {direction} average', { percent: Math.abs(change), direction: change > 0 ? t('above') : t('below') })
      }
    >
      {change !== 0 && <Ionicons name={change > 0 ? 'arrow-up' : 'arrow-down'} size={12} color={change > 0 ? palette.food : palette.textMuted} />}
      <Text style={[styles.vsLabel, { color: change > 0 ? palette.food : palette.textMuted }]} numberOfLines={1}>
        {change === 0 ? t('Same as average') : `${Math.abs(change)}%`}
        {change !== 0 && <Text style={{ color: palette.textMuted, fontWeight: '500' }}> · {avg}</Text>}
      </Text>
    </View>
  );
}

/** The calories for the goal, how they split into protein, carbs and fat, and the fiber to go with them. */
/** The daily needs; `growing` for someone under 18, whose needs come from the teenage equation. */
function Results({ targets, goal, growing }: { targets: DailyTargets | null; goal: Goal; growing: boolean }) {
  const palette = usePalette();
  const profile = useProfile();
  const unit: WeightUnit = profile.units === 'us' ? 'lb' : 'kg';

  if (!targets) {
    return (
      <View style={[styles.results, { backgroundColor: palette.foodSoft }]}>
        <Text style={[styles.resultsLabel, { color: palette.textMuted }]}>{t('Your daily needs')}</Text>
        <Text style={[styles.note, { color: palette.text }]}>
          {t('Fill in your details above to see the calories, protein, carbs, fat and fiber you need each day.')}
        </Text>
        <Text style={[styles.note, { color: palette.textMuted }]}>{t('Or set your own calories below.')}</Text>
      </View>
    );
  }

  const { kcal, maintenance, grams } = targets;
  const kcalOf = (key: Exclude<MacroKey, 'fiber'>) => grams[key] * KCAL_PER_GRAM[key];
  // The shares as set, not as the rounded grams give them back.
  const share = (key: Exclude<MacroKey, 'fiber'>) => Math.round(targets.split[key]);
  const difference = Math.abs(kcal - maintenance);
  const fromCalculator = !targets.ownKcal && targets.calculated;
  const aim = !fromCalculator
    ? targets.calculated
      ? t('Your own calories. The calculator worked out {kcal}.', { kcal: formatNumber(targets.calculated.kcal) })
      : t('Your own calories.')
    : goal === 'maintain'
      ? t('Keeps your weight steady.')
      : growing && goal === 'lose'
        ? t('You’re still growing, so these calories keep your weight steady: eating less to lose weight isn’t advised at your age without a doctor.')
        : difference === 0
          ? t('Your body needs this much just to stay the same weight, so eating less isn’t advised without a doctor.')
          : targets.paceHeld && goal === 'lose'
            ? t('Held at {kcal} kcal, the least that’s advised without a doctor, so about {pace} a week instead of {wanted}.', {
                kcal: formatNumber(kcal),
                pace: weightText(Math.abs(targets.paceKg), unit),
                wanted: weightText(paceKgOf(goal, profile.pace), unit),
              })
            : t(
                goal === 'lose'
                  ? '{difference} kcal under the {maintenance} that keep your weight steady: about {pace} a week.'
                  : '{difference} kcal over the {maintenance} that keep your weight steady: about {pace} a week. Pair it with strength training.',
                { difference: formatNumber(difference), maintenance: formatNumber(maintenance), pace: weightText(Math.abs(targets.paceKg), unit) },
              );
  // Losing more than 1% of the body a week tends to cost muscle.
  const weightKg = weightKgOf(profile);
  const tooFast = fromCalculator && goal === 'lose' && -targets.paceKg > weightKg * 0.01;

  return (
    <View style={[styles.results, { backgroundColor: palette.card, borderColor: palette.border, borderWidth: 1 }]}>
      <Text style={[styles.resultsLabel, { color: palette.textMuted }]}>{t('Your daily needs')}</Text>
      <View style={styles.kcalRow}>
        <Text style={[styles.kcal, { color: palette.text }]}>{formatNumber(kcal)}</Text>
        <Text style={[styles.kcalUnit, { color: palette.textMuted }]}>{t('kcal a day')}</Text>
      </View>
      <VsAverage yours={kcal} average={AVERAGE_KCAL} unit={t('kcal')} wide />
      <Text style={[styles.note, { color: palette.textMuted }]}>{aim}</Text>
      {growing && fromCalculator && (
        <Text style={[styles.note, { color: palette.textMuted }]}>{t('Worked out with the formula for teenagers, which allows for growing.')}</Text>
      )}
      {fromCalculator && goal !== 'maintain' && <TimeToTarget paceKg={targets.paceKg} />}
      {tooFast && (
        <Text style={[styles.small, { color: palette.textMuted }]}>
          {t('That’s more than 1% of your weight a week. Losing faster tends to cost muscle and is harder to keep up.')}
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
                  : key === 'protein' && !Number.isNaN(targets.proteinPerKg)
                    ? t('{perKg} g per kg · {share}% of calories', { perKg: targets.proteinPerKg, share: share(key) })
                    : t('{share}% of calories', { share: share(key) })}
              </Text>
            </View>
            <View style={styles.amountBlock}>
              <Text style={[styles.grams, { color: palette.text }]}>{formatAmount(grams[key], 'g')}</Text>
              <VsAverage yours={grams[key]} average={averageOf(NUTRIENTS_BY_KEY[key])} unit={t('g')} />
            </View>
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
  placeholder = '–',
  onChange,
}: {
  label: string;
  unit: string;
  value: string;
  /** Shown while the box is empty: what's used until something is typed. */
  placeholder?: string;
  /** Allows a decimal point, e.g. 72.5 kg. */
  decimal?: boolean;
  /** Half of a pair, like feet and inches. */
  narrow?: boolean;
  onChange: (text: string) => void;
}) {
  const palette = usePalette();
  return (
    <View style={[styles.inputBox, narrow && styles.narrow, { backgroundColor: palette.background, borderColor: palette.border }]}>
      <TextInput
        maxFontSizeMultiplier={MAX_TEXT_SCALE}
        value={value}
        onChangeText={(text) => onChange(numberText(text, decimal))}
        keyboardType={decimal ? 'decimal-pad' : 'number-pad'}
        maxLength={5}
        placeholder={placeholder}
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
  inputBox: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderRadius: 6, paddingHorizontal: 10, width: 120 },
  narrow: { width: 84 },
  // No focus ring on the web; the box already shows where you're typing.
  input: { flex: 1, minWidth: 0, fontSize: 16, paddingVertical: 8, textAlign: 'right', outlineWidth: 0 },
  unit: { fontSize: 13 },
  results: { borderRadius: 10, padding: 16, gap: 10 },
  resultsLabel: CAPTION,
  kcalRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  kcal: { fontFamily: DISPLAY, fontSize: 44, lineHeight: 50 },
  kcalUnit: { fontSize: 15, fontWeight: '600' },
  warning: { flexDirection: 'row', gap: 8, borderRadius: 8, padding: 10 },
  target: { flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 8, padding: 10 },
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
  amountBlock: { alignItems: 'flex-end', gap: 1, flexShrink: 0 },
  vs: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  vsWide: { marginTop: -4 },
  vsLabel: { fontSize: 11, lineHeight: 14, fontWeight: '700', fontVariant: ['tabular-nums'] },
  needAmount: { fontSize: 15, fontWeight: '700', fontVariant: ['tabular-nums'] },
  needsHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 40,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    marginTop: 6,
  },
  reset: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', minHeight: 40 },
  how: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 16, gap: 8 },
  howTitle: CAPTION,
});
