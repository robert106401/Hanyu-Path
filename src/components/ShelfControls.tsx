import { Pressable, StyleSheet, TextInput, type LayoutChangeEvent, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useUiPalette } from '../appearance/store';
import { UI, UI_FONT, RADIUS, SPACE } from '../theme';
import { Text } from './Text';
import { useCardShape } from './ui';

/**
 * ShelfTab is one level or line tab of a page that keeps a shelf per level (Words, Grammar, Exams), with a
 * short note under the name such as how much of it is learned, so every such page picks its shelf the same way.
 * `fit` shares the row's width between the tabs, for a row that must show every shelf without scrolling.
 */
export function ShelfTab(props: { name: string; note: string; on: boolean; fit?: boolean; onPress: () => void; onLayout?: (e: LayoutChangeEvent) => void }) {
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: props.on }}
      accessibilityLabel={props.name}
      onPress={props.onPress}
      onLayout={props.onLayout}
      style={[styles.shelf, props.fit && styles.shelfFit, props.on && styles.shelfOn]}
    >
      <Text style={[styles.shelfName, props.fit && styles.shelfNameFit, props.on && styles.shelfNameOn]} numberOfLines={1}>
        {props.name}
      </Text>
      <Text style={[styles.shelfCount, props.on && styles.shelfCountOn]} numberOfLines={1}>
        {props.note}
      </Text>
    </Pressable>
  );
}

/** SearchBox is the search field of a Review page; typing replaces the shelf view with the matches. */
export function SearchBox(props: { query: string; placeholder: string; clearLabel: string; onChange: (query: string) => void }) {
  const ui = useUiPalette();
  return (
    <View style={[styles.search, useCardShape()]}>
      <Svg width={16} height={16} viewBox="0 0 24 24">
        <Circle cx={10.5} cy={10.5} r={6.5} stroke={ui.muted} strokeWidth={2.4} fill="none" />
        <Path d="M15.5 15.5L20 20" stroke={ui.muted} strokeWidth={2.4} strokeLinecap="round" />
      </Svg>
      <TextInput
        value={props.query}
        onChangeText={props.onChange}
        placeholder={props.placeholder}
        placeholderTextColor={ui.muted}
        autoCorrect={false}
        autoCapitalize="none"
        style={styles.searchInput}
      />
      {props.query !== '' && (
        <Pressable accessibilityRole="button" accessibilityLabel={props.clearLabel} onPress={() => props.onChange('')} hitSlop={10}>
          <Svg width={16} height={16} viewBox="0 0 24 24">
            <Circle cx={12} cy={12} r={10} fill={ui.lineEdge} />
            <Path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" />
          </Svg>
        </Pressable>
      )}
    </View>
  );
}

/**
 * FilterChip is the app's one filter chip (All / Learned / …, a class level, a city), with how many items it
 * would show when the page knows. ChipRow lays a labelled row of them out.
 */
export function FilterChip(props: { label: string; count?: number; on: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: props.on }}
      accessibilityLabel={props.label}
      onPress={props.onPress}
      hitSlop={FILTER_SLOP}
      style={[styles.filter, props.on && styles.filterOn]}
    >
      <Text style={[styles.filterText, props.on && styles.filterTextOn]}>{props.label}</Text>
      {props.count !== undefined && <Text style={[styles.filterCount, props.on && styles.filterTextOn]}>{props.count}</Text>}
    </Pressable>
  );
}

/** FILTER_SLOP lifts a 36pt chip to a 44pt touch target without making the row taller. */
const FILTER_SLOP = { top: 4, bottom: 4 };

const styles = StyleSheet.create({
  shelf: {
    minWidth: 68,
    alignItems: 'center',
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  shelfFit: { flex: 1, minWidth: 0, paddingHorizontal: 1 },
  // Chosen like a FilterChip (soft primary), so the app has one selected look for levels and filters (G3).
  shelfOn: { backgroundColor: UI.primarySoft, borderColor: UI.primaryLine },
  shelfName: { fontSize: 14, fontWeight: '900' },
  shelfNameFit: { fontSize: 13, letterSpacing: -0.3 },
  shelfNameOn: { color: UI.primaryInk },
  shelfCount: { fontSize: 11, fontWeight: '700', color: UI.muted },
  shelfCountOn: { color: UI.primaryInk },
  search: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.sm,
    backgroundColor: UI.surface,
    borderWidth: 2,
    borderBottomWidth: 2,
    borderColor: UI.line,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACE.md,
    height: 42,
  },
  searchInput: { flex: 1, backgroundColor: 'transparent', fontFamily: UI_FONT, fontSize: 15, color: UI.ink, outlineWidth: 0, outlineColor: 'transparent', minWidth: 0, height: '100%' },
  filter: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: RADIUS.pill, paddingHorizontal: SPACE.md, minHeight: 36, backgroundColor: UI.locked },
  filterOn: { backgroundColor: UI.primarySoft },
  filterText: { fontSize: 13, fontWeight: '800', color: UI.muted },
  filterCount: { fontSize: 13, fontWeight: '700', color: UI.muted, opacity: 0.8 },
  filterTextOn: { color: UI.primaryInk, opacity: 1 },
});
