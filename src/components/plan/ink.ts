import { readableOnWhite, shellColor, type Palette } from '../../theme';

/** The training side's crimson as ink on paper: darkened to read in light themes, the bar colour in dark ones. */
export const trainInkOf = (palette: Palette) => (palette.dark ? shellColor(palette, 'exercise') : readableOnWhite(palette.exercise));
