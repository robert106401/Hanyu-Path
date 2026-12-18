import { useReducer, useRef, useState } from 'react';
import { EventName } from '../analytics/events';
import { usageData } from '../analytics/usageData';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { Text } from '../components/Text';
import { Button, ButtonTone } from '../components/ui';
import { FilterChip } from '../components/ShelfControls';
import { LeaveSheet } from '../components/LeaveSheet';
import type { Locale } from '../content/types';
import { stopChinese } from '../audio';
import { PartMode, PartView } from '../exam/ExamParts';
import { isCorrect, partSize, paperQuestions, scorePaper, type Question, type Response } from '../exam/paper';
import type { ExamAttempt } from '../state/progress';
import { playRecording, recordingOf, type Cue, type CuePhase, type Recording } from '../exam/recording';
import { PartList } from '../exam/PartList';
import { ScoreSummary } from '../exam/ScoreSummary';
import { EXAM_SPECS } from '../exam/spec';
import { et, LEVEL_NAMES, SECTION_NAMES, sectionName, SET_NAMES } from '../exam/strings';
import { SectionKind, type ExamPaper } from '../exam/types';
import { COLORS, UI, FONT, RADIUS, SPACE } from '../theme';
import { Skill } from '../content/lookup';
import { wt } from './mistakes/strings';


/**
 * Stage is where the learner is in a paper. During a section, `cue` is the
 * recording step being played, or null once the recording has ended (and
 * always null outside listening). `blanks` are the listening questions left
 * unanswered when the recording ended: the only pages kept open after it, so
 * nobody has to page through answers they already gave.
 */
type Stage =
  | { step: 'intro' }
  | { step: 'section'; section: number; endsAt: number; page: number; cue: number | null; phase: Phase | null; turn: boolean; blanks: readonly number[] }
  | { step: 'report' };

/**
 * Phase is what the current listening cue is doing: playing its item (1 of 2), or
 * the silence left to answer, which ends at `endsAt`. `turn` on the stage says the
 * recording moved to a question with the same options as the one before (a shared A–F
 * board), where nothing on screen would change but the number, so the page must show the turn.
 */
type Phase = { kind: 'play'; n: number; of: number } | { kind: 'gap'; ms: number; endsAt: number };

/** State is the paper in progress; entered holds when each section, and then the report, began, for each part's time. */
type State = { stage: Stage; responses: Readonly<Record<number, Response>>; now: number; entered: readonly number[] };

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
          turn: false,
          blanks: [],
        };
  const advance = (state: State, section: number, now: number): State => ({ ...state, now, stage: enter(section, now), entered: [...state.entered, now] });
  return (state: State, action: Action): State => {
    const { stage } = state;
    switch (action.type) {
      case 'started':
        return advance({ ...state, entered: [] }, 0, action.now);
      case 'answered':
        return { ...state, responses: { ...state.responses, [action.no]: action.response } };
      case 'ticked': {
        const over = stage.step === 'section' && stage.cue === null && action.now >= stage.endsAt;
        return over ? advance(state, stage.section + 1, action.now) : { ...state, now: action.now };
      }
      case 'sectionFinished':
        return stage.step === 'section' ? advance(state, stage.section + 1, action.now) : state;
    }
    if (stage.step !== 'section') return state;
    switch (action.type) {
      case 'cued': {
        const before = stage.cue === null ? null : cues[stage.cue].focus;
        const next = cues[action.index].focus;
        const turn = !!before && !!next && before.no > 0 && next.no > 0 && before.board !== undefined && before.part === next.part && before.board === next.board;
        return { ...state, stage: { ...stage, cue: action.index, phase: null, turn } };
      }
      case 'phased': {
        const { phase } = action;
        const next: Phase = phase.kind === 'gap' ? { ...phase, endsAt: action.now + phase.ms } : phase;
        return { ...state, now: action.now, stage: { ...stage, phase: next } };
      }
      case 'recordingEnded': {
        // With every question answered there is nothing left to do in listening, so reading starts.
        const blanks = paperQuestions(paper)
          .filter((q) => q.section === stage.section && q.no > 0 && state.responses[q.no] === undefined)
          .map((q) => q.no);
        if (!blanks.length) return advance(state, stage.section + 1, Date.now());
        return { ...state, stage: { ...stage, cue: null, page: 0, phase: null, turn: false, blanks } };
      }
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
  const [state, dispatch] = useReducer(examReducer(paper, cues), { stage: { step: 'intro' }, responses: {}, now: Date.now(), entered: [] });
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
  const [askingToLeave, setAskingToLeave] = useState(false);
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

  // Handing in also counts how long each part took, so the dashboard shows whether the time is enough.
  const handIn = (attempt: ExamAttempt) => {
    state.entered.slice(1).forEach((end, i) => {
      const part = paper.sections[i];
      if (part) usageData.track({ name: EventName.ExamPart, item: paper.id, value: Math.round((end - state.entered[i]) / 1000), props: { part: part.kind, at: i } });
    });
    props.onHandedIn(attempt);
  };

  if (stage.step === 'report')
    return (
      <Report
        paper={paper}
        title={title}
        state={state}
        locale={locale}
        practisable={props.practisable}
        onExit={(a) => leave(() => { handIn(a); props.onExit(); })}
        onRetry={(a) => leave(() => { handIn(a); props.onRetry(); })}
        onPractise={(a, skill) => leave(() => { handIn(a); props.onPractise(skill); })}
      />
    );

  const section = paper.sections[stage.section];
  // Each part's example is a page of its own before its questions. Listening plays its examples in the
  // recording, so once the recording ends its pages are only the questions left blank.
  const questions = paperQuestions(paper).filter((q) => q.section === stage.section);
  const numbered = questions.filter((q) => q.no > 0);
  const pages = section.kind === SectionKind.Listening ? numbered.filter((q) => stage.blanks.includes(q.no)) : questions;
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
  const blanksLeft = pages.filter((q) => q.no > 0 && state.responses[q.no] === undefined).length;
  const answer = (no: number, response: Response) => dispatch({ type: 'answered', no, response });
  // A listening question the recording has moved past; left unanswered, its segment shows it was missed.
  const reached = !cue ? Infinity : cue.focus ? cue.focus.no : stage.cue === 0 ? 0 : Infinity;
  const passed = (no: number) => section.kind === SectionKind.Listening && no < reached;

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel={et(locale, 'quit')} onPress={() => setAskingToLeave(true)} style={({ pressed }) => [styles.close, pressed && styles.pressed]}>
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
        pages={numbered.map((q) => ({
          no: q.no,
          done: state.responses[q.no] !== undefined,
          missed: state.responses[q.no] === undefined && passed(q.no),
          locked: !cue && !pages.includes(q),
        }))}
        countdown={cue?.focus && cue.focus.no > 0 && stage.phase?.kind === 'gap' ? { share: Math.max(0, stage.phase.endsAt - state.now) / stage.phase.ms, urgent: !heardAnswered && stage.phase.endsAt - state.now <= URGENT_MS } : null}
        current={numbered.findIndex((q) => q.no === (cue ? cue.focus?.no : page.no))}
        onJump={cue ? undefined : (i) => pages.includes(numbered[i]) && dispatch({ type: 'paged', page: pages.indexOf(numbered[i]) })}
      />

      <ScrollView key={`${stage.section}-${stage.page}-${stage.cue === null}`} contentContainerStyle={[styles.body, cue && styles.bodyCentred]}>
        {cue ? (
          cue.focus ? (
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
              turn={stage.turn}
              corner={<ListenStatus phase={stage.phase} now={state.now} answered={heardAnswered} locale={locale} />}
            />
          ) : (
            <View style={styles.waiting}>
              <Text style={styles.waitingTitle}>听力 · {SECTION_NAMES[SectionKind.Listening].gloss[locale]}</Text>
              <Text style={styles.hint}>{et(locale, 'nowPlaying')}…</Text>
            </View>
          )
        ) : (
          <>
          {listeningOver && blanksLeft > 0 && <Text style={styles.hint}>{et(locale, 'listeningBlanks', { n: blanksLeft })}</Text>}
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
          </>
        )}
      </ScrollView>

      {cue && <SkipBar shown={heardAnswered} label={et(locale, 'nextQuestion')} onPress={() => recording.current?.skip()} />}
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
      {askingToLeave && (
        <LeaveSheet
          locale={locale}
          title={et(locale, 'leaveTitle')}
          body={et(locale, 'leaveBody', { n: Object.keys(state.responses).length, total: spec.questions })}
          leaveLabel={et(locale, 'leaveDiscard')}
          onStay={() => setAskingToLeave(false)}
          onLeave={() => leave(props.onExit)}
        />
      )}
    </View>
  );
}

/**
 * QuestionStrip is a segmented bar of the section's questions: answered ones fill in, listening
 * ones the recording passed unanswered turn red, the current one is darker, and tapping a segment
 * jumps to that question. While the recording waits for an answer, the current segment drains
 * as the answer time runs out: the only countdown, so it never crowds the page or the footer.
 * Once the recording is over, answered listening questions dim and stop responding to taps.
 */
export function QuestionStrip(props: {
  /** locked marks a question the learner can no longer open, such as an answered listening question once the recording is over. */
  pages: readonly { no: number; done: boolean; missed: boolean; locked?: boolean }[];
  current: number;
  countdown?: { share: number; urgent: boolean } | null;
  onJump?: (index: number) => void;
}) {
  return (
    <View style={styles.strip}>
      {props.pages.map((p, i) => (
        <Pressable
          key={p.no}
          accessibilityRole="button"
          accessibilityLabel={`${p.no}`}
          accessibilityState={{ disabled: !props.onJump || p.locked }}
          disabled={!props.onJump || p.locked}
          onPress={() => props.onJump?.(i)}
          hitSlop={{ top: 10, bottom: 10 }}
          style={[styles.segment, p.done && styles.segmentDone, p.missed && styles.segmentMissed, p.locked && styles.segmentLocked, i === props.current && !props.countdown && styles.segmentOn]}
        >
          {i === props.current && props.countdown && <Drain share={props.countdown.share} urgent={props.countdown.urgent} />}
        </Pressable>
      ))}
    </View>
  );
}

/** Drain is the current segment's fill, shrinking a step each second as the answer time runs out. */
function Drain(props: { share: number; urgent: boolean }) {
  const width = useAnimatedStyle(() => ({ width: withTiming(`${props.share * 100}%`, { duration: 1000, easing: Easing.linear }) }));
  return <Animated.View style={[styles.drain, props.urgent && styles.drainUrgent, width]} />;
}

/** exampleRange names the questions an example opens, such as "36–40": those of its part and board. */
function exampleRange(pages: readonly Question[], example: Question): string {
  const nos = pages.filter((q) => q.no > 0 && q.part === example.part && q.board === example.board).map((q) => q.no);
  const [first, last] = [Math.min(...nos), Math.max(...nos)];
  return first === last ? `${first}` : `${first}–${last}`;
}

/** clockText shows remaining time as m:ss. */
export function clockText(ms: number): string {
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
          <ScoreSummary
            paperTitle={props.title}
            parts={scores.map((s, i) => ({ name: sectionName(s.section.kind, paper.level).zh, value: points[i], sub: `${s.correct}/${s.total} ${et(locale, 'correctCount')}` }))}
            total={{ name: '总分', value: points.reduce((a, b) => a + b, 0), sub: `/ ${scores.length * 100}` }}
            note={et(locale, 'unofficial')}
            locale={locale}
          />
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
 * ListenStatus sits at the top right of the question card while the recording plays:
 * which play is on (1 of 2), then the seconds left to answer, red in the last ones if nothing is picked.
 */
function ListenStatus(props: { phase: Phase | null; now: number; answered: boolean; locale: Locale }) {
  const { phase, locale } = props;
  if (!phase) return null;
  if (phase.kind === 'play')
    return <Text style={styles.cornerText}>{phase.of > 1 ? et(locale, 'playingOf', { n: phase.n, of: phase.of }) : et(locale, 'playing')}</Text>;
  const left = Math.max(0, phase.endsAt - props.now);
  const urgent = !props.answered && left <= URGENT_MS;
  return (
    <View style={[styles.clock, urgent && styles.clockUrgent]}>
      <Text style={[styles.clockText, urgent && styles.urgentText]}>{et(locale, 'nextIn', { s: Math.ceil(left / 1000) })}</Text>
    </View>
  );
}

/**
 * SkipBar holds the footer's place for the whole recording, so the question
 * never shifts; the "next question" button fades in there once it is answered.
 */
function SkipBar(props: { shown: boolean; label: string; onPress: () => void }) {
  const fade = useAnimatedStyle(() => ({
    opacity: withTiming(props.shown ? 1 : 0, { duration: 180 }),
    transform: [{ translateY: withTiming(props.shown ? 0 : 8, { duration: 180 }) }],
  }));
  return (
    <View style={styles.footerRow}>
      <Animated.View style={[styles.flex, fade]} pointerEvents={props.shown ? 'auto' : 'none'} aria-hidden={!props.shown}>
        <Button label={props.label} onPress={props.onPress} />
      </Animated.View>
    </View>
  );
}

/** URGENT_MS is when an unanswered question's countdown turns red. */
const URGENT_MS = 3000;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: UI.bg },
  body: { padding: SPACE.lg, gap: SPACE.lg, paddingBottom: SPACE.xxxl, maxWidth: 640, width: '100%', alignSelf: 'center' },
  title: { fontSize: 22, fontWeight: '900', fontFamily: FONT.hanzi },
  subtitle: { fontSize: 15, color: UI.muted, fontFamily: FONT.hanzi, marginTop: -10 },
  hint: { fontSize: 14, color: UI.muted, lineHeight: 20 },
  tiles: { flexDirection: 'row', gap: SPACE.sm },
  tile: { flex: 1, alignItems: 'center', backgroundColor: UI.surface, borderRadius: RADIUS.lg, borderWidth: 2, borderColor: UI.line, paddingVertical: SPACE.md, gap: 1 },
  tileName: { fontSize: 17, fontWeight: '900', fontFamily: FONT.hanzi },
  tileGloss: { fontSize: 13, color: UI.muted, fontWeight: '700' },
  tileValue: { fontSize: 30, fontWeight: '900', color: UI.primaryInk, marginTop: 6 },
  tileTime: { fontSize: 13, fontWeight: '800', color: UI.ink, marginTop: 6 },
  total: { fontSize: 14, fontWeight: '800', color: UI.ink, textAlign: 'center' },
  strip: { flexDirection: 'row', gap: 3, paddingHorizontal: SPACE.md, paddingVertical: SPACE.sm, borderBottomWidth: 1, borderColor: UI.line },
  segment: { flex: 1, height: 6, borderRadius: 3, backgroundColor: UI.line },
  segmentDone: { backgroundColor: COLORS.sky },
  segmentOn: { backgroundColor: UI.ink },
  wide: { flex: 2 },
  bodyCentred: { flexGrow: 1, justifyContent: 'center' },
  segmentMissed: { backgroundColor: COLORS.bad, opacity: 0.55 },
  segmentLocked: { opacity: 0.4 },
  drain: { height: '100%', borderRadius: 3, backgroundColor: UI.ink },
  drainUrgent: { backgroundColor: COLORS.bad },
  urgentText: { color: UI.badInk },
  cornerText: { fontSize: 13, fontWeight: '700', color: UI.muted },
  clock: { borderRadius: RADIUS.pill, paddingHorizontal: 10, paddingVertical: SPACE.xs, backgroundColor: UI.locked },
  clockUrgent: { backgroundColor: UI.badSoft },
  clockText: { fontSize: 14, fontWeight: '800', color: UI.ink, fontVariant: ['tabular-nums'] },
  footer: { padding: SPACE.lg, gap: 10, maxWidth: 640, width: '100%', alignSelf: 'center' },
  footerRow: { flexDirection: 'row', gap: 10, padding: SPACE.md, borderTopWidth: 1, borderColor: UI.line, backgroundColor: UI.bg },
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: SPACE.md, paddingVertical: SPACE.sm, gap: 10 },
  close: { width: 44, height: 44, borderRadius: 22, marginLeft: -6, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6, backgroundColor: UI.locked },
  closeText: { fontSize: 20, color: UI.muted, fontWeight: '900' },
  headerMid: { flex: 1 },
  sectionName: { fontWeight: '900', fontSize: 15, fontFamily: FONT.hanzi },
  progress: { color: UI.muted, fontSize: 13 },
  timer: { fontWeight: '900', fontSize: 22, fontVariant: ['tabular-nums'] },
  waiting: { alignItems: 'center', gap: SPACE.sm, paddingVertical: 40 },
  waitingTitle: { fontSize: 22, fontWeight: '900', fontFamily: FONT.hanzi },
  scoreRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACE.sm },
  lost: { borderWidth: 1.5, borderColor: UI.line, backgroundColor: UI.surface, borderRadius: RADIUS.lg, padding: 14, gap: SPACE.sm },
  lostTitle: { fontSize: 15, fontWeight: '900' },
  lostRow: { flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, borderTopColor: UI.line, paddingTop: SPACE.sm },
  lostName: { flex: 1, fontSize: 15, fontWeight: '700' },
  lostPoints: { fontSize: 15, fontWeight: '900', color: COLORS.bad },
  lostButton: { borderRadius: RADIUS.pill, borderWidth: 1.5, borderColor: UI.primary, paddingHorizontal: 14, paddingVertical: 5 },
  lostButtonText: { fontSize: 14, fontWeight: '800', color: UI.primaryInk },
  scoreCard: { flexGrow: 1, minWidth: 90, alignItems: 'center', backgroundColor: UI.surface, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: UI.line, padding: 10 },
  totalCard: { backgroundColor: UI.primary, borderColor: UI.primaryEdge },
  scoreName: { fontWeight: '900', fontFamily: FONT.hanzi },
  scoreValue: { fontSize: 30, fontWeight: '900' },
  scoreSub: { fontSize: 13, color: UI.muted },
  reviewSection: { gap: SPACE.lg },
  reportTop: { gap: SPACE.lg },
  filters: { flexDirection: 'row', gap: SPACE.sm, paddingVertical: 10, marginVertical: -10, backgroundColor: UI.bg, borderBottomWidth: 1, borderColor: UI.line },
  reviewTitle: { fontSize: 22, fontWeight: '900', fontFamily: FONT.hanzi, marginTop: SPACE.sm },
});
