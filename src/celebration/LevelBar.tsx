import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, withDelay, withTiming } from 'react-native-reanimated';
import { Text } from '../components/Text';
import type { Locale } from '../content/types';
import { learnerLevel } from '../state/achievements';
import { COLORS } from '../theme';
import { useAnimateOnLayout } from './effects';
import { ct } from './strings';

/**
 * LevelBar shows the learner's level and fills the bar toward the next one.
 * With gained it starts from the XP before a session and sweeps forward, so
 * the learner watches the XP they just earned land; a level-up fills it to the end.
 */
export function LevelBar(props: { xp: number; gained?: number; locale: Locale; delay?: number }) {
  const gained = props.gained ?? 0;
  const before = learnerLevel(props.xp - gained);
  const after = learnerLevel(props.xp);
  const levelledUp = after.level > before.level;
  const from = gained > 0 ? before.into / before.span : 0;
  const to = levelledUp ? 1 : after.into / after.span;
  const { value, onLayout } = useAnimateOnLayout((v) => {
    v.value = withDelay(props.delay ?? 0, withTiming(1, { duration: 900, easing: Easing.out(Easing.cubic) }));
  });
  const fill = useAnimatedStyle(() => ({ width: `${(from + (to - from) * value.value) * 100}%` }));
  const shown = levelledUp ? before : after;
  return (
    <View style={styles.wrap} onLayout={onLayout}>
      <View style={styles.row}>
        <View style={styles.level}>
          <Text style={styles.levelText}>{ct(props.locale, 'level', { n: shown.level })}</Text>
        </View>
        <Text style={[styles.next, levelledUp && { color: COLORS.skyEdge }]}>
          {levelledUp ? `★ ${ct(props.locale, 'level', { n: after.level })}` : ct(props.locale, 'toNextLevel', { n: after.span - after.into, next: after.level + 1 })}
        </Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, fill]}>
          <View style={styles.shine} />
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignSelf: 'stretch', gap: 6 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  level: { backgroundColor: COLORS.sky, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 },
  levelText: { color: '#fff', fontWeight: '900', fontSize: 13 },
  next: { fontSize: 13, fontWeight: '800', color: COLORS.muted },
  track: { height: 16, borderRadius: 8, backgroundColor: COLORS.locked, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: COLORS.sky, borderRadius: 8 },
  shine: { position: 'absolute', top: 3, left: 6, right: 6, height: 4, borderRadius: 2, backgroundColor: '#ffffff55' },
});
