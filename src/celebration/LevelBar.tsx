import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, withDelay, withSequence, withTiming } from 'react-native-reanimated';
import { FlipAnchor, FlipText } from '../components/FlipText';
import { EASE_OUT } from '../components/motion';
import { Text } from '../components/Text';
import type { Locale } from '../content/types';
import { learnerLevel, type LearnerLevel } from '../state/achievements';
import { COLORS, UI, RADIUS } from '../theme';
import { useAnimateOnLayout } from './effects';
import { ct } from './strings';

/** FILL_MS is how long the bar takes to sweep over the XP just earned (each leg of a level-up takes the same). */
const FILL_MS = 900;

/**
 * LevelBar shows the learner's level and fills the bar toward the next one.
 * With gained it starts from the XP before a session and sweeps forward, so the learner watches
 * the XP they just earned land: the XP still needed turns over to its new value, and on a level-up
 * the bar fills to the end, the level turns over to the new one and the bar carries on from empty.
 * Without gained (the Me page) it simply stands at the learner's level.
 */
export function LevelBar(props: { xp: number; gained?: number; locale: Locale; delay?: number }) {
  const { locale } = props;
  const delay = props.delay ?? 0;
  const gained = props.gained ?? 0;
  const before = learnerLevel(props.xp - gained);
  const after = learnerLevel(props.xp);
  const levelledUp = after.level > before.level;
  const to = after.into / after.span;
  const from = gained > 0 ? before.into / before.span : to;
  // One leg (0→1) fills toward to; a level-up runs two (0→1 fills the old level, 1→2 the new one).
  const { value, onLayout } = useAnimateOnLayout((v) => {
    const leg = (end: number) => withTiming(end, { duration: FILL_MS, easing: EASE_OUT });
    v.value = withDelay(delay, levelledUp ? withSequence(leg(1), leg(2)) : leg(1));
  });
  const fill = useAnimatedStyle(() => {
    const share = levelledUp ? (value.value <= 1 ? from + (1 - from) * value.value : to * (value.value - 1)) : from + (to - from) * value.value;
    return { width: `${share * 100}%` };
  });
  const turnover = delay + FILL_MS;
  const toNext = (l: LearnerLevel) => ct(locale, 'toNextLevel', { n: l.span - l.into, next: l.level + 1 });
  return (
    <View style={styles.wrap} onLayout={onLayout}>
      <View style={styles.row}>
        <View style={styles.level}>
          <FlipText
            from={ct(locale, 'level', { n: before.level })}
            to={ct(locale, 'level', { n: after.level })}
            style={styles.levelText}
            delay={turnover}
          />
        </View>
        <FlipText from={toNext(before)} to={toNext(after)} style={styles.next} anchor={FlipAnchor.Right} delay={turnover} />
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
  level: { backgroundColor: COLORS.sky, borderRadius: RADIUS.pill, paddingHorizontal: 10, paddingVertical: 3 },
  levelText: { color: '#fff', fontWeight: '900', fontSize: 13 },
  next: { fontSize: 13, fontWeight: '800', color: UI.muted },
  track: { height: 16, borderRadius: 8, backgroundColor: UI.locked, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: COLORS.sky, borderRadius: RADIUS.sm },
  shine: { position: 'absolute', top: 3, left: 6, right: 6, height: 4, borderRadius: 2, backgroundColor: '#ffffff55' },
});
