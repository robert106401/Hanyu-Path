import { useReducer } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInRight, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { speakChinese } from '../../audio';
import { ReadingProvider, testReadingFor } from '../../components/readingMode';
import { Text } from '../../components/Text';
import { Button } from '../../components/ui';
import { answerOf } from '../../content/lookup';
import { STAGES } from '../../content/stages';
import type { Locale } from '../../content/types';
import type { WordId } from '../../content/words';
import { ExerciseView } from '../../exercises/ExerciseView';
import { t } from '../../i18n';
import { playSound, SoundEffect } from '../../sfx';
import type { Progress } from '../../state/progress';
import { startTest, testReducer, type TestSpec } from '../../state/testRun';
import { COLORS, UI, RADIUS, SPACE } from '../../theme';
import { pt } from './copy';
import { TestResult } from './TestResult';
import { SETTLE, SHEET_IN } from '../../components/motion';

/** SkipChoice is what the learner accepts at the end of a test: the units to mark skipped and the words shown to be known. */
export type SkipChoice = { units: readonly string[]; known: readonly WordId[] };

type Props = {
  spec: TestSpec;
  progress: Pick<Progress, 'completed' | 'skipped' | 'deck'>;
  locale: Locale;
  /** onAccept takes the result; empty units means the learner starts where they are. */
  onAccept: (choice: SkipChoice) => void;
  onLeave: () => void;
  onRetry: () => void;
};

/**
 * PLACEMENT_EXPECTED is a rough length of a placement test, for its progress bar and its "about 20"
 * promise: it adapts, so both only estimate, and the count drops "of about" once a test runs past it.
 */
const PLACEMENT_EXPECTED = 20;

/**
 * TestScreen runs a placement or jump test over exercises taken from the course. It asks each
 * question once, offers "I don't know" instead of guessing, and ends on a result page.
 */
export function TestScreen(props: Props) {
  const { locale, spec } = props;
  const [run, dispatch] = useReducer(testReducer, spec, startTest);
  const { phase } = run;

  if (phase.kind === 'done') {
    return (
      <TestResult run={run} spec={spec} progress={props.progress} locale={locale} onAccept={props.onAccept} onLeave={props.onLeave} onRetry={props.onRetry} />
    );
  }

  const question = run.questions[run.position];
  const stage = STAGES[question.stage];
  const progress =
    run.mode.kind === 'jump' ? run.position / run.questions.length : Math.min(0.95, run.answers.length / PLACEMENT_EXPECTED);
  const placement = run.mode.kind === 'placement';
  const asked = run.answers.length + 1;
  const count =
    asked <= PLACEMENT_EXPECTED ? pt(locale, 'questionOfAbout', { n: asked, total: PLACEMENT_EXPECTED }) : pt(locale, 'questionN', { n: asked });
  const label = placement
    ? `${count} · ${pt(locale, 'checkingLevel', { n: stage.level })}`
    : `${pt(locale, 'jumpTest')} · ${run.position + 1}/${run.questions.length}`;

  const grade = (correct: boolean, skipped: boolean) => {
    playSound(correct ? SoundEffect.Correct : SoundEffect.Wrong);
    const answer = answerOf(question.exercise);
    if (answer) speakChinese(answer.hanzi);
    dispatch({ type: 'graded', correct, skipped });
  };

  // Closing a placement test early still places the learner from what was answered; a jump test is simply left.
  const close = () => (run.mode.kind === 'placement' && run.answers.length > 0 ? dispatch({ type: 'stopped' }) : props.onLeave());

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={close} style={({ pressed }) => [styles.close, pressed && styles.pressed]}>
          <Svg width={20} height={20} viewBox="0 0 24 24">
            <Path d="M5 5l14 14M19 5L5 19" stroke={UI.lockedEdge} strokeWidth={3} strokeLinecap="round" />
          </Svg>
        </Pressable>
        <Bar value={Math.max(progress, 0.03)} />
        <Pressable
          accessibilityRole="button"
          disabled={phase.kind !== 'answering'}
          onPress={() => grade(false, true)}
          style={({ pressed }) => [styles.dontKnow, phase.kind !== 'answering' && styles.hidden, pressed && styles.pressed]}
        >
          <Text style={styles.dontKnowText}>{pt(locale, 'dontKnow')}</Text>
        </Pressable>
      </View>
      <View style={styles.labelRow}>
        <View style={[styles.label, run.mode.kind === 'jump' && { backgroundColor: UI.primarySoft }]}>
          <Text style={[styles.labelText, run.mode.kind === 'jump' && { color: UI.primaryInk }]}>{label}</Text>
        </View>
        {placement && run.answers.length === 0 && (
          <Text style={styles.promise}>{pt(locale, 'testPromise', { total: PLACEMENT_EXPECTED })}</Text>
        )}
      </View>
      <View style={styles.body}>
        <Animated.View key={run.position} entering={FadeInRight.duration(240)} style={styles.body}>
          <ReadingProvider value={testReadingFor(stage.level)}>
            <ExerciseView
              exercise={question.exercise}
              locale={locale}
              graded={phase.kind === 'feedback'}
              onGraded={(correct) => grade(correct, false)}
              onAdvance={() => dispatch({ type: 'advanced' })}
            />
          </ReadingProvider>
        </Animated.View>
      </View>
      {phase.kind === 'feedback' && (
        <Animated.View entering={SHEET_IN} style={[styles.sheet, { backgroundColor: phase.correct ? UI.goodSoft : UI.badSoft }]}>
          <Text style={[styles.verdict, { color: phase.correct ? UI.goodInk : UI.badInk }]}>
            {phase.correct ? pt(locale, 'right') : phase.skipped ? pt(locale, 'answerShown') : pt(locale, 'notQuite')}
          </Text>
          <Button label={t(locale, 'continue')} onPress={() => dispatch({ type: 'advanced' })} />
        </Animated.View>
      )}
    </View>
  );
}

/** Bar is the test's slim progress bar. */
function Bar(props: { value: number }) {
  const fill = useAnimatedStyle(() => ({ width: withTiming(`${props.value * 100}%`, SETTLE) }), [props.value]);
  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, fill]} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: SPACE.md, paddingTop: 10 },
  close: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6 },
  track: { flex: 1, height: 10, borderRadius: 5, backgroundColor: UI.locked, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: RADIUS.xs, backgroundColor: UI.primary },
  dontKnow: { paddingHorizontal: 10, paddingVertical: SPACE.sm, borderRadius: RADIUS.md, borderWidth: 1, borderColor: UI.stroke, backgroundColor: UI.surface },
  dontKnowText: { fontSize: 13, fontWeight: '700', color: UI.muted },
  hidden: { opacity: 0 },
  labelRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', rowGap: 6, paddingHorizontal: SPACE.xl, paddingTop: 6 },
  promise: { width: '100%', fontSize: 13, color: UI.muted, lineHeight: 18 },
  label: { borderRadius: RADIUS.pill, paddingHorizontal: 10, paddingVertical: SPACE.xs, backgroundColor: UI.skySoft },
  labelText: { fontSize: 13, fontWeight: '700', color: COLORS.skyEdge },
  body: { flex: 1 },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: SPACE.xl,
    paddingTop: SPACE.lg,
    paddingBottom: 18,
    gap: SPACE.md,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  verdict: { fontSize: 20, fontWeight: '800' },
});
