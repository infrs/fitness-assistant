import { useEffect, useRef, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type ScrollViewInstance, type ViewInstance } from 'react-native';
import { useTourTarget } from '../../tour';

/**
 * The scrolling part of a body panel: the chips to pick from first, the descriptions below.
 * Scrolls back to the top when another group or area opens, and down to the descriptions when
 * a part is picked, keeping the last rows of chips in view above them.
 */
export function PanelScroll({
  section,
  picked,
  chips,
  children,
}: {
  /** The open group or area. */
  section: string | null;
  picked: string | null;
  chips: ReactNode;
  /** The descriptions. */
  children?: ReactNode;
}) {
  const frame = useRef<ViewInstance>(null);
  const scroll = useRef<ScrollViewInstance>(null);
  const content = useRef<ViewInstance>(null);
  const descriptions = useRef<ViewInstance>(null);
  // The tutorial keeps its ring on the chips inside the part of the panel that shows.
  const panelTarget = useTourTarget('body.panel');

  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: true });
  }, [section]);

  useEffect(() => {
    if (!picked) return;
    // Measured when needed rather than from layout events, which only report size changes on
    // the web; the short wait lets the new description lay out first.
    const timer = setTimeout(() => {
      const target = descriptions.current;
      const parent = content.current;
      if (!target || !parent) return;
      frame.current?.measure((_x, _y, _width, viewHeight) => {
        target.measureLayout(parent, (_left, top) => {
          scroll.current?.scrollTo({ y: Math.max(0, top - viewHeight * 0.35), animated: true });
        });
      });
    }, 50);
    return () => clearTimeout(timer);
  }, [picked]);

  return (
    <View
      ref={(node) => {
        frame.current = node;
        return panelTarget(node);
      }}
      style={styles.frame}
    >
      <ScrollView ref={scroll} style={styles.frame}>
        <View ref={content} style={styles.content}>
          {chips}
          <View ref={descriptions} style={styles.descriptions}>
            {children}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 4, gap: 12 },
  descriptions: { gap: 10 },
});
