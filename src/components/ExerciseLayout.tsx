import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { COLORS } from '../theme';

/**
 * ExerciseLayout keeps an exercise's main button pinned to the bottom of the
 * screen: the content scrolls on its own when a small phone can't fit it, so
 * the call to action is never pushed off screen.
 */
export function ExerciseLayout(props: { children: ReactNode; footer?: ReactNode; scrollEnabled?: boolean }) {
  return (
    <View style={styles.wrap}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} scrollEnabled={props.scrollEnabled ?? true}>
        {props.children}
      </ScrollView>
      {props.footer && <View style={styles.footer}>{props.footer}</View>}
    </View>
  );
}

/** useCompact reports whether the screen is short (e.g. iPhone SE) so screens can shrink art and type. */
export function useCompact(): boolean {
  return useWindowDimensions().height < 740;
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  scroll: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 4, paddingBottom: 16 },
  footer: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16, borderTopWidth: 2, borderTopColor: COLORS.line },
});
