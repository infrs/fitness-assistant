import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Backup } from "../../components/journal/Backup";
import { DayList } from "../../components/journal/DayList";
import { MonthView } from "../../components/journal/MonthView";
import { Segmented } from "../../components/ui/Segmented";
import { SwipeSwitch } from "../../components/ui/SwipeSwitch";
import { useTabScreenBottomInset } from "../../components/ui/TabBar";
import { useJournal } from "../../journal";
import { t } from "../../i18n";
import { usePalette } from "../../theme";
import { useTourScroll, useTourTarget } from "../../tour";

type Mode = "month" | "list";
const MODES = ["month", "list"] as const;

/** Journal: every day trained and eaten, as a month of days with a page for each, or as a list. */
export default function Journal() {
  const palette = usePalette();
  const bottom = useTabScreenBottomInset();
  const [view, setView] = useState<Mode>("month");
  const journal = useJournal();
  const {
    frame: scrollFrame,
    view: scrollView,
    scroll,
  } = useTourScroll("journal");
  const backupTarget = useTourTarget("journal.backup");
  return (
    <View style={{ flex: 1 }}>
      {/* The switch stays on top, as on Train and Eat, and each page scrolls under it. */}
      <View
        ref={useTourTarget("journal.switch")}
        collapsable={false}
        style={styles.switch}
      >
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
                <MonthView journal={journal} active={view === "month"} />
                <View ref={backupTarget} collapsable={false}>
                  <Backup />
                </View>
              </ScrollView>
            </View>
          ),
          list: (
            <ScrollView
              contentContainerStyle={[
                styles.content,
                { paddingBottom: 32 + bottom },
              ]}
            >
              <DayList journal={journal} />
              <Backup />
            </ScrollView>
          ),
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  switch: {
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
