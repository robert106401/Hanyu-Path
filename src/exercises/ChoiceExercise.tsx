import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { ExerciseLayout } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { Button, Press3D, RubyLine } from '../components/ui';
import { shuffled } from '../content/sentence';
import type { Sentence } from '../content/types';
import { COLORS, UI, FONT } from '../theme';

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
    if (!correct) shake.value = withSequence(...[-10, 10, -8, 8, -4, 0].map((x) => withTiming(x, { duration: 55 })));
    props.onGraded(correct);
  };

  const toneOf = (key: string) => {
    if (props.graded && key === props.answerKey) return { bg: UI.goodSoft, edge: COLORS.jade, ink: COLORS.jadeEdge };
    if (props.graded && key === picked) return { bg: UI.badSoft, edge: COLORS.bad, ink: COLORS.badEdge };
    if (key === picked) return { bg: UI.skySoft, edge: COLORS.sky, ink: COLORS.skyEdge };
    return { bg: UI.surface, edge: UI.line, ink: UI.ink };
  };

  return (
    <ExerciseLayout
      title={props.title}
      footer={<Button label={props.checkLabel} disabled={picked === null || props.graded} onPress={check} />}
    >
      {props.prompt && <View style={styles.prompt}>{props.prompt}</View>}
      <Animated.View style={[hanzi ? styles.grid : compact ? styles.compactList : styles.list, shakeStyle]}>
        {order.map((c, i) => {
          const tone = toneOf(c.key);
          return (
            <Press3D
              key={c.key}
              label={c.main}
              disabled={props.graded}
              onPress={() => setPicked(c.key)}
              bg={tone.bg}
              edge={tone.edge}
              style={hanzi ? styles.gridCell : undefined}
            >
              <View style={hanzi ? styles.hanziCard : [styles.listCard, compact && styles.compactCard]}>
                {!hanzi && (
                  <View style={[styles.index, { borderColor: tone.edge }]}>
                    <Text style={[styles.indexText, { color: tone.ink }]}>{i + 1}</Text>
                  </View>
                )}
                {hanzi && c.picture}
                <View style={styles.flexShrink}>
                  {!hanzi && c.sub && c.sentence ? (
                    <RubyLine sentence={c.sentence} size={compact ? 16 : 18} color={tone.ink} />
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
                </View>
              </View>
            </Press3D>
          );
        })}
      </Animated.View>
    </ExerciseLayout>
  );
}

const isChinese = (s: string) => /[一-鿿]/.test(s);

const styles = StyleSheet.create({
  prompt: { marginBottom: 18 },
  list: { gap: 12 },
  compactList: { gap: 8 },
  compactCard: { paddingVertical: 8, gap: 12 },
  compactMain: { fontSize: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center' },
  gridCell: { flexGrow: 1, flexBasis: 100, maxWidth: 190 },
  listCard: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, paddingHorizontal: 14 },
  hanziCard: { alignItems: 'center', justifyContent: 'center', paddingVertical: 12, minHeight: 96 },
  index: { width: 30, height: 30, borderRadius: 9, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  indexText: { fontSize: 14, fontWeight: '900' },
  flexShrink: { flexShrink: 1 },
  main: { fontSize: 18, fontWeight: '700' },
  cjk: { fontFamily: FONT.hanzi },
  hanzi: { fontSize: 36, fontWeight: '700', textAlign: 'center' },
  sub: { fontSize: 14, color: UI.muted, marginTop: 2, fontWeight: '600' },
  center: { textAlign: 'center' },
});
