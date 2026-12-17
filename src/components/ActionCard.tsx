import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { UI, RADIUS, SPACE } from '../theme';
import { Text } from './Text';

/** ActionCardTone colours a card's tag and action: the accent ink and its soft background. */
export type ActionCardTone = { ink: string; soft: string };

/** PRIMARY_TONE colours an action card with the theme's primary colour. */
export const PRIMARY_TONE: ActionCardTone = {
  ink: UI.primaryInk,
  soft: UI.primarySoft,
};

/**
 * ActionCard is a tappable card that leads somewhere: a tag, a title, a short pitch, an optional
 * note, and one action in a footer bar with an arrow, so every Explore card reads the same way and
 * the place to tap is always bottom right.
 */
export function ActionCard(props: {
  tag: string;
  artwork?: ReactNode;
  title: string;
  body: string;
  note?: string;
  action: string;
  tone: ActionCardTone;
  onPress: () => void;
}) {
  const { tone } = props;
  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={`${props.title} · ${props.action}`}
      onPress={props.onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.main}>
        {props.artwork}
        <View style={[styles.tag, { backgroundColor: tone.soft }]}>
          <Text style={[styles.tagText, { color: tone.ink }]}>{props.tag}</Text>
        </View>
        <Text style={styles.title}>{props.title}</Text>
        <Text style={styles.body}>{props.body}</Text>
        {props.note && <Text style={styles.note}>{props.note}</Text>}
      </View>
      <View style={styles.foot}>
        <Text style={[styles.action, { color: tone.ink }]}>{props.action}</Text>
        <View style={[styles.arrow, { backgroundColor: tone.soft }]}>
          <Text style={[styles.arrowText, { color: tone.ink }]}>→</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: SPACE.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    overflow: 'hidden',
  },
  pressed: { opacity: 0.85 },
  main: { padding: 14, gap: 6 },
  tag: {
    alignSelf: 'flex-start',
    borderRadius: RADIUS.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  tagText: { fontSize: 13, fontWeight: '700' },
  title: { fontSize: 17, fontWeight: '800', color: UI.ink },
  body: { fontSize: 14, lineHeight: 20, color: UI.muted },
  note: { fontSize: 13, color: UI.muted },
  foot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: UI.line,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  action: { fontSize: 14, fontWeight: '800' },
  arrow: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: { fontSize: 15, fontWeight: '800' },
});
