import { useMemo } from 'react';
import type { SharedValue } from 'react-native-reanimated';
import { EngravedFigure } from './Engraving';
import { equipmentDrawings } from './plateDrawings';
import { Floating } from './Floating';

interface EquipmentFigureProps {
  /** The exercise colour's wash, and its ink. */
  fill: string;
  ink: string;
  clock: SharedValue<number>;
  size: number;
}

/** Gym equipment floating and changing from one piece of kit into the next. */
export function EquipmentFigure({ fill, ink, clock, size }: EquipmentFigureProps) {
  const kit = useMemo(() => equipmentDrawings(fill, ink), [fill, ink]);
  return (
    <Floating size={size}>
      <EngravedFigure drawings={kit} clock={clock} size={size} />
    </Floating>
  );
}
