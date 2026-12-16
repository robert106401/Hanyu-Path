import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { levelTint, themeOf } from '../components/levelTheme';
import { Text } from '../components/Text';
import { Button, ButtonTone, Press3D, ScreenHeader } from '../components/ui';
import { useThemeStyle } from '../appearance/store';
import { COURSE } from '../content/course';
import { CSCA } from '../content/lines';
import { Locale, type HskLevel } from '../content/types';
import { CSCA_PAPERS, CSCA_SUBJECTS, cscaPapersOf } from '../exam/csca/papers';
import { ct } from '../exam/csca/strings';
import { CscaSource, CscaSubject, type CscaPaper } from '../exam/csca/types';
import { hasExams, papersOf } from '../exam/papers';
import { EXAM_SPECS } from '../exam/spec';
import { MIN_SHOWN, useExamStats } from '../exam/stats';
import { et, sectionName } from '../exam/strings';
import type { ExamPaper } from '../exam/types';
import { unitPassed, type CourseProgress } from '../state/course';
import type { ExamAttempt, Progress } from '../state/progress';
import { COLORS, UI, FONT, ThemeStyle } from '../theme';
import { SourceTag } from './CscaExamScreen';

/** LEVELS lists the HSK levels the course covers; each gets a shelf, with or without papers yet. */
const LEVELS: readonly HskLevel[] = [...new Set(COURSE.map((u) => u.level))];

/** CSCA_SHELF names the CSCA shelf, which sits after the HSK levels. */
export const CSCA_SHELF = 'csca' as const;

/** ExamShelf is one tab of the exams screen: an HSK level, or CSCA. */
export type ExamShelf = HskLevel | typeof CSCA_SHELF;

type Props = {
  locale: Locale;
  exams: Progress['exams'];
  /** course is the learner's place in the course, for each level's units-done line. */
  course: CourseProgress;
  /** shelf is the tab to open on: the level of the paper just left, or else the learner's current level. */
  shelf: ExamShelf;
  onStart: (paper: ExamPaper) => void;
  onStartCsca: (paper: CscaPaper) => void;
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
      <ScreenHeader title={et(props.locale, 'mockExams')} subtitle={shelf === CSCA_SHELF ? ct(props.locale, 'shelfHint') : et(props.locale, 'mockExamsHint')} />
      <ShelfTabs selected={shelf} exams={props.exams} locale={props.locale} onSelect={setShelf} />
      <ScrollView contentContainerStyle={styles.body}>
        {shelf === CSCA_SHELF ? (
          <CscaExams locale={props.locale} exams={props.exams} onStart={props.onStartCsca} />
        ) : (
          <LevelExams key={shelf} level={shelf} locale={props.locale} course={props.course} exams={props.exams} onStart={props.onStart} />
        )}
      </ScrollView>
    </View>
  );
}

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
        const papers = s === CSCA_SHELF ? CSCA_PAPERS : papersOf(s);
        const taken = papers.filter((p) => (props.exams[p.id] ?? []).length > 0).length;
        const count = papers.length === 0 ? et(props.locale, 'soon') : `${taken}/${papers.length}`;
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
  return (
    <View style={styles.shelf}>
      <Text style={styles.levelLine}>{et(props.locale, 'courseUnits', { done: passed, total: units.length })}</Text>
      {papers.map((paper) => (
        <PaperCard
          key={paper.id}
          paper={paper}
          locale={props.locale}
          attempts={props.exams[paper.id] ?? []}
          onStart={props.onStart}
        />
      ))}
    </View>
  );
}

/**
 * CscaExams is the CSCA shelf: the four tests in CSC's order, each with the real test's length
 * and its practice papers. A subject without papers yet says so in one quiet line.
 */
function CscaExams(props: { locale: Locale; exams: Progress['exams']; onStart: (paper: CscaPaper) => void }) {
  const { locale } = props;
  return (
    <View style={styles.shelf}>
      {Object.values(CscaSubject).map((subject) => {
        const info = CSCA_SUBJECTS[subject];
        const papers = cscaPapersOf(subject);
        return (
          <View key={subject} style={styles.cscaGroup}>
            <View style={styles.cscaHead}>
              <Text style={[styles.cscaGlyph, { color: CSCA.edge }]}>{info.glyph}</Text>
              <View style={styles.flex}>
                <Text style={styles.paperName}>
                  {info.zh} <Text style={styles.meta}>{info.name[locale]}</Text>
                </Text>
                <Text style={styles.meta}>{ct(locale, 'realSize', { q: info.questions, m: info.minutes })}</Text>
              </View>
            </View>
            {papers.length === 0 && <Text style={styles.soonLine}>{ct(locale, 'chineseSoon')}</Text>}
            {papers.map((paper) => (
              <CscaPaperCard key={paper.id} paper={paper} locale={locale} attempts={props.exams[paper.id] ?? []} onStart={props.onStart} />
            ))}
          </View>
        );
      })}
    </View>
  );
}

/** CscaPaperCard is one CSCA paper: whose questions it holds, its length, Start, and the last score once taken. */
function CscaPaperCard(props: { paper: CscaPaper; locale: Locale; attempts: readonly ExamAttempt[]; onStart: (paper: CscaPaper) => void }) {
  const { paper, locale, attempts } = props;
  const refined = useThemeStyle() === ThemeStyle.Refined;
  const last = attempts[attempts.length - 1];
  return (
    <View style={styles.paper}>
      <View style={styles.row}>
        <View style={[styles.flex, styles.cscaInfo]}>
          <SourceTag paper={paper} locale={locale} />
          <Text style={styles.meta}>
            {ct(locale, 'paperSize', { q: paper.questions.length, m: paper.minutes })}
            {last ? ` · ${ct(locale, 'lastScore', { score: last.total, max: last.max })}` : ''}
          </Text>
        </View>
        <Press3D
          label={`${et(locale, 'startPaper')} ${CSCA_SUBJECTS[paper.subject].name[locale]} · ${ct(locale, paper.source === CscaSource.OfficialSample ? 'officialSample' : 'original')}`}
          onPress={() => props.onStart(paper)}
          bg={refined ? UI.primary : CSCA.color}
          edge={refined ? UI.primaryEdge : CSCA.edge}
          radius={refined ? undefined : 14}
        >
          <Text style={styles.start}>{last ? et(locale, 'retake') : et(locale, 'startPaper')}</Text>
        </Press3D>
      </View>
    </View>
  );
}

/**
 * PaperCard is one paper: its name and Start, a bar of its sections sized by question count
 * (with the best attempt's score in each once there is one), and the learner's record.
 */
function PaperCard(props: { paper: ExamPaper; locale: Locale; attempts: readonly ExamAttempt[]; onStart: (paper: ExamPaper) => void }) {
  const { paper, locale, attempts } = props;
  const spec = EXAM_SPECS[paper.level];
  const theme = themeOf(paper.level);
  const refined = useThemeStyle() === ThemeStyle.Refined;
  const best = attempts.reduce<ExamAttempt | null>((b, a) => (!b || a.total > b.total ? a : b), null);
  const crowd = useExamStats()[paper.id];
  return (
    <View style={styles.paper}>
      <View style={styles.row}>
        <View style={styles.flex}>
          <View style={styles.nameRow}>
            <Text style={styles.paperName}>
              {et(locale, 'set')} {paper.set}
            </Text>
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
      {attempts.length > 0 && <AttemptsLine paper={paper} attempts={attempts} locale={locale} />}
    </View>
  );
}

/**
 * AttemptsLine closes a taken paper's card below a dashed rule with one row: the latest
 * score and the best. Tapping it opens every attempt with its section scores, so the card
 * itself stays light however often the paper was taken.
 */
function AttemptsLine(props: { paper: ExamPaper; attempts: readonly ExamAttempt[]; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const { attempts, locale } = props;
  const last = attempts[attempts.length - 1];
  const best = attempts.reduce((b, a) => (a.total > b.total ? a : b), last);
  return (
    <>
      <Pressable accessibilityRole="button" onPress={() => setOpen(true)} style={({ pressed }) => [styles.record, pressed && { opacity: 0.7 }]}>
        <View style={styles.flex}>
          <Text style={styles.lastText}>
            {et(locale, 'lastScore', { score: last.total, max: last.max })} <Text style={styles.meta}>· {shortDate(last.at, locale)}</Text>
          </Text>
          {attempts.length > 1 && (
            <View style={styles.best}>
              <Trophy />
              <Text style={styles.bestText}>{et(locale, 'bestOf', { score: best.total, n: attempts.length })}</Text>
            </View>
          )}
        </View>
        <Text style={styles.historyLink}>{et(locale, attempts.length > 1 ? 'history' : 'details')} ›</Text>
      </Pressable>
      {open && <HistorySheet paper={props.paper} attempts={attempts} best={best} locale={locale} onClose={() => setOpen(false)} />}
    </>
  );
}

/** HistorySheet lists every attempt at a paper, newest first, with each section's score as a bar. */
function HistorySheet(props: { paper: ExamPaper; attempts: readonly ExamAttempt[]; best: ExamAttempt; locale: Locale; onClose: () => void }) {
  const { paper, locale } = props;
  const theme = themeOf(paper.level);
  const sections = EXAM_SPECS[paper.level].sections;
  return (
    <Modal transparent visible animationType="fade" onRequestClose={props.onClose}>
      <View style={styles.overlay}>
        <Pressable accessibilityRole="button" accessibilityLabel={et(locale, 'close')} style={styles.dim} onPress={props.onClose} />
        <View style={styles.sheet}>
          <View style={styles.grab} />
          <Text style={styles.sheetTitle} accessibilityRole="header">
            HSK {paper.level} · {et(locale, 'set')} {paper.set}
          </Text>
          <ScrollView contentContainerStyle={styles.sheetList}>
            {[...props.attempts].reverse().map((a) => (
              <View key={a.at} style={styles.attempt}>
                <View style={styles.attemptHead}>
                  <Text style={styles.attemptTotal}>
                    {a.total}/{a.max}
                  </Text>
                  {a === props.best && props.attempts.length > 1 && <Trophy />}
                  <Text style={[styles.meta, styles.flex, styles.dateRight]}>{shortDate(a.at, locale)}</Text>
                </View>
                <View style={[styles.sections, styles.scores]}>
                  {sections.map((s, i) => (
                    <View key={s.kind} style={styles.section}>
                      <View style={styles.scoreLine}>
                        <Text style={styles.sectionName}>{sectionName(s.kind, paper.level).zh}</Text>
                        <Text style={styles.scoreText}>{a.points[i] ?? 0}</Text>
                      </View>
                      <View style={[styles.sectionTrack, { backgroundColor: levelTint(paper.level) }]}>
                        <View style={[styles.sectionFill, { width: `${a.points[i] ?? 0}%`, backgroundColor: theme.bg }]} />
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </ScrollView>
          <Button label={et(locale, 'close')} tone={ButtonTone.Quiet} onPress={props.onClose} />
        </View>
      </View>
    </Modal>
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
  tabText: { fontSize: 12.5, fontWeight: '700', letterSpacing: -0.3 },
  tabCount: { fontSize: 10, fontWeight: '600' },
  body: { padding: 16, paddingTop: 2, paddingBottom: 40 },
  shelf: { gap: 14 },
  levelLine: {
    fontSize: 13,
    color: UI.muted,
    fontWeight: '500',
    paddingHorizontal: 2,
  },
  sections: { flexDirection: 'row', gap: 8 },
  section: { flex: 1, gap: 3, minWidth: 0 },
  sectionTrack: { height: 6, borderRadius: 3, overflow: 'hidden' },
  sectionFill: { height: '100%', borderRadius: 3 },
  sectionName: {
    fontSize: 13,
    fontWeight: '700',
    color: UI.ink,
    fontFamily: FONT.hanzi,
  },
  sectionGloss: {
    fontSize: 11,
    fontWeight: '500',
    color: UI.muted,
    fontFamily: FONT.ui,
  },
  sectionMeta: { fontSize: 11.5, color: UI.muted, fontWeight: '500' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  soonLine: {
    fontSize: 14,
    fontWeight: '500',
    color: UI.muted,
    paddingVertical: 4,
  },
  paper: {
    backgroundColor: UI.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: UI.line,
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 14,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  flex: { flex: 1 },
  paperName: { fontSize: 17, fontWeight: '700', color: UI.ink },
  meta: { fontSize: 13, color: UI.muted, fontWeight: '500' },
  start: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
    paddingHorizontal: 18,
    paddingVertical: 9,
  },
  best: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  bestText: { fontSize: 14, fontWeight: '700', color: UI.goldInk },
  crowd: { fontSize: 12.5, color: UI.goldInk, fontWeight: '600' },
  scores: { gap: 18 },
  lastText: { fontSize: 14, fontWeight: '700', color: UI.ink },
  historyLink: { fontSize: 13.5, fontWeight: '700', color: UI.muted },
  overlay: { flex: 1, justifyContent: 'flex-end' },
  dim: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(34,33,42,0.42)' },
  sheet: {
    backgroundColor: UI.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 18,
    gap: 12,
    width: '100%',
    maxWidth: 520,
    maxHeight: '80%',
    alignSelf: 'center',
  },
  grab: { width: 40, height: 5, borderRadius: 3, backgroundColor: UI.lineEdge, alignSelf: 'center' },
  sheetTitle: { fontSize: 18, fontWeight: '700', color: UI.ink },
  sheetList: { gap: 12 },
  attempt: { backgroundColor: UI.surface, borderRadius: 14, borderWidth: 1, borderColor: UI.line, paddingHorizontal: 16, paddingVertical: 14, gap: 10 },
  attemptHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dateRight: { textAlign: 'right' },
  attemptTotal: { fontSize: 17, fontWeight: '700', color: UI.ink },
  record: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: UI.line,
    paddingTop: 10,
    gap: 10,
  },
  scoreLine: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  scoreText: { fontSize: 13, fontWeight: '700', color: UI.ink },
  cscaGroup: { gap: 8 },
  cscaHead: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 },
  cscaInfo: { gap: 6 },
  cscaGlyph: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: FONT.hanzi,
    width: 32,
    textAlign: 'center',
  },
});
