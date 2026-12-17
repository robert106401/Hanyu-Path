import { Pressable, StyleSheet, View } from 'react-native';
import { UI, SPACE } from '../theme';
import { Text } from './Text';

/**
 * Station is one stop on a line's strip: its mark in the dot, its name, and its progress.
 * A locked station is one the learner has not reached; its dot and name stay grey. A note
 * replaces the done/total count where a count would mislead (a level tested out of).
 */
export type Station = { key: string; mark: string; name: string; done: number; total: number; locked?: boolean; note?: string };

/**
 * StationStrip is how every line shows where the learner is inside it (design rule G4): the line's
 * stations on one track in the line's colour, each with its progress. Tapping a station shows its
 * units below. HSK levels, work floors, study stages and life districts all use it, so every
 * line's home reads the same way and a line keeps one colour from end to end.
 */
export function StationStrip(props: {
  /** color is the line's colour, for the track and the dots. */
  color: string;
  /** ink is the line's text colour, readable on the page background. */
  ink: string;
  stations: readonly Station[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  const { color, ink, stations } = props;
  const inset = `${50 / stations.length}%` as const;
  return (
    <View style={styles.strip} accessibilityRole="tablist">
      <View style={[styles.track, { backgroundColor: color, left: inset, right: inset }]} />
      {stations.map((st, i) => {
        const on = i === props.selected;
        const finished = st.total > 0 && st.done === st.total;
        const grey = st.locked && !on;
        return (
          <Pressable
            key={st.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={st.name}
            accessibilityHint={st.note ?? `${st.done} / ${st.total}`}
            onPress={() => props.onSelect(i)}
            style={({ pressed }) => [styles.station, pressed && styles.pressed]}
          >
            <View
              style={[
                styles.dot,
                { borderColor: grey ? UI.lockedEdge : color },
                (on || finished) && { backgroundColor: color },
                on && styles.dotOn,
              ]}
            >
              <Text style={[styles.mark, { color: on || finished ? '#fff' : grey ? UI.muted : ink }]}>{finished && !on ? '✓' : st.mark}</Text>
            </View>
            <Text numberOfLines={2} style={[styles.name, on && { color: ink }]}>
              {st.name}
            </Text>
            <Text numberOfLines={1} style={styles.count}>
              {st.note ?? (st.total > 0 ? `${st.done}/${st.total}` : '…')}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  strip: { flexDirection: 'row', paddingTop: 6 },
  track: { position: 'absolute', top: 24, height: 6, borderRadius: 3 },
  station: { flex: 1, alignItems: 'center', gap: SPACE.xs },
  pressed: { opacity: 0.85 },
  dot: { width: 34, height: 34, borderRadius: 17, borderWidth: 4, backgroundColor: UI.surface, alignItems: 'center', justifyContent: 'center' },
  dotOn: { width: 40, height: 40, borderRadius: 20, marginVertical: -3, borderColor: '#fff', shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 4, shadowOffset: { width: 0, height: 1 } },
  mark: { fontSize: 14, fontWeight: '900' },
  name: { fontSize: 13, fontWeight: '800', color: UI.muted, textAlign: 'center' },
  count: { fontSize: 11, fontWeight: '700', color: UI.muted },
});
