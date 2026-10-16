import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { DISPLAY } from '../../fonts';
import { isRTL } from '../../i18n';
import { ON_SHELL, usePalette } from '../../theme';
import { Text } from '../ui/Text';
import type { Anchor, Anchors } from './AnatomyViewer';

/** What's labelled on the plate: parts numbered in this order when there are several, and the one named. */
export interface Annotations {
  ids: string[];
  named: { id: string; label: string } | null;
}

/** The margin labels and markers keep from the screen's edge, and the gap round a label. */
const EDGE = 16;
const GAP = 4;
const MARKER = 20;
const DOT = 8;
/** The hollow mark of a part hidden under others. */
const RING = 12;
/** How far a label stays from its part's outline, and markers from each other in their column. */
const CLEAR = 10;
const SPACING = MARKER + 6;
/** The shortest leader worth drawing, so a label never sits on its own part. */
const MIN_LEADER = 8;

type Box = [number, number, number, number];

/**
 * Parts named on the 3D body the way an anatomy atlas names them on a plate. One part: a dot on
 * it and a hairline leader to its name, set clear of the part on the side away from the layer
 * buttons. Several: numbered markers in a column in that margin, in the order the parts lie from
 * top to bottom, each with a leader to its dot; the numbers are the ones on their chips in the
 * panel, and the part just picked has its marker filled. A part hidden under others gets a
 * hollow ring for a dot. Drawn over the body without taking its taps, only while the camera rests.
 */
export function PlateLabels({
  annotations,
  anchors,
  width,
  top,
  bottom,
  start,
  below,
  color,
}: {
  annotations: Annotations;
  anchors: Anchors;
  width: number;
  /** The highest and lowest a label or marker may reach, clear of the buttons at the top and bottom. */
  top: number;
  bottom: number;
  /** Where a label on the layer buttons' side starts, from that edge, and the bottom of those buttons. */
  start: number;
  below: number;
  /** The open layer's colour, dark enough for white numbers. */
  color: string;
}) {
  const palette = usePalette();
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const rtl = isRTL();
  // Distances from the screen's start edge, so one rule serves both reading directions.
  const fromStart = (x: number) => (rtl ? width - x : x);

  // A part that shows gets a solid dot in the layer's colour with a paper rim, solid on black
  // parts and bone alike. One hidden under others gets a hollow mark: a paper ring in a thin ink
  // line, its middle open to whatever covers the part.
  const dot = (anchor: Anchor, key: string) =>
    anchor.deep ? (
      <View
        key={key}
        style={[styles.ring, { left: anchor.at[0] - RING / 2, top: anchor.at[1] - RING / 2, borderColor: palette.text }]}
      >
        <View style={[styles.ringPaper, { borderColor: palette.background }]} />
      </View>
    ) : (
      <View
        key={key}
        style={[
          styles.dot,
          { left: anchor.at[0] - DOT / 2, top: anchor.at[1] - DOT / 2, backgroundColor: color, borderColor: palette.background },
        ]}
      />
    );
  /** How far from a part's anchor its leader stops: the edge of its dot or ring. */
  const rimOf = (anchor: Anchor) => (anchor.deep ? RING / 2 : DOT / 2);

  if (annotations.ids.length > 1) {
    // The column: each marker level with its part where it can be, pushed apart, kept in bounds.
    const entries = annotations.ids
      .flatMap((id, i) => (anchors[id] ? [{ id, n: i + 1, anchor: anchors[id] }] : []))
      .sort((a, b) => a.anchor.at[1] - b.anchor.at[1]);
    const ys: number[] = [];
    for (const { anchor } of entries) {
      ys.push(Math.max(anchor.at[1], (ys.length ? ys[ys.length - 1] : -Infinity) + SPACING, top + MARKER / 2));
    }
    const overflow = (ys.length ? ys[ys.length - 1] : 0) - (bottom - MARKER / 2);
    if (overflow > 0) {
      for (let i = 0; i < ys.length; i++) ys[i] = Math.max(ys[i] - overflow, i ? ys[i - 1] + SPACING : top + MARKER / 2);
    }
    const column = fromStart(width - EDGE - MARKER / 2);
    return (
      <Animated.View entering={FadeIn.duration(220)} style={styles.layer}>
        {entries.map(({ id, anchor }, i) => {
          const [x, y] = anchor.at;
          const length = Math.hypot(x - column, y - ys[i]);
          if (length < MARKER / 2 + RING) return null;
          const along = (distance: number): [number, number] => [
            column + ((x - column) / length) * distance,
            ys[i] + ((y - ys[i]) / length) * distance,
          ];
          const [x1, y1] = along(MARKER / 2 + 2);
          const [x2, y2] = along(length - rimOf(anchor));
          return (
            <Leader
              key={`${id}-leader`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              color={palette.text}
              halo={palette.background}
              dashed={anchor.deep}
            />
          );
        })}
        {entries.map(({ id, anchor }) => dot(anchor, `${id}-dot`))}
        {entries.map(({ id, n }, i) => {
          const just = annotations.named?.id === id;
          return (
            <View
              key={id}
              style={[
                styles.marker,
                {
                  left: column - MARKER / 2,
                  top: ys[i] - MARKER / 2,
                  backgroundColor: just ? color : palette.background,
                  borderColor: just ? palette.background : color,
                },
              ]}
            >
              <Text style={[styles.markerLabel, { color: just ? ON_SHELL : palette.text }]}>{n}</Text>
            </View>
          );
        })}
      </Animated.View>
    );
  }

  const named = annotations.named && anchors[annotations.named.id] ? annotations.named : null;
  if (!named) return null;
  const anchor = anchors[named.id];
  const [x, y] = anchor.at;
  const ax = fromStart(x);
  // The part's outline in the same terms, measured from the start edge.
  const [left, boxTop, right, boxBottom] = anchor.box;
  const part: Box = rtl ? [width - right, boxTop, width - left, boxBottom] : [left, boxTop, right, boxBottom];
  const w = size?.width ?? 0;
  const h = size?.height ?? 0;
  const rim = rimOf(anchor);

  // Where the label can go, best first: beside the part on the free side, then above or below
  // it there, and only then on the layer buttons' side. The first that stays in bounds and clear
  // of the part wins; failing that, the one that covers least of it.
  const atEnd = width - EDGE - w;
  const places = [
    { x: atEnd, y: y - h / 2 },
    { x: atEnd, y: part[1] - CLEAR - h },
    { x: atEnd, y: part[3] + CLEAR },
    { x: start, y: y - h / 2 },
    { x: start, y: part[1] - CLEAR - h },
    { x: start, y: part[3] + CLEAR },
  ];
  const inBounds = (place: { x: number; y: number }) =>
    place.y >= (place.x === start ? Math.max(top, below + 12) : top) && place.y + h <= bottom;
  const clearOfDot = (place: { x: number; y: number }) => {
    const clear = rim + MIN_LEADER;
    return !(ax > place.x - clear && ax < place.x + w + clear && y > place.y - clear && y < place.y + h + clear);
  };
  const covered = (place: { x: number; y: number }) =>
    Math.max(0, Math.min(place.x + w + GAP, part[2]) - Math.max(place.x - GAP, part[0])) *
    Math.max(0, Math.min(place.y + h + GAP, part[3]) - Math.max(place.y - GAP, part[1]));
  const usable = places.filter((place) => inBounds(place) && clearOfDot(place));
  const place =
    usable.find((candidate) => covered(candidate) === 0) ??
    usable.sort((a, b) => covered(a) - covered(b))[0] ?? { x: atEnd, y: Math.min(Math.max(y - h / 2, top), bottom - h) };

  // The leader runs from the nearest point of the label to the rim of the part's dot.
  const fromX = Math.min(Math.max(ax, place.x - GAP), place.x + w + GAP);
  const fromY = Math.min(Math.max(y, place.y - GAP), place.y + h + GAP);
  const length = Math.hypot(ax - fromX, y - fromY);
  const toX = ax - ((ax - fromX) / length) * rim;
  const toY = y - ((y - fromY) / length) * rim;

  return (
    <Animated.View entering={FadeIn.duration(220)} style={styles.layer}>
      {size && length > rim + 4 && (
        <Leader
          x1={rtl ? width - fromX : fromX}
          y1={fromY}
          x2={rtl ? width - toX : toX}
          y2={toY}
          color={palette.text}
          halo={palette.background}
          dashed={anchor.deep}
        />
      )}
      {dot(anchor, 'dot')}
      <Text
        numberOfLines={2}
        onLayout={(event) => {
          const { width: measured, height } = event.nativeEvent.layout;
          if (measured !== size?.width || height !== size?.height) setSize({ width: measured, height });
        }}
        style={[
          styles.label,
          {
            left: rtl ? width - place.x - w : place.x,
            top: place.y,
            maxWidth: Math.min(width * 0.55, 240),
            opacity: size ? 1 : 0,
            color: palette.text,
            backgroundColor: palette.background + 'e6',
          },
        ]}
      >
        {named.label}
      </Text>
    </Animated.View>
  );
}

/** A dashed leader's dashes, and the gaps between them. */
const DASH = 4;
const DASH_GAP = 3;

/**
 * A hairline between two points, drawn as thin views turned to the angle between them, over a
 * wider line in the paper's colour, like a map's halo, so it still shows over an inked-in part.
 * Dashed, it leads to a part hidden under others.
 */
function Leader({
  x1,
  y1,
  x2,
  y2,
  color,
  halo,
  dashed = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  halo: string;
  dashed?: boolean;
}) {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const angle = `${Math.atan2(y2 - y1, x2 - x1)}rad`;
  // Where along the line each piece starts, and how long it is: one piece, or the dashes.
  const pieces: [number, number][] = dashed
    ? Array.from({ length: Math.ceil(length / (DASH + DASH_GAP)) }, (_, i): [number, number] => [
        i * (DASH + DASH_GAP),
        Math.min(DASH, length - i * (DASH + DASH_GAP)),
      ])
    : [[0, length]];
  const line = (start: number, size: number, thickness: number, fill: string, key: string) => {
    const middle = (start + size / 2) / length;
    return (
      <View
        key={key}
        style={{
          position: 'absolute',
          left: x1 + (x2 - x1) * middle - size / 2,
          top: y1 + (y2 - y1) * middle - thickness / 2,
          width: size,
          height: thickness,
          borderRadius: thickness / 2,
          backgroundColor: fill,
          transform: [{ rotate: angle }],
        }}
      />
    );
  };
  return (
    <>
      {pieces.map(([start, size], i) => line(start, size, 3, halo + 'd9', `halo-${i}`))}
      {pieces.map(([start, size], i) => line(start, size, 1, color, `line-${i}`))}
    </>
  );
}

const styles = StyleSheet.create({
  layer: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, pointerEvents: 'none' },
  label: {
    position: 'absolute',
    fontFamily: DISPLAY,
    fontSize: 15,
    lineHeight: 19,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
    overflow: 'hidden',
  },
  dot: { position: 'absolute', width: DOT, height: DOT, borderRadius: DOT / 2, borderWidth: 1.5 },
  ring: { position: 'absolute', width: RING, height: RING, borderRadius: RING / 2, borderWidth: 1 },
  ringPaper: { flex: 1, borderRadius: RING / 2 - 1, borderWidth: 2.5 },
  marker: {
    position: 'absolute',
    width: MARKER,
    height: MARKER,
    borderRadius: MARKER / 2,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerLabel: { fontSize: 11, lineHeight: 14, fontWeight: '700' },
});
