import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { BODY_AREA_BY_ID, BODY_AREAS, type BodyAreaId } from '../../data/bodyMap';
import {
  HORMONE_ENZYME_BY_KEY,
  HORMONE_ENZYME_SECTIONS,
  HORMONES_ENZYMES,
  placeFor,
  type HormoneEnzymeKey,
} from '../../data/hormonesEnzymes';
import { needsOf, ORGAN_INFO, type Need } from '../../data/organInfo';
import { NUTRIENTS_BY_KEY } from '../../data/nutrients';
import { isOrganPartId, ORGAN_PART_BY_ID, partsOf, type BodySex, type OrganAreaId, type OrganPartId } from '../../data/organs';
import { useBodySex } from '../../profile';
import { CAPTION, DISPLAY } from '../../fonts';
import { dirIcon, t, tn } from '../../i18n';
import { usePalette } from '../../theme';
import { frameArea, framePart, home, stay } from '../anatomy/cameraCommands';
import type { CameraShot } from '../anatomy/parts';
import { Chip } from '../ui/Chip';
import type { RailOption } from '../ui/SegmentedRail';
import { useTourTarget } from '../../tour';
import { Text } from '../ui/Text';
import { SheetBody, SheetHeader } from './BodySheet';
import { PanelScroll } from './PanelScroll';
import { ShareFooter, sharePart } from './ShareFooter';
import { CloseButton, partTools } from './PartCard';

/**
 * Organs layer of the 3D body. Tap an organ on the body to fly straight to it, or open a body
 * area by its chip and then pick its named parts, which flies there too. A picked part, outlined
 * among the area's parts, shows what it does and the nutrients it relies on (and any to keep low),
 * which lead to the foods richest in them; the part can be shown on its own or hidden, and with
 * none picked, so can the open area. Tapping a part again goes back to its area; the area's chip
 * goes back to the whole body, and its X closes it leaving the camera where it is. Whole-body
 * systems (skin, muscles, blood) light up instead. The body, and the lists, are of the sex picked in
 * the settings: a woman's has the female organs, a man's (or anyone's who hasn't picked) the male.
 */
type OrganView = 'areas' | 'hormones';

/**
 * Switched on the body, under the layer buttons, as the bones' Aches & pains: the organs by body
 * area, or the hormones and enzymes they make, each pointed at on the body where it's made.
 */
const VIEW_OPTIONS = [
  { value: 'areas', label: 'Body areas', icon: 'stomach' },
  { value: 'hormones', label: 'Hormones & enzymes', icon: 'flask-outline' },
] as const satisfies readonly RailOption<OrganView>[];

const isOrganView = (value: string): value is OrganView => VIEW_OPTIONS.some((option) => option.value === value);

/** Where the camera goes for a hormone or enzyme: to the parts that make it, else the whole body. */
function frameHormone(key: HormoneEnzymeKey, sex: BodySex): CameraShot {
  const place = placeFor(key, sex);
  return place.kind === 'parts' ? { to: 'parts', ids: place.parts, minSize: 0.35, ...place.camera } : home();
}

/** The hormones and enzymes each part makes in a body of each sex, for opening one from a tap on the body. */
const HORMONES_BY_PART = Object.fromEntries(
  (['male', 'female'] as const).map((sex) => {
    const byPart = new Map<string, HormoneEnzymeKey[]>();
    for (const item of HORMONES_ENZYMES) {
      const place = placeFor(item.key, sex);
      if (place.kind !== 'parts') continue;
      for (const part of place.parts) byPart.set(part, [...(byPart.get(part) ?? []), item.key]);
    }
    return [sex, byPart];
  }),
) as Record<BodySex, Map<string, HormoneEnzymeKey[]>>;

/** What the organs layer has open and picked: an undo step, or what Reset goes back to. */
export interface OrganSnapshot {
  view: OrganView;
  /** The hormone or enzyme open in its view. */
  hormone: HormoneEnzymeKey | null;
  areaId: BodyAreaId | null;
  picked: OrganPartId | null;
  /** Parts hidden from view. */
  hidden: OrganPartId[];
  /** The picked part is shown on its own. */
  isolated: boolean;
  /** The open area is shown on its own. */
  areaIsolated: boolean;
}

const NO_ORGANS: Omit<OrganSnapshot, 'view'> = { hormone: null, areaId: null, picked: null, hidden: [], isolated: false, areaIsolated: false };

export function useOrganLayer(go: (shot: CameraShot) => void) {
  const [view, setView] = useState<OrganView>('areas');
  const [hormone, setHormone] = useState<HormoneEnzymeKey | null>(null);
  const [areaId, setAreaId] = useState<BodyAreaId | null>(null);
  const [picked, setPicked] = useState<OrganPartId | null>(null);
  const [hidden, setHidden] = useState<OrganPartId[]>([]);
  const [isolated, setIsolated] = useState(false);
  const [areaIsolated, setAreaIsolated] = useState(false);
  const sex = useBodySex();

  const area = areaId ? BODY_AREA_BY_ID[areaId] : null;
  const parts = useMemo(() => (area?.view.kind === 'parts' ? partsOf(area.id as OrganAreaId, sex) : []), [area, sex]);
  const pickedPart = picked ? ORGAN_PART_BY_ID[picked] : null;

  const openArea = (id: BodyAreaId) => {
    setAreaId(id);
    setPicked(null);
    setIsolated(false);
    setAreaIsolated(false);
    go(frameArea(id, sex));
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

  /** The X: closes the area and its picked part, or the open hormone, leaving the camera where it is. */
  const clear = () => {
    if (view === 'hormones') setHormone(null);
    else leaveArea();
    go(stay());
  };

  // Hormones and enzymes
  /** Opens one, pointing at where it's made; picking the open one again closes it, leaving the camera be. */
  const toggleHormone = (key: HormoneEnzymeKey) => {
    if (hormone === key) {
      setHormone(null);
      go(stay());
    } else {
      setHormone(key);
      go(frameHormone(key, sex));
    }
  };

  /** Where the camera goes for what's open in a view. */
  const shotFor = (forView: OrganView): CameraShot =>
    forView === 'hormones'
      ? hormone
        ? frameHormone(hormone, sex)
        : home()
      : picked
        ? framePart(picked)
        : areaId
          ? frameArea(areaId, sex)
          : home();

  const switchView = (next: OrganView) => {
    if (next === view) return;
    setView(next);
    go(shotFor(next));
  };

  const pickPart = (id: OrganPartId) => {
    // An area shown on its own stays that way while you pick its parts.
    if (ORGAN_PART_BY_ID[id].area !== areaId) setAreaIsolated(false);
    setAreaId(ORGAN_PART_BY_ID[id].area);
    setPicked(id);
    setIsolated(false);
    go(framePart(id));
  };

  const togglePart = (id: OrganPartId) => {
    if (picked === id) {
      setPicked(null);
      setIsolated(false);
      go(frameArea(ORGAN_PART_BY_ID[id].area, sex));
    } else {
      pickPart(id);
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
    if (view === 'hormones') {
      // A tap on an organ that makes one opens it (the next one it makes, if one is open already).
      const made = HORMONES_BY_PART[sex].get(id);
      if (!made) return;
      const next = made[(made.indexOf(hormone as HormoneEnzymeKey) + 1) % made.length];
      if (next !== hormone) toggleHormone(next);
      return;
    }
    if (area?.view.kind !== 'parts') pickPart(id); // whole body: straight to the tapped organ
    else if (ORGAN_PART_BY_ID[id].area === area.id) togglePart(id); // inside an area: pick its parts
    // Taps on the faded parts of other areas are ignored.
  };

  const place = view === 'hormones' && hormone ? placeFor(hormone, sex) : null;
  const hormoneParts = useMemo(() => (place?.kind === 'parts' ? [...place.parts] : null), [place]);
  const selected = useMemo(() => (view === 'hormones' ? (hormoneParts ?? []) : picked ? [picked] : []), [view, hormoneParts, picked]);
  const bright = useMemo(
    () => (view === 'hormones' ? hormoneParts : parts.length ? parts.map((p) => p.id) : null),
    [view, hormoneParts, parts],
  );
  const snapshot = useMemo<OrganSnapshot>(
    () => ({ view, hormone, areaId, picked, hidden, isolated, areaIsolated }),
    [view, hormone, areaId, picked, hidden, isolated, areaIsolated],
  );

  /** Puts back what was open and picked, without moving the camera. */
  const restore = (snap: OrganSnapshot) => {
    setView(snap.view);
    setHormone(snap.hormone);
    setAreaId(snap.areaId);
    setPicked(snap.picked);
    setHidden(snap.hidden);
    setIsolated(snap.isolated);
    setAreaIsolated(snap.areaIsolated);
  };

  const areasView = view === 'areas';
  return {
    view,
    hormone,
    area,
    parts,
    picked,
    pickedPart,
    openArea,
    closeArea,
    clear,
    togglePart,
    toggleHormone,
    switchView,
    snapshot,
    restore,
    /** Unpicks everything and shows every part, staying on Body areas or Hormones & enzymes. */
    reset: () => restore({ view, ...NO_ORGANS }),
    viewer: {
      selected,
      bright,
      glow: areasView ? (area?.view.kind === 'glow' ? area.view.layer : null) : place?.kind === 'glow' ? place.layer : null,
      hidden,
      isolated: areasView && isolated ? picked : null,
      isolatedGroup: areasView && areaIsolated ? bright : null,
      partTools: partTools({
        picked: areasView ? picked : null,
        isolated,
        hidden,
        toggleIsolated,
        hide,
        showHidden,
        // Only areas made of parts; the whole-body systems light up instead.
        group: areasView && parts.length ? { kind: 'area', isolated: areaIsolated, toggleIsolated: toggleAreaIsolated, hide: hideArea } : null,
      }),
      views: {
        options: VIEW_OPTIONS.map((option) => ({ ...option, label: t(option.label) })),
        value: view,
        onChange: (next: string) => {
          if (isOrganView(next)) switchView(next);
        },
      },
      onSelect: onBodyTap,
    },
    /** Where the camera goes when you switch back to this layer. */
    shot: (): CameraShot => shotFor(view),
  };
}

export type OrganLayer = ReturnType<typeof useOrganLayer>;

export function OrganPanel({ layer }: { layer: OrganLayer }) {
  return layer.view === 'hormones' ? <HormonesPanel layer={layer} /> : <AreasPanel layer={layer} />;
}

/** The organs by body area: an area's parts to pick, and what each does and needs. */
function AreasPanel({ layer }: { layer: OrganLayer }) {
  const palette = usePalette();
  const sex = useBodySex();
  const { area, parts, picked, pickedPart } = layer;
  const chipsTarget = useTourTarget('body.organ-chips');
  // What the share button shares: the organ picked, else the area open.
  const shared = pickedPart
    ? { name: tn(pickedPart.label), about: t(ORGAN_INFO[pickedPart.id].about) }
    : area
      ? { name: t(area.label), about: t(area.summary) }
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
              onPress={() => layer.togglePart(part.id)}
            />
          ))
        : BODY_AREAS.map((a) => (
            <Chip key={a.id} label={t(a.label)} color={palette.food} onPress={() => layer.openArea(a.id)} />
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
          {!area ? (
            <Text style={[styles.placeholder, { color: palette.textMuted }]}>
              {t('Tap an organ on the body, or pick an area, to see what it does and the nutrients it relies on.')}
            </Text>
          ) : pickedPart ? (
            <>
              <Text style={[styles.partName, { color: palette.text }]}>{tn(pickedPart.label)}</Text>
              <Text style={[styles.about, { color: palette.text }]}>{t(ORGAN_INFO[pickedPart.id].about)}</Text>
              <NeedsList needs={needsOf(pickedPart.id)} area={area.id} part={pickedPart.id} />
            </>
          ) : (
            <>
              <Text style={[styles.summary, { color: palette.textMuted }]}>{t(area.summary)}</Text>
              <NeedsList needs={area.nutrients.filter((n) => !n.sex || n.sex === sex)} area={area.id} />
              {area.note && <Text style={[styles.note, { color: palette.textMuted }]}>{t(area.note)}</Text>}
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
 * The hormones and enzymes the organs make and run on, in a view of their own as the bones'
 * aches and pains: their names to pick (the open one outlined), then what it does, where it's
 * made (lit up on the body), the nutrients it needs, and its full page.
 */
function HormonesPanel({ layer }: { layer: OrganLayer }) {
  const palette = usePalette();
  const item = layer.hormone ? HORMONE_ENZYME_BY_KEY[layer.hormone] : null;
  const chips = (
    <View style={styles.groups}>
      {HORMONE_ENZYME_SECTIONS.map((section) => (
        <View key={section.id} style={styles.section}>
          <Text style={[styles.groupTitle, { color: palette.textMuted }]}>{t(section.title)}</Text>
          <View style={styles.chips}>
            {HORMONES_ENZYMES.filter((h) => h.kind === section.id).map((h) => (
              <Chip
                key={h.key}
                label={t(h.name)}
                color={palette.food}
                active={h.key === layer.hormone}
                onPress={() => layer.toggleHormone(h.key)}
              />
            ))}
          </View>
        </View>
      ))}
    </View>
  );

  return (
    <>
      <SheetHeader>
        <View style={styles.header}>
          <Text style={[styles.title, { color: palette.text }]}>{t('Hormones & enzymes')}</Text>
          {item && <CloseButton onPress={layer.clear} />}
        </View>
      </SheetHeader>

      <SheetBody>
        <PanelScroll section={null} picked={layer.hormone} chips={chips}>
          {item ? (
            <>
              <Text style={[styles.partName, { color: palette.text }]}>{t(item.name)}</Text>
              <MadeWhere hormone={item.key} subtitle={item.subtitle} />
              <Text style={[styles.about, { color: palette.text, marginTop: 0 }]}>{t(item.about)}</Text>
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
          ) : (
            <>
              <Text style={[styles.summary, { color: palette.textMuted }]}>
                {t('What your organs make to run the body, and the nutrients each one needs.')}
              </Text>
              <Text style={[styles.placeholder, { color: palette.textMuted }]}>
                {t('Pick one to see where on the body it’s made, what it does, and the nutrients it needs. You can also tap an organ, like the pancreas or the thyroid.')}
              </Text>
            </>
          )}
        </PanelScroll>
        <ShareFooter
          name={item ? t(item.name) : null}
          hint={t('Pick a hormone or enzyme to share it')}
          color={palette.food}
          onShare={() => item && sharePart('organ', t(item.name), t(item.subtitle))}
        />
      </SheetBody>
    </>
  );
}

/** Where it's made, and what the body shows for it: the organs lit up, or why nothing is. */
function MadeWhere({ hormone, subtitle }: { hormone: HormoneEnzymeKey; subtitle: string }) {
  const palette = usePalette();
  const place = placeFor(hormone, useBodySex());
  const shown =
    place.kind === 'parts'
      ? t('Lit up on the body: {parts}', { parts: [...new Set(place.parts.map((id) => tn(ORGAN_PART_BY_ID[id].label)))].join(', ') })
      : place.kind === 'glow'
        ? t('Lit up on the body: the skin')
        : place.kind === 'everywhere'
          ? t('Made in every cell, so there’s no one place on the body to point at.')
          : t('The glands that make it aren’t part of this 3D body.');
  return (
    <View style={[styles.made, { borderColor: palette.food, backgroundColor: palette.foodSoft }]}>
      <Ionicons name={place.kind === 'parts' || place.kind === 'glow' ? 'locate-outline' : 'information-circle-outline'} size={18} color={palette.food} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.madeTitle, { color: palette.text }]}>{t(subtitle)}</Text>
        <Text style={[styles.why, { color: palette.textMuted }]}>{shown}</Text>
      </View>
    </View>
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
  groups: { gap: 10 },
  groupTitle: CAPTION,
  made: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, borderWidth: 1, borderRadius: 10, padding: 12 },
  madeTitle: { fontSize: 15, fontWeight: '600' },
  heMore: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 40 },
});
