import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { UI, SPACE } from '../theme';
import { Title } from './ui';

/**
 * ExerciseLayout is the frame of every exercise: the instruction at the top,
 * the exercise itself centred in the space left (so tall phones don't end in
 * a blank half screen), and the main button pinned to the bottom. The footer
 * strip keeps its height even when the exercise has no button, so the answer
 * sheet that slides over it never moves the content. On a small phone the
 * content scrolls on its own and the call to action is never pushed off screen.
 */
export function ExerciseLayout(props: { title?: string; children: ReactNode; footer?: ReactNode; scrollEnabled?: boolean }) {
  return (
    <View style={styles.wrap}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} scrollEnabled={props.scrollEnabled ?? true}>
        {props.title && <Title>{props.title}</Title>}
        <View style={styles.spacer} />
        {props.children}
        <View style={styles.spacerBottom} />
      </ScrollView>
      <View style={styles.footer}>{props.footer || null}</View>
    </View>
  );
}

/** useCompact reports whether the screen is short (e.g. iPhone SE) so screens can shrink art and type. */
export function useCompact(): boolean {
  return useWindowDimensions().height < 740;
}

/** FOOTER_HEIGHT is the pinned button strip: padding plus one 3D button. */
export const FOOTER_HEIGHT = 85;

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  scroll: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: SPACE.xl, paddingTop: SPACE.sm, paddingBottom: SPACE.lg },
  // A little more room below than above, so the content sits just over the optical centre.
  spacer: { flexGrow: 2, minHeight: 4 },
  spacerBottom: { flexGrow: 3, minHeight: 8 },
  footer: {
    minHeight: FOOTER_HEIGHT,
    paddingHorizontal: SPACE.xl,
    paddingTop: SPACE.md,
    paddingBottom: SPACE.lg,
    borderTopWidth: 2,
    borderTopColor: UI.line,
  },
});
