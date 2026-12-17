import { StyleSheet, View } from 'react-native';
import { CountUp } from '../components/CountUp';
import { Text } from '../components/Text';
import type { Locale } from '../content/types';
import { FONT, UI, SPACE, RADIUS } from '../theme';
import { et } from './strings';

/** ScorePart is one card of a score report: a part's Chinese name, its score and a line under it. */
export type ScorePart = { name: string; value: number; sub: string };

/**
 * ScoreSummary opens every mock-exam score report (HSK and CSCA alike, design-system.md):
 * the "Score report" heading, the paper's name, one card per part counting up to its score,
 * a filled card for the total, and a note on how far the score can be trusted.
 */
export function ScoreSummary(props: { paperTitle: string; parts: readonly ScorePart[]; total: ScorePart; note: string; locale: Locale }) {
  const { parts } = props;
  return (
    <View style={styles.top}>
      <Text style={styles.title}>{et(props.locale, 'report')}</Text>
      <Text style={styles.subtitle}>{props.paperTitle}</Text>
      <View style={styles.row}>
        {parts.map((p, i) => (
          <View key={p.name} style={styles.card}>
            <Text style={styles.name}>{p.name}</Text>
            <CountUp to={p.value} delay={i * 120} style={styles.value} />
            <Text style={styles.sub}>{p.sub}</Text>
          </View>
        ))}
        <View style={[styles.card, styles.totalCard]}>
          <Text style={[styles.name, styles.onPrimary]}>{props.total.name}</Text>
          <CountUp to={props.total.value} delay={parts.length * 120} style={[styles.value, styles.onPrimary]} />
          <Text style={[styles.sub, styles.onPrimary]}>{props.total.sub}</Text>
        </View>
      </View>
      <Text style={styles.note}>{props.note}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  top: { gap: SPACE.lg },
  title: { fontSize: 22, fontWeight: '900', fontFamily: FONT.hanzi },
  subtitle: { fontSize: 15, color: UI.muted, fontFamily: FONT.hanzi, marginTop: -10 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACE.sm },
  card: { flexGrow: 1, minWidth: 90, alignItems: 'center', backgroundColor: UI.surface, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: UI.line, padding: 10 },
  totalCard: { backgroundColor: UI.primary, borderColor: UI.primaryEdge },
  name: { fontWeight: '900', fontFamily: FONT.hanzi },
  value: { fontSize: 30, fontWeight: '900' },
  sub: { fontSize: 13, color: UI.muted },
  onPrimary: { color: '#fff' },
  note: { fontSize: 14, color: UI.muted, lineHeight: 20 },
});
