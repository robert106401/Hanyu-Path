import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../../components/Text';
import { Button, ButtonTone } from '../../components/ui';
import type { Locale } from '../../content/types';
import { roundResults, type WeakFocus } from '../../state/weakSpots';
import { COLORS, UI, RADIUS, SPACE } from '../../theme';
import { tagName, wt } from './strings';

/** GOOD_ROUND is the share right that reads as getting better for a weak spot with no earlier answers. */
const GOOD_ROUND = 0.7;

type Props = {
  focus: readonly WeakFocus[];
  /** keys lists every question of the round once; missed those answered wrongly at least once. */
  keys: readonly string[];
  missed: readonly string[];
  /** cleared counts questions of the round that were in the mistake book and are now answered right. */
  cleared: number;
  locale: Locale;
  onAgain: () => void;
  onDone: () => void;
};

/**
 * WeakResults closes a weak-spot round: how many were right, then for each weak spot how this round went and
 * whether it is getting better than before. No stars and no ranking: the point is to see the weak spot move.
 */
export function WeakResults(props: Props) {
  const { locale } = props;
  const right = props.keys.length - props.missed.length;
  const results = roundResults(
    props.focus.map((f) => f.tag),
    props.keys,
    props.missed,
  );
  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.body}>
        <Text style={styles.kicker}>{wt(locale, 'weakSpots')}</Text>
        <Text style={styles.title} accessibilityRole="header">
          {wt(locale, 'roundFinished')}
        </Text>
        <Text style={styles.score}>{wt(locale, 'rightOf', { right, total: props.keys.length })}</Text>

        <View style={styles.card}>
          {results.map((r, i) => {
            const before = props.focus.find((f) => f.tag === r.tag)?.before ?? null;
            // With no earlier answers to compare, a round that is mostly right counts as getting better.
            const better = before === null ? r.right / r.total >= GOOD_ROUND : 1 - r.right / r.total < before;
            return (
              <Animated.View key={r.tag} entering={FadeInDown.delay(120 + i * 80)} style={[styles.row, i > 0 && styles.rowDivided]}>
                <View style={styles.rowHead}>
                  <Text style={styles.name} numberOfLines={2}>
                    {tagName(r.tag, locale)}
                  </Text>
                  <Text style={[styles.trend, { color: better ? UI.goodInk : COLORS.flame }]}>
                    {wt(locale, better ? 'gettingBetter' : 'stillTricky')}
                  </Text>
                </View>
                <View style={styles.stats}>
                  <View style={styles.bar}>
                    <View style={[styles.barFill, { width: `${Math.round((r.right / r.total) * 100)}%` }]} />
                  </View>
                  <Text style={styles.count}>
                    {wt(locale, 'rightOf', { right: r.right, total: r.total })}
                  </Text>
                </View>
              </Animated.View>
            );
          })}
        </View>

        {props.cleared > 0 && (
          <Animated.View entering={FadeInDown.delay(400)} style={styles.cleared}>
            <Svg width={18} height={18} viewBox="0 0 24 24">
              <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
            <Text style={styles.clearedText}>{props.cleared === 1 ? wt(locale, 'clearedOne') : wt(locale, 'cleared', { n: props.cleared })}</Text>
          </Animated.View>
        )}
      </ScrollView>
      <View style={styles.footer}>
        <View style={styles.flex}>
          <Button label={wt(locale, 'anotherRound')} tone={ButtonTone.Quiet} onPress={props.onAgain} />
        </View>
        <View style={styles.flex}>
          <Button label={wt(locale, 'done')} tone={ButtonTone.Good} onPress={props.onDone} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  flex: { flex: 1 },
  body: { paddingHorizontal: SPACE.xl, paddingTop: 56, paddingBottom: SPACE.xxl, gap: 6 },
  kicker: { fontSize: 14, fontWeight: '700', color: UI.muted },
  title: { fontSize: 30, fontWeight: '900' },
  score: { fontSize: 17, fontWeight: '700', color: UI.ink, marginBottom: 18 },
  card: { backgroundColor: UI.surface, borderRadius: RADIUS.lg, borderWidth: 1.5, borderColor: UI.line, overflow: 'hidden' },
  row: { paddingHorizontal: SPACE.lg, paddingVertical: 14, gap: SPACE.sm },
  rowDivided: { borderTopWidth: 1, borderTopColor: UI.line },
  rowHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  name: { flex: 1, fontSize: 15, fontWeight: '800' },
  trend: { fontSize: 13, fontWeight: '800', marginTop: SPACE.xxs },
  stats: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bar: { flex: 1, height: 5, borderRadius: 3, backgroundColor: UI.locked, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 3, backgroundColor: COLORS.jade },
  count: { fontSize: 13, fontWeight: '700', color: UI.muted },
  cleared: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm, marginTop: 14, paddingHorizontal: SPACE.xs },
  clearedText: { fontSize: 15, fontWeight: '700' },
  footer: { flexDirection: 'row', gap: SPACE.md, paddingHorizontal: SPACE.xl, paddingTop: SPACE.md, paddingBottom: SPACE.lg, borderTopWidth: 2, borderTopColor: UI.line },
});
