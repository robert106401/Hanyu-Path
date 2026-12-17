import { useReducer, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInRight, FadeOut, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { speakChinese } from '../audio';
import { AnswerCard } from '../components/AnswerCard';
import { Panda } from '../components/characters';
import { useCompact } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { Button, ButtonTone, Chip, Coin, Flame, Heart, Star } from '../components/ui';
import { answerOf, levelOfItem, skillOf, type Answer, type SessionItem } from '../content/lookup';
import { ExerciseKind as K, type Exercise, type HskLevel, type Lesson, type Locale } from '../content/types';
import { pinyinModeFor, ReadingProvider, type ReadingSettings } from '../components/readingMode';
import { Burst, Confetti, Odometer } from '../celebration/effects';
import { EarnedList } from '../celebration/EarnedList';
import { LevelBar } from '../celebration/LevelBar';
import { ct } from '../celebration/strings';
import { ExerciseView } from '../exercises/ExerciseView';
import { t, type StringKey } from '../i18n';
import { playSound, SoundEffect } from '../sfx';
import type { Moment } from '../state/achievements';
import { sessionAccuracy, sessionReducer, sessionStars, sessionXp, startSession, type Session } from '../state/session';
import { COLORS, ThemeStyle, UI } from '../theme';
import { useThemeStyle } from '../appearance/store';
import { tagsOf, type Tag } from '../content/grammarTags';
import { isUmbrellaTag, type WeakRoundStart } from '../state/weakSpots';
import { tagName, wt } from './mistakes/strings';
import { WeakResults } from './mistakes/WeakResults';
import { SkippedReport } from './words/SkippedReport';
import type { SkippedCheck } from './words/wordShelves';
import { popIn, SETTLE, SHEET_IN } from '../components/motion';
import { LeaveSheet } from '../components/LeaveSheet';

/**
 * SessionMode tells a normal lesson apart from a mistake-book review, a spaced (FSRS) word review and a
 * weak-spot round.
 */
export const SessionMode = { Lesson: 'lesson', Review: 'review', Srs: 'srs', Weak: 'weak' } as const;
export type SessionMode = (typeof SessionMode)[keyof typeof SessionMode];

/**
 * AfterSession says where the learner asked to go from the results: home, the next lesson,
 * another weak-spot round, or their weak spots.
 */
export const AfterSession = { Home: 'home', Next: 'next', Again: 'again', WeakSpots: 'weakSpots' } as const;
export type AfterSession = (typeof AfterSession)[keyof typeof AfterSession];

/** SessionResult is what a finished session reports back to saved progress. */
export type SessionResult = { xp: number; ms: number; missed: readonly string[]; keys: readonly string[]; after: AfterSession };

/** SessionOutcome is what a session's summary knows before the learner picks where to go next. */
export type SessionOutcome = Omit<SessionResult, 'after'>;

/** SessionLeft says where a learner left a session early: the question they were on, of how many, and whether hearts ran out. */
export type SessionLeft = { at: number; of: number; key: string; failed: boolean };

type Props = {
  items: readonly SessionItem[];
  mode: SessionMode;
  locale: Locale;
  /** totalXp is the learner's XP before this session, for the level bar on the results screen. */
  totalXp: number;
  onExit: (left: SessionLeft) => void;
  /** onAnswer hears every graded answer of an exercise from the course (not word reviews, whose keys are words). */
  onAnswer?: (key: string, correct: boolean) => void;
  onComplete: (result: SessionResult) => void;
  /** earned lists what saving this outcome would earn besides XP (streak day, level, badges), for the summary to name. */
  earned?: (outcome: SessionOutcome) => readonly Moment[];
  /** weak is the round being played in weak-spot mode, for its results page. */
  weak?: WeakRoundStart;
  /** weakTags are the learner's weak spots as they stand now; a lesson's results name any that are new since it began. */
  weakTags?: readonly Tag[];
  /** next is the lesson the results offer to start straight away, when there is one. */
  next?: Lesson | null;
  /** checking groups the skipped words a word review checks by unit, for the results' report on them. */
  checking?: readonly SkippedCheck[];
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
  const [weakAtStart] = useState(() => props.weakTags ?? []);
  const heartScale = useSharedValue(1);
  const heartStyle = useAnimatedStyle(() => ({ transform: [{ scale: heartScale.value }] }));
  const { phase } = session;
  const [askingToLeave, setAskingToLeave] = useState(false);
  const leave = (failed: boolean) =>
    props.onExit({ at: session.position, of: session.queue.length, key: session.queue[session.position]?.key ?? '', failed });

  if (phase.kind === 'finished' && props.weak) {
    const keys = [...new Set(session.queue.map((i) => i.key))];
    const finish = (after: AfterSession) =>
      props.onComplete({ xp: sessionXp(session), ms: Date.now() - startedAt, missed: session.missed, keys, after });
    return (
      <WeakResults
        focus={props.weak.focus}
        keys={keys}
        missed={session.missed}
        cleared={props.weak.fromBook.filter((k) => !session.missed.includes(k)).length}
        locale={locale}
        onAgain={() => finish(AfterSession.Again)}
        onDone={() => finish(AfterSession.Home)}
      />
    );
  }

  if (phase.kind === 'finished') {
    return (
      <Results
        newWeakSpot={(props.weakTags ?? []).find((tag) => !weakAtStart.includes(tag)) ?? null}
        session={session}
        mode={props.mode}
        locale={locale}
        startedAt={startedAt}
        totalXp={props.totalXp}
        next={props.next ?? null}
        checking={props.checking ?? []}
        earned={props.earned}
        onDone={props.onComplete}
      />
    );
  }

  if (phase.kind === 'failed') {
    return (
      <View style={[styles.screen, styles.end]}>
        <Animated.View entering={popIn()}>
          <Panda size={170} mood="sad" decorative />
        </Animated.View>
        <Text style={styles.endTitle}>{t(locale, 'outOfHearts')}</Text>
        <Text style={styles.endHint}>{t(locale, 'outOfHeartsHint')}</Text>
        <View style={styles.endButtons}>
          <Button label={t(locale, 'retry')} onPress={() => dispatch({ type: 'restarted', items: props.items })} />
          <Button label={t(locale, 'backToPath')} tone={ButtonTone.Quiet} onPress={() => leave(true)} />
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
    if (!correct) heartScale.value = withSequence(withTiming(1.3, { duration: 120 }), withTiming(1, SETTLE));
    props.onAnswer?.(item.key, correct);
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
        <Pressable accessibilityRole="button" accessibilityLabel="Close lesson" onPress={() => (session.position > 0 || phase.kind === 'feedback' ? setAskingToLeave(true) : leave(false))} style={({ pressed }) => [styles.close, pressed && styles.pressed]}>
          <Svg width={22} height={22} viewBox="0 0 24 24">
            <Path d="M5 5l14 14M19 5L5 19" stroke={COLORS.lockedEdge} strokeWidth={3.2} strokeLinecap="round" />
          </Svg>
        </Pressable>
        <ProgressBar value={progress} streak={session.combo} locale={locale} />
        <Animated.View style={[styles.hearts, heartStyle]}>
          <Heart filled={session.hearts > 0} size={28} />
          <Text style={styles.heartCount}>{session.hearts}</Text>
        </Animated.View>
      </View>

      {props.weak && <FocusTag weak={props.weak} itemKey={item.key} locale={locale} />}

      <View style={styles.body}>
        <Animated.View key={session.position} entering={FadeInRight.duration(260)} style={styles.body}>
          <ReadingProvider value={{ ...readingFor(item.key), locale }}>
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
          answer={phase.correct ? null : labelledAnswer(item.exercise)}
          praise={PRAISE[session.position % PRAISE.length]}
          locale={locale}
          onContinue={advance}
        />
      )}

      {askingToLeave && (
        <LeaveSheet
          locale={locale}
          title={t(locale, 'leaveTitle')}
          body={t(locale, 'leaveBody')
            .replace('{n}', String(session.position + (phase.kind === 'feedback' ? 1 : 0)))
            .replace('{total}', String(session.queue.length))}
          leaveLabel={t(locale, 'leave')}
          onStay={() => setAskingToLeave(false)}
          onLeave={() => leave(false)}
        />
      )}
    </View>
  );
}

/**
 * LABELLED_KINDS are the exercises whose answer is one word or sentence the learner had to pick,
 * type or build, so a wrong attempt can name it outright. The others either show their own
 * feedback (speaking) or have no single answer worth repeating (matching, essays, listening for gist).
 */
const LABELLED_KINDS: ReadonlySet<Exercise['kind']> = new Set([
  K.ChooseMeaning,
  K.ChooseHanzi,
  K.Listen,
  K.Tone,
  K.Write,
  K.Build,
  K.Respond,
  K.Chat,
  K.GroupReply,
  K.ListenPassage,
  K.ReadPassage,
  K.Spot,
]);

/** labelledAnswer is the answer a wrong attempt's feedback names, or null when the exercise has none to name. */
const labelledAnswer = (ex: Exercise): Answer | null => (LABELLED_KINDS.has(ex.kind) ? answerOf(ex) : null);


/** MARK_IN fades the verdict mark and mascot in just behind the sheet. */
const MARK_IN = FadeIn.delay(80).duration(160);
/** FocusTag tells the learner, during a weak-spot round, which weak spot the current question works on. */
function FocusTag(props: { weak: WeakRoundStart; itemKey: string; locale: Locale }) {
  const tags = tagsOf(props.itemKey);
  const matching = props.weak.focus.filter((f) => tags.includes(f.tag));
  const focus = matching.find((f) => !isUmbrellaTag(f.tag)) ?? matching[0];
  return (
    <View style={styles.focus}>
      <Chip label={wt(props.locale, 'weakSpots')} bg={UI.locked} ink={UI.muted} />
      {focus && <Chip label={tagName(focus.tag, props.locale)} bg={UI.goldSoft} ink={UI.goldInk} />}
    </View>
  );
}

/**
 * Feedback is the result sheet that slides up after each answer: a verdict with the mascot's
 * reaction. After a wrong answer it also names the correct one, with its pinyin and meaning, so the
 * learner never has to guess which highlight above was right (design rule G8: every mistake teaches).
 * The streak rides on the progress bar, not here.
 */
function Feedback(props: { correct: boolean; answer: Answer | null; praise: StringKey; locale: Locale; onContinue: () => void }) {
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
          {props.answer && (
            <View accessible accessibilityLabel={`${t(locale, 'correctAnswer')}: ${props.answer.hanzi}, ${props.answer.meaning[locale]}`}>
              <Text style={styles.answerLabel}>{t(locale, 'correctAnswer')}</Text>
              <Text style={styles.answerHanzi}>{props.answer.hanzi}</Text>
              <Text style={styles.answerGloss}>
                {props.answer.pinyin} · {props.answer.meaning[locale]}
              </Text>
            </View>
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

/** STREAK_SHOWN is the run of correct answers at which the streak tag appears on the progress bar. */
const STREAK_SHOWN = 3;

/**
 * ProgressBar animates toward the share of the session already done. From three right answers in a row
 * a small streak tag rides the end of the fill, counts up with each right answer, and leaves on a miss.
 */
function ProgressBar(props: { value: number; streak: number; locale: Locale }) {
  const fill = useAnimatedStyle(() => ({ width: withTiming(`${props.value * 100}%`, SETTLE) }), [props.value]);
  // The refined look uses a slim bar without the glossy highlight.
  const refined = useThemeStyle() === ThemeStyle.Refined;
  const [size, setSize] = useState({ track: 0, tag: 0 });
  // The tag's right edge sits on the end of the fill, but never hangs off either end of the track.
  const tagLeft = Math.min(Math.max(props.value * size.track - size.tag + 6, 0), size.track - size.tag);
  const ride = useAnimatedStyle(() => ({ left: withTiming(tagLeft, SETTLE) }), [tagLeft]);
  return (
    <View style={styles.bar} onLayout={(e) => setSize((s) => ({ ...s, track: e.nativeEvent.layout.width }))}>
      <View style={[styles.track, refined && styles.trackSlim]}>
        <Animated.View style={[styles.fill, fill]}>
          {!refined && <View style={styles.shine} />}
        </Animated.View>
      </View>
      {props.streak >= STREAK_SHOWN && (
        <Animated.View
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(200)}
          onLayout={(e) => setSize((s) => ({ ...s, tag: e.nativeEvent.layout.width }))}
          style={[styles.streakTag, ride]}
        >
          <Flame lit size={14} />
          <Animated.View key={props.streak} entering={FadeInDown.duration(200)}>
            <Text style={styles.streakText}>{`${props.streak} ${t(props.locale, 'combo')}`}</Text>
          </Animated.View>
        </Animated.View>
      )}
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
  /** newWeakSpot is a weak spot that appeared during this session, named in one line with a way to it. */
  newWeakSpot: Tag | null;
  /** next is the lesson to go on to; with one, the results lead there and home becomes the quiet choice. */
  next: Lesson | null;
  checking: readonly SkippedCheck[];
  earned?: (outcome: SessionOutcome) => readonly Moment[];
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

  const outcome: SessionOutcome = { xp, ms, missed: session.missed, keys };
  // Worked out once, when the summary opens: the session is over, so what it earns no longer changes.
  const [gains] = useState(() => props.earned?.(outcome) ?? []);

  const finish = (after: AfterSession) => props.onDone({ ...outcome, after });

  return (
    <View style={styles.screen}>
      <Confetti count={stars === 3 ? 40 : 24} />
      <ScrollView style={styles.body} contentContainerStyle={styles.results}>
        <View style={styles.stars}>
          {([1, 2, 3] as const).map((n) => (
            <Animated.View
              key={n}
              entering={popIn(150 + n * 220)}
              style={n === 2 ? styles.starMiddle : undefined}
            >
              {n <= stars && <Burst x="50%" y="50%" color={COLORS.gold} delay={250 + n * 220} radius={46} sparks={10} />}
              <Star filled={n <= stars} size={n === 2 ? (compact ? 64 : 76) : compact ? 48 : 56} />
            </Animated.View>
          ))}
        </View>
        <Animated.View entering={popIn()}>
          <Panda size={compact ? 110 : 150} mood="cheer" decorative />
        </Animated.View>
        <Animated.View entering={FadeIn.delay(250)}>
          <Text style={[styles.endTitle, refined && { color: UI.ink }]}>{t(locale, TITLE_BY_MODE[props.mode] ?? TITLE_BY_STARS[stars])}</Text>
          <Text style={styles.endHint}>太棒了！</Text>
        </Animated.View>
        {session.bestCombo >= 3 && (
          <Animated.View entering={popIn(420)} style={styles.bestRun}>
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
        <EarnedList moments={gains} locale={locale} delay={840} />

        {props.checking.length > 0 && <SkippedReport checks={props.checking} missed={session.missed} locale={locale} delay={840} />}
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
        {props.newWeakSpot && (
          <Animated.View entering={FadeInDown.delay(940)} style={styles.weakNotice}>
            <Text style={styles.weakNoticeText}>{wt(locale, 'newWeakSpot', { name: tagName(props.newWeakSpot, locale) })}</Text>
            <Pressable accessibilityRole="button" onPress={() => finish(AfterSession.WeakSpots)} style={({ pressed }) => pressed && styles.pressed}>
              <Text style={styles.weakNoticeLink}>{wt(locale, 'seeWeakSpots')}</Text>
            </Pressable>
          </Animated.View>
        )}
      </ScrollView>
      {props.next ? (
        <View style={styles.footer}>
          <Text style={styles.upNext} numberOfLines={1}>
            {`${t(locale, 'upNext')} · ${props.next.title[locale]}`}
          </Text>
          <View style={styles.footerRow}>
            <View style={styles.flex}>
              <Button label={t(locale, 'myPath')} tone={ButtonTone.Quiet} onPress={() => finish(AfterSession.Home)} />
            </View>
            <View style={styles.flex}>
              <Button label={t(locale, 'nextLesson')} onPress={() => finish(AfterSession.Next)} />
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.footer}>
          <Button label={t(locale, 'continue')} onPress={() => finish(AfterSession.Home)} />
        </View>
      )}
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
      entering={popIn(props.delay)}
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
  track: { height: 18, borderRadius: 9, backgroundColor: UI.locked, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: COLORS.jade, borderRadius: 9 },
  shine: { position: 'absolute', top: 4, left: 8, right: 8, height: 4, borderRadius: 2, backgroundColor: '#ffffff55' },
  hearts: { flexDirection: 'row', alignItems: 'center', gap: 4, minWidth: 48 },
  heartCount: { color: UI.primaryInk, fontWeight: '900', fontSize: 20 },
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
  answerLabel: { fontSize: 13, fontWeight: '700', marginTop: 4, color: UI.ink },
  answerHanzi: { fontSize: 20, fontWeight: '700', color: UI.ink },
  answerGloss: { fontSize: 14, color: UI.ink },
  bar: { flex: 1, justifyContent: 'center' },
  streakTag: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  streakText: { fontSize: 12, fontWeight: '700', color: COLORS.flame },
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
  reviewTitle: { fontSize: 17, fontWeight: '900' },
  reviewNote: { fontSize: 13, color: UI.muted, fontWeight: '700', textAlign: 'center' },
  missed: { gap: 6 },
  focus: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingHorizontal: 20, paddingBottom: 2 },
  weakNotice: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  weakNoticeText: { flex: 1, fontSize: 14, fontWeight: '700' },
  weakNoticeLink: { fontSize: 14, fontWeight: '900', color: UI.primaryInk },
  footer: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16, borderTopWidth: 2, borderTopColor: UI.line },
  footerRow: { flexDirection: 'row', gap: 12 },
  flex: { flex: 1 },
  upNext: { fontSize: 13, fontWeight: '800', color: UI.muted, textAlign: 'center', marginBottom: 8 },
});
