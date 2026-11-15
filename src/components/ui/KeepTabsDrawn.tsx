import { forwardRef, type ContextType, type ReactNode } from 'react';
import { Animated } from 'react-native';
import { ScreenContext, type ScreenProps } from 'react-native-screens';

type SceneView = ContextType<typeof ScreenContext>;

/**
 * A tab's page as the tabs hold it: laid out and drawn once, then kept. The tab view wraps each page
 * in react-native-screens' Screen, which, with detaching off, hides a page out of view with
 * `display: none`; on Android that collapses all its views to nothing, and the next time the tab
 * comes back every one of them is laid out and drawn again, the moment's freeze before Home or the
 * Journal slid in. Here a page out of view only stops taking touches and leaves the screen reader;
 * the tabs' slide makes it see-through, so the phone skips drawing it but keeps what it drew.
 */
const TabScene = forwardRef(function TabScene({ activityState, style, children }: Omit<ScreenProps, 'ref'>, ref) {
  const away = activityState === 0;
  return (
    <Animated.View
      ref={ref as never}
      style={style}
      collapsable={false}
      pointerEvents={away ? 'none' : 'auto'}
      importantForAccessibility={away ? 'no-hide-descendants' : 'auto'}
      accessibilityElementsHidden={away}
    >
      {children}
    </Animated.View>
  );
}) as SceneView;

/**
 * Around the tabs: their pages are never hidden, only made see-through (see TabScene). The web
 * build's Screen doesn't look at this, and draws its tabs the same way already.
 */
export function KeepTabsDrawn({ children }: { children: ReactNode }) {
  return <ScreenContext.Provider value={TabScene}>{children}</ScreenContext.Provider>;
}
