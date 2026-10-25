import { useMemo } from 'react';
import type { SharedValue } from 'react-native-reanimated';
import { arc, EngravedFigure, lines, roundedBox, strokes, type Engraving, type Point } from './Engraving';
import { Floating } from './Floating';

/** Short upright strokes across x, from y1 to y2: hatching. */
function hatch(xs: number[], y1: number, y2: number) {
  return xs.map((x) => [x, y1, x, y2] as const);
}

/** A circle's outline, for the plate's rings. */
function ring(cx: number, cy: number, r: number): Point[] {
  return arc(cx, cy, r, r, 0, 360, 0, 40);
}

/** A dumbbell, a kettlebell, a weight plate and an incline bench, engraved in the exercise colour. */
function drawings(fill: string, ink: string): Engraving[] {
  // Kettlebell: a round bell with a flat base, and its handle, with the hole through it.
  const bell = (x: number, y: number): Point => [x, Math.min(y, 88)];
  const kettlebell: Point[] = [
    ...arc(50, 36, 20, 20, 180, 360),
    [70, 47.4],
    ...arc(50, 64, 26, 26, 320.3, 579.7, 0, 40).map(([x, y]) => bell(x, y)),
    [30, 36],
  ];
  const handleHole: Point[] = [...arc(50, 36, 12, 12, 180, 360, 0, 16), [62, 40.9], ...arc(50, 64, 26, 26, 297.5, 242.5, 0, 8), [38, 36]];

  return [
    {
      // Dumbbell from the side: two plates and a collar each end, the knurled grip between.
      outlines: [
        [
          [21, 30], [30, 30], [30, 47], [70, 47], [70, 30], [79, 30], [79, 36], [86, 36], [86, 46], [92, 46],
          [92, 54], [86, 54], [86, 64], [79, 64], [79, 70], [70, 70], [70, 53], [30, 53], [30, 70], [21, 70],
          [21, 64], [14, 64], [14, 54], [8, 54], [8, 46], [14, 46], [14, 36], [21, 36],
        ],
      ],
      lines: strokes(
        ...hatch([26.5, 28.2], 31.5, 68.5),
        ...hatch([75.5, 77.2], 31.5, 68.5),
        ...hatch([18.6, 19.9], 37.5, 62.5),
        ...hatch([83.6, 84.9], 37.5, 62.5),
        ...hatch([33, 67], 47.5, 52.5),
        ...hatch([38, 41, 44, 47, 50, 53, 56, 59, 62], 48.3, 51.7),
      ),
      fill,
      ink,
    },
    {
      outlines: [kettlebell, handleHole],
      lines: strokes(...[62, 65, 68, 71].map((x, i) => [x, 44 + i * 2.5, x, 85 - i * 3] as const), [40, 85.5, 60, 85.5]),
      fill,
      ink,
    },
    {
      // Weight plate, face on: the hub's hole and two grip slots go right through it.
      outlines: [ring(50, 50, 38), ring(50, 50, 6.5), roundedBox(39, 22, 22, 7, 3.5), roundedBox(39, 71, 22, 7, 3.5)],
      lines: lines(ring(50, 50, 33), ring(50, 50, 12)),
      fill,
      ink,
    },
    {
      // Incline bench from the side: the back raised, the seat, and the legs and feet of its frame.
      outlines: [
        [[14.8, 24.4], [21.2, 19.6], [44, 50], [86, 50], [88.5, 54], [86, 58], [39, 58]],
        [[76, 58], [80, 58], [80, 84], [90, 84], [90, 88], [68, 88], [68, 84], [76, 84]],
        [[44, 58], [48, 58], [48, 84], [58, 84], [58, 88], [34, 88], [34, 84], [44, 84]],
      ],
      lines: strokes([18.5, 22.5, 41, 53.5], [46, 54, 85, 54], [48, 66, 76, 60], ...hatch([52, 56, 60, 64, 68, 72], 55, 57.5)),
      fill,
      ink,
    },
  ];
}

interface EquipmentFigureProps {
  /** The exercise colour's wash, and its ink. */
  fill: string;
  ink: string;
  clock: SharedValue<number>;
  size: number;
}

/** Gym equipment floating and changing from one piece of kit into the next. */
export function EquipmentFigure({ fill, ink, clock, size }: EquipmentFigureProps) {
  const kit = useMemo(() => drawings(fill, ink), [fill, ink]);
  return (
    <Floating clock={clock} steps={kit.length} size={size}>
      <EngravedFigure drawings={kit} clock={clock} size={size} />
    </Floating>
  );
}
