import { useReducer, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInRight,
  SlideInDown,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
  ZoomIn,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { speakChinese } from '../audio';
import { AnswerCard } from '../components/AnswerCard';
import { Panda } from '../components/characters';
import { useCompact } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { Button, ButtonTone, Chip, Coin, Flame, Heart, Star } from '../components/ui';
import { answerOf, skillOf, type SessionItem } from '../content/lookup';
import type { Locale } from '../content/types';
import { ExerciseView } from '../exercises/ExerciseView';
import { t, type StringKey } from '../i18n';
import { playSound, SoundEffect } from '../sfx';
import { sessionAccuracy, sessionReducer, sessionStars, sessionXp, startSession, type Session } from '../state/session';
import { COLORS } from '../theme';

/** SessionMode tells a normal lesson apart from a mistake-book review and a spaced (FSRS) word review. */
export const SessionMode = { Lesson: 'lesson', Review: 'review', Srs: 'srs' } as const;
export type SessionMode = (typeof SessionMode)[keyof typeof SessionMode];

/** SessionResult is what a finished session reports back to saved progress. */
export type SessionResult = { xp: number; missed: readonly string[]; keys: readonly string[] };

type Props = {
  items: readonly SessionItem[];
  mode: SessionMode;
  locale: Locale;
  onExit: () => void;
  onMistake: (key: string) => void;
  onComplete: (result: SessionResult) => void;
};

const PRAISE: readonly StringKey[] = ['correct', 'praise2', 'praise3'];

/** SessionScreen runs one practice attempt: progress and hearts, the exercise, feedback, then results. */
export function SessionScreen(props: Props) {
  const { locale } = props;
  const [session, dispatch] = useReducer(sessionReducer, props.items, startSession);
  const [startedAt] = useState(() => Date.now());
  const heartScale = useSharedValue(1);
  const heartStyle = useAnimatedStyle(() => ({ transform: [{ scale: heartScale.value }] }));
  const { phase } = session;

  if (phase.kind === 'finished') {
    return <Results session={session} mode={props.mode} locale={locale} startedAt={startedAt} onDone={props.onComplete} />;
  }

  if (phase.kind === 'failed') {
    return (
      <View style={[styles.screen, styles.end]}>
        <Animated.View entering={ZoomIn.springify()}>
          <Panda size={170} mood="sad" />
        </Animated.View>
        <Text style={styles.endTitle}>{t(locale, 'outOfHearts')}</Text>
        <Text style={styles.endHint}>{t(locale, 'outOfHeartsHint')}</Text>
        <View style={styles.endButtons}>
          <Button label={t(locale, 'retry')} onPress={() => dispatch({ type: 'restarted', items: props.items })} />
          <Button label={t(locale, 'backToPath')} tone={ButtonTone.Quiet} onPress={props.onExit} />
        </View>
      </View>
    );
  }

  const item = session.queue[session.position];
  const progress = Math.max(session.position / session.queue.length, 0.03);

  const onGraded = (correct: boolean) => {
    playSound(correct ? SoundEffect.Correct : SoundEffect.Wrong);
    const answer = answerOf(item.exercise);
    if (answer) speakChinese(answer.hanzi);
    if (!correct) {
      heartScale.value = withSequence(withTiming(1.5, { duration: 120 }), withSpring(1));
      props.onMistake(item.key);
    }
    dispatch({ type: 'graded', correct });
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close lesson" onPress={props.onExit} style={styles.close}>
          <Svg width={22} height={22} viewBox="0 0 24 24">
            <Path d="M5 5l14 14M19 5L5 19" stroke={COLORS.lockedEdge} strokeWidth={3.2} strokeLinecap="round" />
          </Svg>
        </Pressable>
        <ProgressBar value={progress} />
        <Animated.View style={[styles.hearts, heartStyle]}>
          <Heart filled={session.hearts > 0} size={28} />
          <Text style={styles.heartCount}>{session.hearts}</Text>
        </Animated.View>
      </View>

      <View style={styles.body}>
        <Animated.View key={session.position} entering={FadeInRight.duration(260)} style={styles.body}>
          <ExerciseView
            exercise={item.exercise}
            locale={locale}
            graded={phase.kind === 'feedback'}
            onGraded={onGraded}
            onAdvance={() => dispatch({ type: 'advanced' })}
          />
        </Animated.View>
      </View>

      {phase.kind === 'feedback' && (
        <Feedback
          correct={phase.correct}
          combo={session.combo}
          praise={PRAISE[session.position % PRAISE.length]}
          item={item}
          locale={locale}
          onContinue={() => dispatch({ type: 'advanced' })}
        />
      )}
    </View>
  );
}

/**
 * Feedback is the result sheet that slides up after each answer: a verdict
 * with the mascot's reaction, a streak of correct answers, and the correct
 * answer with audio so every answer, right or wrong, teaches something.
 */
function Feedback(props: {
  correct: boolean;
  combo: number;
  praise: StringKey;
  item: SessionItem;
  locale: Locale;
  onContinue: () => void;
}) {
  const { correct, locale } = props;
  const compact = useCompact();
  const answer = answerOf(props.item.exercise);
  const tone = correct
    ? { bg: COLORS.jadeSoft, main: COLORS.jade, ink: COLORS.jadeEdge }
    : { bg: COLORS.badSoft, main: COLORS.bad, ink: COLORS.badEdge };
  return (
    <Animated.View entering={SlideInDown.springify().damping(18)} style={[styles.feedback, { backgroundColor: tone.bg }]}>
      <View style={styles.verdictRow}>
        <Animated.View entering={ZoomIn.delay(100).springify()} style={[styles.badge, { backgroundColor: tone.main }]}>
          <Svg width={26} height={26} viewBox="0 0 24 24">
            <Path
              d={correct ? 'M5 12.5l4.5 4.5L19 7.5' : 'M6 6l12 12M18 6L6 18'}
              stroke="#fff"
              strokeWidth={3.4}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Animated.View>
        <View style={styles.verdictText}>
          <Text style={[styles.verdict, { color: tone.ink }]}>{correct ? t(locale, props.praise) : t(locale, 'wrong')}</Text>
          {correct && props.combo >= 3 && (
            <Animated.View entering={FadeIn.delay(200)} style={styles.combo}>
              <Flame lit size={18} />
              <Text style={styles.comboText}>
                {props.combo} {t(locale, 'combo')}
              </Text>
            </Animated.View>
          )}
          {!correct && <Text style={[styles.answerLabel, { color: tone.ink }]}>{t(locale, 'correctAnswer')}</Text>}
        </View>
        {!compact && (
          <Animated.View entering={ZoomIn.delay(160).springify()} style={styles.reaction}>
            <Panda size={64} mood={correct ? 'cheer' : 'sad'} />
          </Animated.View>
        )}
      </View>
      {answer && (
        <Animated.View entering={FadeInDown.delay(120).duration(220)}>
          <AnswerCard answer={answer} locale={locale} tint={tone.main} compact={compact} audio={false} />
        </Animated.View>
      )}
      <Button label={t(locale, 'continue')} tone={correct ? ButtonTone.Good : ButtonTone.Bad} onPress={props.onContinue} />
    </Animated.View>
  );
}

/** ProgressBar animates toward the share of the session already done. */
function ProgressBar(props: { value: number }) {
  const fill = useAnimatedStyle(() => ({ width: withSpring(`${props.value * 100}%`, { damping: 18 }) }), [props.value]);
  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, fill]}>
        <View style={styles.shine} />
      </Animated.View>
    </View>
  );
}

const CONFETTI = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37) % 100}%` as const,
  top: (i * 53) % 200,
  color: [COLORS.red, COLORS.gold, COLORS.sky, COLORS.jade, COLORS.flame][i % 5],
  rotate: `${(i * 47) % 180}deg`,
  delay: (i % 9) * 60,
  round: i % 3 === 0,
}));

const formatDuration = (ms: number): string => {
  const total = Math.max(1, Math.round(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

/** TITLE_BY_MODE overrides the star-based title for review sessions. */
const TITLE_BY_MODE: Partial<Record<SessionMode, StringKey>> = { review: 'reviewSession', srs: 'reviewDue' };

const TITLE_BY_STARS: Record<1 | 2 | 3, StringKey> = { 3: 'perfectTitle', 2: 'lessonDone', 1: 'lessonDone' };

/**
 * Results is the end-of-session report: a star rating, XP, accuracy and time,
 * then the answers the learner missed (now in the mistake book) or, in a
 * review, the mistakes that were cleared.
 */
function Results(props: {
  session: Session;
  mode: SessionMode;
  locale: Locale;
  startedAt: number;
  onDone: (result: SessionResult) => void;
}) {
  const { session, locale } = props;
  const [duration] = useState(() => formatDuration(Date.now() - props.startedAt));
  const compact = useCompact();
  const stars = sessionStars(session);
  const xp = sessionXp(session);
  const keys = [...new Set(session.queue.map((i) => i.key))];
  const review = props.mode === SessionMode.Review;
  const listed = review ? keys.filter((k) => !session.missed.includes(k)) : session.missed;
  const listTitle = review ? t(locale, 'cleared') : `${t(locale, 'yourMistakes')} · ${session.missed.length}`;

  const finish = () => {
    playSound(SoundEffect.Complete);
    props.onDone({ xp, missed: session.missed, keys });
  };

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.body} contentContainerStyle={styles.results}>
        <View style={styles.confetti} pointerEvents="none">
          {CONFETTI.map((c, i) => (
            <Animated.View
              key={i}
              entering={ZoomIn.delay(c.delay).springify()}
              style={[
                styles.piece,
                { left: c.left, top: c.top, backgroundColor: c.color, transform: [{ rotate: c.rotate }] },
                c.round && styles.round,
              ]}
            />
          ))}
        </View>
        <View style={styles.stars}>
          {([1, 2, 3] as const).map((n) => (
            <Animated.View
              key={n}
              entering={ZoomIn.delay(150 + n * 160)
                .springify()
                .damping(9)}
              style={n === 2 ? styles.starMiddle : undefined}
            >
              <Star filled={n <= stars} size={n === 2 ? (compact ? 64 : 76) : compact ? 48 : 56} />
            </Animated.View>
          ))}
        </View>
        <Animated.View entering={ZoomIn.springify().damping(10)}>
          <Panda size={compact ? 110 : 150} mood="cheer" />
        </Animated.View>
        <Animated.View entering={FadeIn.delay(250)}>
          <Text style={styles.endTitle}>{t(locale, TITLE_BY_MODE[props.mode] ?? TITLE_BY_STARS[stars])}</Text>
          <Text style={styles.endHint}>太棒了！</Text>
        </Animated.View>

        <View style={styles.stats}>
          <StatTile
            delay={500}
            label={t(locale, 'xpEarned')}
            value={`+${xp}`}
            color={COLORS.gold}
            edge={COLORS.goldEdge}
            icon={<Coin size={22} />}
          />
          <StatTile
            delay={620}
            label={t(locale, 'accuracy')}
            value={`${sessionAccuracy(session)}%`}
            color={COLORS.jade}
            edge={COLORS.jadeEdge}
          />
          <StatTile delay={740} label={t(locale, 'time')} value={duration} color={COLORS.sky} edge={COLORS.skyEdge} />
        </View>

        {listed.length === 0 && !review ? (
          <Animated.View entering={FadeInDown.delay(860)} style={styles.perfect}>
            <Star filled size={24} />
            <Text style={styles.perfectText}>{t(locale, 'perfect')}</Text>
          </Animated.View>
        ) : (
          <Animated.View entering={FadeInDown.delay(860)} style={styles.review}>
            <Text style={styles.reviewTitle}>{listTitle}</Text>
            {listed.map((key) => {
              const item = session.queue.find((i) => i.key === key);
              return item && <MissedRow key={key} item={item} locale={locale} />;
            })}
            {props.mode === SessionMode.Lesson && <Text style={styles.reviewNote}>{t(locale, 'savedToBook')}</Text>}
          </Animated.View>
        )}
      </ScrollView>
      <View style={styles.footer}>
        <Button label={t(locale, 'continue')} onPress={finish} />
      </View>
    </View>
  );
}

function MissedRow(props: { item: SessionItem; locale: Locale }) {
  const answer = answerOf(props.item.exercise);
  const skill = skillOf(props.item.exercise);
  if (!answer) return null;
  return (
    <View style={styles.missed}>
      {skill && <Chip label={t(props.locale, skill)} bg={COLORS.skySoft} ink={COLORS.skyEdge} />}
      <AnswerCard answer={answer} locale={props.locale} compact audio={false} />
    </View>
  );
}

function StatTile(props: { label: string; value: string; color: string; edge: string; icon?: ReactNode; delay: number }) {
  return (
    <Animated.View
      entering={ZoomIn.delay(props.delay).springify()}
      style={[styles.stat, { backgroundColor: props.color, borderColor: props.edge }]}
    >
      <Text style={styles.statLabel}>{props.label}</Text>
      <View style={styles.statInner}>
        {props.icon}
        <Text style={[styles.statValue, { color: props.edge }]}>{props.value}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 10 },
  close: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  track: { flex: 1, height: 18, borderRadius: 9, backgroundColor: COLORS.locked, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: COLORS.jade, borderRadius: 9 },
  shine: { position: 'absolute', top: 4, left: 8, right: 8, height: 4, borderRadius: 2, backgroundColor: '#ffffff55' },
  hearts: { flexDirection: 'row', alignItems: 'center', gap: 4, minWidth: 48 },
  heartCount: { color: COLORS.red, fontWeight: '900', fontSize: 19 },
  body: { flex: 1 },
  feedback: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 18,
    gap: 12,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  verdictRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  badge: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  verdictText: { flex: 1, gap: 2 },
  verdict: { fontSize: 24, fontWeight: '900' },
  answerLabel: { fontSize: 14, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  combo: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  comboText: { fontSize: 15, fontWeight: '900', color: COLORS.flame },
  reaction: { marginVertical: -12 },
  end: { alignItems: 'center', justifyContent: 'center', padding: 24, gap: 18 },
  endTitle: { fontSize: 30, fontWeight: '900', textAlign: 'center', color: COLORS.goldEdge },
  endHint: { fontSize: 17, color: COLORS.muted, textAlign: 'center', fontWeight: '700' },
  endButtons: { alignSelf: 'stretch', gap: 12, marginTop: 8 },
  results: { alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 24, gap: 14 },
  confetti: { position: 'absolute', top: 10, left: 0, right: 0, height: 220 },
  piece: { position: 'absolute', width: 10, height: 16, borderRadius: 3 },
  round: { width: 12, height: 12, borderRadius: 6 },
  stars: { flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  starMiddle: { marginBottom: 14 },
  stats: { flexDirection: 'row', gap: 10, alignSelf: 'stretch', justifyContent: 'center' },
  stat: { borderWidth: 2, borderRadius: 16, overflow: 'hidden', flex: 1, maxWidth: 150 },
  statLabel: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: '900',
    fontSize: 11,
    paddingVertical: 4,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  statInner: {
    backgroundColor: COLORS.card,
    margin: 2,
    marginTop: 0,
    borderRadius: 13,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  statValue: { fontSize: 22, fontWeight: '900' },
  perfect: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.goldSoft,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  perfectText: { fontWeight: '900', color: COLORS.goldEdge, fontSize: 15 },
  review: { alignSelf: 'stretch', gap: 10, marginTop: 4 },
  reviewTitle: { fontSize: 18, fontWeight: '900' },
  reviewNote: { fontSize: 13, color: COLORS.muted, fontWeight: '700', textAlign: 'center' },
  missed: { gap: 6 },
  footer: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16, borderTopWidth: 2, borderTopColor: COLORS.line },
});
