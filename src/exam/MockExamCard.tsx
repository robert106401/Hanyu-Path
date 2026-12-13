import { StyleSheet, View } from 'react-native';
import { Text } from '../components/Text';
import { Press3D } from '../components/ui';
import type { Locale } from '../content/types';
import { COLORS, FONT } from '../theme';
import { papersOf } from './papers';
import { EXAM_SPECS } from './spec';
import { et } from './strings';
import type { ExamLevel, ExamPaper } from './types';

/** MockExamCard closes a level on the path with that level's mock papers; they are always open. */
export function MockExamCard(props: { level: ExamLevel; locale: Locale; onOpen: (paper: ExamPaper) => void }) {
  const spec = EXAM_SPECS[props.level];
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        HSK {props.level} · {et(props.locale, 'mockExams')}
      </Text>
      <Text style={styles.hint}>{et(props.locale, 'mockExamsHint')}</Text>
      <View style={styles.row}>
        {papersOf(props.level).map((paper) => (
          <Press3D key={paper.id} label={`${et(props.locale, 'set')} ${paper.set}`} onPress={() => props.onOpen(paper)} bg={COLORS.card} edge={COLORS.lineEdge} style={styles.slot}>
            <View style={styles.paper}>
              <Text style={styles.paperName}>
                {et(props.locale, 'set')} {paper.set}
              </Text>
              <Text style={styles.paperMeta}>
                {spec.questions} {et(props.locale, 'questions')} · ≈{spec.totalMinutes} {et(props.locale, 'minutes')}
              </Text>
            </View>
          </Press3D>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.goldSoft, borderRadius: 20, borderWidth: 2, borderColor: COLORS.gold, padding: 16, gap: 8, marginBottom: 24 },
  title: { fontSize: 18, fontWeight: '900', fontFamily: FONT.hanzi },
  hint: { fontSize: 13, color: COLORS.muted, lineHeight: 18 },
  row: { flexDirection: 'row', gap: 10, marginTop: 4 },
  slot: { flex: 1 },
  paper: { paddingVertical: 12, paddingHorizontal: 10, alignItems: 'center' },
  paperName: { fontSize: 17, fontWeight: '900' },
  paperMeta: { fontSize: 12, color: COLORS.muted },
});
