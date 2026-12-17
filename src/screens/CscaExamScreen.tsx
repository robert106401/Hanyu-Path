import { useEffect, useReducer, useRef, useState, type ElementRef } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Text } from '../components/Text';
import { Button, ButtonTone } from '../components/ui';
import { LeaveSheet } from '../components/LeaveSheet';
import type { Locale } from '../content/types';
import { FIGURE_PAPER } from '../exam/csca/figures';
import { CSCA_SUBJECTS } from '../exam/csca/papers';
import { MathText } from '../exam/csca/MathText';
import { CSCA_RIGHT, cscaPaperTitle, ct } from '../exam/csca/strings';
import { ScoreSummary } from '../exam/ScoreSummary';
import { et } from '../exam/strings';
import { CscaSource, PaperLanguage, type Bi, type CscaOption, type CscaPaper, type CscaQuestion, type Figure } from '../exam/csca/types';
import type { ExamAttempt } from '../state/progress';
import { COLORS, FONT, UI, RADIUS, SPACE } from '../theme';
import { clockText, QuestionStrip } from './ExamScreen';

/**
 * Stage is where the learner is in a CSCA paper: choosing the paper language, answering
 * against the clock, or reading the results, with one question opened for review.
 */
type Stage =
  | { step: 'intro' }
  | { step: 'answering'; page: number; startedAt: number; endsAt: number }
  | { step: 'report'; attempt: ExamAttempt; usedMs: number; open: number | null };

type State = { stage: Stage; language: PaperLanguage; answers: Readonly<Record<number, number>>; now: number };

type Action =
  | { type: 'languageChosen'; language: PaperLanguage }
  | { type: 'started'; now: number; minutes: number }
  | { type: 'answered'; question: number; option: number }
  | { type: 'paged'; page: number }
  | { type: 'ticked'; now: number }
  | { type: 'handedIn'; now: number; attempt: ExamAttempt }
  | { type: 'reviewed'; question: number | null };

/** attemptOf marks a paper: one point per right answer, all in one section. */
function attemptOf(questions: readonly CscaQuestion[], answers: Readonly<Record<number, number>>, now: number): ExamAttempt {
  const right = questions.filter((q, i) => answers[i] === q.answer).length;
  return { at: new Date(now).toISOString(), points: [right], total: right, max: questions.length };
}

/** cscaReducer moves through a paper; handing in (by the learner or the clock) carries the marked attempt. */
const cscaReducer = (state: State, action: Action): State => {
  const { stage } = state;
  switch (action.type) {
    case 'languageChosen':
      return { ...state, language: action.language };
    case 'started':
      return { ...state, now: action.now, stage: { step: 'answering', page: 0, startedAt: action.now, endsAt: action.now + action.minutes * 60_000 } };
    case 'answered':
      return { ...state, answers: { ...state.answers, [action.question]: action.option } };
    case 'paged':
      return stage.step === 'answering' ? { ...state, stage: { ...stage, page: action.page } } : state;
    case 'ticked':
      return { ...state, now: action.now };
    case 'handedIn':
      return stage.step === 'answering' ? { ...state, now: action.now, stage: { step: 'report', attempt: action.attempt, usedMs: Math.min(action.now, stage.endsAt) - stage.startedAt, open: null } } : state;
    case 'reviewed':
      return stage.step === 'report' ? { ...state, stage: { ...stage, open: action.question } } : state;
  }
};

type Props = {
  paper: CscaPaper;
  locale: Locale;
  onExit: () => void;
  onRetry: () => void;
  /** onHandedIn records the attempt the moment the paper is handed in, so leaving by any way keeps the score. */
  onHandedIn: (attempt: ExamAttempt) => void;
};

/**
 * CscaExamScreen runs one CSCA practice paper: the learner picks Chinese or English (the
 * real maths, physics and chemistry tests offer both), answers single-choice questions
 * against the clock, and then sees how many were right with every question open for review.
 */
export function CscaExamScreen(props: Props) {
  const { paper, locale } = props;
  const [state, dispatch] = useReducer(cscaReducer, { stage: { step: 'intro' }, language: PaperLanguage.Zh, answers: {}, now: Date.now() });
  const [askingToLeave, setAskingToLeave] = useState(false);
  const { stage, language } = state;
  const subject = CSCA_SUBJECTS[paper.subject];
  const answering = stage.step === 'answering';

  // handIn marks the paper as it stands and records it at once, so the score is kept however the learner leaves.
  const answersNow = useRef(state.answers);
  answersNow.current = state.answers;
  const handIn = () => {
    const now = Date.now();
    const attempt = attemptOf(paper.questions, answersNow.current, now);
    props.onHandedIn(attempt);
    dispatch({ type: 'handedIn', now, attempt });
  };

  // The clock is a subscription to time: it runs only while the learner answers, and hands the paper in when time is up.
  const endsAt = stage.step === 'answering' ? stage.endsAt : 0;
  useEffect(() => {
    if (!answering) return;
    const clock = setInterval(() => {
      const now = Date.now();
      if (now < endsAt) return dispatch({ type: 'ticked', now });
      clearInterval(clock);
      handIn();
    }, 1000);
    return () => clearInterval(clock);
    // handIn reads the latest answers through a ref, so the clock needs restarting only for a new run.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answering, endsAt]);

  const title = cscaPaperTitle(paper);

  if (stage.step === 'intro')
    return (
      <View style={styles.screen}>
        <View style={styles.header}>
          <CloseButton label={ct(locale, 'quit')} onPress={props.onExit} />
        </View>
        <ScrollView contentContainerStyle={styles.body}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subject.name[locale]}</Text>
          <SourceTag paper={paper} locale={locale} />
          {paper.source === CscaSource.OfficialSample && <Text style={styles.hint}>{ct(locale, 'sampleSource')}</Text>}
          <View style={styles.facts}>
            <Text style={styles.factMain}>{ct(locale, 'paperSize', { q: paper.questions.length, m: paper.minutes })}</Text>
            <Text style={styles.hint}>{ct(locale, 'realTest', { q: subject.questions, m: subject.minutes })}</Text>
          </View>
          <Text style={styles.label}>{ct(locale, 'language')}</Text>
          <View style={styles.languages} accessibilityRole="radiogroup">
            {[PaperLanguage.Zh, PaperLanguage.En].map((l) => (
              <Pressable
                key={l}
                accessibilityRole="radio"
                accessibilityState={{ checked: language === l }}
                onPress={() => dispatch({ type: 'languageChosen', language: l })}
                style={[styles.language, language === l && styles.languageOn]}
              >
                <Text style={[styles.languageText, language === l && styles.languageTextOn]}>{l === PaperLanguage.Zh ? '中文' : 'English'}</Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
        <View style={styles.footer}>
          <Button label={ct(locale, 'begin')} onPress={() => dispatch({ type: 'started', now: Date.now(), minutes: paper.minutes })} />
        </View>
      </View>
    );

  if (stage.step === 'report') {
    if (stage.open !== null)
      return (
        <View style={styles.screen}>
          <View style={styles.header}>
            <CloseButton label={ct(locale, 'back')} onPress={() => dispatch({ type: 'reviewed', question: null })} />
            <Text style={[styles.headerTitle, styles.flex]}>{title}</Text>
          </View>
          <ReviewedQuestion
            key={stage.open}
            paper={paper}
            index={stage.open}
            language={language}
            locale={locale}
            chosen={state.answers[stage.open]}
            onOpen={(question) => dispatch({ type: 'reviewed', question })}
          />
        </View>
      );
    return (
      <View style={styles.screen}>
        <View style={styles.header}>
          <CloseButton label={ct(locale, 'done')} onPress={() => props.onExit()} />
          <Text style={[styles.headerTitle, styles.flex]}>{title}</Text>
        </View>
        <ScrollView contentContainerStyle={styles.body}>
          <ScoreSummary
            paperTitle={title}
            parts={[{ name: '用时', value: Math.ceil(stage.usedMs / 60_000), sub: ct(locale, 'minutesOf', { m: paper.minutes }) }]}
            total={{ name: CSCA_RIGHT, value: stage.attempt.total, sub: `/ ${stage.attempt.max}` }}
            note={ct(locale, 'reportNote', { q: subject.questions })}
            locale={locale}
          />
          <View style={styles.grid}>
            {paper.questions.map((q, i) => {
              const chosen = state.answers[i];
              const right = chosen === q.answer;
              return (
                <Pressable
                  key={i}
                  accessibilityRole="button"
                  accessibilityLabel={`${i + 1}`}
                  onPress={() => dispatch({ type: 'reviewed', question: i })}
                  style={({ pressed }) => [styles.cell, right ? styles.cellRight : styles.cellWrong, pressed && styles.pressed]}
                >
                  <Text style={[styles.cellNo, { color: right ? UI.goodInk : UI.badInk }]}>{i + 1}</Text>
                  <Text style={styles.cellMark}>{chosen === undefined ? '–' : 'ABCD'[chosen]}</Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
        <View style={styles.footerRow}>
          <View style={styles.flex}>
            <Button label={ct(locale, 'retake')} tone={ButtonTone.Quiet} onPress={() => props.onRetry()} />
          </View>
          <View style={styles.flex}>
            <Button label={ct(locale, 'done')} onPress={() => props.onExit()} />
          </View>
        </View>
      </View>
    );
  }

  const count = paper.questions.length;
  const page = stage.page;
  const answered = Object.keys(state.answers).length;
  const left = Math.max(0, stage.endsAt - state.now);
  return (
    <View style={styles.screen}>
      {askingToLeave && (
        <LeaveSheet
          locale={locale}
          title={et(locale, 'leaveTitle')}
          body={et(locale, 'leaveBody', { n: answered, total: count })}
          leaveLabel={et(locale, 'leaveDiscard')}
          onStay={() => setAskingToLeave(false)}
          onLeave={props.onExit}
        />
      )}
      <View style={styles.header}>
        <CloseButton label={ct(locale, 'quit')} onPress={() => setAskingToLeave(true)} />
        <View style={styles.flex}>
          <Text style={styles.headerTitle}>
            {subject.zh} · {page + 1}/{count}
          </Text>
          <Text style={styles.progress}>{ct(locale, 'answered', { n: answered, q: count })}</Text>
        </View>
        <Text style={[styles.timer, left < 60_000 && { color: COLORS.bad }]}>{clockText(left)}</Text>
      </View>
      <QuestionStrip
        pages={paper.questions.map((_, i) => ({ no: i + 1, done: state.answers[i] !== undefined, missed: false }))}
        current={page}
        onJump={(i) => dispatch({ type: 'paged', page: i })}
      />
      <ScrollView key={page} contentContainerStyle={styles.body}>
        <QuestionView
          paper={paper}
          index={page}
          language={language}
          chosen={state.answers[page]}
          onChoose={(option) => dispatch({ type: 'answered', question: page, option })}
        />
      </ScrollView>
      <View style={styles.footerRow}>
        {page > 0 && (
          <View style={styles.flex}>
            <Button label={ct(locale, 'previous')} tone={ButtonTone.Quiet} onPress={() => dispatch({ type: 'paged', page: page - 1 })} />
          </View>
        )}
        <View style={styles.wide}>
          {page === count - 1 ? (
            <Button label={ct(locale, 'handIn')} tone={ButtonTone.Good} onPress={handIn} />
          ) : (
            <Button label={ct(locale, 'next')} onPress={() => dispatch({ type: 'paged', page: page + 1 })} />
          )}
        </View>
      </View>
    </View>
  );
}

/** SourceTag says whose questions a paper holds: CSC's own sample, or our unofficial practice; `short` is the card's version, beside a title that already names the paper. */
export function SourceTag(props: { paper: CscaPaper; locale: Locale; short?: boolean }) {
  const official = props.paper.source === CscaSource.OfficialSample;
  const label = props.short ? (official ? 'sampleTag' : 'originalTag') : official ? 'officialSample' : 'original';
  return (
    <View style={[styles.tag, official ? styles.tagOfficial : styles.tagOriginal]}>
      <Text style={[styles.tagText, { color: official ? UI.goodInk : UI.muted }]}>{ct(props.locale, label)}</Text>
    </View>
  );
}

function CloseButton(props: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={props.label} onPress={props.onPress} style={({ pressed }) => [styles.close, pressed && styles.pressed]}>
      <Text style={styles.closeText}>✕</Text>
    </Pressable>
  );
}

/**
 * ReviewedQuestion shows one handed-in question with the right answer marked, and steps
 * through the paper. On a phone the explanation sits below the fold, so the middle footer
 * button, 解析 (Hui, 12-17), scrolls straight to it; ✕ goes back to the results.
 */
function ReviewedQuestion(props: { paper: CscaPaper; index: number; language: PaperLanguage; locale: Locale; chosen?: number; onOpen: (question: number) => void }) {
  const { index, locale } = props;
  const scroll = useRef<ElementRef<typeof ScrollView>>(null);
  const explanationY = useRef(0);
  const last = props.paper.questions.length - 1;
  return (
    <>
      <ScrollView ref={scroll} contentContainerStyle={styles.body}>
        <QuestionView paper={props.paper} index={index} language={props.language} chosen={props.chosen} reveal onExplanationY={(y) => (explanationY.current = y)} />
      </ScrollView>
      <View style={styles.footerRow}>
        <View style={styles.arrow}>
          <Button label={ct(locale, 'previous')} glyph="‹" tone={ButtonTone.Quiet} disabled={index === 0} onPress={() => props.onOpen(index - 1)} />
        </View>
        <View style={styles.flex}>
          <Button
            label={ct(locale, 'explanation')}
            tone={ButtonTone.Quiet}
            disabled={!props.paper.questions[index].explanation}
            onPress={() => scroll.current?.scrollTo({ y: explanationY.current, animated: true })}
          />
        </View>
        <View style={styles.arrow}>
          <Button label={ct(locale, 'next')} glyph="›" disabled={index === last} onPress={() => props.onOpen(index + 1)} />
        </View>
      </View>
    </>
  );
}

/**
 * QuestionView shows one question as the paper prints it: the paper's note (such as atomic
 * masses), the numbered stem, its figure and the four options. With `reveal` it marks the
 * right option and the learner's wrong one instead of taking an answer.
 */
function QuestionView(props: {
  paper: CscaPaper;
  index: number;
  language: PaperLanguage;
  chosen?: number;
  reveal?: boolean;
  onChoose?: (option: number) => void;
  onExplanationY?: (y: number) => void;
}) {
  const { paper, index, language, chosen, reveal } = props;
  const q = paper.questions[index];
  return (
    <View style={styles.question}>
      {paper.note && <MathText text={paper.note[language]} size={13} color={UI.muted} />}
      <View style={styles.stem}>
        <Text style={styles.number}>{index + 1}.</Text>
        <View style={styles.flex}>
          <MathText text={q.stem[language]} size={17} color={UI.ink} />
        </View>
      </View>
      {q.figure && <FigureView figure={q.figure} language={language} centered />}
      <View style={styles.options}>
        {q.options.map((o, i) => (
          <OptionCard
            key={i}
            letter={'ABCD'[i]}
            option={o}
            language={language}
            state={reveal ? (i === q.answer ? OptionState.Right : i === chosen ? OptionState.Wrong : OptionState.Idle) : i === chosen ? OptionState.Chosen : OptionState.Idle}
            onPress={props.onChoose && (() => props.onChoose?.(i))}
          />
        ))}
      </View>
      {reveal && q.explanation && (
        <View onLayout={(e) => props.onExplanationY?.(e.nativeEvent.layout.y)}>
          <ExplanationBox text={q.explanation[language]} language={language} official={paper.source === CscaSource.OfficialSample} />
        </View>
      )}
    </View>
  );
}

/** EXPLANATION_LABEL heads the worked solution in the paper's own language. */
const EXPLANATION_LABEL: Bi = { zh: '解析', en: 'Explanation' };

/** OURS_NOTE tells the reader that an official sample's explanation was written by us, not CSC. */
const OURS_NOTE: Bi = { zh: '解析由本站编写，不属于官方样题。', en: 'Written by us; not part of the official sample.' };

/** ExplanationBox shows a question's worked solution under its options in review, in the paper's language. */
function ExplanationBox(props: { text: string; language: PaperLanguage; official: boolean }) {
  return (
    <View style={styles.explanation}>
      <Text style={styles.label}>{EXPLANATION_LABEL[props.language]}</Text>
      <MathText text={props.text} size={15} color={UI.ink} />
      {props.official && <Text style={styles.oursNote}>{OURS_NOTE[props.language]}</Text>}
    </View>
  );
}

/** OptionState is how an option card looks: untouched, picked, or marked right or wrong in review. */
const OptionState = { Idle: 'idle', Chosen: 'chosen', Right: 'right', Wrong: 'wrong' } as const;
type OptionState = (typeof OptionState)[keyof typeof OptionState];

const OPTION_LOOK: Record<OptionState, { border: string; bg: string; badge: string; ink: string }> = {
  idle: { border: UI.line, bg: UI.surface, badge: UI.locked, ink: UI.muted },
  chosen: { border: UI.primary, bg: UI.primarySoft, badge: UI.primary, ink: '#fff' },
  right: { border: COLORS.jade, bg: UI.goodSoft, badge: COLORS.jade, ink: '#fff' },
  wrong: { border: COLORS.bad, bg: UI.badSoft, badge: COLORS.bad, ink: '#fff' },
};

function OptionCard(props: { letter: string; option: CscaOption; language: PaperLanguage; state: OptionState; onPress?: () => void }) {
  const look = OPTION_LOOK[props.state];
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: props.state === OptionState.Chosen }}
      accessibilityLabel={props.letter}
      disabled={!props.onPress}
      onPress={props.onPress}
      style={({ pressed }) => [styles.option, { borderColor: look.border, backgroundColor: look.bg }, pressed && styles.pressed]}
    >
      <View style={[styles.badge, { backgroundColor: look.badge }]}>
        <Text style={[styles.badgeText, { color: look.ink }]}>{props.letter}</Text>
      </View>
      <View style={styles.optionBody}>
        {props.option.text[props.language] !== '' && <MathText text={props.option.text[props.language]} size={16} color={UI.ink} />}
        {props.option.figure && <FigureView figure={props.option.figure} language={props.language} />}
      </View>
    </Pressable>
  );
}

/**
 * FigureView shows a paper's picture on white, as printed, at its printed size relative to
 * the text (1.6 screen points per printed point), never wider than the screen allows. A
 * question's own figure is centred (Hui, 12-17); an option's stays under its label.
 */
function FigureView(props: { figure: Figure; language: PaperLanguage; centered?: boolean }) {
  const { width } = useWindowDimensions();
  const figure = props.language === PaperLanguage.En && props.figure.en ? props.figure.en : props.figure;
  const w = Math.min(figure.pt * 1.6, Math.min(width, 640) - 80);
  return (
    <View style={[styles.figure, props.centered && styles.centered]}>
      <Image source={figure.src} style={{ width: w, height: w / figure.ratio }} resizeMode="contain" accessibilityIgnoresInvertColors />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: UI.bg },
  body: { padding: SPACE.lg, gap: SPACE.lg, paddingBottom: SPACE.xxxl, maxWidth: 640, width: '100%', alignSelf: 'center' },
  title: { fontSize: 22, fontWeight: '900', fontFamily: FONT.hanzi },
  subtitle: { fontSize: 15, color: UI.muted, marginTop: -10 },
  hint: { fontSize: 14, color: UI.muted, lineHeight: 20 },
  label: { fontSize: 14, fontWeight: '800', color: UI.ink },
  facts: { backgroundColor: UI.surface, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: UI.line, padding: 14, gap: SPACE.xs },
  factMain: { fontSize: 17, fontWeight: '900', color: UI.ink },
  languages: { flexDirection: 'row', gap: SPACE.sm, marginTop: -6 },
  language: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: UI.line, backgroundColor: UI.surface },
  languageOn: { borderColor: UI.primary, backgroundColor: UI.primarySoft },
  languageText: { fontSize: 15, fontWeight: '800', color: UI.muted },
  languageTextOn: { color: UI.ink },
  tag: { alignSelf: 'flex-start', borderRadius: RADIUS.pill, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 3 },
  tagOfficial: { borderColor: COLORS.jade, backgroundColor: UI.goodSoft },
  tagOriginal: { borderColor: UI.line, backgroundColor: UI.surface },
  tagText: { fontSize: 13, fontWeight: '800' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: SPACE.md, paddingVertical: SPACE.sm, gap: 10 },
  headerTitle: { fontWeight: '900', fontSize: 15, fontFamily: FONT.hanzi },
  progress: { color: UI.muted, fontSize: 13 },
  timer: { fontWeight: '900', fontSize: 20, fontVariant: ['tabular-nums'] },
  close: { width: 44, height: 44, borderRadius: 22, marginLeft: -6, alignItems: 'center', justifyContent: 'center' },
  closeText: { fontSize: 20, color: UI.muted, fontWeight: '900' },
  pressed: { opacity: 0.7 },
  footer: { padding: SPACE.lg, maxWidth: 640, width: '100%', alignSelf: 'center' },
  arrow: { width: 64 },
  footerRow: { flexDirection: 'row', gap: 10, padding: SPACE.md, borderTopWidth: 1, borderColor: UI.line, backgroundColor: UI.bg },
  flex: { flex: 1 },
  wide: { flex: 2 },
  question: { gap: 14 },
  stem: { flexDirection: 'row', gap: 6, alignItems: 'flex-start' },
  number: { fontSize: 17, lineHeight: 26, fontWeight: '900', color: UI.ink },
  options: { gap: 10 },
  explanation: { backgroundColor: UI.surface, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: UI.line, padding: 14, gap: SPACE.sm },
  centered: { alignSelf: 'center' },
  oursNote: { fontSize: 13, color: UI.muted },
  option: { flexDirection: 'row', alignItems: 'center', gap: SPACE.md, borderWidth: 1.5, borderRadius: RADIUS.lg, paddingHorizontal: SPACE.md, paddingVertical: 10, minHeight: 52 },
  optionBody: { flex: 1, gap: 6 },
  badge: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontSize: 14, fontWeight: '900' },
  figure: { alignSelf: 'flex-start', backgroundColor: FIGURE_PAPER, borderRadius: RADIUS.md, borderWidth: 1, borderColor: UI.line, padding: SPACE.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACE.sm },
  cell: { width: 56, height: 56, borderRadius: RADIUS.md, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  cellRight: { borderColor: COLORS.jade, backgroundColor: UI.goodSoft },
  cellWrong: { borderColor: COLORS.bad, backgroundColor: UI.badSoft },
  cellNo: { fontSize: 15, fontWeight: '900' },
  cellMark: { fontSize: 13, color: UI.muted, fontWeight: '700' },
});
