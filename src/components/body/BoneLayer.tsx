import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { JOINT_BY_ID, JOINTS, type JointId } from '../../data/joints';
import { ORGAN_INFO, SKELETON_ABOUT } from '../../data/organInfo';
import { isOrganPartId, ORGAN_PART_BY_ID, partsOf, type OrganPartId } from '../../data/organs';
import {
  AREA_OF_BONE,
  PAIN_AREA_BY_ID,
  PAIN_AREAS,
  PAIN_DISCLAIMER,
  type Facing,
  type PainArea,
  type PainCause,
} from '../../data/pains';
import { CAPTION, DISPLAY } from '../../fonts';
import { dirIcon, getLanguage, t, tn } from '../../i18n';
import { usePalette } from '../../theme';
import { frameJoint, framePainArea, framePainSpot, framePart, home, stay } from '../anatomy/cameraCommands';
import type { CameraShot, PainLook, PainMark } from '../anatomy/parts';
import { Chip } from '../ui/Chip';
import type { RailOption } from '../ui/SegmentedRail';
import { useTourTarget } from '../../tour';
import { Text } from '../ui/Text';
import { SheetBody, SheetHeader } from './BodySheet';
import { PanelScroll } from './PanelScroll';
import { ShareFooter, sharePart } from './ShareFooter';
import { CloseButton, PartCard, partTools } from './PartCard';

const BONES = partsOf('bones');

type BoneView = 'names' | 'aches';

/**
 * Switched on the body, under the layer buttons: the bones and joints by name (labels), or where
 * it hurts (a sore joint, drawn in assets/icons/joint-pain.svg; its PNGs are rendered from that).
 */
const VIEW_OPTIONS = [
  { value: 'names', label: 'Bones & joints', icon: 'tag-text-outline' },
  { value: 'aches', label: 'Aches & pains', icon: require('../../../assets/icons/joint-pain.png') },
] as const satisfies readonly RailOption<BoneView>[];

const isBoneView = (value: string): value is BoneView => VIEW_OPTIONS.some((option) => option.value === value);

/** A side of the body as a direction on the ground: toward the body's left (inward on the right limbs), forward. */
const FACING_VECTORS: Record<Facing, [number, number]> = {
  front: [0, 1],
  back: [0, -1],
  inner: [1, 0],
  outer: [-1, 0],
  'front-inner': [0.7, 0.7],
  'front-outer': [-0.7, 0.7],
  'back-inner': [0.7, -0.7],
  'back-outer': [-0.7, -0.7],
  center: [0, 0],
};

/** Every area, for the viewer to open the one near a tap. */
const AREA_PLACES: PainLook['areas'] = PAIN_AREAS.map((area) => ({
  id: area.id,
  on: area.on,
  joint: area.joint ?? false,
  side: area.side,
  size: area.size,
}));

/** An area's sore spots as dots for the viewer. */
function marksOf(area: PainArea): PainMark[] {
  return area.spots.map((spot) => ({
    id: spot.id,
    on: spot.on ?? area.on,
    joint: spot.on ? false : (area.joint ?? false),
    side: area.side,
    facing: FACING_VECTORS[spot.facing],
    shift: [spot.shift?.inward ?? 0, spot.shift?.up ?? 0, spot.shift?.forward ?? 0],
  }));
}

/**
 * Bones layer of the 3D body: the skeleton on its own. "Bones & joints" teaches their names:
 * picking a bone (on the body or by its chip) flies to it and shows a card with its name, which
 * can lead to more about it; the bone can be shown on its own or hidden. A joint opens the same
 * way from its chip, with the bones that meet there picked out. "Aches & pains" goes by where it
 * hurts: pick an area like the knee (or tap near it), then the spot, marked with a dot, to see
 * what pain there usually means.
 */
/** What the bones layer shows, has open and picked: an undo step, or what Reset goes back to. */
export interface BoneSnapshot {
  view: BoneView;
  picked: OrganPartId | null;
  /** The open joint; never at the same time as a picked bone. */
  joint: JointId | null;
  areaId: string | null;
  spotId: string | null;
  /** Bones hidden from view. */
  hidden: OrganPartId[];
  /** The picked bone is shown on its own. */
  isolated: boolean;
}

export function useBoneLayer(go: (shot: CameraShot) => void) {
  const [view, setView] = useState<BoneView>('names');
  const [picked, setPicked] = useState<OrganPartId | null>(null);
  const [joint, setJoint] = useState<JointId | null>(null);
  const [areaId, setAreaId] = useState<string | null>(null);
  const [spotId, setSpotId] = useState<string | null>(null);
  const [hidden, setHidden] = useState<OrganPartId[]>([]);
  const [isolated, setIsolated] = useState(false);
  const area = areaId ? PAIN_AREA_BY_ID[areaId] : null;
  const spot = (area && area.spots.find((s) => s.id === spotId)) ?? null;
  const openJoint = joint ? JOINT_BY_ID[joint] : null;

  // Bones and joints. Picking one again unpicks it, leaving the camera where it is, like the X.
  const toggleBone = (id: OrganPartId) => {
    setIsolated(false);
    setJoint(null);
    if (picked === id) {
      setPicked(null);
      go(stay());
    } else {
      setPicked(id);
      go(framePart(id));
    }
  };

  const toggleJoint = (id: JointId) => {
    setIsolated(false);
    setPicked(null);
    if (joint === id) {
      setJoint(null);
      go(stay());
    } else {
      setJoint(id);
      go(frameJoint(JOINT_BY_ID[id]));
    }
  };

  /** Shows the picked bone (or the open joint's bones) on its own, or everything again. The camera stays where it is. */
  const toggleIsolated = () => {
    setIsolated((on) => !on);
    go(stay());
  };

  /** Hides the picked bone, or the open joint's bones, and closes it. */
  const hide = () => {
    const bones = picked ? [picked] : openJoint ? openJoint.bones : [];
    if (!bones.length) return;
    setHidden((current) => [...new Set([...current, ...bones])]);
    setPicked(null);
    setJoint(null);
    setIsolated(false);
    go(stay());
  };

  const showHidden = () => {
    setHidden([]);
    go(stay());
  };

  // Aches & pains
  const openArea = (id: string) => {
    setAreaId(id);
    setSpotId(null);
    go(framePainArea(PAIN_AREA_BY_ID[id]));
  };

  /** Back to all the areas, and the whole body. */
  const closeArea = () => {
    setAreaId(null);
    setSpotId(null);
    go(home());
  };

  const toggleSpot = (id: string) => {
    if (!area) return;
    const next = area.spots.find((s) => s.id === id);
    if (!next || spotId === id) {
      setSpotId(null);
      go(framePainArea(area));
    } else {
      setSpotId(id);
      go(framePainSpot(area, next));
    }
  };

  /** Where the camera goes for what's open in a view. */
  const shot = (forView: BoneView = view): CameraShot => {
    if (forView === 'names') return picked ? framePart(picked) : openJoint ? frameJoint(openJoint) : home();
    if (!area) return home();
    return spot ? framePainSpot(area, spot) : framePainArea(area);
  };

  const switchView = (next: BoneView) => {
    if (next === view) return;
    setView(next);
    go(shot(next));
  };

  /** From a bone's or joint's page: the aches and pains around it. */
  const showAches = (id: string) => {
    setIsolated(false);
    setView('aches');
    openArea(id);
  };

  /** The X: closes what's open in the view, leaving the camera where it is. */
  const clear = () => {
    if (view === 'aches') {
      setAreaId(null);
      setSpotId(null);
    } else {
      setPicked(null);
      setJoint(null);
      setIsolated(false);
    }
    go(stay());
  };

  const onBodyTap = (id: string) => {
    if (view === 'names') {
      if (isOrganPartId(id) && ORGAN_PART_BY_ID[id].kind === 'bone') toggleBone(id);
    } else if (id.startsWith('spot:')) {
      toggleSpot(id.slice('spot:'.length));
    } else if (id.startsWith('area:')) {
      const next = id.slice('area:'.length);
      if (next !== areaId && PAIN_AREA_BY_ID[next]) openArea(next);
    }
  };

  // An open joint picks out the bones that meet there.
  const selected = useMemo(
    () => (view !== 'names' ? [] : picked ? [picked] : joint ? [...JOINT_BY_ID[joint].bones] : []),
    [view, picked, joint],
  );
  const snapshot = useMemo<BoneSnapshot>(
    () => ({ view, picked, joint, areaId, spotId, hidden, isolated }),
    [view, picked, joint, areaId, spotId, hidden, isolated],
  );

  /** Puts back what was shown, open and picked, without moving the camera. */
  const restore = (snap: BoneSnapshot) => {
    setView(snap.view);
    setPicked(snap.picked);
    setJoint(snap.joint);
    setAreaId(snap.areaId);
    setSpotId(snap.spotId);
    setHidden(snap.hidden);
    setIsolated(snap.isolated);
  };

  const pain = useMemo<PainLook | null>(
    () =>
      view === 'aches'
        ? { areas: AREA_PLACES, marks: area ? marksOf(area) : [], dotSize: (area?.size ?? 0) * 0.065, picked: spotId }
        : null,
    [view, area, spotId],
  );

  return {
    view,
    picked,
    pickedBone: picked ? ORGAN_PART_BY_ID[picked] : null,
    openJoint,
    area,
    spot,
    toggleBone,
    toggleJoint,
    openArea,
    closeArea,
    toggleSpot,
    switchView,
    showAches,
    clear,
    snapshot,
    restore,
    /** Unpicks everything and shows every bone, staying on Bones & joints or Aches & pains. */
    reset: () => restore({ view, picked: null, joint: null, areaId: null, spotId: null, hidden: [], isolated: false }),
    viewer: {
      selected,
      bright: null,
      glow: null,
      pain,
      hidden,
      isolated: view === 'names' && isolated ? picked : null,
      isolatedGroup: view === 'names' && isolated && openJoint ? [...openJoint.bones] : null,
      partTools: partTools({ picked: view === 'names' ? (picked ?? joint) : null, isolated, hidden, toggleIsolated, hide, showHidden }),
      views: {
        options: VIEW_OPTIONS.map((option) => ({ ...option, label: t(option.label) })),
        value: view,
        onChange: (next: string) => {
          if (isBoneView(next)) switchView(next);
        },
      },
      onSelect: onBodyTap,
    },
    /** Where the camera goes when you switch back to this layer. */
    shot: () => shot(),
  };
}

export type BoneLayer = ReturnType<typeof useBoneLayer>;

export function BonePanel({ layer }: { layer: BoneLayer }) {
  const palette = usePalette();
  const { view, pickedBone, openJoint, area, spot } = layer;
  const somethingOpen = view === 'names' ? pickedBone !== null || openJoint !== null : area !== null;
  const openName = pickedBone ? tn(pickedBone.label) : openJoint ? tn(openJoint.label) : null;

  return (
    <>
      <SheetHeader>
        {view === 'names' && openName ? (
          <PartCard name={openName} onClose={layer.clear} />
        ) : (
          // Which view is open; they're switched on the body, under the layer buttons.
          <View style={styles.header}>
            <Text style={[styles.heading, { color: palette.text }]}>{t(view === 'names' ? 'Bones & joints' : 'Aches & pains')}</Text>
            {somethingOpen && <CloseButton onPress={layer.clear} />}
          </View>
        )}
      </SheetHeader>

      <SheetBody>
        {view === 'names' ? <BoneNames layer={layer} /> : <AchesAndPains layer={layer} />}
        {view === 'names' ? (
          <ShareFooter
            name={openName}
            hint={t('Pick a bone or joint to share it')}
            color={palette.anatomy}
            onShare={() => openName && sharePart('bone', openName, t((pickedBone ? ORGAN_INFO[pickedBone.id].about : openJoint?.about) ?? ''))}
          />
        ) : (
          // The area open, or its sore spot: where it is, and what pain there usually means.
          <ShareFooter
            name={area ? (spot ? `${t(area.label)} · ${t(spot.label)}` : t(area.label)) : null}
            hint={t('Pick where it hurts to share it')}
            color={palette.anatomy}
            onShare={() => area && sharePart('pain', spot ? `${t(area.label)} · ${t(spot.label)}` : t(area.label), t(spot ? spot.where : area.summary))}
          />
        )}
      </SheetBody>
    </>
  );
}

/**
 * The bones and joints by name: their chips and the skeleton's description to browse, or, with
 * one open, all about it (its card is in the header).
 */
function BoneNames({ layer }: { layer: BoneLayer }) {
  const palette = usePalette();
  const { picked, pickedBone, openJoint } = layer;
  const achesAreaId = picked ? AREA_OF_BONE[picked] : openJoint?.aches;
  const achesArea = achesAreaId ? PAIN_AREA_BY_ID[achesAreaId] : null;
  const about = pickedBone ? ORGAN_INFO[pickedBone.id].about : openJoint?.about;
  const chipsTarget = useTourTarget('body.bone-chips');
  const chips = about ? null : (
    <View ref={chipsTarget} collapsable={false} style={styles.groups}>
      <View style={styles.chips}>
        {BONES.map((bone) => (
          <Chip key={bone.id} label={tn(bone.label)} color={palette.anatomy} onPress={() => layer.toggleBone(bone.id)} />
        ))}
      </View>
      <Text style={[styles.groupTitle, { color: palette.textMuted }]}>{t('Joints')}</Text>
      <View style={styles.chips}>
        {JOINTS.map((joint) => (
          <Chip key={joint.id} label={tn(joint.label)} color={palette.anatomy} onPress={() => layer.toggleJoint(joint.id)} />
        ))}
      </View>
    </View>
  );

  return (
    <PanelScroll section={null} picked={picked ?? openJoint?.id ?? null} chips={chips}>
      {about ? (
        <>
          <Text style={[styles.about, { color: palette.text }]}>{t(about)}</Text>
          {achesArea && (
            <Pressable
              onPress={() => layer.showAches(achesArea.id)}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.link,
                { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
              ]}
            >
              <Ionicons name="medkit-outline" size={18} color={palette.anatomy} />
              <Text style={[styles.linkLabel, { color: palette.text }]}>
                {t('Aches and pains: {area}', {
                  // A name inside an English sentence is lower case; other languages keep it as it is.
                  area: getLanguage() === 'en' ? achesArea.label.toLowerCase() : t(achesArea.label),
                })}
              </Text>
              <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.anatomy} />
            </Pressable>
          )}
        </>
      ) : (
        <>
          <Text style={[styles.summary, { color: palette.textMuted }]}>{t(SKELETON_ABOUT)}</Text>
          <Text style={[styles.placeholder, { color: palette.textMuted }]}>
            {t('Tap a bone on the skeleton, or pick a bone or joint above, to see what it is.')}
          </Text>
        </>
      )}
    </PanelScroll>
  );
}

/**
 * Aches and pains by where they are: the areas, then an area's spots, then what pain in the
 * picked spot usually means, and when to see a doctor.
 */
function AchesAndPains({ layer }: { layer: BoneLayer }) {
  const palette = usePalette();
  const { area, spot } = layer;

  return (
    <PanelScroll
      section={area?.id ?? null}
      picked={spot?.id ?? null}
      chips={
        <View style={styles.chips}>
          {area ? (
            <>
              <Chip
                label={t(area.label)}
                icon="chevron-back"
                accessibilityLabel={t('{name}: back to all areas', { name: t(area.label) })}
                color={palette.anatomy}
                selected
                onPress={layer.closeArea}
              />
              {area.spots.map((s) => (
                <Chip
                  key={s.id}
                  label={t(s.label)}
                  color={palette.anatomy}
                  active={s.id === spot?.id}
                  onPress={() => layer.toggleSpot(s.id)}
                />
              ))}
            </>
          ) : (
            PAIN_AREAS.map((a) => (
              <Chip key={a.id} label={t(a.label)} color={palette.anatomy} onPress={() => layer.openArea(a.id)} />
            ))
          )}
        </View>
      }
    >
      {!area ? (
        <>
          <Text style={[styles.placeholder, { color: palette.textMuted }]}>
            {t(
              'Pick where it hurts, or tap the skeleton near it. The same joint can hurt for different reasons depending on exactly where: each area shows its sore spots, and what pain in each one usually means.',
            )}
          </Text>
          <Text style={[styles.small, { color: palette.textMuted }]}>{t(PAIN_DISCLAIMER)}</Text>
        </>
      ) : (
        <>
          <Text style={[styles.summary, { color: palette.textMuted }]}>{t(area.summary)}</Text>
          {spot ? (
            <>
              <Text style={[styles.title, { color: palette.text }]}>{t(spot.where)}</Text>
              <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
                {spot.causes.map((cause, i) => (
                  <Cause key={cause.name} cause={cause} first={i === 0} />
                ))}
              </View>
            </>
          ) : (
            <Text style={[styles.placeholder, { color: palette.textMuted }]}>
              {t('Tap a dot on the body, or pick a spot above, to see what pain there usually means.')}
            </Text>
          )}
          <Warnings warnings={area.warnings} />
          <Text style={[styles.small, { color: palette.textMuted }]}>{t(PAIN_DISCLAIMER)}</Text>
        </>
      )}
    </PanelScroll>
  );
}

function Cause({ cause, first }: { cause: PainCause; first: boolean }) {
  const palette = usePalette();
  return (
    <View style={[styles.cause, !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border }]}>
      <View style={{ gap: 1 }}>
        <Text style={[styles.causeName, { color: palette.text }]}>{tn(cause.name)}</Text>
        {cause.aka && <Text style={[styles.aka, { color: palette.textMuted }]}>{t('Also known as {names}', { names: tn(cause.aka) })}</Text>}
      </View>
      <Text style={[styles.body, { color: palette.text }]}>
        <Text style={{ fontWeight: '700' }}>{t('How it feels:')} </Text>
        {t(cause.feels)}
      </Text>
      <Text style={[styles.body, { color: palette.text }]}>
        <Text style={{ fontWeight: '700' }}>{t('What it means:')} </Text>
        {t(cause.means)}
      </Text>
    </View>
  );
}

function Warnings({ warnings }: { warnings: string[] }) {
  const palette = usePalette();
  return (
    <View style={[styles.warnings, { backgroundColor: palette.cardPressed }]}>
      <View style={styles.warningsTitle}>
        <Ionicons name="alert-circle-outline" size={18} color={palette.text} />
        <Text style={[styles.causeName, { color: palette.text }]}>{t('When to see a doctor')}</Text>
      </View>
      {warnings.map((warning) => (
        <View key={warning} style={styles.bullet}>
          <Text style={[styles.body, { color: palette.text }]}>•</Text>
          <Text style={[styles.body, { flex: 1, color: palette.text }]}>{t(warning)}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, minHeight: 36 },
  heading: { flex: 1, fontFamily: DISPLAY, fontSize: 20 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  groups: { gap: 10 },
  groupTitle: CAPTION,
  summary: { fontSize: 14, lineHeight: 20 },
  title: { fontFamily: DISPLAY, fontSize: 22, lineHeight: 28, marginTop: 2 },
  about: { fontSize: 15, lineHeight: 22, marginTop: -4 },
  placeholder: { fontSize: 14, lineHeight: 20 },
  small: { fontSize: 12, lineHeight: 17 },
  link: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 10, borderWidth: 1 },
  linkLabel: { flex: 1, fontSize: 15, fontWeight: '600' },
  list: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  cause: { paddingHorizontal: 14, paddingVertical: 12, gap: 6 },
  causeName: { fontSize: 16, fontWeight: '700' },
  aka: { fontSize: 13 },
  body: { fontSize: 14, lineHeight: 20 },
  warnings: { borderRadius: 10, padding: 14, gap: 8 },
  warningsTitle: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  bullet: { flexDirection: 'row', gap: 8 },
});
