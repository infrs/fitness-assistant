import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Backup } from "../../components/journal/Backup";
import { DayList } from "../../components/journal/DayList";
import { MonthView } from "../../components/journal/MonthView";
import { Segmented } from "../../components/ui/Segmented";
import { SwipeSwitch } from "../../components/ui/SwipeSwitch";
import { useTabScreenBottomInset } from "../../components/ui/TabBar";
import { useJournal } from "../../journal";
import { t } from "../../i18n";
import { usePalette } from "../../theme";

type Mode = "month" | "list";

/** Journal: every day trained and eaten, as a month of days with a page for each, or as a list. */
export default function Journal() {
  const palette = usePalette();
  const bottom = useTabScreenBottomInset();
  const [view, setView] = useState<Mode>("month");
  const journal = useJournal();
  return (
    <SwipeSwitch
      options={["month", "list"] as const}
      value={view}
      onChange={setView}
    >
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 32 + bottom }]}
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
        {view === "month" ? (
          <MonthView journal={journal} />
        ) : (
          <DayList journal={journal} />
        )}
        <Backup />
      </ScrollView>
    </SwipeSwitch>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    paddingTop: 12,
    gap: 18,
    width: "100%",
    maxWidth: 680,
    alignSelf: "center",
  },
});
