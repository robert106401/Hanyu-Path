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
        <ActionRow label={props.action} tone={tone} />
      </View>
    </Pressable>
  );
}

/**
 * ActionRow is the one look of "go and do this" inside a card (Hui 12-18, F3): the action in the
 * accent colour and a round arrow at the right, on its own row. Cards use it instead of a full-width
 * button; big buttons are kept for a page's main action. With onPress it is its own button, for a
 * card that is not tappable as a whole.
 */
export function ActionRow(props: { label: string; tone?: ActionCardTone; onPress?: () => void }) {
  const tone = props.tone ?? PRIMARY_TONE;
  const row = (
    <>
      <Text style={[styles.action, { color: tone.ink }]}>{props.label}</Text>
      <View style={[styles.arrow, { backgroundColor: tone.soft }]}>
        <Text style={[styles.arrowText, { color: tone.ink }]}>→</Text>
      </View>
    </>
  );
  if (!props.onPress) return <View style={styles.row}>{row}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={props.label} onPress={props.onPress} style={({ pressed }) => [styles.row, styles.rowLine, pressed && styles.pressed]}>
      {row}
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
  // Same shape and size as the shared Tag (components/Tag.tsx), in the card's accent.
  tag: {
    alignSelf: 'flex-start',
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACE.sm,
    paddingVertical: SPACE.xxs,
  },
  tagText: { fontSize: 13, fontWeight: '700' },
  title: { fontSize: 17, fontWeight: '800', color: UI.ink },
  body: { fontSize: 14, lineHeight: 20, color: UI.muted },
  note: { fontSize: 13, color: UI.muted },
  foot: {
    borderTopWidth: 1,
    borderTopColor: UI.line,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: SPACE.sm },
  rowLine: { minHeight: 44, borderTopWidth: 1, borderTopColor: UI.line, paddingTop: 10 },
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
