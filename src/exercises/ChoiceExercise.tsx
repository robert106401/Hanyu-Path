import { useState, type ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming, type AnimatedStyle } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { popIn, SETTLE } from '../components/motion';
import { ExerciseLayout } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { Button, Press3D, RubyLine } from '../components/ui';
import { shuffled } from '../content/sentence';
import type { Sentence } from '../content/types';
import { COLORS, UI, FONT, SPACE, RADIUS } from '../theme';

/** Choice is one tappable answer: a main line plus an optional small line (pinyin or translation). */
/**
 * Choice is one answer card. Given the sentence, its pinyin sits word by word above the hanzi; otherwise sub is pinyin, set above the main text as in the prompts; meaning is a
 * translation shown only once the answer is graded, so it teaches without giving the answer away.
 */
export type Choice = { key: string; main: string; sub?: string; sentence?: Sentence; meaning?: string; picture?: ReactNode };

/**
 * ChoiceLayout picks between a list of wide cards, a tighter list for questions under
 * a passage (so the text keeps more room) and a grid of big hanzi tiles.
 */
export const ChoiceLayout = { List: 'list', Compact: 'compact', Hanzi: 'hanzi' } as const;
export type ChoiceLayout = (typeof ChoiceLayout)[keyof typeof ChoiceLayout];

type Props = {
  title: string;
  prompt: ReactNode;
  choices: readonly Choice[];
  layout: ChoiceLayout;
  answerKey: string;
  checkLabel: string;
  graded: boolean;
  onGraded: (correct: boolean) => void;
  /** onChecked hears which choice was checked, for exercises that react to a wrong pick. */
  onChecked?: (key: string) => void;
};

/**
 * ChoiceExercise powers every pick-one exercise (meaning, hanzi, listening,
 * tones, replies). It owns the shuffled order and the current pick; the
 * lesson only learns whether the final answer was right.
 */
export function ChoiceExercise(props: Props) {
  const [order] = useState(() => shuffled(props.choices));
  const [picked, setPicked] = useState<string | null>(null);
  const shake = useSharedValue(0);
  const shakeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shake.value }] }));

  const hanzi = props.layout === ChoiceLayout.Hanzi;
  const compact = props.layout === ChoiceLayout.Compact;

  const check = () => {
    const correct = picked === props.answerKey;
    if (picked !== null) props.onChecked?.(picked);
    // Only the wrong card shakes, twice and small, then settles: a "no", not an alarm.
    if (!correct) shake.value = withSequence(...SHAKE.map((x) => withTiming(x, { duration: 50 })));
    props.onGraded(correct);
  };

  const markOf = (key: string): Mark => {
    if (!props.graded) return key === picked ? Mark.Picked : Mark.None;
    if (key === props.answerKey) return Mark.Right;
    return key === picked ? Mark.Wrong : Mark.Faded;
  };

  return (
    <ExerciseLayout
      title={props.title}
      footer={<Button label={props.checkLabel} disabled={picked === null || props.graded} onPress={check} />}
    >
      {props.prompt && <View style={styles.prompt}>{props.prompt}</View>}
      <View style={hanzi ? styles.grid : compact ? styles.compactList : styles.list}>
        {order.map((c, i) => {
          const mark = markOf(c.key);
          const tone = TONES[mark];
          return (
            <ChoiceCard key={c.key} mark={mark} shake={c.key === picked ? shakeStyle : undefined} style={hanzi ? styles.gridCell : undefined}>
              <Press3D label={c.main} disabled={props.graded} onPress={() => setPicked(c.key)} bg={tone.bg} edge={tone.edge}>
                <View style={hanzi ? styles.hanziCard : [styles.listCard, compact && styles.compactCard]}>
                  {!hanzi && <IndexMark mark={mark} number={i + 1} />}
                  {hanzi && c.picture}
                  <View style={styles.flexShrink}>
                    {!hanzi && c.sub && c.sentence ? (
                      <RubyLine sentence={c.sentence} size={compact ? 16 : 18} color={tone.ink} inAnswer />
                    ) : (
                      <>
                        {c.sub && <Text style={[styles.sub, hanzi && styles.center]}>{c.sub}</Text>}
                        <Text
                          style={[
                            hanzi ? styles.hanzi : styles.main,
                            compact && styles.compactMain,
                            { color: tone.ink },
                            isChinese(c.main) && styles.cjk,
                          ]}
                        >
                          {c.main}
                        </Text>
                      </>
                    )}
                    {!hanzi && props.graded && c.meaning && <Text style={styles.sub}>{c.meaning}</Text>}
                    {hanzi && c.meaning && (
                      // The tile keeps room for its meaning from the start, so grading never moves the grid.
                      <Text
                        style={[styles.tileMeaning, { color: tone.ink }, !props.graded && styles.unseen]}
                        numberOfLines={2}
                        accessibilityElementsHidden={!props.graded}
                        importantForAccessibility={props.graded ? 'auto' : 'no-hide-descendants'}
                      >
                        {c.meaning}
                      </Text>
                    )}
                  </View>
                </View>
              </Press3D>
              {hanzi && <CornerMark mark={mark} />}
            </ChoiceCard>
          );
        })}
      </View>
    </ExerciseLayout>
  );
}

const isChinese = (s: string) => /[一-鿿]/.test(s);

/** SHAKE is the wrong card's sideways path in px: two small swings that die out, about a quarter second. */
const SHAKE = [-6, 6, -4, 4, 0];

/**
 * Mark is the state one choice reports: untouched, picked before checking, then after checking
 * the right answer, the learner's wrong pick, or a bystander that fades back.
 */
const Mark = { None: 'none', Picked: 'picked', Right: 'right', Wrong: 'wrong', Faded: 'faded' } as const;
type Mark = (typeof Mark)[keyof typeof Mark];

const TONES: Record<Mark, { bg: string; edge: string; ink: string }> = {
  [Mark.None]: { bg: UI.surface, edge: UI.line, ink: UI.ink },
  [Mark.Faded]: { bg: UI.surface, edge: UI.line, ink: UI.ink },
  [Mark.Picked]: { bg: UI.skySoft, edge: COLORS.sky, ink: COLORS.skyEdge },
  [Mark.Right]: { bg: UI.goodSoft, edge: COLORS.jade, ink: UI.goodInk },
  [Mark.Wrong]: { bg: UI.badSoft, edge: COLORS.bad, ink: UI.badInk },
};

/** TICK and CROSS are the verdict glyphs drawn on a graded choice. */
const TICK = 'M5 12.5l4.5 4.5L19 7.5';
const CROSS = 'M7 7l10 10M17 7L7 17';

/** ChoiceCard holds one choice: it fades back when it is neither the answer nor the pick, and carries the shake of a wrong pick. */
function ChoiceCard(props: { mark: Mark; shake?: AnimatedStyle<ViewStyle>; style?: ViewStyle; children: ReactNode }) {
  const faded = props.mark === Mark.Faded;
  const fade = useAnimatedStyle(() => ({ opacity: withTiming(faded ? 0.45 : 1, SETTLE) }), [faded]);
  return <Animated.View style={[props.style, fade, props.shake]}>{props.children}</Animated.View>;
}

/** IndexMark is a list choice's number, which turns into a filled tick or cross once the answer is checked. */
function IndexMark(props: { mark: Mark; number: number }) {
  const tone = TONES[props.mark];
  if (props.mark !== Mark.Right && props.mark !== Mark.Wrong) {
    return (
      <View style={[styles.index, { borderColor: tone.edge }]}>
        <Text style={[styles.indexText, { color: tone.ink }]}>{props.number}</Text>
      </View>
    );
  }
  return (
    <Animated.View entering={popIn()} style={[styles.index, { borderColor: tone.edge, backgroundColor: tone.edge }]}>
      <Verdict right={props.mark === Mark.Right} size={18} />
    </Animated.View>
  );
}

/** CornerMark pins a small tick or cross to a big hanzi tile's corner once the answer is checked. */
function CornerMark(props: { mark: Mark }) {
  if (props.mark !== Mark.Right && props.mark !== Mark.Wrong) return null;
  return (
    <Animated.View entering={popIn()} style={[styles.corner, { backgroundColor: TONES[props.mark].edge }]}>
      <Verdict right={props.mark === Mark.Right} size={16} />
    </Animated.View>
  );
}

function Verdict(props: { right: boolean; size: number }) {
  return (
    <Svg width={props.size} height={props.size} viewBox="0 0 24 24">
      <Path d={props.right ? TICK : CROSS} stroke="#fff" strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  prompt: { marginBottom: 18 },
  list: { gap: SPACE.md },
  compactList: { gap: SPACE.sm },
  compactCard: { paddingVertical: SPACE.sm, gap: SPACE.md },
  compactMain: { fontSize: 15 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACE.md, justifyContent: 'center' },
  gridCell: { flexGrow: 1, flexBasis: 100, maxWidth: 190 },
  listCard: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: SPACE.md, paddingHorizontal: 14 },
  hanziCard: { alignItems: 'center', justifyContent: 'center', paddingVertical: SPACE.md, minHeight: 96 },
  index: { width: 30, height: 30, borderRadius: RADIUS.sm, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  indexText: { fontSize: 14, fontWeight: '900' },
  flexShrink: { flexShrink: 1 },
  main: { fontSize: 17, fontWeight: '700' },
  cjk: { fontFamily: FONT.hanzi },
  hanzi: { fontSize: 36, fontWeight: '700', textAlign: 'center' },
  sub: { fontSize: 14, color: UI.muted, marginTop: SPACE.xxs, fontWeight: '600' },
  center: { textAlign: 'center' },
  tileMeaning: { fontSize: 13, lineHeight: 17, fontWeight: '600', textAlign: 'center', marginTop: SPACE.xxs, paddingHorizontal: SPACE.xs },
  unseen: { opacity: 0 },
  corner: { position: 'absolute', top: -7, right: -7, width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
});
