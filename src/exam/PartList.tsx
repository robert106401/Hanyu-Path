import { StyleSheet, View } from 'react-native';
import { Text } from '../components/Text';
import type { Locale } from '../content/types';
import { UI, FONT, RADIUS, SPACE } from '../theme';
import { EXAM_SPECS } from './spec';
import { et, PART_LABELS, PART_NUMERALS, sectionName } from './strings';
import type { ExamLevel } from './types';

/**
 * PartList shows what a level's paper asks, part by part: each section's question types
 * and how many questions each has. It sits on the exam's start page, where the learner
 * reads it once before beginning, rather than on every paper card.
 */
export function PartList(props: { level: ExamLevel; locale: Locale }) {
  return (
    <View style={styles.list}>
      <Text style={styles.heading}>{et(props.locale, 'questionTypes')}</Text>
      {EXAM_SPECS[props.level].sections.map((s) => (
        <View key={s.kind} style={styles.section}>
          <Text style={styles.sectionName}>
            {sectionName(s.kind, props.level).zh} <Text style={styles.gloss}>{sectionName(s.kind, props.level).gloss[props.locale]}</Text>
          </Text>
          {s.parts.map((p, i) => (
            <View key={`${p.kind}-${i}`} style={styles.row}>
              <Text style={styles.num}>第{PART_NUMERALS[i]}部分</Text>
              <Text style={styles.name}>{PART_LABELS[p.kind][props.locale]}</Text>
              <Text style={styles.count}>{et(props.locale, 'partCount', { n: p.count })}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { alignSelf: 'stretch', backgroundColor: UI.surface, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: UI.line, paddingHorizontal: 18, paddingVertical: SPACE.lg, gap: 18 },
  heading: { fontSize: 13, fontWeight: '600', color: UI.muted, letterSpacing: 0.3 },
  section: { gap: SPACE.sm },
  sectionName: { fontSize: 15, fontWeight: '600', color: UI.ink, fontFamily: FONT.hanzi },
  gloss: { fontSize: 12, fontWeight: '400', color: UI.muted, fontFamily: FONT.ui },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: SPACE.xxs },
  num: { fontSize: 12, fontWeight: '400', color: UI.muted, fontFamily: FONT.hanzi, width: 56 },
  name: { flex: 1, fontSize: 14, fontWeight: '400', color: UI.ink },
  count: { fontSize: 13, fontWeight: '400', color: UI.muted, fontVariant: ['tabular-nums'] },
});
