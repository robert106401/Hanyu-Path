import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../../components/Text';
import type { Locale } from '../../content/types';
import { srsKey } from '../../state/srs';
import { COLORS, UI, SPACE, RADIUS } from '../../theme';
import { pt } from '../placement/copy';
import { unitTag, type SkippedCheck } from './wordShelves';

/**
 * SkippedReport closes a review that checked skipped words: how many the learner knew (now learned), how many go to the
 * daily review, and for each skipped unit how many were checked and how many are left, so the Words page's change is
 * easy to find.
 */
export function SkippedReport(props: { checks: readonly SkippedCheck[]; missed: readonly string[]; locale: Locale; delay: number }) {
  const { locale } = props;
  const words = props.checks.flatMap((c) => c.checking);
  const practise = words.filter((w) => props.missed.includes(srsKey(w))).length;
  const knew = words.length - practise;
  return (
    <Animated.View entering={FadeInDown.delay(props.delay)} style={styles.card}>
      <Text style={styles.title}>{pt(locale, 'checkedTitle')}</Text>
      <View style={styles.line}>
        <Tick />
        <Text style={styles.lineText}>{pt(locale, 'checkedKnew', { n: knew })}</Text>
      </View>
      {practise > 0 && (
        <View style={styles.line}>
          <Loop />
          <Text style={styles.lineText}>{pt(locale, 'checkedPractise', { n: practise })}</Text>
        </View>
      )}
      <View style={styles.units}>
        {props.checks.map((c) => (
          <View key={unitTag(c)} style={styles.unit}>
            <Text style={styles.unitName} numberOfLines={1}>
              <Text style={styles.unitTag}>{unitTag(c)}</Text> {c.title[locale]}
            </Text>
            <Text style={[styles.unitCount, c.left === 0 && styles.unitDone]}>
              {pt(locale, c.left === 0 ? 'checkedUnitDone' : 'checkedUnit', { n: c.checking.length, left: c.left })}
            </Text>
          </View>
        ))}
      </View>
    </Animated.View>
  );
}

function Tick() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24">
      <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={COLORS.jadeEdge} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function Loop() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24">
      <Path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4.5h-4.5" stroke={COLORS.skyEdge} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  card: { alignSelf: 'stretch', gap: SPACE.sm, padding: 14, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface },
  title: { fontSize: 15, fontWeight: '900' },
  line: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm },
  lineText: { flex: 1, fontSize: 13, fontWeight: '700' },
  units: { gap: 6, marginTop: SPACE.xs, paddingTop: 10, borderTopWidth: 1, borderTopColor: UI.line },
  unit: { gap: 1 },
  unitName: { fontSize: 13, fontWeight: '700' },
  unitTag: { fontSize: 13, fontWeight: '900', color: UI.primaryInk },
  unitCount: { fontSize: 13, fontWeight: '700', color: UI.muted },
  unitDone: { color: UI.goodInk },
});
