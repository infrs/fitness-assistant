import Ionicons from '@expo/vector-icons/Ionicons';
import * as Notifications from 'expo-notifications';
import { router, useFocusEffect, type Href } from 'expo-router';
import { memo, useCallback, useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import { AppState, Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CreditsName } from '../components/CreditsName';
import { CreditsPanel, DiamondSupporters, emailUs } from '../components/CreditsPanel';
import { BodyDetails } from '../components/foods/MacroCalculator';
import { Backup } from '../components/journal/Backup';
import { Text } from '../components/ui/Text';
import { useOpened } from '../components/ui/useOpened';
import { formatNumber } from '../data/format';
import { usePlanner } from '../data/planner';
import { dateOf, shortDay, timeText } from '../dates';
import { useCustomFoods } from '../customFoods';
import { CAPTION, DISPLAY } from '../fonts';
import { dirIcon, t } from '../i18n';
import { useJournal } from '../journal';
import { useMeals } from '../meals';
import { useSaved } from '../saved';
import { useAdPrivacyOptions } from '../support/ads';
import { CONTACT_EMAIL } from '../support/config';
import { usePalette } from '../theme';
import { replayTours, useTour, useTourScroll, useTourTarget } from '../tour';
import { reminderTimes, useWaterSettings } from '../water';
import { useWeightUnit, weightText } from '../weightUnits';

type IconName = ComponentProps<typeof Ionicons>['name'];

/**
 * The person's own page, kept short: what's saved, their body and goal weight, what's in their
 * journal, which notifications are on, and the app's about, tutorial, journal file and contact,
 * each a button of its own. The plan, water and daily needs live on their own tabs.
 *
 * Each group follows its own data, so an answer that comes in after the page opens (whether the
 * phone allows notifications, say) draws its group again rather than the whole page.
 */
export default function ProfileScreen() {
  const palette = usePalette();
  const [aboutOpen, setAboutOpen] = useState(false);
  const openAbout = useCallback(() => setAboutOpen(true), []);
  const opened = useOpened();

  // The first time, from the home tour: the details to fill in, then the reminders, then help and contact.
  useTour('profile', [
    {
      key: 'details',
      target: 'profile.details',
      section: 'body',
      free: true,
      title: t('Fill in your details'),
      text: t(
        'Your sex, age, height and weight. The 3D body then shows your sex, and the calculator, the calories you burn and the charts use your numbers. You can change them here or in the calculator any time.',
      ),
    },
    {
      key: 'notifications',
      target: 'profile.notifications',
      section: 'body',
      title: t('Your notifications'),
      text: t('Which reminders are on. Tap one to turn it on or off.'),
    },
    {
      key: 'about',
      target: 'profile.about',
      section: 'body',
      title: t('Help and contact'),
      text: t('See the tutorial again, save your journal to a file, or write to us.'),
    },
  ]);
  const { frame: scrollFrame, view: scrollView, scroll } = useTourScroll('profile');

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }}>
        <ScrollView
          ref={scrollView}
          {...scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <Text style={[styles.intro, { color: palette.textMuted }]}>
            {t('Everything you’ve told the app, in one place. It stays on this phone, with no account.')}
          </Text>
          <SavedGroup />
          <DetailsGroup />
          <JournalGroup />
          {/* Past the first screen: drawn once the page has slid in, rather than holding the slide up. */}
          {opened && <NotificationsGroup />}
          {opened && <AboutGroup onAbout={openAbout} />}
        </ScrollView>
      </View>
      <CreditsPanel brief open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </SafeAreaView>
  );
}

/** Near the top, where the home screen's bookmark button points too. */
const SavedGroup = memo(function SavedGroup() {
  const saved = useSaved();
  return (
    <List>
      <ActionRow
        icon="bookmark-outline"
        label={t('Saved')}
        value={formatNumber(saved.exercises.length + saved.foods.length)}
        onPress={() => router.navigate('/saved')}
        first
      />
    </List>
  );
});

const DetailsGroup = memo(function DetailsGroup() {
  return (
    <View ref={useTourTarget('profile.details')} collapsable={false} style={{ gap: 18 }}>
      <BodyDetails simple />
    </View>
  );
});

const JournalGroup = memo(function JournalGroup() {
  const journal = useJournal();
  const meals = useMeals();
  const ownFoods = useCustomFoods();
  const unit = useWeightUnit();
  const days = [...journal.values()];
  const logged = days.filter((d) => d.workout || d.cardio?.length || d.foods.length).length;
  const trainedDays = days.filter((d) => d.workout || d.cardio?.length).length;
  const lastWeighed = [...days].reverse().find((d) => d.bodyWeight !== undefined);
  return (
    <Group title={t('Your journal')}>
      <Row label={t('Days logged')} value={formatNumber(logged)} first href="/journal" />
      <Row label={t('Days trained')} value={formatNumber(trainedDays)} />
      <Row
        label={t('Last weighed')}
        value={lastWeighed ? `${weightText(lastWeighed.bodyWeight!, unit)} · ${shortDay(dateOf(lastWeighed.date))}` : t('Not yet')}
      />
      <Row label={t('Your own foods')} value={formatNumber(ownFoods.length)} />
      <Row label={t('Saved meals')} value={formatNumber(meals.length)} />
    </Group>
  );
});

const NotificationsGroup = memo(function NotificationsGroup() {
  const plan = usePlanner();
  const water = useWaterSettings();
  const allowed = useNotificationsAllowed();
  const times = reminderTimes(water.reminders);
  const workoutOn = !!(plan.made && plan.reminders?.on);
  return (
    <Group title={t('Notifications')} target={useTourTarget('profile.notifications')}>
      <StatusRow
        icon="notifications-outline"
        label={t('On this phone')}
        detail={allowed === false ? t('Turned off in the phone’s settings') : undefined}
        on={allowed}
        onText={t('Allowed')}
        offText={t('Not allowed')}
        onPress={() => Linking.openSettings().catch(() => {})}
        first
      />
      <StatusRow
        icon="barbell-outline"
        label={t('Workout reminders')}
        detail={workoutOn ? timeText(plan.reminders!.hour, plan.reminders!.minute) : undefined}
        on={workoutOn}
        onPress={() => router.navigate('/train/setup')}
      />
      <StatusRow
        icon="water-outline"
        label={t('Water reminders')}
        detail={
          water.reminders.on && times.length
            ? t('{n} a day, {from} to {to}', {
                n: times.length,
                from: timeText(times[0].hour, times[0].minute),
                to: timeText(times[times.length - 1].hour, times[times.length - 1].minute),
              })
            : undefined
        }
        on={water.reminders.on}
        onPress={() => router.navigate('/eat')}
      />
    </Group>
  );
});

const AboutGroup = memo(function AboutGroup({ onAbout }: { onAbout: () => void }) {
  const palette = usePalette();
  const adPrivacy = useAdPrivacyOptions();
  const [fileOpen, setFileOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  return (
    <View ref={useTourTarget('profile.about')} collapsable={false} style={{ gap: 8 }}>
      <Text style={[styles.groupTitle, { color: palette.text }]}>{t('About')}</Text>
      {/* The supporters lead the section: in plain sight, with the app's credits where they belong. */}
      {/* A Diamond supporter's own name to send, right above where the names show. */}
      <CreditsName />
      <DiamondSupporters />
      <List>
        <ActionRow
          icon="help-circle-outline"
          label={t('Show the tutorial again')}
          onPress={() => {
            replayTours();
            router.navigate('/');
          }}
          first
        />
        <ActionRow
          icon="document-text-outline"
          label={t('Your journal file')}
          detail={t('Save it to a file, or read one back')}
          open={fileOpen}
          onPress={() => setFileOpen((o) => !o)}
        />
        {fileOpen && (
          <View style={styles.inset}>
            <Backup />
          </View>
        )}
        <ActionRow
          icon="mail-outline"
          label={t('Contact us')}
          detail={t('Missing something? Tell us.')}
          open={contactOpen}
          onPress={() => setContactOpen((o) => !o)}
        />
        {contactOpen && (
          <View style={[styles.inset, { gap: 8 }]}>
            <Text style={[styles.detail, { color: palette.textMuted }]}>
              {t('A food or exercise you’d like to see, an idea, or something that looks wrong. We read every message.')}
            </Text>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={`${t('Email us')}: ${CONTACT_EMAIL}`}
              onPress={emailUs}
              style={({ pressed }) => [styles.emailButton, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.background }]}
            >
              <Ionicons name="mail-outline" size={18} color={palette.text} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[styles.actionLabel, { color: palette.text }]}>{t('Email us')}</Text>
                <Text selectable style={[styles.detail, { color: palette.textMuted }]}>
                  {CONTACT_EMAIL}
                </Text>
              </View>
              <Ionicons name="open-outline" size={16} color={palette.textMuted} />
            </Pressable>
          </View>
        )}
        {adPrivacy.required && <ActionRow icon="shield-checkmark-outline" label={t('Ad privacy settings')} onPress={adPrivacy.show} />}
        <ActionRow icon="information-circle-outline" label={t('About & credits')} onPress={onAbout} />
      </List>
    </View>
  );
});

/** Whether the phone lets the app send notifications; null until it's known. Checked again on coming back to the app or the screen. */
function useNotificationsAllowed(): boolean | null {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const check = useCallback(() => {
    Notifications.getPermissionsAsync()
      .then((p) => setAllowed(p.granted))
      .catch(() => setAllowed(null));
  }, []);
  useFocusEffect(check);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => state === 'active' && check());
    return () => sub.remove();
  }, [check]);
  return allowed;
}

function Group({ title, target, children }: { title: string; target?: ReturnType<typeof useTourTarget>; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View ref={target} collapsable={false} style={{ gap: 8 }}>
      <Text style={[styles.groupTitle, { color: palette.text }]}>{title}</Text>
      <List>{children}</List>
    </View>
  );
}

function List({ children }: { children: ReactNode }) {
  const palette = usePalette();
  return <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>{children}</View>;
}

const divider = (first: boolean, color: string) => !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: color };

/** A detail and its value; with `href`, a tap opens where it's changed. */
function Row({ label, value, first = false, href }: { label: string; value: string; first?: boolean; href?: Href }) {
  const palette = usePalette();
  const content = (
    <>
      <Text style={[styles.label, { color: palette.text }]}>{label}</Text>
      <Text style={[styles.value, { color: palette.textMuted }]} numberOfLines={2}>
        {value}
      </Text>
      {href && <Ionicons name={dirIcon('chevron-forward')} size={16} color={palette.textMuted} />}
    </>
  );
  const style = [styles.row, divider(first, palette.border)];
  return href ? (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.navigate(href)}
      style={({ pressed }) => [...style, pressed && { backgroundColor: palette.cardPressed }]}
    >
      {content}
    </Pressable>
  ) : (
    <View style={style}>{content}</View>
  );
}

/** A button of its own in a list: an icon, what it does, and a chevron (or an arrow that turns, when it opens in place). */
function ActionRow({
  icon,
  label,
  detail,
  value,
  open,
  first = false,
  onPress,
}: {
  icon: IconName;
  label: string;
  detail?: string;
  value?: string;
  /** Set for a row that opens below itself. */
  open?: boolean;
  first?: boolean;
  onPress: () => void;
}) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={open === undefined ? undefined : { expanded: open }}
      onPress={onPress}
      style={({ pressed }) => [styles.row, divider(first, palette.border), pressed && { backgroundColor: palette.cardPressed }]}
    >
      <Ionicons name={icon} size={20} color={palette.text} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.actionLabel, { color: palette.text }]}>{label}</Text>
        {detail && <Text style={[styles.detail, { color: palette.textMuted }]}>{detail}</Text>}
      </View>
      {value !== undefined && <Text style={[styles.value, { color: palette.textMuted }]}>{value}</Text>}
      <Ionicons name={open === undefined ? dirIcon('chevron-forward') : open ? 'chevron-up' : 'chevron-down'} size={16} color={palette.textMuted} />
    </Pressable>
  );
}

/** A notification and whether it's on, as a pill; a tap opens where it's turned on or off. */
function StatusRow({
  icon,
  label,
  detail,
  on,
  onText = t('On'),
  offText = t('Off'),
  first = false,
  onPress,
}: {
  icon: IconName;
  label: string;
  detail?: string;
  on: boolean | null;
  onText?: string;
  offText?: string;
  first?: boolean;
  onPress: () => void;
}) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={on === null ? label : `${label}: ${on ? onText : offText}`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, divider(first, palette.border), pressed && { backgroundColor: palette.cardPressed }]}
    >
      <Ionicons name={icon} size={20} color={palette.text} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.actionLabel, { color: palette.text }]}>{label}</Text>
        {detail && <Text style={[styles.detail, { color: palette.textMuted }]}>{detail}</Text>}
      </View>
      {on !== null && (
        <View style={[styles.pill, on ? { backgroundColor: palette.text } : { borderColor: palette.border, borderWidth: 1 }]}>
          <Text style={[styles.pillLabel, { color: on ? palette.background : palette.textMuted }]}>{on ? onText : offText}</Text>
        </View>
      )}
      <Ionicons name={dirIcon('chevron-forward')} size={16} color={palette.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 48, gap: 18, width: '100%', maxWidth: 680, alignSelf: 'center' },
  intro: { ...CAPTION, fontSize: 15, lineHeight: 21 },
  groupTitle: { fontFamily: DISPLAY, fontSize: 20, lineHeight: 26 },
  list: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingHorizontal: 14, paddingVertical: 10 },
  label: { flex: 1, fontSize: 15, fontWeight: '600' },
  actionLabel: { fontSize: 15, fontWeight: '600' },
  detail: { fontSize: 13, lineHeight: 18 },
  value: { flexShrink: 1, maxWidth: '60%', fontSize: 14, textAlign: 'right', fontVariant: ['tabular-nums'] },
  pill: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 },
  pillLabel: { fontSize: 12, fontWeight: '700' },
  emailButton: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 8, borderWidth: 1 },
  inset: { paddingHorizontal: 12, paddingBottom: 12, marginTop: -8 },
});
