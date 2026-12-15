import { Pressable, StyleSheet, TextInput, type LayoutChangeEvent, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useUiPalette } from '../appearance/store';
import { UI, UI_FONT } from '../theme';
import { Text } from './Text';
import { useCardShape } from './ui';

/**
 * ShelfTab is one level or line tab of a Review page (Words, Grammar) with how much of it is learned,
 * so every Review page picks its shelf the same way.
 */
export function ShelfTab(props: { name: string; learned: number; total: number; on: boolean; onPress: () => void; onLayout?: (e: LayoutChangeEvent) => void }) {
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: props.on }}
      accessibilityLabel={props.name}
      onPress={props.onPress}
      onLayout={props.onLayout}
      style={[styles.shelf, props.on && styles.shelfOn]}
    >
      <Text style={[styles.shelfName, props.on && styles.shelfNameOn]} numberOfLines={1}>
        {props.name}
      </Text>
      <Text style={[styles.shelfCount, props.on && styles.shelfCountOn]}>
        {props.learned}/{props.total}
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

/** FilterChip is one of a Review page's filter chips (All / Learned / …), with how many items it would show. */
export function FilterChip(props: { label: string; count: number; on: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: props.on }}
      accessibilityLabel={props.label}
      onPress={props.onPress}
      style={[styles.filter, props.on && styles.filterOn]}
    >
      <Text style={[styles.filterText, props.on && styles.filterTextOn]}>{props.label}</Text>
      <Text style={[styles.filterCount, props.on && styles.filterTextOn]}>{props.count}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  shelf: {
    minWidth: 68,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  shelfOn: { backgroundColor: UI.ink, borderColor: UI.ink },
  shelfName: { fontSize: 14, fontWeight: '900' },
  shelfNameOn: { color: UI.surface },
  shelfCount: { fontSize: 11, fontWeight: '700', color: UI.muted },
  shelfCountOn: { color: UI.surface, opacity: 0.75 },
  search: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: UI.surface,
    borderWidth: 2,
    borderBottomWidth: 2,
    borderColor: UI.line,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 42,
  },
  searchInput: { flex: 1, backgroundColor: 'transparent', fontFamily: UI_FONT, fontSize: 15, color: UI.ink, outlineWidth: 0, outlineColor: 'transparent', minWidth: 0, height: '100%' },
  filter: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5, backgroundColor: UI.locked },
  filterOn: { backgroundColor: UI.primarySoft },
  filterText: { fontSize: 13, fontWeight: '800', color: UI.muted },
  filterCount: { fontSize: 12, fontWeight: '700', color: UI.muted, opacity: 0.8 },
  filterTextOn: { color: UI.primaryEdge, opacity: 1 },
});
