import { useEffect, useReducer } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Text } from '../components/Text';
import { Button, ButtonTone } from '../components/ui';
import type { Locale } from '../content/types';
import { FIGURE_PAPER } from '../exam/csca/figures';
import { CSCA_SUBJECTS } from '../exam/csca/papers';
import { MathText } from '../exam/csca/MathText';
import { ct } from '../exam/csca/strings';
import { CscaSource, PaperLanguage, type Bi, type CscaOption, type CscaPaper, type CscaQuestion, type Figure } from '../exam/csca/types';
import type { ExamAttempt } from '../state/progress';
import { COLORS, FONT, UI } from '../theme';
import { clockText, QuestionStrip } from './ExamScreen';

/**
 * Stage is where the learner is in a CSCA paper: choosing the paper language, answering
 * against the clock, or reading the results, with one question opened for review.
 */
type Stage =
  | { step: 'intro' }
  | { step: 'answering'; page: number; endsAt: number }
  | { step: 'report'; attempt: ExamAttempt; open: number | null };

type State = { stage: Stage; language: PaperLanguage; answers: Readonly<Record<number, number>>; now: number };

type Action =
  | { type: 'languageChosen'; language: PaperLanguage }
  | { type: 'started'; now: number; minutes: number }
  | { type: 'answered'; question: number; option: number }
  | { type: 'paged'; page: number }
  | { type: 'ticked'; now: number }
  | { type: 'handedIn'; now: number }
  | { type: 'reviewed'; question: number | null };

/** attemptOf marks a paper: one point per right answer, all in one section. */
function attemptOf(questions: readonly CscaQuestion[], answers: Readonly<Record<number, number>>, now: number): ExamAttempt {
  const right = questions.filter((q, i) => answers[i] === q.answer).length;
  return { at: new Date(now).toISOString(), points: [right], total: right, max: questions.length };
}

/** cscaReducer moves through a paper; when the clock runs out the paper is handed in as it stands. */
const cscaReducer = (questions: readonly CscaQuestion[]) => (state: State, action: Action): State => {
  const { stage } = state;
  const report = (now: number): State => ({ ...state, now, stage: { step: 'report', attempt: attemptOf(questions, state.answers, now), open: null } });
  switch (action.type) {
    case 'languageChosen':
      return { ...state, language: action.language };
    case 'started':
      return { ...state, now: action.now, stage: { step: 'answering', page: 0, endsAt: action.now + action.minutes * 60_000 } };
    case 'answered':
      return { ...state, answers: { ...state.answers, [action.question]: action.option } };
    case 'paged':
      return stage.step === 'answering' ? { ...state, stage: { ...stage, page: action.page } } : state;
    case 'ticked':
      return stage.step === 'answering' && action.now >= stage.endsAt ? report(action.now) : { ...state, now: action.now };
    case 'handedIn':
      return stage.step === 'answering' ? report(action.now) : state;
    case 'reviewed':
      return stage.step === 'report' ? { ...state, stage: { ...stage, open: action.question } } : state;
  }
};

type Props = {
  paper: CscaPaper;
  locale: Locale;
  onExit: () => void;
  onRetry: () => void;
  /** onHandedIn records the attempt when the learner leaves the results. */
  onHandedIn: (attempt: ExamAttempt) => void;
};

/**
 * CscaExamScreen runs one CSCA practice paper: the learner picks Chinese or English (the
 * real maths, physics and chemistry tests offer both), answers single-choice questions
 * against the clock, and then sees how many were right with every question open for review.
 */
export function CscaExamScreen(props: Props) {
  const { paper, locale } = props;
  const [state, dispatch] = useReducer(cscaReducer(paper.questions), { stage: { step: 'intro' }, language: PaperLanguage.Zh, answers: {}, now: Date.now() });
  const { stage, language } = state;
  const subject = CSCA_SUBJECTS[paper.subject];
  const answering = stage.step === 'answering';

  // The clock is a subscription to time: it runs only while the learner answers and stops on hand-in or leaving.
  useEffect(() => {
    if (!answering) return;
    const clock = setInterval(() => dispatch({ type: 'ticked', now: Date.now() }), 1000);
    return () => clearInterval(clock);
  }, [answering]);

  const title = `CSCA ${subject.zh}${paper.source === CscaSource.OfficialSample ? ' · 官方样题' : ''}`;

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
    const leave = (next: () => void) => {
      props.onHandedIn(stage.attempt);
      next();
    };
    if (stage.open !== null)
      return (
        <View style={styles.screen}>
          <View style={styles.header}>
            <CloseButton label={ct(locale, 'back')} onPress={() => dispatch({ type: 'reviewed', question: null })} />
            <Text style={[styles.headerTitle, styles.flex]}>{title}</Text>
          </View>
          <ScrollView contentContainerStyle={styles.body}>
            <QuestionView paper={paper} index={stage.open} language={language} chosen={state.answers[stage.open]} reveal />
          </ScrollView>
          <View style={styles.footerRow}>
            <View style={styles.flex}>
              <Button label={ct(locale, 'previous')} tone={ButtonTone.Quiet} disabled={stage.open === 0} onPress={() => dispatch({ type: 'reviewed', question: Math.max(0, (stage.open ?? 0) - 1) })} />
            </View>
            <View style={styles.flex}>
              <Button label={ct(locale, 'back')} tone={ButtonTone.Quiet} onPress={() => dispatch({ type: 'reviewed', question: null })} />
            </View>
            <View style={styles.flex}>
              <Button
                label={ct(locale, 'next')}
                disabled={stage.open === paper.questions.length - 1}
                onPress={() => dispatch({ type: 'reviewed', question: Math.min(paper.questions.length - 1, (stage.open ?? 0) + 1) })}
              />
            </View>
          </View>
        </View>
      );
    return (
      <View style={styles.screen}>
        <View style={styles.header}>
          <CloseButton label={ct(locale, 'done')} onPress={() => leave(props.onExit)} />
          <Text style={[styles.headerTitle, styles.flex]}>{title}</Text>
        </View>
        <ScrollView contentContainerStyle={styles.body}>
          <View style={styles.scoreCard}>
            <Text style={styles.scoreValue}>
              {stage.attempt.total}/{stage.attempt.max}
            </Text>
            <Text style={styles.scoreText}>{ct(locale, 'correctOf', { n: stage.attempt.total, q: stage.attempt.max })}</Text>
          </View>
          <Text style={styles.hint}>{ct(locale, 'reviewHint')}</Text>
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
                  <Text style={[styles.cellNo, { color: right ? COLORS.jadeEdge : COLORS.badEdge }]}>{i + 1}</Text>
                  <Text style={styles.cellMark}>{chosen === undefined ? '–' : 'ABCD'[chosen]}</Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
        <View style={styles.footerRow}>
          <View style={styles.flex}>
            <Button label={ct(locale, 'retake')} tone={ButtonTone.Quiet} onPress={() => leave(props.onRetry)} />
          </View>
          <View style={styles.flex}>
            <Button label={ct(locale, 'done')} onPress={() => leave(props.onExit)} />
          </View>
        </View>
      </View>
    );
  }

  const count = paper.questions.length;
  const page = stage.page;
  const answered = Object.keys(state.answers).length;
  const left = Math.max(0, stage.endsAt - state.now);
  const handIn = () => dispatch({ type: 'handedIn', now: Date.now() });
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <CloseButton label={ct(locale, 'quit')} onPress={props.onExit} />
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

/** SourceTag says whose questions a paper holds: CSC's own sample, or our unofficial practice. */
export function SourceTag(props: { paper: CscaPaper; locale: Locale }) {
  const official = props.paper.source === CscaSource.OfficialSample;
  return (
    <View style={[styles.tag, official ? styles.tagOfficial : styles.tagOriginal]}>
      <Text style={[styles.tagText, { color: official ? COLORS.jadeEdge : UI.muted }]}>{ct(props.locale, official ? 'officialSample' : 'original')}</Text>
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
 * QuestionView shows one question as the paper prints it: the paper's note (such as atomic
 * masses), the numbered stem, its figure and the four options. With `reveal` it marks the
 * right option and the learner's wrong one instead of taking an answer.
 */
function QuestionView(props: { paper: CscaPaper; index: number; language: PaperLanguage; chosen?: number; reveal?: boolean; onChoose?: (option: number) => void }) {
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
      {q.figure && <FigureView figure={q.figure} language={language} />}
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
      {reveal && q.explanation && <ExplanationBox text={q.explanation[language]} language={language} official={paper.source === CscaSource.OfficialSample} />}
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
 * the text (1.6 screen points per printed point), never wider than the screen allows.
 */
function FigureView(props: { figure: Figure; language: PaperLanguage }) {
  const { width } = useWindowDimensions();
  const figure = props.language === PaperLanguage.En && props.figure.en ? props.figure.en : props.figure;
  const w = Math.min(figure.pt * 1.6, Math.min(width, 640) - 80);
  return (
    <View style={styles.figure}>
      <Image source={figure.src} style={{ width: w, height: w / figure.ratio }} resizeMode="contain" accessibilityIgnoresInvertColors />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: UI.bg },
  body: { padding: 16, gap: 16, paddingBottom: 32, maxWidth: 640, width: '100%', alignSelf: 'center' },
  title: { fontSize: 22, fontWeight: '900', fontFamily: FONT.hanzi },
  subtitle: { fontSize: 15, color: UI.muted, marginTop: -10 },
  hint: { fontSize: 14, color: UI.muted, lineHeight: 20 },
  label: { fontSize: 14, fontWeight: '800', color: UI.ink },
  facts: { backgroundColor: UI.surface, borderRadius: 14, borderWidth: 1, borderColor: UI.line, padding: 14, gap: 4 },
  factMain: { fontSize: 18, fontWeight: '900', color: UI.ink },
  languages: { flexDirection: 'row', gap: 8, marginTop: -6 },
  language: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 12, borderWidth: 1.5, borderColor: UI.line, backgroundColor: UI.surface },
  languageOn: { borderColor: UI.primary, backgroundColor: UI.primarySoft },
  languageText: { fontSize: 16, fontWeight: '800', color: UI.muted },
  languageTextOn: { color: UI.ink },
  tag: { alignSelf: 'flex-start', borderRadius: 999, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 3 },
  tagOfficial: { borderColor: COLORS.jade, backgroundColor: UI.goodSoft },
  tagOriginal: { borderColor: UI.line, backgroundColor: UI.surface },
  tagText: { fontSize: 12.5, fontWeight: '800' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, gap: 10 },
  headerTitle: { fontWeight: '900', fontSize: 16, fontFamily: FONT.hanzi },
  progress: { color: UI.muted, fontSize: 12 },
  timer: { fontWeight: '900', fontSize: 20, fontVariant: ['tabular-nums'] },
  close: { width: 44, height: 44, borderRadius: 22, marginLeft: -6, alignItems: 'center', justifyContent: 'center' },
  closeText: { fontSize: 20, color: UI.muted, fontWeight: '900' },
  pressed: { opacity: 0.7 },
  footer: { padding: 16, maxWidth: 640, width: '100%', alignSelf: 'center' },
  footerRow: { flexDirection: 'row', gap: 10, padding: 12, borderTopWidth: 1, borderColor: UI.line, backgroundColor: UI.bg },
  flex: { flex: 1 },
  wide: { flex: 2 },
  question: { gap: 14 },
  stem: { flexDirection: 'row', gap: 6, alignItems: 'flex-start' },
  number: { fontSize: 17, lineHeight: 26, fontWeight: '900', color: UI.ink },
  options: { gap: 10 },
  explanation: { backgroundColor: UI.surface, borderRadius: 14, borderWidth: 1, borderColor: UI.line, padding: 14, gap: 8 },
  oursNote: { fontSize: 12.5, color: UI.muted },
  option: { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1.5, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10, minHeight: 52 },
  optionBody: { flex: 1, gap: 6 },
  badge: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontSize: 14, fontWeight: '900' },
  figure: { alignSelf: 'flex-start', backgroundColor: FIGURE_PAPER, borderRadius: 10, borderWidth: 1, borderColor: UI.line, padding: 8 },
  scoreCard: { alignItems: 'center', backgroundColor: UI.surface, borderRadius: 16, borderWidth: 1, borderColor: UI.line, paddingVertical: 18, gap: 2 },
  scoreValue: { fontSize: 40, fontWeight: '900', color: UI.ink, fontVariant: ['tabular-nums'] },
  scoreText: { fontSize: 15, color: UI.muted, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cell: { width: 56, height: 56, borderRadius: 12, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  cellRight: { borderColor: COLORS.jade, backgroundColor: UI.goodSoft },
  cellWrong: { borderColor: COLORS.bad, backgroundColor: UI.badSoft },
  cellNo: { fontSize: 16, fontWeight: '900' },
  cellMark: { fontSize: 12, color: UI.muted, fontWeight: '700' },
});
