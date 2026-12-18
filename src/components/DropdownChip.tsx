import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import type { Locale } from '../content/types';
import { RADIUS, SPACE, UI } from '../theme';
import { Sheet } from './Sheet';
import { Text } from './Text';

/**
 * DropdownChip is a filter that sits in a row of FilterChips but holds a whole list of choices, such
 * as Explore's class type: the chip names the current choice with a small chevron, and opens a sheet
 * of the choices. It keeps a second filter from taking a row of its own (Hui 12-18, F1).
 */
export function DropdownChip<T extends string>(props: {
  locale: Locale;
  /** title names the filter, as the sheet's title and the chip's spoken label. */
  title: string;
  values: readonly T[];
  selected: T;
  /** on is whether the chip narrows the list now (anything but "all"), which colours it like a chosen chip. */
  on: boolean;
  name: (v: T) => string;
  onSelect: (v: T) => void;
}) {
  const [open, setOpen] = useState(false);
  const ink = props.on ? UI.primaryInk : UI.muted;
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${props.title}: ${props.name(props.selected)}`}
        onPress={() => setOpen(true)}
        hitSlop={{ top: 4, bottom: 4 }}
        style={[styles.chip, props.on && styles.chipOn]}
      >
        <Text style={[styles.text, { color: ink }]}>{props.name(props.selected)}</Text>
        <Svg width={12} height={12} viewBox="0 0 24 24">
          <Path d="M6 9l6 6 6-6" stroke={ink} strokeWidth={2.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      </Pressable>
      {open && (
        <Sheet locale={props.locale} title={props.title} onClose={() => setOpen(false)}>
          <View accessibilityRole="radiogroup">
            {props.values.map((v) => {
              const chosen = v === props.selected;
              return (
                <Pressable
                  key={v}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: chosen }}
                  onPress={() => {
                    props.onSelect(v);
                    setOpen(false);
                  }}
                  style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                >
                  <Text style={[styles.rowText, chosen && styles.rowTextOn]}>{props.name(v)}</Text>
                  {chosen && (
                    <Svg width={18} height={18} viewBox="0 0 24 24">
                      <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={UI.primaryInk} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </Svg>
                  )}
                </Pressable>
              );
            })}
          </View>
        </Sheet>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  chip: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: RADIUS.pill, paddingHorizontal: SPACE.md, minHeight: 36, backgroundColor: UI.locked },
  chipOn: { backgroundColor: UI.primarySoft },
  text: { fontSize: 13, fontWeight: '800' },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 48, borderBottomWidth: 1, borderBottomColor: UI.line },
  rowText: { flex: 1, fontSize: 15, color: UI.ink },
  rowTextOn: { fontWeight: '700', color: UI.primaryInk },
  pressed: { opacity: 0.6 },
});
