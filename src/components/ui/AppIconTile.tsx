import { Image } from 'react-native';
import type { AppIcon } from '../../appIcons';

/**
 * An app icon as a phone's home screen shows it, `size` across. It has no edge of its own: the
 * icon's coloured rim already sets it apart, and a hairline in the page's colours showed as a pale
 * ring on a dark theme's card whenever a light background was picked.
 */
export function AppIconTile({ icon, size }: { icon: AppIcon; size: number }) {
  return <Image fadeDuration={0} resizeMethod="resize" source={icon.tile} style={{ width: size, height: size, borderRadius: size * 0.24 }} />;
}
