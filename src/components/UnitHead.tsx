import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from './Text';
import { FONT, RADIUS, SPACE, UI } from '../theme';

/** UnitTone is how far the learner is with a unit, which sets its icon's colours. */
export const UnitTone = { Done: 'done', Open: 'open', Soon: 'soon' } as const;
export type UnitTone = (typeof UnitTone)[keyof typeof UnitTone];

/**
 * UnitHead is the one look of a unit's header everywhere a unit is listed, on HSK and on every line
 * (Hui 12-18, B2): a square icon with the unit's emblem in the line's pale colour (solid once done),
 * the title, and one grey line with the level and progress. right holds a tick, a Start button or a
 * chevron; the card around it and what opens below are the caller's.
 */
export function UnitHead(props: {
  emblem: string;
  title: string;
  detail: ReactNode;
  tone: UnitTone;
  /** color, soft and ink are the line's solid, pale and text colours. */
  color: string;
  soft: string;
  ink: string;
  right?: ReactNode;
}) {
  const { tone } = props;
  const bg = tone === UnitTone.Done ? props.color : tone === UnitTone.Soon ? UI.locked : props.soft;
  const ink = tone === UnitTone.Done ? '#fff' : tone === UnitTone.Soon ? UI.muted : props.ink;
  return (
    <View style={styles.head}>
      <View style={[styles.icon, { backgroundColor: bg }]}>
        <Text style={[styles.emblem, props.emblem.length > 1 && styles.emblemPair, { color: ink }]} numberOfLines={1}>
          {props.emblem}
        </Text>
      </View>
      <View style={styles.text}>
        <Text style={[styles.title, tone === UnitTone.Soon && { color: UI.muted }]}>{props.title}</Text>
        <Text style={styles.detail}>{props.detail}</Text>
      </View>
      {props.right}
    </View>
  );
}

/**
 * UnitGoal is the box under an open unit's header with what the learner can do after it. Where a unit
 * has no such line yet (HSK units, until they are written), the caller shows the unit's scene instead.
 */
export function UnitGoal(props: { label: string; text: string }) {
  return (
    <View style={styles.goal}>
      <Text style={styles.goalLabel}>{props.label}</Text>
      <Text style={styles.goalText}>{props.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: SPACE.md, padding: SPACE.md },
  icon: { width: 44, height: 44, paddingHorizontal: SPACE.xxs, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  emblem: { fontFamily: FONT.hanzi, fontSize: 22, fontWeight: '700' },
  // Two-character emblems such as 你好 drop a size to fit the square.
  emblemPair: { fontSize: 17 },
  text: { flex: 1 },
  title: { fontSize: 15, fontWeight: '700', color: UI.ink },
  detail: { fontSize: 13, color: UI.muted, marginTop: SPACE.xxs },
  goal: { borderRadius: RADIUS.md, padding: 10, gap: SPACE.xxs, backgroundColor: UI.bg, borderWidth: 1, borderColor: UI.line },
  goalLabel: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, color: UI.muted },
  goalText: { fontSize: 14, fontWeight: '700', lineHeight: 20, color: UI.ink },
});
