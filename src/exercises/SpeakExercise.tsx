import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Path, Rect } from 'react-native-svg';
import { Speaker } from '../components/characters';
import { ExerciseLayout, useCompact } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { Button, ButtonTone, HanziLine, Press3D, SpeakButton } from '../components/ui';
import { checkReading, PASS_SCORE, type Reading } from '../content/pronunciation';
import { sentencePinyin, sentenceText } from '../content/sentence';
import { Character, type Locale, type Sentence } from '../content/types';
import { t } from '../i18n';
import { inAppBrowserName } from '../inAppBrowser';
import { getRecognizer } from '../speech';
import { recordSpoken } from '../state/spokenLog';
import { localDay } from '../state/progress';
import { COLORS, UI, FONT, SPACE, RADIUS } from '../theme';
import { EASE_OUT } from '../components/motion';

/** Created once per page; null where the device has no speech recognition at all. */
const recognizer = getRecognizer();

/** Set when the page is shown inside a chat app's browser, where the microphone is blocked. */
const hostApp = inAppBrowserName();

/** MAX_TRIES is how many attempts a learner gets before the exercise moves on without a penalty. */
const MAX_TRIES = 3;

/** SpeakState is the phase of one speaking exercise. */
type SpeakState =
  | { kind: 'idle'; tries: number; last: (Reading & { heard: string }) | null }
  | { kind: 'listening'; tries: number; partial: string; hearing: boolean }
  | { kind: 'failed'; tries: number };

type Props = {
  sentence: Sentence;
  locale: Locale;
  graded: boolean;
  onGraded: (correct: boolean) => void;
  onAdvance: () => void;
};

/**
 * SpeakExercise asks the learner to read a sentence aloud and scores how
 * well speech recognition understood it. It never costs a heart: after
 * three tries, or where no microphone is available, the learner can skip.
 */
export function SpeakExercise(props: Props) {
  const compact = useCompact();
  const { locale } = props;
  const target = sentenceText(props.sentence);
  const [state, setState] = useState<SpeakState>({ kind: 'idle', tries: 0, last: null });
  // swell is how far the ring round the microphone reaches out; each word that comes through pushes it out a little.
  const swell = useSharedValue(0);

  const listen = () => {
    if (!recognizer) return;
    const tries = state.tries + 1;
    swell.value = 0;
    setState({ kind: 'listening', tries, partial: '', hearing: false });
    recognizer.start({
      onPartial: (partial) => {
        swell.value = withSequence(withTiming(1, { duration: 160, easing: EASE_OUT }), withTiming(0.35, { duration: 520, easing: EASE_OUT }));
        setState({ kind: 'listening', tries, partial, hearing: true });
      },
      onHearing: (hearing) => {
        swell.value = withTiming(hearing ? 0.35 : 0, { duration: 240, easing: EASE_OUT });
        setState((s) => (s.kind === 'listening' ? { ...s, hearing } : s));
      },
      onError: () => setState({ kind: 'failed', tries }),
      onFinal: (heard) => {
        const reading = checkReading(target, heard);
        recordSpoken(target, reading.score, localDay(new Date()));
        setState({ kind: 'idle', tries, last: { ...reading, heard } });
        if (reading.score >= PASS_SCORE) props.onGraded(true);
      },
    });
  };

  const listening = state.kind === 'listening';
  const last = state.kind === 'idle' ? state.last : null;
  const unavailable = !recognizer || hostApp !== null || state.kind === 'failed';
  const outOfTries = state.tries >= MAX_TRIES && !listening;

  return (
    <ExerciseLayout
      title={t(locale, 'speak')}
      footer={
        props.graded ? undefined : <Button label={t(locale, 'skipSpeaking')} tone={ButtonTone.Quiet} onPress={props.onAdvance} />
      }
    >
      <View style={styles.speaker}>
        <Speaker who={Character.Wang} size={compact ? 72 : 96}>
          <View style={styles.row}>
            <SpeakButton text={target} size={38} />
            <View style={styles.flexShrink}>
              <HanziLine hanzi={target} pinyin={sentencePinyin(props.sentence)} size={24} sentence={props.sentence} />
              <Text style={styles.gloss}>{props.sentence.gloss[locale]}</Text>
            </View>
          </View>
        </Speaker>
      </View>

      <View style={styles.center}>
        {!props.graded && !unavailable && !outOfTries && (
          <View>
          {listening && <MicRing swell={swell} hearing={state.hearing} />}
          <Press3D
            label={t(locale, listening ? 'listening' : 'tapToSpeak')}
            onPress={listening ? () => recognizer.stop() : listen}
            bg={listening ? UI.primary : COLORS.sky}
            edge={listening ? UI.primaryEdge : COLORS.skyEdge}
            radius={28}
          >
            <View style={styles.mic}>
              <Svg width={40} height={40} viewBox="0 0 24 24">
                <Rect x={9} y={3} width={6} height={11} rx={3} fill="#fff" />
                <Path
                  d="M6 11a6 6 0 0 0 12 0M12 17v4M8.5 21h7"
                  stroke="#fff"
                  strokeWidth={2.2}
                  fill="none"
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={styles.micText}>{t(locale, listening ? 'listening' : 'tapToSpeak')}</Text>
            </View>
          </Press3D>
          </View>
        )}
        {listening && <Text style={styles.heard}>{state.partial || '…'}</Text>}
        {last && (
          <View style={[styles.result, { borderColor: last.score >= PASS_SCORE ? COLORS.jade : COLORS.gold }]}>
            <Text style={[styles.score, { color: last.score >= PASS_SCORE ? UI.goodInk : COLORS.goldEdge }]}>
              {last.score}%
            </Text>
            <View style={styles.flexShrink}>
              <Text style={styles.resultLabel}>{t(locale, 'weHeard')}</Text>
              <Text style={styles.heard}>{last.heard || '…'}</Text>
              {last.swapped && (
                <Text style={styles.gloss}>
                  {t(locale, 'swappedSpeak').replace('{right}', last.swapped).replace('{wrong}', [...last.swapped].reverse().join(''))}
                </Text>
              )}
              {!last.swapped && last.score < PASS_SCORE && !outOfTries && <Text style={styles.gloss}>{t(locale, 'tryAgainSpeak')}</Text>}
            </View>
          </View>
        )}
        {unavailable && (
          <Text style={styles.note}>
            {hostApp ? t(locale, 'openInBrowser').replace('{app}', hostApp) : t(locale, 'micUnavailable')}
          </Text>
        )}
      </View>
    </ExerciseLayout>
  );
}

/** BREATHE is the ring's slow pulse while the microphone is open but no voice has come through yet. */
const BREATHE = { '0%': { opacity: 0.35, transform: [{ scale: 1 }] }, '50%': { opacity: 0.6, transform: [{ scale: 1.04 }] }, '100%': { opacity: 0.35, transform: [{ scale: 1 }] } };

/**
 * MicRing is the soft ring round the microphone button while it listens: it breathes slowly while waiting,
 * and once a voice comes through it reaches out with each word heard and settles back, so the learner sees
 * that they are being heard. It follows the recogniser's own events rather than a meter, which could take the
 * microphone from the recogniser on some phones.
 */
function MicRing(props: { swell: SharedValue<number>; hearing: boolean }) {
  const reach = useAnimatedStyle(() => ({
    opacity: 0.25 + props.swell.value * 0.35,
    transform: [{ scaleX: 1 + props.swell.value * 0.08 }, { scaleY: 1 + props.swell.value * 0.18 }],
  }));
  if (!props.hearing) {
    return (
      <Animated.View
        pointerEvents="none"
        style={[styles.ring, { animationName: BREATHE, animationDuration: '1800ms', animationIterationCount: 'infinite', animationTimingFunction: 'ease-in-out' }]}
      />
    );
  }
  return <Animated.View pointerEvents="none" style={[styles.ring, reach]} />;
}

const styles = StyleSheet.create({
  ring: { position: 'absolute', top: -6, left: -8, right: -8, bottom: -6, borderRadius: 32, backgroundColor: UI.primarySoft, borderWidth: 1.5, borderColor: UI.primary },
  speaker: { marginBottom: SPACE.xxl },
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACE.md },
  flexShrink: { flexShrink: 1 },
  gloss: { fontSize: 14, fontWeight: '700', color: UI.muted, marginTop: SPACE.xxs },
  center: { alignItems: 'center', gap: SPACE.lg },
  mic: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 26, paddingVertical: SPACE.lg },
  micText: { color: '#fff', fontSize: 17, fontWeight: '900' },
  heard: { fontFamily: FONT.hanzi, fontSize: 22, fontWeight: '700' },
  result: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: UI.surface,
    borderWidth: 2,
    borderRadius: RADIUS.xl,
    padding: 14,
  },
  score: { fontSize: 30, fontWeight: '900', minWidth: 76, textAlign: 'center' },
  resultLabel: { fontSize: 13, fontWeight: '900', color: UI.muted, textTransform: 'uppercase', letterSpacing: 0.5 },
  note: { fontSize: 15, fontWeight: '700', color: UI.muted, textAlign: 'center', lineHeight: 22 },
});
