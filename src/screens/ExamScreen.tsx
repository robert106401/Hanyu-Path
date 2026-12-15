import { useReducer, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { fadeIn, turnIn } from '../components/motion';
import { CountUp } from '../components/CountUp';
import { Text } from '../components/Text';
import { Button, ButtonTone } from '../components/ui';
import { FilterChip } from '../components/ShelfControls';
import type { Locale } from '../content/types';
import { stopChinese } from '../audio';
import { PartMode, PartView } from '../exam/ExamParts';
import { isCorrect, partSize, paperQuestions, scorePaper, type Question, type Response } from '../exam/paper';
import type { ExamAttempt } from '../state/progress';
import { playRecording, recordingOf, type Cue, type CuePhase, type Recording } from '../exam/recording';
import { PartList } from '../exam/PartList';
import { EXAM_SPECS } from '../exam/spec';
import { et, LEVEL_NAMES, SECTION_NAMES, sectionName, SET_NAMES } from '../exam/strings';
import { SectionKind, type ExamPaper } from '../exam/types';
import { COLORS, UI, FONT } from '../theme';
import { Skill } from '../content/lookup';
import { wt } from './mistakes/strings';


/**
 * Stage is where the learner is in a paper. During a section, `cue` is the
 * recording step being played, or null once the recording has ended (and
 * always null outside listening).
 */
type Stage =
  | { step: 'intro' }
  | { step: 'section'; section: number; endsAt: number; page: number; cue: number | null; phase: Phase | null; blank: number | null }
  | { step: 'report' };

/**
 * Phase is what the current listening cue is doing: playing its item (1 of 2), or
 * the silence left to answer, which ends at `endsAt`. `blank` on the stage is the
 * question the recording just moved past without an answer, so the next page says so.
 */
type Phase = { kind: 'play'; n: number; of: number } | { kind: 'gap'; ms: number; endsAt: number };

type State = { stage: Stage; responses: Readonly<Record<number, Response>>; now: number };

type Action =
  | { type: 'started'; now: number }
  | { type: 'cued'; index: number }
  | { type: 'phased'; phase: CuePhase; now: number }
  | { type: 'recordingEnded' }
  | { type: 'answered'; no: number; response: Response }
  | { type: 'paged'; page: number }
  | { type: 'ticked'; now: number }
  | { type: 'sectionFinished'; now: number };

/** examReducer moves through a paper; a section ends when its time is up or the learner finishes it. */
function examReducer(paper: ExamPaper, cues: readonly Cue[]) {
  const minutes = EXAM_SPECS[paper.level].sections.map((s) => s.minutes);
  const enter = (section: number, now: number): Stage =>
    section >= paper.sections.length
      ? { step: 'report' }
      : {
          step: 'section',
          section,
          endsAt: now + minutes[section] * 60_000,
          page: 0,
          cue: paper.sections[section].kind === SectionKind.Listening ? 0 : null,
          phase: null,
          blank: null,
        };
  return (state: State, action: Action): State => {
    const { stage } = state;
    switch (action.type) {
      case 'started':
        return { ...state, now: action.now, stage: enter(0, action.now) };
      case 'answered':
        return { ...state, responses: { ...state.responses, [action.no]: action.response } };
      case 'ticked': {
        const over = stage.step === 'section' && stage.cue === null && action.now >= stage.endsAt;
        return { ...state, now: action.now, stage: over ? enter(stage.section + 1, action.now) : stage };
      }
      case 'sectionFinished':
        return stage.step === 'section' ? { ...state, now: action.now, stage: enter(stage.section + 1, action.now) } : state;
    }
    if (stage.step !== 'section') return state;
    switch (action.type) {
      case 'cued': {
        const left = stage.cue === null ? null : cues[stage.cue].focus;
        const blank = left && left.no > 0 && state.responses[left.no] === undefined ? left.no : null;
        return { ...state, stage: { ...stage, cue: action.index, phase: null, blank } };
      }
      case 'phased': {
        const { phase } = action;
        const next: Phase = phase.kind === 'gap' ? { ...phase, endsAt: action.now + phase.ms } : phase;
        return { ...state, now: action.now, stage: { ...stage, phase: next } };
      }
      case 'recordingEnded':
        return { ...state, stage: { ...stage, cue: null, page: 0, phase: null, blank: null } };
      case 'paged':
        return { ...state, stage: { ...stage, page: action.page } };
    }
  };
}

type Props = {
  paper: ExamPaper;
  locale: Locale;
  onExit: () => void;
  onRetry: () => void;
  /** onHandedIn records the attempt when the learner leaves the score report. */
  onHandedIn: (attempt: ExamAttempt) => void;
  /** practisable tells whether the lessons done so far hold questions of a type, so the report can offer them. */
  practisable: (skill: Skill) => boolean;
  /** onPractise leaves the report for a round of course questions of one type. */
  onPractise: (skill: Skill) => void;
};

/**
 * ExamScreen runs one mock paper like the real test: the listening recording
 * plays straight through (each question twice), every section is timed, and
 * handing in shows an estimated score with every answer marked.
 */
export function ExamScreen(props: Props) {
  const { paper, locale } = props;
  const spec = EXAM_SPECS[paper.level];
  const [cues] = useState(() => recordingOf(paper, 0, spec.listening));
  const [state, dispatch] = useReducer(examReducer(paper, cues), { stage: { step: 'intro' }, responses: {}, now: Date.now() });
  const recording = useRef<Recording | null>(null);
  const clock = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = () => {
    dispatch({ type: 'started', now: Date.now() });
    clock.current = setInterval(() => dispatch({ type: 'ticked', now: Date.now() }), 1000);
    recording.current = playRecording(
      cues,
      spec.listening,
      (index) => dispatch({ type: 'cued', index }),
      () => dispatch({ type: 'recordingEnded' }),
      (phase) => dispatch({ type: 'phased', phase, now: Date.now() }),
    );
  };
  const halt = () => {
    recording.current?.stop();
    stopChinese();
    if (clock.current) clearInterval(clock.current);
  };
  const leave = (next: () => void) => {
    halt();
    next();
  };

  const title = `HSK（${LEVEL_NAMES[paper.level]}）模拟考试 · 第${SET_NAMES[paper.set - 1]}套`;
  const { stage } = state;

  if (stage.step === 'intro')
    return (
      <View style={styles.screen}>
        <View style={styles.header}>
          <Pressable accessibilityRole="button" accessibilityLabel={et(locale, 'done')} onPress={props.onExit} style={({ pressed }) => [styles.close, pressed && styles.pressed]}>
            <Text style={styles.closeText}>✕</Text>
          </Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.body}>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.tiles}>
            {spec.sections.map((s) => (
              <View key={s.kind} style={styles.tile}>
                <Text style={styles.tileName}>{sectionName(s.kind, paper.level).zh}</Text>
                <Text style={styles.tileGloss}>{sectionName(s.kind, paper.level).gloss[locale]}</Text>
                <Text style={styles.tileValue}>{s.parts.reduce((n, p) => n + p.count, 0)}</Text>
                <Text style={styles.tileGloss}>{et(locale, 'questions')}</Text>
                <Text style={styles.tileTime}>
                  {s.minutes} {et(locale, 'minutes')}
                </Text>
              </View>
            ))}
          </View>
          <Text style={styles.total}>
            {et(locale, 'total')} · {spec.questions} {et(locale, 'questions')} · {spec.totalMinutes} {et(locale, 'minutes')}
          </Text>
          <Text style={styles.hint}>{et(locale, spec.listening.plays === 1 ? 'beginHintOnce' : 'beginHint')}</Text>
          <PartList level={paper.level} locale={locale} />
        </ScrollView>
        <View style={styles.footer}>
          <Button label={et(locale, 'begin')} onPress={start} />
        </View>
      </View>
    );

  if (stage.step === 'report')
    return (
      <Report
        paper={paper}
        title={title}
        state={state}
        locale={locale}
        practisable={props.practisable}
        onExit={(a) => leave(() => { props.onHandedIn(a); props.onExit(); })}
        onRetry={(a) => leave(() => { props.onHandedIn(a); props.onRetry(); })}
        onPractise={(a, skill) => leave(() => { props.onHandedIn(a); props.onPractise(skill); })}
      />
    );

  const section = paper.sections[stage.section];
  // Each part's example is a page of its own before its questions. Listening plays its examples in the
  // recording, so once the recording ends its pages are only the questions to check.
  const pages = paperQuestions(paper).filter((q) => q.section === stage.section && (q.no > 0 || section.kind !== SectionKind.Listening));
  const numbered = pages.filter((q) => q.no > 0);
  const page = pages[Math.min(stage.page, pages.length - 1)];
  const firstOf = (part: number) => paperQuestions(paper).find((q) => q.section === stage.section && q.part === part && q.no > 0)?.no ?? 1;
  const cue = stage.cue === null ? null : cues[stage.cue];
  const left = Math.max(0, stage.endsAt - state.now);
  const isLastPage = stage.page >= pages.length - 1;
  const isLastSection = stage.section === paper.sections.length - 1;
  const asked = section.parts.reduce((n, p) => n + partSize(p), 0);
  const answered = numbered.filter((q) => state.responses[q.no] !== undefined).length;
  const heardAnswered = !!cue?.focus && cue.focus.no > 0 && state.responses[cue.focus.no] !== undefined;
  const listeningOver = section.kind === SectionKind.Listening && !cue;
  const answer = (no: number, response: Response) => dispatch({ type: 'answered', no, response });

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel={et(locale, 'quit')} onPress={() => leave(props.onExit)} style={({ pressed }) => [styles.close, pressed && styles.pressed]}>
          <Text style={styles.closeText}>✕</Text>
        </Pressable>
        <View style={styles.headerMid}>
          <Text style={styles.sectionName}>
            {sectionName(section.kind, paper.level).zh} · {sectionName(section.kind, paper.level).gloss[locale]}
          </Text>
          <Text style={styles.progress}>
            {answered} / {asked}
            {listeningOver ? ` · ${et(locale, 'recordingEnded')}` : ''}
          </Text>
        </View>
        <Text style={[styles.timer, left < 60_000 && { color: COLORS.bad }]}>{clockText(left)}</Text>
      </View>
      <QuestionStrip
        pages={numbered.map((q) => ({ no: q.no, done: state.responses[q.no] !== undefined }))}
        current={numbered.findIndex((q) => q.no === (cue ? cue.focus?.no : page.no))}
        onJump={cue ? undefined : (i) => dispatch({ type: 'paged', page: pages.indexOf(numbered[i]) })}
      />

      <ScrollView key={`${stage.section}-${stage.page}-${stage.cue === null}`} contentContainerStyle={[styles.body, cue && styles.bodyCentred]}>
        {cue ? (
          cue.focus ? (
            <Animated.View key={stage.cue} entering={turnIn} style={styles.turn}>
              {stage.blank !== null && <Text style={styles.blank}>{et(locale, 'leftBlank', { no: stage.blank })}</Text>}
              <PartView
              part={section.parts[cue.focus.part]}
              index={cue.focus.part}
              section={stage.section}
              first={firstOf(cue.focus.part)}
              mode={PartMode.Playing}
              focus={cue.focus}
              responses={state.responses}
              onAnswer={answer}
              locale={locale}
              ruby={paper.level <= 2}
              level={paper.level}
              />
            </Animated.View>
          ) : (
            <View style={styles.waiting}>
              <Text style={styles.waitingTitle}>听力 · {SECTION_NAMES[SectionKind.Listening].gloss[locale]}</Text>
              <Text style={styles.hint}>{et(locale, 'nowPlaying')}…</Text>
            </View>
          )
        ) : (
          <PartView
            part={section.parts[page.part]}
            index={page.part}
            section={stage.section}
            first={firstOf(page.part)}
            mode={PartMode.Answer}
            focus={page}
            responses={state.responses}
            onAnswer={answer}
            locale={locale}
            ruby={paper.level <= 2}
            level={paper.level}
          />
        )}
      </ScrollView>

      {cue && (
        <ListenBar
          phase={cue.focus ? stage.phase : null}
          example={cue.focus?.no === 0}
          now={state.now}
          answered={heardAnswered}
          locale={locale}
          onSkip={() => recording.current?.skip()}
        />
      )}
      {!cue && (
        <View style={styles.footerRow}>
          {stage.page > 0 && (
            <View style={styles.flex}>
              <Button label={et(locale, 'previous')} tone={ButtonTone.Quiet} onPress={() => dispatch({ type: 'paged', page: stage.page - 1 })} />
            </View>
          )}
          <View style={styles.wide}>
            {isLastPage ? (
              <Button
                label={et(locale, isLastSection ? 'finishExam' : 'finishSection')}
                tone={isLastSection ? ButtonTone.Good : ButtonTone.Primary}
                onPress={() => {
                  if (isLastSection) halt();
                  dispatch({ type: 'sectionFinished', now: Date.now() });
                }}
              />
            ) : (
              <Button
                label={page.no === 0 ? et(locale, 'startQuestions', { range: exampleRange(pages, page) }) : et(locale, 'next')}
                onPress={() => dispatch({ type: 'paged', page: stage.page + 1 })}
              />
            )}
          </View>
        </View>
      )}
    </View>
  );
}

/**
 * QuestionStrip is a segmented bar of the section's questions: answered ones fill in,
 * the current one is darker, and tapping a segment jumps to that question.
 */
function QuestionStrip(props: { pages: readonly { no: number; done: boolean }[]; current: number; onJump?: (index: number) => void }) {
  return (
    <View style={styles.strip}>
      {props.pages.map((p, i) => (
        <Pressable
          key={p.no}
          accessibilityRole="button"
          accessibilityLabel={`${p.no}`}
          disabled={!props.onJump}
          onPress={() => props.onJump?.(i)}
          hitSlop={{ top: 10, bottom: 10 }}
          style={[styles.segment, p.done && styles.segmentDone, i === props.current && styles.segmentOn]}
        />
      ))}
    </View>
  );
}

/** exampleRange names the questions an example opens, such as "36–40": those of its part and board. */
function exampleRange(pages: readonly Question[], example: Question): string {
  const nos = pages.filter((q) => q.no > 0 && q.part === example.part && q.board === example.board).map((q) => q.no);
  const [first, last] = [Math.min(...nos), Math.max(...nos)];
  return first === last ? `${first}` : `${first}–${last}`;
}

/** clockText shows remaining time as m:ss. */
function clockText(ms: number): string {
  const seconds = Math.ceil(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

/** Report shows the estimated score per section and every part with answers marked and transcripts. */
function Report(props: {
  paper: ExamPaper;
  title: string;
  state: State;
  locale: Locale;
  practisable: (skill: Skill) => boolean;
  onExit: (attempt: ExamAttempt) => void;
  onRetry: (attempt: ExamAttempt) => void;
  onPractise: (attempt: ExamAttempt, skill: Skill) => void;
}) {
  const { paper, locale, state } = props;
  const scores = scorePaper(paper, state.responses);
  const points = scores.map((s) => Math.round((s.correct / s.total) * 100));
  const firsts = paperQuestions(paper).filter((q) => q.no > 0);
  const [wrongOnly, setWrongOnly] = useState(false);
  const wrong = firsts.filter((q) => !isCorrect(q.expected, state.responses[q.no]));
  const attempt = (): ExamAttempt => ({
    at: new Date().toISOString(),
    points,
    total: points.reduce((a, b) => a + b, 0),
    max: scores.length * 100,
  });
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.body} stickyHeaderIndices={[1]}>
        <View style={styles.reportTop}>
          <Text style={styles.title}>{et(locale, 'report')}</Text>
          <Text style={styles.subtitle}>{props.title}</Text>
          <View style={styles.scoreRow}>
            {scores.map((s, i) => (
              <View key={s.section.kind} style={styles.scoreCard}>
                <Text style={styles.scoreName}>{sectionName(s.section.kind, paper.level).zh}</Text>
                <CountUp to={points[i]} delay={i * 120} style={styles.scoreValue} />
                <Text style={styles.scoreSub}>
                  {s.correct}/{s.total} {et(locale, 'correctCount')}
                </Text>
              </View>
            ))}
            <View style={[styles.scoreCard, styles.totalCard]}>
              <Text style={[styles.scoreName, { color: '#fff' }]}>总分</Text>
              <CountUp to={points.reduce((a, b) => a + b, 0)} delay={scores.length * 120} style={[styles.scoreValue, { color: '#fff' }]} />
              <Text style={[styles.scoreSub, { color: '#fff' }]}>/ {scores.length * 100}</Text>
            </View>
          </View>
          <Text style={styles.hint}>{et(locale, 'unofficial')}</Text>
          <LostMost
            sections={scores
              .map((s, i) => ({ kind: s.section.kind, points: points[i] }))
              .filter((s) => s.points < 100 && props.practisable(SECTION_SKILL[s.kind]))
              .sort((a, b) => a.points - b.points)
              .slice(0, LOST_MOST)}
            level={paper.level}
            locale={locale}
            onPractise={(kind) => props.onPractise(attempt(), SECTION_SKILL[kind])}
          />
        </View>
        <View style={styles.filters} accessibilityRole="radiogroup">
          <FilterChip label={et(locale, 'allAnswers')} count={firsts.length} on={!wrongOnly} onPress={() => setWrongOnly(false)} />
          <FilterChip label={et(locale, 'wrongAnswers')} count={wrong.length} on={wrongOnly} onPress={() => setWrongOnly(true)} />
        </View>
        {wrongOnly && wrong.length === 0 && <Text style={styles.hint}>{et(locale, 'noWrong')}</Text>}
        {paper.sections.map((section, s) =>
          wrongOnly && !wrong.some((q) => q.section === s) ? null : (
            <View key={section.kind} style={styles.reviewSection}>
              <Text style={styles.reviewTitle}>
                {sectionName(section.kind, paper.level).zh} · {sectionName(section.kind, paper.level).gloss[locale]}
              </Text>
              {section.parts.map((part, p) => (
                <PartView
                  key={p}
                  part={part}
                  index={p}
                  section={s}
                  first={firsts.find((q) => q.section === s && q.part === p)?.no ?? 1}
                  mode={PartMode.Review}
                  responses={state.responses}
                  onAnswer={() => undefined}
                  locale={locale}
                  ruby={paper.level <= 2}
                  level={paper.level}
                  wrongOnly={wrongOnly}
                />
              ))}
            </View>
          ),
        )}
      </ScrollView>
      <View style={styles.footerRow}>
        <View style={styles.flex}>
          <Button label={et(locale, 'tryAgain')} tone={ButtonTone.Quiet} onPress={() => props.onRetry(attempt())} />
        </View>
        <View style={styles.flex}>
          <Button label={et(locale, 'done')} onPress={() => props.onExit(attempt())} />
        </View>
      </View>
    </View>
  );
}

/** SECTION_SKILL is the course question type that trains for each paper section. */
const SECTION_SKILL: Record<SectionKind, Skill> = {
  listening: Skill.Listening,
  reading: Skill.Reading,
  writing: Skill.Writing,
};

/** LOST_MOST is how many of the weakest sections the report offers to practise. */
const LOST_MOST = 2;

/** LostMost offers a round of course questions for the one or two sections that cost the most points. */
function LostMost(props: { sections: readonly { kind: SectionKind; points: number }[]; level: number; locale: Locale; onPractise: (kind: SectionKind) => void }) {
  const { locale } = props;
  if (props.sections.length === 0) return null;
  return (
    <View style={styles.lost}>
      <Text style={styles.lostTitle}>{wt(locale, 'lostMost')}</Text>
      <Text style={styles.hint}>{wt(locale, 'lostMostHint')}</Text>
      {props.sections.map((s) => {
        const name = sectionName(s.kind, props.level);
        return (
          <View key={s.kind} style={styles.lostRow}>
            <Text style={styles.lostName}>
              {name.zh} · {name.gloss[locale]}
            </Text>
            <Text style={styles.lostPoints}>{s.points}</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => props.onPractise(s.kind)}
              style={({ pressed }) => [styles.lostButton, pressed && styles.pressed]}
            >
              <Text style={styles.lostButtonText}>{wt(locale, 'practiseSection')}</Text>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

/**
 * ListenBar is the footer while the recording plays. It says which play of the item is on
 * (1 of 2), then counts down the silence left to answer with a draining bar, turning red
 * in the last seconds if nothing is picked, so the move to the next question never comes
 * as a surprise. Once the question is answered it offers to skip the rest of the silence.
 */
function ListenBar(props: { phase: Phase | null; example: boolean; now: number; answered: boolean; locale: Locale; onSkip: () => void }) {
  const { locale } = props;
  // An example is heard but not answered: no countdown for it.
  const phase = props.example && props.phase?.kind === 'gap' ? null : props.phase;
  const left = phase?.kind === 'gap' ? Math.max(0, phase.endsAt - props.now) : 0;
  const share = phase?.kind === 'gap' && phase.ms > 0 ? left / phase.ms : 1;
  const urgent = phase?.kind === 'gap' && !props.answered && left <= URGENT_MS;
  const drain = useAnimatedStyle(() => ({ width: withTiming(`${share * 100}%`, { duration: 1000, easing: Easing.linear }) }));
  const seconds = Math.ceil(left / 1000);
  const status = !phase
    ? ''
    : phase.kind === 'play'
      ? phase.of > 1
        ? et(locale, 'playingOf', { n: phase.n, of: phase.of })
        : et(locale, 'playing')
      : et(locale, props.answered ? 'answeredNext' : 'answerNow', { s: seconds });
  return (
    <View style={styles.listenBar}>
      <View style={[styles.listenStatus, urgent && styles.listenUrgent, !status && styles.hidden]} accessibilityLiveRegion="polite">
        <Text style={[styles.listenText, urgent && styles.listenTextUrgent]}>{status}</Text>
        {phase?.kind === 'gap' && (
          <View style={styles.drainTrack}>
            <Animated.View style={[styles.drain, urgent && styles.drainUrgent, drain]} />
          </View>
        )}
      </View>
      {props.answered && (
        <Animated.View entering={fadeIn()} style={styles.skip}>
          <Button label={et(locale, 'nextQuestion')} tone={ButtonTone.Quiet} onPress={props.onSkip} />
        </Animated.View>
      )}
    </View>
  );
}

/** URGENT_MS is when an unanswered question's countdown turns red. */
const URGENT_MS = 3000;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: UI.bg },
  body: { padding: 16, gap: 16, paddingBottom: 32, maxWidth: 640, width: '100%', alignSelf: 'center' },
  title: { fontSize: 22, fontWeight: '900', fontFamily: FONT.hanzi },
  subtitle: { fontSize: 15, color: UI.muted, fontFamily: FONT.hanzi, marginTop: -10 },
  hint: { fontSize: 14, color: UI.muted, lineHeight: 20 },
  tiles: { flexDirection: 'row', gap: 8 },
  tile: { flex: 1, alignItems: 'center', backgroundColor: UI.surface, borderRadius: 16, borderWidth: 2, borderColor: UI.line, paddingVertical: 12, gap: 1 },
  tileName: { fontSize: 18, fontWeight: '900', fontFamily: FONT.hanzi },
  tileGloss: { fontSize: 12, color: UI.muted, fontWeight: '700' },
  tileValue: { fontSize: 30, fontWeight: '900', color: UI.primary, marginTop: 6 },
  tileTime: { fontSize: 13, fontWeight: '800', color: UI.ink, marginTop: 6 },
  total: { fontSize: 14, fontWeight: '800', color: UI.ink, textAlign: 'center' },
  strip: { flexDirection: 'row', gap: 3, paddingHorizontal: 12, paddingVertical: 8, borderBottomWidth: 1, borderColor: UI.line },
  segment: { flex: 1, height: 6, borderRadius: 3, backgroundColor: UI.line },
  segmentDone: { backgroundColor: COLORS.sky },
  segmentOn: { backgroundColor: UI.ink },
  wide: { flex: 2 },
  bodyCentred: { flexGrow: 1, justifyContent: 'center' },
  turn: { gap: 12 },
  blank: { alignSelf: 'flex-start', fontSize: 14, fontWeight: '700', color: COLORS.badEdge, backgroundColor: UI.badSoft, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, overflow: 'hidden' },
  listenBar: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderTopWidth: 1, borderColor: UI.line, backgroundColor: UI.bg },
  listenStatus: { flex: 1, gap: 6, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: UI.surface, borderWidth: 2, borderColor: UI.line, minHeight: 52, justifyContent: 'center' },
  listenUrgent: { borderColor: COLORS.bad, backgroundColor: UI.badSoft },
  listenText: { fontSize: 14, fontWeight: '700', color: UI.ink },
  listenTextUrgent: { color: COLORS.badEdge },
  drainTrack: { height: 4, borderRadius: 2, backgroundColor: UI.line, overflow: 'hidden' },
  drain: { height: 4, borderRadius: 2, backgroundColor: COLORS.sky },
  drainUrgent: { backgroundColor: COLORS.bad },
  skip: { width: 150 },
  hidden: { opacity: 0 },
  footer: { padding: 16, gap: 10, maxWidth: 640, width: '100%', alignSelf: 'center' },
  footerRow: { flexDirection: 'row', gap: 10, padding: 12, borderTopWidth: 1, borderColor: UI.line, backgroundColor: UI.bg },
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, gap: 10 },
  close: { width: 44, height: 44, borderRadius: 22, marginLeft: -6, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6, backgroundColor: UI.locked },
  closeText: { fontSize: 20, color: UI.muted, fontWeight: '900' },
  headerMid: { flex: 1 },
  sectionName: { fontWeight: '900', fontSize: 16, fontFamily: FONT.hanzi },
  progress: { color: UI.muted, fontSize: 12 },
  timer: { fontWeight: '900', fontSize: 20, fontVariant: ['tabular-nums'] },
  waiting: { alignItems: 'center', gap: 8, paddingVertical: 40 },
  waitingTitle: { fontSize: 22, fontWeight: '900', fontFamily: FONT.hanzi },
  scoreRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  lost: { borderWidth: 1.5, borderColor: UI.line, backgroundColor: UI.surface, borderRadius: 14, padding: 14, gap: 8 },
  lostTitle: { fontSize: 16, fontWeight: '900' },
  lostRow: { flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, borderTopColor: UI.line, paddingTop: 8 },
  lostName: { flex: 1, fontSize: 15, fontWeight: '700' },
  lostPoints: { fontSize: 15, fontWeight: '900', color: COLORS.bad },
  lostButton: { borderRadius: 999, borderWidth: 1.5, borderColor: UI.primary, paddingHorizontal: 14, paddingVertical: 5 },
  lostButtonText: { fontSize: 14, fontWeight: '800', color: UI.primaryEdge },
  scoreCard: { flexGrow: 1, minWidth: 90, alignItems: 'center', backgroundColor: UI.surface, borderRadius: 14, borderWidth: 1, borderColor: UI.line, padding: 10 },
  totalCard: { backgroundColor: UI.primary, borderColor: UI.primaryEdge },
  scoreName: { fontWeight: '900', fontFamily: FONT.hanzi },
  scoreValue: { fontSize: 30, fontWeight: '900' },
  scoreSub: { fontSize: 12, color: UI.muted },
  reviewSection: { gap: 16 },
  reportTop: { gap: 16 },
  filters: { flexDirection: 'row', gap: 8, paddingVertical: 10, marginVertical: -10, backgroundColor: UI.bg, borderBottomWidth: 1, borderColor: UI.line },
  reviewTitle: { fontSize: 20, fontWeight: '900', fontFamily: FONT.hanzi, marginTop: 8 },
});
