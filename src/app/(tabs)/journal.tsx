import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { DayList } from "../../components/journal/DayList";
import { MonthView } from "../../components/journal/MonthView";
import { Segmented } from "../../components/ui/Segmented";
import { SwipeSwitch } from "../../components/ui/SwipeSwitch";
import { useTabScreenBottomInset } from "../../components/ui/TabBar";
import { useJournal } from "../../journal";
import { t } from "../../i18n";
import { usePalette } from "../../theme";
import { useToursSeen, useTourScroll, useTourTarget } from "../../tour";

type Mode = "month" | "list";
const MODES = ["month", "list"] as const;

/** Journal: every day trained and eaten, as a month of days with a page for each, or as a list. */
export default function Journal() {
  const palette = usePalette();
  const bottom = useTabScreenBottomInset();
  const [view, setView] = useState<Mode>("month");
  // Once its tour has run, the month needn't know whether it shows (see useToursSeen).
  const journalSeen = useToursSeen("journal");
  const journal = useJournal();
  const {
    frame: scrollFrame,
    view: scrollView,
    scroll,
  } = useTourScroll("journal");
  // Kept the same from render to render, so the list isn't drawn again for a new style.
  // No gap of its own: the weeks keep theirs (a gap here would come on top, between each week's cells).
  const listContent = useMemo(() => [styles.content, { gap: 0, paddingBottom: 32 + bottom }], [bottom]);
  return (
    <View style={{ flex: 1 }}>
      {/* The switch stays on top, as on Train and Eat, and each page scrolls under it. */}
      <View
        ref={useTourTarget("journal.switch")}
        collapsable={false}
        style={styles.switch}
      >
        <View style={{ flex: 1 }}>
        <Segmented
          options={[
            { value: "month", label: t("Month") },
            { value: "list", label: t("List") },
          ]}
          value={view}
          color={palette.anatomy}
          onChange={setView}
        />
        </View>
        {/* The charts, by the week or the month. */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('Charts')}
          onPress={() => router.push('/journal/chart')}
          style={({ pressed }) => [styles.chart, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card }]}
        >
          <Ionicons name="stats-chart-outline" size={20} color={palette.text} />
        </Pressable>
      </View>
      <SwipeSwitch
        options={MODES}
        value={view}
        onChange={setView}
        pages={{
          month: (
            <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }}>
              <ScrollView
                ref={scrollView}
                {...scroll}
                contentContainerStyle={[
                  styles.content,
                  { paddingBottom: 32 + bottom },
                ]}
              >
                <MonthView journal={journal} active={journalSeen || view === "month"} />
              </ScrollView>
            </View>
          ),
          // The list scrolls itself, drawing only the weeks near what's on screen (see DayList).
          list: <DayList journal={journal} contentContainerStyle={listContent} />,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  chart: {
    width: 44,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  switch: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 12,
    width: "100%",
    maxWidth: 680,
    alignSelf: "center",
  },
  content: {
    padding: 16,
    paddingTop: 12,
    gap: 18,
    width: "100%",
    maxWidth: 680,
    alignSelf: "center",
  },
});
