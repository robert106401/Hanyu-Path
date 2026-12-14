import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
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
import { MIN_SHOWN, useExamStats } from '../exam/stats';
import { et, PART_LABELS, sectionName } from '../exam/strings';
import type { ExamPaper } from '../exam/types';
import { unitPassed, type CourseProgress } from '../state/course';
import type { ExamAttempt, Progress } from '../state/progress';
import { COLORS, UI, FONT, ThemeStyle } from '../theme';

/** LEVELS lists the HSK levels the course covers; each gets a shelf, with or without papers yet. */
const LEVELS: readonly HskLevel[] = [...new Set(COURSE.map((u) => u.level))];

/** CSCA_SHELF names the CSCA shelf, which sits after the HSK levels. */
export const CSCA_SHELF = 'csca' as const;

/** ExamShelf is one tab of the exams screen: an HSK level, or CSCA. */
export type ExamShelf = HskLevel | typeof CSCA_SHELF;

/** RECENT is how many past attempts each paper row lists. */
const RECENT = 3;

type Props = {
  locale: Locale;
  exams: Progress['exams'];
  /** course is the learner's place in the course, for each level's units-done line. */
  course: CourseProgress;
  /** shelf is the tab to open on: the level of the paper just left, or else the learner's current level. */
  shelf: ExamShelf;
  onStart: (paper: ExamPaper) => void;
};

/**
 * ExamsScreen is the mock-exam section, kept apart from the course path. A tab row picks
 * one HSK level (or CSCA) at a time, so the learner sees that level's format and its
 * papers on one screen instead of scrolling through every level.
 */
export function ExamsScreen(props: Props) {
  const [shelf, setShelf] = useState<ExamShelf>(props.shelf);
  return (
    <View style={styles.screen}>
      <ScreenHeader title={et(props.locale, 'mockExams')} subtitle={et(props.locale, 'mockExamsHint')} />
      <ShelfTabs selected={shelf} exams={props.exams} locale={props.locale} onSelect={setShelf} />
      <ScrollView contentContainerStyle={styles.body}>
        {shelf === CSCA_SHELF ? (
          <CscaExams locale={props.locale} />
        ) : (
          <LevelExams key={shelf} level={shelf} locale={props.locale} course={props.course} exams={props.exams} onStart={props.onStart} />
        )}
      </ScrollView>
    </View>
  );
}

/** takenCount counts a level's papers the learner has handed in at least once. */
const takenCount = (level: HskLevel, exams: Progress['exams']): number => papersOf(level).filter((p) => (exams[p.id] ?? []).length > 0).length;

/** ShelfTabs is the HSK 1–6 · CSCA switch; each level tab counts the papers taken out of those offered. */
function ShelfTabs(props: { selected: ExamShelf; exams: Progress['exams']; locale: Locale; onSelect: (shelf: ExamShelf) => void }) {
  // The refined look outlines the chosen tab instead of filling it, as the home level tabs do.
  const solid = useThemeStyle() !== ThemeStyle.Refined;
  const shelves: readonly ExamShelf[] = [...LEVELS, CSCA_SHELF];
  return (
    <View style={styles.tabs} accessibilityRole="tablist">
      {shelves.map((s) => {
        const on = s === props.selected;
        const colors = s === CSCA_SHELF ? { bg: CSCA.color, edge: CSCA.edge, soft: CSCA.soft } : themeOf(s);
        const filled = on && solid;
        const label = s === CSCA_SHELF ? 'CSCA' : `HSK ${s}`;
        const total = s === CSCA_SHELF ? 0 : papersOf(s).length;
        const count = s === CSCA_SHELF || total === 0 ? et(props.locale, 'soon') : `${takenCount(s, props.exams)}/${total}`;
        return (
          <Pressable
            key={s}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={label}
            onPress={() => props.onSelect(s)}
            style={[
              styles.tab,
              {
                borderColor: on ? colors.edge : UI.line,
                backgroundColor: filled ? colors.bg : UI.surface,
              },
              !solid && styles.tabFlat,
              on && !solid && { backgroundColor: colors.soft },
            ]}
          >
            <Text numberOfLines={1} style={[styles.tabText, { color: filled ? '#fff' : colors.edge }]}>
              {label}
            </Text>
            <Text numberOfLines={1} style={[styles.tabCount, { color: filled ? '#fff' : UI.muted }]}>
              {count}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** LevelExams is one level's shelf: how far the learner is in that level's course, then a card per paper. */
function LevelExams(props: { level: HskLevel; locale: Locale; course: CourseProgress; exams: Progress['exams']; onStart: (paper: ExamPaper) => void }) {
  if (!hasExams(props.level)) return <Text style={styles.soonLine}>{et(props.locale, 'comingSoon')}</Text>;
  const units = COURSE.filter((u) => u.level === props.level);
  const passed = units.filter((u) => unitPassed(props.course, u)).length;
  const papers = papersOf(props.level);
  // The first paper never handed in is the one to try next.
  const next = papers.find((p) => (props.exams[p.id] ?? []).length === 0);
  return (
    <View style={styles.shelf}>
      <Text style={styles.levelLine}>
        {et(props.locale, 'courseUnits', { done: passed, total: units.length })}
      </Text>
      {papers.map((paper) => (
        <PaperCard
          key={paper.id}
          paper={paper}
          locale={props.locale}
          attempts={props.exams[paper.id] ?? []}
          next={paper.id === next?.id}
          onStart={props.onStart}
        />
      ))}
    </View>
  );
}

/** CSCA_SUBJECTS lists the four CSCA subjects; practice papers for them come later. */
const CSCA_SUBJECTS: readonly { glyph: string; name: Gloss }[] = [
  { glyph: '中', name: { en: 'Chinese', id: 'Mandarin' } },
  { glyph: '数', name: { en: 'Maths', id: 'Matematika' } },
  { glyph: '物', name: { en: 'Physics', id: 'Fisika' } },
  { glyph: '化', name: { en: 'Chemistry', id: 'Kimia' } },
];

/** CscaExams is the CSCA shelf until its papers exist: one quiet coming-soon card naming the four subjects. */
function CscaExams(props: { locale: Locale }) {
  return (
    <View style={[styles.csca, { backgroundColor: CSCA.soft, borderColor: CSCA.color }]}>
      <Text style={[styles.cscaTitle, { color: CSCA.edge }]}>{et(props.locale, 'cscaSoon')}</Text>
      <Text style={styles.meta}>{et(props.locale, 'cscaHint')}</Text>
      <View style={styles.cscaRow}>
        {CSCA_SUBJECTS.map((p) => (
          <View key={p.glyph} style={styles.cscaSubject}>
            <Text style={[styles.cscaGlyph, { color: CSCA.edge }]}>{p.glyph}</Text>
            <Text numberOfLines={1} style={styles.cscaName}>
              {p.name[props.locale]}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

/**
 * PaperCard is one paper: its name and Start, a bar of its sections sized by question count
 * (with the best attempt's score in each once there is one), and the learner's record.
 */
function PaperCard(props: { paper: ExamPaper; locale: Locale; attempts: readonly ExamAttempt[]; next: boolean; onStart: (paper: ExamPaper) => void }) {
  const { paper, locale, attempts } = props;
  const spec = EXAM_SPECS[paper.level];
  const theme = themeOf(paper.level);
  const refined = useThemeStyle() === ThemeStyle.Refined;
  const best = attempts.reduce<ExamAttempt | null>((b, a) => (!b || a.total > b.total ? a : b), null);
  const crowd = useExamStats()[paper.id];
  return (
    <View style={[styles.paper, props.next && { borderColor: theme.bg }]}>
      <View style={styles.row}>
        <View style={styles.flex}>
          <View style={styles.nameRow}>
            <Text style={styles.paperName}>
              {et(locale, 'set')} {paper.set}
            </Text>
            {props.next && (
              <View style={[styles.tag, { backgroundColor: levelTint(paper.level) }]}>
                <Text style={[styles.tagText, { color: theme.edge }]}>{et(locale, 'upNext')}</Text>
              </View>
            )}
          </View>
          <Text style={styles.meta}>
            {et(locale, 'paperSize', {
              q: spec.questions,
              m: spec.totalMinutes,
            })}
          </Text>
          {crowd && crowd.n >= MIN_SHOWN && (
            <Text style={styles.crowd}>
              {et(locale, 'practised', {
                n: crowd.n.toLocaleString(locale === Locale.Id ? 'id-ID' : 'en-US'),
                avg: crowd.avg,
              })}
            </Text>
          )}
        </View>
        <Press3D
          label={`${et(locale, 'startPaper')} ${et(locale, 'set')} ${paper.set}`}
          onPress={() => props.onStart(paper)}
          bg={refined ? UI.primary : theme.bg}
          edge={refined ? UI.primaryEdge : theme.edge}
          radius={refined ? undefined : 14}
        >
          <Text style={styles.start}>{best ? et(locale, 'retake') : et(locale, 'startPaper')}</Text>
        </Press3D>
      </View>
      <View style={styles.sections}>
        {spec.sections.map((s) => {
          const name = sectionName(s.kind, paper.level);
          const count = s.parts.reduce((n, p) => n + p.count, 0);
          return (
            <View key={s.kind} style={styles.section}>
              <Text numberOfLines={1} style={styles.sectionName}>
                {name.zh} <Text style={styles.sectionGloss}>{name.gloss[locale]}</Text>
              </Text>
              <Text numberOfLines={1} style={styles.sectionMeta}>
                {et(locale, 'sectionSize', { q: count, m: s.minutes })}
              </Text>
            </View>
          );
        })}
      </View>
      <QuestionTypes paper={paper} locale={locale} />
      {best && <BestRecord paper={paper} best={best} attempts={attempts} locale={locale} />}
    </View>
  );
}

/** QuestionTypes folds out the paper's parts: each section's question types and how many of each. */
function QuestionTypes(props: { paper: ExamPaper; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const { paper, locale } = props;
  return (
    <View style={styles.types}>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => setOpen(!open)} style={styles.typesToggle}>
        <Text style={styles.typesToggleText}>{et(locale, 'questionTypes')}</Text>
        <Text style={styles.typesToggleText}>{open ? '▴' : '▾'}</Text>
      </Pressable>
      {open &&
        EXAM_SPECS[paper.level].sections.map((s) => (
          <View key={s.kind} style={styles.typeSection}>
            <Text style={styles.sectionName}>{sectionName(s.kind, paper.level).zh}</Text>
            {s.parts.map((p, i) => (
              <View key={p.kind + i} style={styles.typeRow}>
                <Text style={styles.typeNum}>{i + 1}</Text>
                <Text style={[styles.typeName, styles.flex]}>{PART_LABELS[p.kind][locale]}</Text>
                <Text style={styles.typeNum}>{et(locale, 'partCount', { n: p.count })}</Text>
              </View>
            ))}
          </View>
        ))}
    </View>
  );
}

/** BestRecord closes a taken paper's card below a dashed rule: the best total, each section's best score as a bar, and recent totals. */
function BestRecord(props: { paper: ExamPaper; best: ExamAttempt; attempts: readonly ExamAttempt[]; locale: Locale }) {
  const { paper, best, locale } = props;
  const theme = themeOf(paper.level);
  return (
    <View style={styles.record}>
      <View style={styles.recordHead}>
        <View style={styles.best}>
          <Trophy />
          <Text style={styles.bestText}>
            {et(locale, 'best')} {best.total}/{best.max}
          </Text>
        </View>
        <Text style={styles.meta}>
          {et(locale, 'attemptsLast', {
            n: props.attempts.length,
            date: shortDate(props.attempts[props.attempts.length - 1].at, locale),
          })}
        </Text>
      </View>
      {props.attempts.length > 1 && (
        <View style={styles.recent}>
          {props.attempts
            .slice(-RECENT)
            .reverse()
            .map((a) => (
              <View key={a.at} style={styles.chip}>
                <Text style={styles.chipScore}>{a.total}</Text>
                <Text style={styles.chipDate}>{shortDate(a.at, locale)}</Text>
              </View>
            ))}
        </View>
      )}
      <View style={[styles.sections, styles.scores]}>
        {EXAM_SPECS[paper.level].sections.map((s, i) => (
          <View key={s.kind} style={styles.section}>
            <View style={styles.scoreLine}>
              <Text style={styles.sectionName}>{sectionName(s.kind, paper.level).zh}</Text>
              <Text style={styles.scoreText}>{best.points[i]}</Text>
            </View>
            <View style={[styles.sectionTrack, { backgroundColor: levelTint(paper.level) }]}>
              <View
                style={[
                  styles.sectionFill,
                  {
                    width: `${best.points[i] ?? 0}%`,
                    backgroundColor: theme.bg,
                  },
                ]}
              />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

/** shortDate formats an attempt time as day and month in the learner's language. */
const shortDate = (iso: string, locale: Locale): string =>
  new Date(iso).toLocaleDateString(locale === Locale.Id ? 'id-ID' : 'en-GB', {
    day: 'numeric',
    month: 'short',
  });

function Trophy() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24">
      <Path d="M7 4h10v4a5 5 0 0 1-10 0z M5 5H3v2a3 3 0 0 0 4 3 M19 5h2v2a3 3 0 0 1-4 3 M10 14h4v3h-4z M8 20h8v-3H8z" fill={COLORS.goldEdge} />
    </Svg>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  tabs: {
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 1,
    paddingVertical: 6,
    paddingHorizontal: 1,
    borderRadius: 12,
    borderWidth: 2,
    borderBottomWidth: 4,
  },
  tabFlat: { borderWidth: 1.5, borderBottomWidth: 1.5 },
  tabText: { fontSize: 12.5, fontWeight: '900', letterSpacing: -0.3 },
  tabCount: { fontSize: 10, fontWeight: '800' },
  body: { padding: 16, paddingTop: 2, paddingBottom: 40 },
  shelf: { gap: 10 },
  levelLine: {
    fontSize: 13,
    color: UI.muted,
    fontWeight: '700',
    paddingHorizontal: 2,
  },
  sections: { flexDirection: 'row', gap: 8 },
  section: { flex: 1, gap: 3, minWidth: 0 },
  sectionTrack: { height: 6, borderRadius: 3, overflow: 'hidden' },
  sectionFill: { height: '100%', borderRadius: 3 },
  sectionName: {
    fontSize: 13,
    fontWeight: '900',
    color: UI.ink,
    fontFamily: FONT.hanzi,
  },
  sectionGloss: {
    fontSize: 11,
    fontWeight: '700',
    color: UI.muted,
    fontFamily: FONT.ui,
  },
  sectionMeta: { fontSize: 11.5, color: UI.muted, fontWeight: '700' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  tag: { borderRadius: 8, paddingHorizontal: 7, paddingVertical: 2 },
  tagText: { fontSize: 11, fontWeight: '900' },
  soonLine: {
    fontSize: 14,
    fontWeight: '700',
    color: UI.muted,
    paddingVertical: 4,
  },
  paper: {
    backgroundColor: UI.surface,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: UI.line,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  flex: { flex: 1 },
  paperName: { fontSize: 17, fontWeight: '900', color: UI.ink },
  meta: { fontSize: 13, color: UI.muted, fontWeight: '700' },
  start: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 15,
    paddingHorizontal: 18,
    paddingVertical: 9,
  },
  best: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  bestText: { fontSize: 14, fontWeight: '900', color: UI.goldInk },
  recent: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  crowd: { fontSize: 12.5, color: UI.goldInk, fontWeight: '800' },
  types: { gap: 6 },
  typesToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 2,
  },
  typesToggleText: { fontSize: 13, fontWeight: '800', color: UI.muted },
  typeSection: { gap: 3 },
  typeRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  typeNum: { fontSize: 12, fontWeight: '800', color: UI.muted, minWidth: 12 },
  typeName: { fontSize: 13, fontWeight: '700', color: UI.ink },
  scores: { gap: 18 },
  record: {
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: UI.line,
    paddingTop: 10,
    gap: 10,
  },
  recordHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  scoreLine: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  scoreText: { fontSize: 13, fontWeight: '900', color: UI.ink },
  chip: {
    backgroundColor: UI.goldSoft,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignItems: 'center',
  },
  chipScore: {
    fontSize: 14,
    fontWeight: '900',
    color: UI.ink,
    fontFamily: FONT.ui,
  },
  chipDate: { fontSize: 11, color: UI.muted, fontWeight: '700' },
  csca: { borderRadius: 16, borderWidth: 1.5, padding: 16, gap: 6, alignItems: 'center' },
  cscaTitle: { fontSize: 17, fontWeight: '900' },
  cscaRow: { flexDirection: 'row', gap: 8, marginTop: 6, alignSelf: 'stretch' },
  cscaSubject: { flex: 1, alignItems: 'center', gap: 2, backgroundColor: UI.surface, borderRadius: 12, paddingVertical: 8 },
  cscaName: { fontSize: 11.5, fontWeight: '800', color: UI.muted },
  cscaGlyph: {
    fontSize: 24,
    fontWeight: '900',
    fontFamily: FONT.hanzi,
    width: 32,
    textAlign: 'center',
  },
});
