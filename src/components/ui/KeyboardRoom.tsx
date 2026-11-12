import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Keyboard, Platform, StyleSheet, View, type KeyboardEvent } from 'react-native';

/** What a screen's navigation tells about it coming into view and leaving: enough to listen only while it's on top. */
export interface ScreenNavigation {
  isFocused(): boolean;
  addListener(event: 'focus' | 'blur', callback: () => void): () => void;
}

const SHOW = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
const HIDE = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

/**
 * A screen that makes room for the keyboard: while it's up, the screen's foot rises to the
 * keyboard's top, so what's being typed in sits above the keyboard rather than under it (the
 * phone's own scroll views then bring the field into view). Android draws the app edge to edge,
 * so the phone no longer does this itself.
 *
 * Only the screen on top listens, and it's laid out again just once as the keyboard comes and
 * once as it goes, not on every frame of its slide, so the rest of the app never redraws for it.
 */
export function KeyboardRoom({ navigation, children }: { navigation: ScreenNavigation; children: ReactNode }) {
  const frame = useRef<ComponentRef<typeof View>>(null);
  const [room, setRoom] = useState(0);
  const [onTop, setOnTop] = useState(() => navigation.isFocused());

  useEffect(() => {
    const focus = navigation.addListener('focus', () => setOnTop(true));
    const blur = navigation.addListener('blur', () => setOnTop(false));
    return () => {
      focus();
      blur();
    };
  }, [navigation]);

  useEffect(() => {
    if (!onTop || Platform.OS === 'web') return;
    const show = Keyboard.addListener(SHOW, (event: KeyboardEvent) => {
      const keyboardTop = event.endCoordinates.screenY;
      // How much of the screen the keyboard covers: from its top to the screen's own foot (the
      // padding below doesn't move the foot, so this holds when the keyboard changes size too).
      frame.current?.measureInWindow((_x: number, y: number, _width: number, height: number) => {
        const covered = Math.max(0, Math.round(y + height - keyboardTop));
        setRoom((r) => (r === covered ? r : covered));
      });
    });
    const hide = Keyboard.addListener(HIDE, () => setRoom(0));
    return () => {
      show.remove();
      hide.remove();
      // Left with the keyboard still up (another screen opened over it): no room kept for later.
      setRoom(0);
    };
  }, [onTop]);

  // A screen that isn't on top keeps no room, whatever it last measured.
  const shown = onTop ? room : 0;
  return (
    <View ref={frame} style={[styles.fill, shown > 0 && { paddingBottom: shown }]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
