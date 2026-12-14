import { ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { levelTint, themeOf } from '../components/levelTheme';
import { Text } from '../components/Text';
import { Press3D, ScreenHeader } from '../components/ui';
import { useThemeStyle } from '../appearance/store';
import { COURSE } from '../content/course';
import { CSCA } from '../content/lines';
import { Locale, type Gloss, type HskLevel } from '../content/types';
import { hasExams, papersOf } from '../exam/papers';
import { EXAM_SPECS } from '../exam/spec';
import { et } from '../exam/strings';
import type { ExamPaper } from '../exam/types';
import type { ExamAttempt, Progress } from '../state/progress';
import { COLORS, UI, FONT, ThemeStyle } from '../theme';

/** LEVELS lists the HSK levels the course covers; each gets a section, with or without papers yet. */
const LEVELS: readonly HskLevel[] = [...new Set(COURSE.map((u) => u.level))];

/** RECENT is how many past attempts each paper card lists. */
const RECENT = 3;

type Props = { locale: Locale; exams: Progress['exams']; onStart: (paper: ExamPaper) => void };

/**
 * ExamsScreen is the mock-exam section, kept apart from the course path: every
 * HSK level's papers with the best score and recent attempts of each.
 */
export function ExamsScreen(props: Props) {
  return (
    <View style={styles.screen}>
      <ScreenHeader title={et(props.locale, 'mockExams')} subtitle={et(props.locale, 'mockExamsHint')} />
      <ScrollView contentContainerStyle={styles.body}>
        {LEVELS.map((level) => (
          <LevelExams key={level} level={level} locale={props.locale} exams={props.exams} onStart={props.onStart} />
        ))}
        <CscaExams locale={props.locale} />
      </ScrollView>
    </View>
  );
}

/** LevelExams is one level's block: its papers, or a coming-soon line for levels without papers yet. */
function LevelExams(props: { level: HskLevel } & Props) {
  const theme = themeOf(props.level);
  // The refined look drops the tinted, outlined block: the level name heads a plain list of papers.
  const refined = useThemeStyle() === ThemeStyle.Refined;
  return (
    <View style={[styles.level, refined ? styles.levelPlain : { backgroundColor: levelTint(props.level), borderColor: theme.bg }]}>
      <Text style={[styles.levelName, { color: theme.edge }]}>HSK {props.level}</Text>
      {hasExams(props.level) ? (
        papersOf(props.level).map((paper) => (
          <PaperCard key={paper.id} paper={paper} locale={props.locale} attempts={props.exams[paper.id] ?? []} onStart={props.onStart} />
        ))
      ) : (
        <Text style={styles.soon}>{et(props.locale, 'comingSoon')}</Text>
      )}
    </View>
  );
}

/** CSCA_PAPERS lists the CSCA subjects and their published format; practice papers come later. */
const CSCA_PAPERS: readonly { glyph: string; name: Gloss; format: Gloss }[] = [
  {
    glyph: '中',
    name: { en: 'Subject Chinese', id: 'Bahasa Mandarin akademik' },
    format: { en: '80 questions · 90 minutes · Chinese only', id: '80 soal · 90 menit · hanya bahasa Mandarin' },
  },
  ...[
    { glyph: '数', name: { en: 'Maths', id: 'Matematika' } },
    { glyph: '物', name: { en: 'Physics', id: 'Fisika' } },
    { glyph: '化', name: { en: 'Chemistry', id: 'Kimia' } },
  ].map((p) => ({ ...p, format: { en: '48 questions · 60 minutes · Chinese or English', id: '48 soal · 60 menit · Mandarin atau Inggris' } })),
];

/** CscaExams is the CSCA block below the HSK levels: each subject's format, with practice papers coming soon. */
function CscaExams(props: { locale: Locale }) {
  const refined = useThemeStyle() === ThemeStyle.Refined;
  return (
    <View style={[styles.level, refined ? styles.levelPlain : { backgroundColor: CSCA.soft, borderColor: CSCA.color }]}>
      <Text style={[styles.levelName, { color: CSCA.edge }]}>CSCA</Text>
      {CSCA_PAPERS.map((p) => (
        <View key={p.glyph} style={[styles.paper, refined && styles.paperQuiet]}>
          <View style={styles.paperHead}>
            <Text style={[styles.cscaGlyph, { color: CSCA.edge }]}>{p.glyph}</Text>
            <View style={styles.flex}>
              <Text style={styles.paperName}>{p.name[props.locale]}</Text>
              <Text style={styles.meta}>{p.format[props.locale]}</Text>
              <Text style={styles.soon}>{et(props.locale, 'comingSoon')}</Text>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}

/** PaperCard shows one paper's size, best score and latest attempts, with its start button. */
function PaperCard(props: { paper: ExamPaper; locale: Locale; attempts: readonly ExamAttempt[]; onStart: (paper: ExamPaper) => void }) {
  const { paper, locale, attempts } = props;
  const spec = EXAM_SPECS[paper.level];
  const theme = themeOf(paper.level);
  const refined = useThemeStyle() === ThemeStyle.Refined;
  const best = attempts.reduce<ExamAttempt | null>((b, a) => (!b || a.total > b.total ? a : b), null);
  return (
    <View style={[styles.paper, refined && styles.paperQuiet]}>
      <View style={styles.paperHead}>
        <View style={styles.flex}>
          <Text style={styles.paperName}>
            {et(locale, 'set')} {paper.set}
          </Text>
          <Text style={styles.meta}>
            {spec.questions} {et(locale, 'questions')} · ≈{spec.totalMinutes} {et(locale, 'minutes')}
          </Text>
        </View>
        <Press3D label={`${et(locale, 'startPaper')} ${et(locale, 'set')} ${paper.set}`} onPress={() => props.onStart(paper)} bg={refined ? UI.primary : theme.bg} edge={refined ? UI.primaryEdge : theme.edge} radius={refined ? undefined : 14}>
          <Text style={styles.start}>{et(locale, 'startPaper')}</Text>
        </Press3D>
      </View>
      {best ? (
        <View style={styles.history}>
          <View style={styles.best}>
            <Trophy />
            <Text style={styles.bestText}>
              {et(locale, 'best')} {best.total}/{best.max}
            </Text>
            <Text style={styles.meta}>
              · {attempts.length} {et(locale, 'attempts')}
            </Text>
          </View>
          <View style={styles.recent}>
            {attempts
              .slice(-RECENT)
              .reverse()
              .map((a) => (
                <View key={a.at} style={styles.chip}>
                  <Text style={styles.chipScore}>{a.total}</Text>
                  <Text style={styles.chipDate}>{shortDate(a.at, locale)}</Text>
                </View>
              ))}
          </View>
        </View>
      ) : (
        <Text style={styles.meta}>{et(locale, 'notTaken')}</Text>
      )}
    </View>
  );
}

/** shortDate formats an attempt time as day and month in the learner's language. */
const shortDate = (iso: string, locale: Locale): string =>
  new Date(iso).toLocaleDateString(locale === Locale.Id ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short' });

function Trophy() {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24">
      <Path d="M7 4h10v4a5 5 0 0 1-10 0z M5 5H3v2a3 3 0 0 0 4 3 M19 5h2v2a3 3 0 0 1-4 3 M10 14h4v3h-4z M8 20h8v-3H8z" fill={COLORS.goldEdge} />
    </Svg>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  body: { padding: 16, paddingTop: 4, gap: 14, paddingBottom: 40 },
  level: { borderRadius: 20, borderWidth: 2, padding: 14, gap: 10 },
  levelPlain: { borderWidth: 0, paddingHorizontal: 0, paddingVertical: 4 },
  levelName: { fontSize: 22, fontWeight: '900' },
  soon: { fontSize: 14, fontWeight: '700', color: UI.muted },
  paper: { backgroundColor: UI.surface, borderRadius: 16, borderWidth: 2, borderColor: UI.line, padding: 12, gap: 8 },
  paperQuiet: { borderWidth: 1.5, padding: 14 },
  paperHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  flex: { flex: 1 },
  paperName: { fontSize: 18, fontWeight: '900', color: UI.ink },
  meta: { fontSize: 13, color: UI.muted, fontWeight: '700' },
  start: { color: '#fff', fontWeight: '900', fontSize: 15, paddingHorizontal: 18, paddingVertical: 10 },
  history: { gap: 6 },
  best: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  bestText: { fontSize: 15, fontWeight: '900', color: UI.goldInk },
  recent: { flexDirection: 'row', gap: 8 },
  chip: { backgroundColor: UI.goldSoft, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4, alignItems: 'center' },
  chipScore: { fontSize: 15, fontWeight: '900', color: UI.ink, fontFamily: FONT.ui },
  chipDate: { fontSize: 11, color: UI.muted, fontWeight: '700' },
  cscaGlyph: { fontSize: 24, fontWeight: '900', fontFamily: FONT.hanzi, width: 32, textAlign: 'center' },
});
