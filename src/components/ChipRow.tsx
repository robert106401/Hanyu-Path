import { StyleSheet, View } from 'react-native';
import { UI, SPACE } from '../theme';
import { FilterChip } from './ShelfControls';
import { Text } from './Text';

/** ChipRow is one filter: an optional label and a row of the shared FilterChip, exactly one selected. */
export function ChipRow<T extends string | number>(props: {
  label?: string;
  values: readonly T[];
  selected: T;
  name: (v: T) => string;
  onSelect: (v: T) => void;
}) {
  return (
    <View style={styles.filter}>
      {props.label && <Text style={styles.filterLabel}>{props.label}</Text>}
      <View style={styles.chips} accessibilityRole="radiogroup">
        {props.values.map((v) => (
          <FilterChip key={v} label={props.name(v)} on={v === props.selected} onPress={() => props.onSelect(v)} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  filter: { gap: 6, marginTop: SPACE.xs },
  filterLabel: { fontSize: 13, fontWeight: '700', color: UI.muted },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACE.sm },
});
