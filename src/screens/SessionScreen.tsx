import { useReducer, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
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
import { answerOf, levelOfItem, skillOf, type SessionItem } from '../content/lookup';
import type { HskLevel, Locale } from '../content/types';
import { pinyinModeFor, ReadingProvider, type ReadingSettings } from '../components/readingMode';
import { Burst, Confetti, Odometer } from '../celebration/effects';
import { LevelBar } from '../celebration/LevelBar';
import { ct } from '../celebration/strings';
import { ExerciseView } from '../exercises/ExerciseView';
import { t, type StringKey } from '../i18n';
import { playSound, SoundEffect } from '../sfx';
import { sessionAccuracy, sessionReducer, sessionStars, sessionXp, startSession, type Session } from '../state/session';
import { COLORS, ThemeStyle, UI } from '../theme';
import { useThemeStyle } from '../appearance/store';

/** SessionMode tells a normal lesson apart from a mistake-book review and a spaced (FSRS) word review. */
export const SessionMode = { Lesson: 'lesson', Review: 'review', Srs: 'srs' } as const;
export type SessionMode = (typeof SessionMode)[keyof typeof SessionMode];

/** SessionResult is what a finished session reports back to saved progress. */
export type SessionResult = { xp: number; ms: number; missed: readonly string[]; keys: readonly string[] };

type Props = {
  items: readonly SessionItem[];
  mode: SessionMode;
  locale: Locale;
  /** totalXp is the learner's XP before this session, for the level bar on the results screen. */
  totalXp: number;
  onExit: () => void;
  onMistake: (key: string) => void;
  onComplete: (result: SessionResult) => void;
};

/**
 * readingFor sets pinyin and new-word marks from the level of the unit an item comes from, so the
 * life, work and study lines thin out pinyin by level exactly as the HSK course does.
 */
const readingFor = (key: string): ReadingSettings => {
  const level = levelOfItem(key);
  return { level, pinyin: pinyinModeFor(level) };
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
    return (
      <Results
        session={session}
        mode={props.mode}
        locale={locale}
        startedAt={startedAt}
        totalXp={props.totalXp}
        onDone={props.onComplete}
      />
    );
  }

  if (phase.kind === 'failed') {
    return (
      <View style={[styles.screen, styles.end]}>
        <Animated.View entering={ZoomIn.springify()}>
          <Panda size={170} mood="sad" decorative />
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

  // The finishing chime plays on the tap that opens the results, so it lands with the stars.
  const advance = () => {
    if (session.hearts > 0 && session.position + 1 >= session.queue.length) playSound(SoundEffect.Complete);
    dispatch({ type: 'advanced' });
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close lesson" onPress={props.onExit} style={({ pressed }) => [styles.close, pressed && styles.pressed]}>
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
          <ReadingProvider value={readingFor(item.key)}>
            <ExerciseView
              exercise={item.exercise}
              locale={locale}
              graded={phase.kind === 'feedback'}
              onGraded={onGraded}
              onAdvance={advance}
            />
          </ReadingProvider>
        </Animated.View>
      </View>

      {phase.kind === 'feedback' && (
        <Feedback
          correct={phase.correct}
          combo={session.combo}
          praise={PRAISE[session.position % PRAISE.length]}
          locale={locale}
          onContinue={advance}
        />
      )}
    </View>
  );
}

/** SHEET_IN is the feedback sheet's entrance: a short, eased rise with no overshoot, calm enough to see after every answer. */
const SHEET_IN = SlideInDown.duration(200).easing(Easing.out(Easing.cubic));

/** MARK_IN fades the verdict mark and mascot in just behind the sheet. */
const MARK_IN = FadeIn.delay(80).duration(160);

/**
 * Feedback is the result sheet that slides up after each answer: a verdict
 * with the mascot's reaction and a streak of correct answers. It carries
 * no answer text: the question above already highlights the right option.
 */
function Feedback(props: { correct: boolean; combo: number; praise: StringKey; locale: Locale; onContinue: () => void }) {
  const { correct, locale } = props;
  const compact = useCompact();
  const tone = correct
    ? { bg: UI.goodSoft, main: COLORS.jade, ink: COLORS.jadeEdge }
    : { bg: UI.badSoft, main: COLORS.bad, ink: COLORS.badEdge };
  return (
    <Animated.View entering={SHEET_IN} style={[styles.feedback, { backgroundColor: tone.bg }]}>
      <View style={styles.verdictRow}>
        <Animated.View entering={MARK_IN} style={[styles.badge, { backgroundColor: tone.main }]}>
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
            <Animated.View entering={MARK_IN} style={styles.combo}>
              <Flame lit size={18} />
              <Text style={styles.comboText}>
                {props.combo} {t(locale, 'combo')}
              </Text>
            </Animated.View>
          )}
        </View>
        {!compact && (
          <Animated.View entering={MARK_IN} style={styles.reaction}>
            <Panda size={64} mood={correct ? 'cheer' : 'sad'} decorative />
          </Animated.View>
        )}
      </View>
      <Button label={t(locale, 'continue')} tone={correct ? ButtonTone.Good : ButtonTone.Bad} onPress={props.onContinue} />
    </Animated.View>
  );
}

/** ProgressBar animates toward the share of the session already done. */
function ProgressBar(props: { value: number }) {
  const fill = useAnimatedStyle(() => ({ width: withSpring(`${props.value * 100}%`, { damping: 18 }) }), [props.value]);
  // The refined look uses a slim bar without the glossy highlight.
  const refined = useThemeStyle() === ThemeStyle.Refined;
  return (
    <View style={[styles.track, refined && styles.trackSlim]}>
      <Animated.View style={[styles.fill, fill]}>
        {!refined && <View style={styles.shine} />}
      </Animated.View>
    </View>
  );
}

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
  totalXp: number;
  onDone: (result: SessionResult) => void;
}) {
  const { session, locale } = props;
  const [ms] = useState(() => Date.now() - props.startedAt);
  const duration = formatDuration(ms);
  const compact = useCompact();
  const refined = useThemeStyle() === ThemeStyle.Refined;
  const stars = sessionStars(session);
  const xp = sessionXp(session);
  const keys = [...new Set(session.queue.map((i) => i.key))];
  const review = props.mode === SessionMode.Review;
  const listed = review ? keys.filter((k) => !session.missed.includes(k)) : session.missed;
  const listTitle = review ? t(locale, 'cleared') : `${t(locale, 'yourMistakes')} · ${session.missed.length}`;

  const finish = () => props.onDone({ xp, ms, missed: session.missed, keys });

  return (
    <View style={styles.screen}>
      <Confetti count={stars === 3 ? 40 : 24} />
      <ScrollView style={styles.body} contentContainerStyle={styles.results}>
        <View style={styles.stars}>
          {([1, 2, 3] as const).map((n) => (
            <Animated.View
              key={n}
              entering={ZoomIn.delay(150 + n * 220)
                .springify()
                .damping(7)}
              style={n === 2 ? styles.starMiddle : undefined}
            >
              {n <= stars && <Burst x="50%" y="50%" color={COLORS.gold} delay={250 + n * 220} radius={46} sparks={10} />}
              <Star filled={n <= stars} size={n === 2 ? (compact ? 64 : 76) : compact ? 48 : 56} />
            </Animated.View>
          ))}
        </View>
        <Animated.View entering={ZoomIn.springify().damping(10)}>
          <Panda size={compact ? 110 : 150} mood="cheer" decorative />
        </Animated.View>
        <Animated.View entering={FadeIn.delay(250)}>
          <Text style={[styles.endTitle, refined && { color: UI.ink }]}>{t(locale, TITLE_BY_MODE[props.mode] ?? TITLE_BY_STARS[stars])}</Text>
          <Text style={styles.endHint}>太棒了！</Text>
        </Animated.View>
        {session.bestCombo >= 3 && (
          <Animated.View entering={ZoomIn.delay(420).springify()} style={styles.bestRun}>
            <Flame lit size={18} />
            <Text style={styles.bestRunText}>{ct(locale, 'bestRun', { n: session.bestCombo })}</Text>
          </Animated.View>
        )}

        <View style={styles.stats}>
          <StatTile
            delay={500}
            label={t(locale, 'xpEarned')}
            value={<Odometer from={0} to={xp} prefix="+" size={22} color={COLORS.goldEdge} delay={700} />}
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
        <Animated.View entering={FadeInDown.delay(820)} style={styles.levelBar}>
          <LevelBar xp={props.totalXp + xp} gained={xp} locale={locale} delay={1000} />
        </Animated.View>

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
      {skill && <Chip label={t(props.locale, skill)} bg={UI.skySoft} ink={COLORS.skyEdge} />}
      <AnswerCard answer={answer} locale={props.locale} compact audio={false} />
    </View>
  );
}

function StatTile(props: { label: string; value: ReactNode; color: string; edge: string; icon?: ReactNode; delay: number }) {
  // The refined look keeps tiles white with a hairline, and the colour only in the label.
  const refined = useThemeStyle() === ThemeStyle.Refined;
  return (
    <Animated.View
      entering={ZoomIn.delay(props.delay).springify()}
      style={[styles.stat, refined ? styles.statQuiet : { backgroundColor: props.color, borderColor: props.edge }]}
    >
      <Text style={[styles.statLabel, refined && { color: props.edge }]}>{props.label}</Text>
      <View style={styles.statInner}>
        {props.icon}
        {typeof props.value === 'string' ? <Text style={[styles.statValue, { color: props.edge }]}>{props.value}</Text> : props.value}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 10 },
  close: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6, backgroundColor: UI.locked },
  trackSlim: { height: 12, borderRadius: 6 },
  track: { flex: 1, height: 18, borderRadius: 9, backgroundColor: UI.locked, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: COLORS.jade, borderRadius: 9 },
  shine: { position: 'absolute', top: 4, left: 8, right: 8, height: 4, borderRadius: 2, backgroundColor: '#ffffff55' },
  hearts: { flexDirection: 'row', alignItems: 'center', gap: 4, minWidth: 48 },
  heartCount: { color: UI.primary, fontWeight: '900', fontSize: 19 },
  body: { flex: 1 },
  feedback: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: -4 },
    elevation: 8,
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
  combo: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  comboText: { fontSize: 15, fontWeight: '900', color: COLORS.flame },
  reaction: { marginVertical: -12 },
  end: { alignItems: 'center', justifyContent: 'center', padding: 24, gap: 18 },
  endTitle: { fontSize: 30, fontWeight: '900', textAlign: 'center', color: UI.goldInk },
  endHint: { fontSize: 17, color: UI.muted, textAlign: 'center', fontWeight: '700' },
  endButtons: { alignSelf: 'stretch', gap: 12, marginTop: 8 },
  results: { alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 24, gap: 14 },
  bestRun: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFF0E0',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  bestRunText: { fontWeight: '900', color: COLORS.flame, fontSize: 14 },
  levelBar: { alignSelf: 'stretch' },
  stars: { flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  starMiddle: { marginBottom: 14 },
  stats: { flexDirection: 'row', gap: 10, alignSelf: 'stretch', justifyContent: 'center' },
  statQuiet: { borderWidth: 1.5, borderColor: UI.line, backgroundColor: UI.surface, paddingTop: 4 },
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
    backgroundColor: UI.surface,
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
    backgroundColor: UI.goldSoft,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  perfectText: { fontWeight: '900', color: UI.goldInk, fontSize: 15 },
  review: { alignSelf: 'stretch', gap: 10, marginTop: 4 },
  reviewTitle: { fontSize: 18, fontWeight: '900' },
  reviewNote: { fontSize: 13, color: UI.muted, fontWeight: '700', textAlign: 'center' },
  missed: { gap: 6 },
  footer: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16, borderTopWidth: 2, borderTopColor: UI.line },
});
