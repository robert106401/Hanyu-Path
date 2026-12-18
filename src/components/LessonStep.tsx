import Animated, { Easing, FadeIn, Keyframe } from 'react-native-reanimated';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from './Text';
import { EASE_OUT, popIn } from './motion';
import { getWord } from '../content/words';
import type { Gloss, Lesson, Locale } from '../content/types';
import { t } from '../i18n';
import { pt } from '../screens/placement/copy';
import { LessonState } from '../state/course';
import { RADIUS, SPACE, UI } from '../theme';

/** STEP is the height of one lesson row in the lesson timeline, gap included. */
export const STEP = 74;
/** STEP_CARD is the height of a timeline lesson card; its middle is where the stop is centred. */
export const STEP_CARD = 62;

const STEP_COPY = {
  mixedPractice: { en: 'Mixed practice of the whole unit', id: 'Latihan campuran satu unit' },
  words: { en: 'words', id: 'kata' },
} satisfies Record<string, Gloss>;

/** LockIcon is the small padlock on a locked lesson or level. */
export function LockIcon(props: { color: string; size?: number }) {
  const size = props.size ?? 12;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M7 10V7a5 5 0 0 1 10 0v3" stroke={props.color} strokeWidth={3} fill="none" />
      <Path d="M5 10h14v11H5z" fill={props.color} />
    </Svg>
  );
}

/** CheckIcon is the small tick on a finished lesson or level. */
export function CheckIcon(props: { color: string; size?: number }) {
  const size = props.size ?? 12;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={props.color} strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/**
 * LessonStep is one lesson in the refined look's timeline: a numbered stop on a rail
 * beside a card with the lesson's title and the words it teaches. The current lesson
 * is outlined and carries the start button; locked ones are greyed out.
 */
export function LessonStep(props: {
  lesson: Lesson;
  number: number;
  last: boolean;
  locale: Locale;
  state: LessonState;
  /** arrival marks the stop just left or just reached, when the learner comes back from finishing a lesson. */
  arrival?: Arrival;
  /** onPress starts the lesson, or offers a jump test past a locked one; without it the step does nothing. */
  onPress?: () => void;
}) {
  const { lesson, locale, state } = props;
  const done = state === LessonState.Done;
  const leaving = done && props.arrival === Arrival.Left;
  const reaching = state === LessonState.Current && props.arrival === Arrival.Reached;
  // A stop being reached starts plain and lights up as the dot arrives.
  const current = state === LessonState.Current && !reaching;
  const locked = state === LessonState.Locked;
  const skipped = state === LessonState.Skipped;
  const words = lesson.teaches.map((id) => getWord(id).hanzi);
  const about = words.length === 0
    ? STEP_COPY.mixedPractice[locale]
    : `${words.length} ${STEP_COPY.words[locale]} · ${words.slice(0, 4).join(' ')}${words.length > 4 ? ' …' : ''}`;
  const detail = skipped ? `${pt(locale, 'skippedTag')} · ${about}` : about;
  return (
    <View style={styles.step}>
      <View style={styles.rail}>
        {!props.last && <View style={[styles.railLine, done && !leaving && { backgroundColor: UI.primary }]} />}
        {!props.last && leaving && (
          <View style={[styles.railLine, styles.railClip]}>
            <Animated.View entering={RAIL_FILL} style={styles.railFill} />
          </View>
        )}
        {!props.last && leaving && <Animated.View entering={RIDER} style={styles.rider} />}
        <View
          style={[
            styles.stop,
            done && !leaving && { backgroundColor: UI.primary, borderColor: UI.primary },
            (current || leaving) && { borderColor: UI.primary, backgroundColor: UI.surface },
            skipped && styles.stopSkipped,
          ]}
        >
          {skipped ? (
            <CheckIcon color={UI.primary} />
          ) : done && !leaving ? (
            <CheckIcon color="#fff" />
          ) : (
            <Text style={[styles.stopText, current && { color: UI.primaryInk }]}>{props.number}</Text>
          )}
          {leaving && (
            <Animated.View entering={popIn(ARRIVAL.start)} style={[styles.stopCover, { backgroundColor: UI.primary }]}>
              <CheckIcon color="#fff" />
            </Animated.View>
          )}
          {reaching && (
            <Animated.View entering={LIGHT_UP} style={[styles.stopCover, styles.stopCoverRing]}>
              <Text style={[styles.stopText, { color: UI.primaryInk }]}>{props.number}</Text>
            </Animated.View>
          )}
        </View>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={lesson.title[locale]}
        disabled={!props.onPress}
        onPress={props.onPress}
        style={({ pressed }) => [
          styles.stepCard,
          current && styles.stepCardOn,
          locked && styles.stepCardLocked,
          pressed && { opacity: 0.85 },
        ]}
      >
        {leaving && <Animated.View entering={GLOW_OFF} pointerEvents="none" style={[styles.stepGlow, styles.stepCardOn, styles.gone]} />}
        {reaching && <Animated.View entering={LIGHT_UP} pointerEvents="none" style={[styles.stepGlow, styles.stepCardOn]} />}
        <View style={styles.stepText}>
          <Text numberOfLines={1} style={[styles.stepTitle, locked && { color: UI.muted }]}>
            {lesson.title[locale]}
          </Text>
          <Text numberOfLines={1} style={styles.stepDetail}>
            {detail}
          </Text>
        </View>
        {(current || reaching) && (
          <Animated.View entering={reaching ? LIGHT_UP : undefined} style={styles.stepStart}>
            <Text style={styles.stepStartText}>{t(locale, 'start')}</Text>
          </Animated.View>
        )}
        {locked && <LockIcon color={UI.lockedEdge} />}
      </Pressable>
    </View>
  );
}

/**
 * Arrival is a stop's part in the move after a first-time finish: the stop just left fills and ticks,
 * a dot runs down the rail to the next stop, and that stop and its card light up as the dot arrives.
 */
export const Arrival = { Left: 'left', Reached: 'reached' } as const;
export type Arrival = (typeof Arrival)[keyof typeof Arrival];

/**
 * ARRIVAL is the move's timing in ms: a pause for the screen to settle, the tick, the run down the rail and
 * the light-up. It all eases to a stop with no overshoot, in about a second and a half.
 */
const ARRIVAL = { start: 250, tick: 240, run: 640, light: 320 };
const RUN_AT = ARRIVAL.start + ARRIVAL.tick;
const REACH_AT = RUN_AT + ARRIVAL.run;
/** RUN eases in and out, like a train leaving one station and pulling into the next. */
const RUN = Easing.inOut(Easing.cubic);

/** RAIL_FILL draws the line between the two stops, top to bottom, behind the running dot. */
const RAIL_FILL = new Keyframe({
  0: { transform: [{ translateY: -STEP }] },
  100: { transform: [{ translateY: 0 }], easing: RUN },
})
  .delay(RUN_AT)
  .duration(ARRIVAL.run);

/** RIDER is the dot that runs from the stop just left to the next one, then fades into it. */
const RIDER = new Keyframe({
  0: { opacity: 0, transform: [{ translateY: 0 }] },
  8: { opacity: 1, transform: [{ translateY: STEP * 0.04 }] },
  80: { opacity: 1, transform: [{ translateY: STEP }], easing: RUN },
  100: { opacity: 0, transform: [{ translateY: STEP }] },
})
  .delay(RUN_AT)
  .duration(ARRIVAL.run * 1.25);

/** LIGHT_UP fades in the reached stop's ring, card outline and Start button as the dot arrives. */
const LIGHT_UP = FadeIn.delay(REACH_AT).duration(ARRIVAL.light).easing(EASE_OUT);

/** GLOW_OFF lets the outline leave the card just finished as its stop ticks; the glow's own style keeps it gone afterwards. */
const GLOW_OFF = new Keyframe({ 0: { opacity: 1 }, 100: { opacity: 0, easing: EASE_OUT } })
  .delay(ARRIVAL.start)
  .duration(ARRIVAL.tick + ARRIVAL.run / 2);

const styles = StyleSheet.create({
  stopSkipped: { borderColor: UI.primary, borderStyle: 'dashed', backgroundColor: UI.surface },
  step: { flexDirection: 'row', height: STEP },
  rail: { width: 40, alignItems: 'center' },
  railLine: { position: 'absolute', top: STEP_CARD / 2, bottom: -STEP_CARD / 2, width: 2, backgroundColor: UI.line },
  railClip: { backgroundColor: 'transparent', overflow: 'hidden' },
  railFill: { position: 'absolute', top: 0, left: 0, right: 0, height: STEP, backgroundColor: UI.primary },
  // The running dot starts on the stop just left: its centre on the rail, level with the stop's centre.
  rider: {
    position: 'absolute',
    top: STEP_CARD / 2 - 5,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: UI.primary,
    borderWidth: 2,
    borderColor: UI.surface,
  },
  stopCover: { position: 'absolute', top: -2, left: -2, right: -2, bottom: -2, borderRadius: RADIUS.lg, alignItems: 'center', justifyContent: 'center' },
  stopCoverRing: { borderWidth: 2, borderColor: UI.primary, backgroundColor: UI.surface },
  gone: { opacity: 0 },
  stepGlow: { position: 'absolute', top: -1.5, left: -1.5, right: -1.5, bottom: -1.5, borderRadius: RADIUS.lg },
  stop: {
    marginTop: STEP_CARD / 2 - 14,
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: UI.stroke,
    backgroundColor: UI.locked,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopText: { fontSize: 13, fontWeight: '700', color: UI.muted },
  stepCard: {
    flex: 1,
    height: STEP_CARD,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.md,
    marginLeft: SPACE.sm,
    paddingHorizontal: 14,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  stepCardOn: { borderColor: UI.primary, borderWidth: 2, backgroundColor: UI.primarySoft },
  stepCardLocked: { backgroundColor: 'transparent' },
  stepText: { flex: 1, gap: SPACE.xxs },
  stepTitle: { fontSize: 15, fontWeight: '600' },
  stepDetail: { fontSize: 13, color: UI.muted },
  stepStart: { backgroundColor: UI.primary, borderRadius: RADIUS.md, paddingHorizontal: 14, paddingVertical: SPACE.sm },
  stepStartText: { color: '#fff', fontSize: 14, fontWeight: '700' },
});
