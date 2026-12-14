import { Pressable, StyleSheet, View } from "react-native";
import { UI } from "../theme";
import { Text } from "./Text";

/** ChipRow is one filter: a label and a row of choices, exactly one selected. */
export function ChipRow<T extends string | number>(props: {
  label: string;
  values: readonly T[];
  selected: T;
  name: (v: T) => string;
  onSelect: (v: T) => void;
}) {
  return (
    <View style={styles.filter}>
      <Text style={styles.filterLabel}>{props.label}</Text>
      <View style={styles.chips}>
        {props.values.map((v) => {
          const on = v === props.selected;
          return (
            <Pressable
              key={v}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              onPress={() => props.onSelect(v)}
              style={[styles.chip, on && styles.chipOn]}
            >
              <Text style={[styles.chipText, on && styles.chipTextOn]}>
                {props.name(v)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  filter: { gap: 6, marginTop: 4 },
  filterLabel: { fontSize: 12, fontWeight: "700", color: UI.muted },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipOn: { borderColor: UI.primary, backgroundColor: UI.primarySoft },
  chipTextOn: { color: UI.primaryEdge },
  chipText: { fontSize: 13, fontWeight: "700", color: UI.muted },
});
