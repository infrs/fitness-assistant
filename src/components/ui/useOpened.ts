import { useNavigation } from 'expo-router';
import { useEffect, useState } from 'react';

/** The most a page waits to be told it has finished sliding in (on the web there's no slide to wait for). */
const AT_MOST_MS = 450;

/**
 * False while the page is sliding in, then true. A page draws what shows on its first screen
 * straight away and leaves what's further down until this turns true: the page can only start
 * sliding once its first drawing is done, so drawing all of it first held the slide back.
 */
export function useOpened(): boolean {
  const navigation = useNavigation();
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    if (opened) return;
    const done = () => setOpened(true);
    // The native stack says when the slide is over.
    const off = (navigation.addListener as (event: string, callback: () => void) => () => void)('transitionEnd', done);
    const timer = setTimeout(done, AT_MOST_MS);
    return () => {
      off();
      clearTimeout(timer);
    };
  }, [navigation, opened]);
  return opened;
}
