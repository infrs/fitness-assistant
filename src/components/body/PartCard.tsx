import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';
import { DISPLAY } from '../../fonts';
import { t } from '../../i18n';
import { usePalette } from '../../theme';
import type { PartTool } from '../anatomy/BodyViewer';
import { Text } from '../ui/Text';

/**
 * The picked bone or organ, in the sheet's header so it shows even with the sheet down: its
 * name and a button that closes it. Tapping the card (it's inside the header) slides the sheet
 * up to the full description.
 */
export function PartCard({ name, onClose }: { name: string; onClose: () => void }) {
  const palette = usePalette();
  return (
    <View style={styles.card}>
      <Text style={[styles.name, { color: palette.text }]} numberOfLines={2}>
        {name}
      </Text>
      <CloseButton onPress={onClose} label={t('Close')} />
    </View>
  );
}

/** An X that unpicks or clears what's open in a body panel. */
export function CloseButton({ onPress, label = t('Clear') }: { onPress: () => void; label?: string }) {
  const palette = usePalette();
  return (
    <Pressable onPress={onPress} hitSlop={10} accessibilityRole="button" accessibilityLabel={label} style={styles.close}>
      <Ionicons name="close" size={26} color={palette.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, minHeight: 40 },
  name: { flex: 1, fontFamily: DISPLAY, fontSize: 22, lineHeight: 28 },
  close: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
});

/** The open muscle group or body area, which can be shown on its own or hidden as a whole. */
export interface GroupTools {
  kind: 'group' | 'area';
  isolated: boolean;
  toggleIsolated: () => void;
  hide: () => void;
}

const groupLabels = (kind: GroupTools['kind']) =>
  kind === 'group'
    ? { isolate: t('Isolate group'), hide: t('Hide group'), back: t('Show group') }
    : { isolate: t('Isolate area'), hide: t('Hide area'), back: t('Show area') };

/**
 * The buttons floating over the body, in rows of up to two. For a picked muscle, bone or organ:
 * show it on its own, or hide it; under them the same for its open group or area, so with both
 * there the buttons make a 2 by 2 grid. On its own, one button brings the rest back (or the rest
 * of its group, if that's on its own). With nothing picked, a row of its own shows the hidden parts.
 */
export function partTools({
  picked,
  isolated,
  hidden,
  toggleIsolated,
  hide,
  showHidden,
  group = null,
}: {
  picked: string | null;
  isolated: boolean;
  hidden: readonly string[];
  toggleIsolated: () => void;
  hide: () => void;
  showHidden: () => void;
  group?: GroupTools | null;
}): PartTool[][] {
  if (picked && isolated) {
    const label = group?.isolated ? groupLabels(group.kind).back : t('Show all');
    return [[{ key: 'all', label, icon: { ion: 'eye-outline' }, onPress: toggleIsolated }]];
  }
  const rows: PartTool[][] = [];
  if (picked) {
    // Named as the part's when the group's buttons are there too.
    rows.push([
      { key: 'isolate', label: group ? t('Isolate part') : t('Isolate'), icon: { ion: 'scan-outline' }, onPress: toggleIsolated },
      { key: 'hide', label: group ? t('Hide part') : t('Hide'), icon: { ion: 'eye-off-outline' }, onPress: hide },
    ]);
  } else if (hidden.length) {
    rows.push([{ key: 'unhide', label: t('Show hidden ({count})', { count: hidden.length }), icon: { ion: 'eye-outline' }, onPress: showHidden }]);
  }
  // The group's icons are of several parts, so they don't look like the part's.
  if (group?.isolated) {
    rows.push([{ key: 'group-all', label: t('Show all'), icon: { ion: 'eye-outline' }, onPress: group.toggleIsolated }]);
  } else if (group) {
    const labels = groupLabels(group.kind);
    rows.push([
      { key: 'group-isolate', label: labels.isolate, icon: { mci: 'select-group' }, onPress: group.toggleIsolated },
      { key: 'group-hide', label: labels.hide, icon: { mci: 'layers-off-outline' }, onPress: group.hide },
    ]);
  }
  return rows;
}
