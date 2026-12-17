import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { UI, SPACE, RADIUS } from '../theme';
import { Text } from './Text';

/** Segment is one tab: a stable id, its name, and optional marks before (a line's colour dot) and after (a goal star). */
export type Segment<Id extends string> = { id: Id; name: string; lead?: ReactNode; trail?: ReactNode };

/**
 * SegmentedTabs is the app's one style for switching between sibling views at the top of a tab
 * screen: a grey track with the chosen segment raised in white. Learn's HSK · Life · Work switch
 * and Explore's sections share it, so every top-level switch looks and behaves the same
 * (docs/design-system.md, segmented tabs).
 */
export function SegmentedTabs<Id extends string>(props: { segments: readonly Segment<Id>[]; selected: Id; onSelect: (id: Id) => void }) {
  return (
    <View style={styles.track} accessibilityRole="tablist">
      {props.segments.map((seg) => {
        const on = seg.id === props.selected;
        return (
          <Pressable
            key={seg.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={seg.name}
            onPress={() => props.onSelect(seg.id)}
            hitSlop={TOUCH_SLOP}
            style={({ pressed }) => [styles.segment, on && styles.segmentOn, pressed && styles.pressed]}
          >
            {seg.lead}
            <Text numberOfLines={1} style={[styles.text, on && styles.textOn]}>
              {seg.name}
            </Text>
            {seg.trail}
          </Pressable>
        );
      })}
    </View>
  );
}

/** TOUCH_SLOP stretches a segment's touch area over the track's padding, so the 36pt segment answers to a 44pt tap. */
const TOUCH_SLOP = { top: 4, bottom: 4 };

const styles = StyleSheet.create({
  track: { flexDirection: 'row', gap: SPACE.xxs, padding: SPACE.xs, borderRadius: RADIUS.lg, backgroundColor: UI.line },
  segment: {
    // Segments size to their names, so five lines fit a phone without cutting a short name like CSCA.
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACE.xs,
    minHeight: 36,
    paddingVertical: SPACE.sm,
    paddingHorizontal: 3,
    borderRadius: RADIUS.md,
  },
  segmentOn: { backgroundColor: UI.surface, shadowColor: UI.ink, shadowOpacity: 0.12, shadowRadius: 3, shadowOffset: { width: 0, height: 1 } },
  pressed: { opacity: 0.85 },
  text: { fontSize: 13, fontWeight: '800', color: UI.muted, flexShrink: 1 },
  textOn: { color: UI.ink },
});
