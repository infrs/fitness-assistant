import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { BODY_AREA_BY_ID, BODY_AREAS, type BodyAreaId } from '../../data/bodyMap';
import { HORMONE_ENZYME_BY_KEY, HORMONE_ENZYME_SECTIONS, HORMONES_ENZYMES, type HormoneEnzymeKey } from '../../data/hormonesEnzymes';
import { needsOf, ORGAN_INFO, type Need } from '../../data/organInfo';
import { NUTRIENTS_BY_KEY } from '../../data/nutrients';
import { isOrganPartId, ORGAN_PART_BY_ID, partsOf, type OrganAreaId, type OrganPartId } from '../../data/organs';
import { CAPTION, DISPLAY } from '../../fonts';
import { dirIcon, t, tn } from '../../i18n';
import { usePalette } from '../../theme';
import { frameArea, framePart, home, moveFor, stay, type PickedFrom } from '../anatomy/cameraCommands';
import type { CameraShot } from '../anatomy/parts';
import { Chip } from '../ui/Chip';
import { useTourTarget } from '../../tour';
import { Text } from '../ui/Text';
import { SheetBody, SheetHeader } from './BodySheet';
import { PanelScroll } from './PanelScroll';
import { ShareFooter, sharePart } from './ShareFooter';
import { CloseButton, partTools } from './PartCard';

/**
 * Organs layer of the 3D body. Tap an organ on the body to fly straight to it, or open a body
 * area by its chip and then pick its named parts; picks from the list leave the camera be. A picked part, outlined among the area's parts,
 * shows what it does and the nutrients it relies on (and any to keep low), which lead to the
 * foods richest in them; the part can be shown on its own or hidden, and with none picked, so can
 * the open area. Tapping a part again goes back to its area; the area's chip or its X goes back to
 * the whole body. Whole-body systems (skin, muscles, blood) light up instead.
 */
/** What the organs layer has open and picked: an undo step, or what Reset goes back to. */
export interface OrganSnapshot {
  areaId: BodyAreaId | null;
  picked: OrganPartId | null;
  /** Parts hidden from view. */
  hidden: OrganPartId[];
  /** The picked part is shown on its own. */
  isolated: boolean;
  /** The open area is shown on its own. */
  areaIsolated: boolean;
}

const NO_ORGANS: OrganSnapshot = { areaId: null, picked: null, hidden: [], isolated: false, areaIsolated: false };

export function useOrganLayer(go: (shot: CameraShot) => void) {
  const [areaId, setAreaId] = useState<BodyAreaId | null>(null);
  const [picked, setPicked] = useState<OrganPartId | null>(null);
  const [hidden, setHidden] = useState<OrganPartId[]>([]);
  const [isolated, setIsolated] = useState(false);
  const [areaIsolated, setAreaIsolated] = useState(false);

  const area = areaId ? BODY_AREA_BY_ID[areaId] : null;
  const parts = useMemo(() => (area?.view.kind === 'parts' ? partsOf(area.id as OrganAreaId) : []), [area]);
  const pickedPart = picked ? ORGAN_PART_BY_ID[picked] : null;

  const openArea = (id: BodyAreaId, from: PickedFrom = 'body') => {
    setAreaId(id);
    setPicked(null);
    setIsolated(false);
    setAreaIsolated(false);
    go(moveFor(from, frameArea(id)));
  };

  const leaveArea = () => {
    setAreaId(null);
    setPicked(null);
    setIsolated(false);
    setAreaIsolated(false);
  };

  /** Back to the whole body. */
  const closeArea = () => {
    leaveArea();
    go(home());
  };

  /** The X: closes the area and its picked part, leaving the camera where it is. */
  const clear = () => {
    leaveArea();
    go(stay());
  };

  const pickPart = (id: OrganPartId, from: PickedFrom) => {
    // An area shown on its own stays that way while you pick its parts.
    if (ORGAN_PART_BY_ID[id].area !== areaId) setAreaIsolated(false);
    setAreaId(ORGAN_PART_BY_ID[id].area);
    setPicked(id);
    setIsolated(false);
    go(moveFor(from, framePart(id)));
  };

  const togglePart = (id: OrganPartId, from: PickedFrom = 'body') => {
    if (picked === id) {
      setPicked(null);
      setIsolated(false);
      go(moveFor(from, frameArea(ORGAN_PART_BY_ID[id].area)));
    } else {
      pickPart(id, from);
    }
  };

  /** Shows the picked part on its own, or everything again. The camera stays where it is. */
  const toggleIsolated = () => {
    setIsolated((on) => !on);
    go(stay());
  };

  /** Hides the picked part, and closes it. */
  const hide = () => {
    if (!picked) return;
    setHidden((current) => [...current, picked]);
    setPicked(null);
    setIsolated(false);
    go(stay());
  };

  const showHidden = () => {
    setHidden([]);
    go(stay());
  };

  /** Shows the open area on its own, or everything again. Its parts can still be picked. */
  const toggleAreaIsolated = () => {
    setAreaIsolated((on) => !on);
    go(stay());
  };

  /** Hides the open area's parts and goes back to the whole body, so what lay behind them can be tapped. */
  const hideArea = () => {
    const ids = parts.map((p) => p.id);
    setHidden((current) => [...new Set([...current, ...ids])]);
    setAreaId(null);
    setPicked(null);
    setIsolated(false);
    setAreaIsolated(false);
    go(stay());
  };

  const onBodyTap = (id: string) => {
    if (!isOrganPartId(id)) return;
    if (area?.view.kind !== 'parts') pickPart(id, 'body'); // whole body: straight to the tapped organ
    else if (ORGAN_PART_BY_ID[id].area === area.id) togglePart(id); // inside an area: pick its parts
    // Taps on the faded parts of other areas are ignored.
  };

  const selected = useMemo(() => (picked ? [picked] : []), [picked]);
  const bright = useMemo(() => (parts.length ? parts.map((p) => p.id) : null), [parts]);
  const snapshot = useMemo<OrganSnapshot>(
    () => ({ areaId, picked, hidden, isolated, areaIsolated }),
    [areaId, picked, hidden, isolated, areaIsolated],
  );

  /** Puts back what was open and picked, without moving the camera. */
  const restore = (snap: OrganSnapshot) => {
    setAreaId(snap.areaId);
    setPicked(snap.picked);
    setHidden(snap.hidden);
    setIsolated(snap.isolated);
    setAreaIsolated(snap.areaIsolated);
  };

  return {
    area,
    parts,
    picked,
    pickedPart,
    openArea,
    closeArea,
    clear,
    togglePart,
    snapshot,
    restore,
    reset: () => restore(NO_ORGANS),
    viewer: {
      selected,
      bright,
      glow: area?.view.kind === 'glow' ? area.view.layer : null,
      hidden,
      isolated: isolated ? picked : null,
      isolatedGroup: areaIsolated ? bright : null,
      partTools: partTools({
        picked,
        isolated,
        hidden,
        toggleIsolated,
        hide,
        showHidden,
        // Only areas made of parts; the whole-body systems light up instead.
        group: parts.length ? { kind: 'area', isolated: areaIsolated, toggleIsolated: toggleAreaIsolated, hide: hideArea } : null,
      }),
      onSelect: onBodyTap,
    },
    /** Where the camera goes when you switch back to this layer. */
    shot: (): CameraShot => (picked ? framePart(picked) : areaId ? frameArea(areaId) : home()),
  };
}

export type OrganLayer = ReturnType<typeof useOrganLayer>;

export function OrganPanel({ layer }: { layer: OrganLayer }) {
  const palette = usePalette();
  const { area, parts, picked, pickedPart } = layer;
  // A hormone or enzyme opened from the block under the areas; opening an area closes it.
  const [openedKey, setOpenedKey] = useState<HormoneEnzymeKey | null>(null);
  const opened = !area && openedKey ? HORMONE_ENZYME_BY_KEY[openedKey] : null;
  const chipsTarget = useTourTarget('body.organ-chips');
  // What the share button shares: the organ picked, else the area open, else the hormone or enzyme open.
  const shared = pickedPart
    ? { name: tn(pickedPart.label), about: t(ORGAN_INFO[pickedPart.id].about) }
    : area
      ? { name: t(area.label), about: t(area.summary) }
      : opened
        ? { name: t(opened.name), about: t(opened.subtitle) }
        : null;
  // Like the aches and pains: the area's parts stay listed, the picked one outlined.
  const chips = (
    <View ref={chipsTarget} collapsable={false} style={styles.chips}>
      {area
        ? parts.map((part) => (
            <Chip
              key={part.id}
              label={tn(part.label)}
              color={palette.food}
              active={part.id === picked}
              onPress={() => layer.togglePart(part.id, 'list')}
            />
          ))
        : BODY_AREAS.map((a) => (
            <Chip key={a.id} label={t(a.label)} color={palette.food} onPress={() => layer.openArea(a.id, 'list')} />
          ))}
    </View>
  );

  return (
    <>
      <SheetHeader>
        {area ? (
          <View style={styles.header}>
            <Chip
              label={t(area.label)}
              icon="chevron-back"
              accessibilityLabel={t('{name}: back to the whole body', { name: t(area.label) })}
              color={palette.food}
              selected
              onPress={layer.closeArea}
            />
            <View style={{ flex: 1 }} />
            <CloseButton onPress={layer.clear} />
          </View>
        ) : (
          <View style={styles.header}>
            <Text style={[styles.title, { color: palette.text }]}>{t('Body areas')}</Text>
          </View>
        )}
      </SheetHeader>

      <SheetBody>
        {/* The chips to pick from first, then the area's description, or all about the picked part. */}
        <PanelScroll section={area?.id ?? null} picked={picked} chips={chips}>
          {!area && opened ? (
            <HormoneEnzymeDetail item={opened} onBack={() => setOpenedKey(null)} />
          ) : !area ? (
            <>
              <Text style={[styles.placeholder, { color: palette.textMuted }]}>
                {t('Tap an organ on the body, or pick an area, to see what it does and the nutrients it relies on.')}
              </Text>
              <HormonesEnzymes onOpen={setOpenedKey} />
            </>
          ) : (
            <>
              {pickedPart ? (
                <>
                  <Text style={[styles.partName, { color: palette.text }]}>{tn(pickedPart.label)}</Text>
                  <Text style={[styles.about, { color: palette.text }]}>{t(ORGAN_INFO[pickedPart.id].about)}</Text>
                  <NeedsList needs={needsOf(pickedPart.id)} area={area.id} part={pickedPart.id} />
                </>
              ) : (
                <>
                  <Text style={[styles.summary, { color: palette.textMuted }]}>{t(area.summary)}</Text>
                  <NeedsList needs={area.nutrients} area={area.id} />
                  {area.note && <Text style={[styles.note, { color: palette.textMuted }]}>{t(area.note)}</Text>}
                </>
              )}
            </>
          )}
        </PanelScroll>
        <ShareFooter
          name={shared?.name ?? null}
          hint={t('Pick an organ or an area to share it')}
          color={palette.food}
          onShare={() => shared && sharePart('organ', shared.name, shared.about)}
        />
      </SheetBody>
    </>
  );
}

/**
 * The hormones and enzymes the organs make and run on, a block of their own under the body areas,
 * tinted so it stands apart: their names to open, hormones then enzymes.
 */
function HormonesEnzymes({ onOpen }: { onOpen: (key: HormoneEnzymeKey) => void }) {
  const palette = usePalette();
  return (
    <View style={[styles.heBlock, { borderColor: palette.food, backgroundColor: palette.foodSoft }]}>
      <View style={styles.heHead}>
        <Ionicons name="flask-outline" size={20} color={palette.food} />
        <Text style={[styles.heTitle, { color: palette.text }]}>{t('Hormones & enzymes')}</Text>
      </View>
      <Text style={[styles.summary, { color: palette.textMuted }]}>
        {t('What your organs make to run the body, and the nutrients each one needs.')}
      </Text>
      {HORMONE_ENZYME_SECTIONS.map((section) => (
        <View key={section.id} style={styles.section}>
          <Text style={[styles.label, { color: palette.textMuted }]}>{t(section.title)}</Text>
          <View style={styles.chips}>
            {HORMONES_ENZYMES.filter((item) => item.kind === section.id).map((item) => (
              <Chip key={item.key} label={t(item.name)} color={palette.food} onPress={() => onOpen(item.key)} />
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

/** A hormone or enzyme opened in the panel: what it does, what it needs, and its full page. */
function HormoneEnzymeDetail({ item, onBack }: { item: (typeof HORMONES_ENZYMES)[number]; onBack: () => void }) {
  const palette = usePalette();
  return (
    <>
      <View style={styles.heBack}>
        <Chip label={t('Hormones & enzymes')} icon="chevron-back" color={palette.food} selected onPress={onBack} />
      </View>
      <View style={[styles.heBlock, { borderColor: palette.food, backgroundColor: palette.foodSoft }]}>
        <Text style={[styles.partName, { color: palette.text }]}>{t(item.name)}</Text>
        <Text style={[styles.summary, { color: palette.textMuted }]}>{t(item.subtitle)}</Text>
        <Text style={[styles.about, { color: palette.text, marginTop: 0 }]}>{t(item.about)}</Text>
      </View>
      <NeedsList needs={item.needs} params={{ hormoneEnzyme: item.key }} />
      {item.training && (
        <View style={styles.section}>
          <Text style={[styles.label, { color: palette.textMuted }]}>{t('For your training')}</Text>
          {item.training.map((point) => (
            <Text key={point} style={[styles.note, { color: palette.text }]}>
              • {t(point)}
            </Text>
          ))}
        </View>
      )}
      <Pressable
        accessibilityRole="link"
        onPress={() => router.push({ pathname: '/foods/hormone-enzyme/[key]', params: { key: item.key } })}
        style={({ pressed }) => [styles.heMore, { opacity: pressed ? 0.6 : 1 }]}
      >
        <Text style={[styles.seeFoods, { color: palette.food }]}>{t('Tips and facts')}</Text>
        <Ionicons name={dirIcon('chevron-forward')} size={16} color={palette.food} />
      </Pressable>
    </>
  );
}

/** Nutrients to get enough of, then any to keep low, each leading to its foods. */
function NeedsList({ needs, area, part, params }: { needs: Need[]; area?: BodyAreaId; part?: OrganPartId; params?: Record<string, string> }) {
  const palette = usePalette();
  const sections = [
    { title: t('What it needs'), needs: needs.filter((n) => !NUTRIENTS_BY_KEY[n.key].limit) },
    { title: t('Keep low'), needs: needs.filter((n) => NUTRIENTS_BY_KEY[n.key].limit) },
  ].filter((s) => s.needs.length > 0);

  return (
    <>
      {sections.map((section) => (
        <View key={section.title} style={styles.section}>
          <Text style={[styles.label, { color: palette.textMuted }]}>{section.title}</Text>
          <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
            {section.needs.map(({ key, why }, i) => (
              <Pressable
                key={key}
                onPress={() =>
                  router.push({ pathname: '/foods/nutrient/[key]', params: { key, ...(area && { area }), ...(part && { part }), ...params } })
                }
                style={({ pressed }) => [
                  styles.nutrient,
                  i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
                  pressed && { backgroundColor: palette.cardPressed },
                ]}
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={[styles.nutrientName, { color: palette.text }]}>{t(NUTRIENTS_BY_KEY[key].name)}</Text>
                  <Text style={[styles.why, { color: palette.textMuted }]}>{t(why)}</Text>
                </View>
                <Text style={[styles.seeFoods, { color: palette.food }]}>{t('Foods')}</Text>
                <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.food} />
              </Pressable>
            ))}
          </View>
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, minHeight: 36 },
  title: { flex: 1, fontFamily: DISPLAY, fontSize: 20 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  placeholder: { fontSize: 14, lineHeight: 20 },
  partName: { fontFamily: DISPLAY, fontSize: 22, lineHeight: 28, marginTop: 2 },
  about: { fontSize: 15, lineHeight: 22, marginTop: -4 },
  label: { ...CAPTION, marginTop: 4 },
  section: { gap: 6 },
  summary: { fontSize: 14, lineHeight: 20 },
  list: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  nutrient: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 12 },
  nutrientName: { fontSize: 16, fontWeight: '600' },
  why: { fontSize: 13, lineHeight: 18 },
  seeFoods: { fontSize: 13, fontWeight: '600' },
  note: { fontSize: 13, lineHeight: 19 },
  heBlock: { borderWidth: 1, borderRadius: 12, padding: 14, gap: 8, marginTop: 6 },
  heHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  heTitle: { flex: 1, fontFamily: DISPLAY, fontSize: 20, lineHeight: 26 },
  heBack: { flexDirection: 'row' },
  heMore: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 40 },
});
