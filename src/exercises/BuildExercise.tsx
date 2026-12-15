import { useRef, useState, type ReactNode } from 'react';
import { Animated as RNAnimated, PanResponder, StyleSheet, View, type LayoutRectangle } from 'react-native';
import Animated, { LinearTransition, ZoomIn } from 'react-native-reanimated';
import { Avatar } from '../components/characters';
import { ExerciseLayout, useCompact } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { PinyinMode, useReading } from '../components/readingMode';
import { Button, Press3D, SpeechBubble } from '../components/ui';
import { inOrder, isWordToken, shuffledAvoiding } from '../content/sentence';
import { Character, type Locale, type Sentence } from '../content/types';
import { getWord, type WordId } from '../content/words';
import { t } from '../i18n';
import { COLORS, UI, FONT } from '../theme';

type Props = {
  sentence: Sentence;
  distractors: readonly WordId[];
  locale: Locale;
  graded: boolean;
  onGraded: (correct: boolean) => void;
  /** title and prompt replace the default instruction and the speaker asking for a translation, e.g. with a work group chat. */
  title?: string;
  prompt?: ReactNode;
};

/**
 * BuildExercise asks the learner to translate a sentence by tapping word
 * tiles in order. Once graded, the answer line turns green; after a wrong
 * answer it shows the correct word order in place of the learner's attempt,
 * since this exercise has no option to highlight.
 */
export function BuildExercise(props: Props) {
  const target = props.sentence.tokens.filter(isWordToken);
  // The tiles must not already read the sentence left to right.
  const [bank] = useState(() =>
    shuffledAvoiding([...target, ...props.distractors], (o) => inOrder(o, target)).map((word, key) => ({ key, word })),
  );
  const [placed, setPlaced] = useState<readonly number[]>([]);
  const [correct, setCorrect] = useState(true);

  const toggle = (key: number) => setPlaced((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]));
  // Where each placed tile sits in the answer line, so a dragged tile knows where it was dropped.
  const spots = useRef(new Map<number, LayoutRectangle>());
  // The browser still reports a tap when a drag ends; a tap this soon after a drag is ignored.
  const lastDrag = useRef(0);
  const tapPlaced = (key: number) => {
    if (Date.now() - lastDrag.current > 350) toggle(key);
  };
  const drop = (key: number, x: number, y: number) =>
    setPlaced((p) => {
      const rest = p.filter((k) => k !== key);
      const at = dropIndex(rest.map((k) => spots.current.get(k)), x, y);
      return [...rest.slice(0, at), key, ...rest.slice(at)];
    });

  const check = () => {
    const right = placed.map((k) => bank[k].word).join('|') === target.join('|');
    setCorrect(right);
    props.onGraded(right);
  };

  return (
    <ExerciseLayout
      title={props.title ?? t(props.locale, 'build')}
      footer={<Button label={t(props.locale, 'check')} disabled={placed.length === 0 || props.graded} onPress={check} />}
    >
      {props.prompt ?? <TranslatePrompt text={props.sentence.gloss[props.locale]} />}
      {/* With a custom prompt (a group chat) the answer is a short reply, so one ruled line is enough. */}
      <View style={[styles.answerArea, props.prompt !== undefined && styles.answerShort]}>
        <View style={[styles.rule, { top: props.prompt === undefined ? 66 : 60 }]} />
        {props.prompt === undefined && <View style={[styles.rule, { top: 134 }]} />}
        {props.graded && !correct ? (
          <View style={styles.answerLine}>
            {target.map((word, i) => (
              <Animated.View key={`answer-${i}`} entering={ZoomIn.delay(i * 60).duration(160)}>
                <Tile word={word} onPress={() => undefined} disabled tone={TileTone.Answer} />
              </Animated.View>
            ))}
          </View>
        ) : (
          <View style={styles.answerLine}>
            {placed.map((k) => (
              <Animated.View
                key={k}
                entering={ZoomIn.duration(160)}
                layout={LinearTransition.duration(160)}
                onLayout={(e) => spots.current.set(k, e.nativeEvent.layout)}
              >
                <Draggable disabled={props.graded} onMove={() => (lastDrag.current = Date.now())} onDrop={(dx, dy) => {
                  lastDrag.current = Date.now();
                  const at = spots.current.get(k);
                  if (at) drop(k, at.x + at.width / 2 + dx, at.y + at.height / 2 + dy);
                }}>
                  <Tile
                    word={bank[k].word}
                    onPress={() => tapPlaced(k)}
                    disabled={props.graded}
                    tone={props.graded ? TileTone.Answer : TileTone.Normal}
                  />
                </Draggable>
              </Animated.View>
            ))}
          </View>
        )}
      </View>
      <View style={styles.bank}>
        {bank.map(({ key, word }) => (
          <Tile
            key={key}
            word={word}
            tone={placed.includes(key) ? TileTone.Ghost : TileTone.Normal}
            onPress={() => toggle(key)}
            disabled={props.graded}
          />
        ))}
      </View>
    </ExerciseLayout>
  );
}

/**
 * dropIndex says where a tile dropped at (x, y) goes among the other placed tiles: before the
 * first tile on its row whose centre lies to the right of x, or before the first tile on a lower row.
 */
function dropIndex(rects: readonly (LayoutRectangle | undefined)[], x: number, y: number): number {
  const at = rects.findIndex((r) => {
    if (!r) return false;
    if (y < r.y) return true;
    return y <= r.y + r.height && x < r.x + r.width / 2;
  });
  return at === -1 ? rects.length : at;
}

/** DRAG_SLOP is how far, in points, a finger must move before a tap on a tile becomes a drag. */
const DRAG_SLOP = 6;

/**
 * Draggable lets a placed tile be dragged to a new spot in the answer line; a plain tap still
 * reaches the tile (and sends it back to the bank). It follows the finger while dragging.
 */
function Draggable(props: { children: ReactNode; disabled: boolean; onMove: () => void; onDrop: (dx: number, dy: number) => void }) {
  const pan = useRef(new RNAnimated.ValueXY()).current;
  const [dragging, setDragging] = useState(false);
  const latest = useRef(props);
  latest.current = props;
  const responder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponderCapture: (_, g) => !latest.current.disabled && Math.hypot(g.dx, g.dy) > DRAG_SLOP,
      onPanResponderGrant: () => setDragging(true),
      onPanResponderMove: (e, g) => {
        latest.current.onMove();
        pan.setValue({ x: g.dx, y: g.dy });
      },
      onPanResponderRelease: (_, g) => {
        latest.current.onDrop(g.dx, g.dy);
        pan.setValue({ x: 0, y: 0 });
        setDragging(false);
      },
      onPanResponderTerminate: () => {
        pan.setValue({ x: 0, y: 0 });
        setDragging(false);
      },
    }),
  ).current;
  return (
    <RNAnimated.View
      {...responder.panHandlers}
      style={[{ transform: pan.getTranslateTransform() }, dragging && styles.dragging]}
    >
      {props.children}
    </RNAnimated.View>
  );
}

/** TranslatePrompt is the default prompt: Rina asks for the sentence in the learner's language. */
function TranslatePrompt(props: { text: string }) {
  const compact = useCompact();
  if (useReading().test) return <Text style={[styles.prompt, styles.testPrompt]}>{props.text}</Text>;
  return (
    <View style={styles.speaker}>
      <Avatar who={Character.Rina} size={compact ? 72 : 92} />
      <SpeechBubble>
        <Text style={styles.prompt}>{props.text}</Text>
      </SpeechBubble>
    </View>
  );
}

/** TileTone is how a tile is coloured: normal, a ghost slot left in the bank, or part of the correct answer. */
const TileTone = { Normal: 'normal', Ghost: 'ghost', Answer: 'answer' } as const;
type TileTone = (typeof TileTone)[keyof typeof TileTone];

const TILE_COLORS: Record<TileTone, { bg: string; edge: string; ink: string }> = {
  [TileTone.Normal]: { bg: UI.surface, edge: UI.line, ink: UI.ink },
  [TileTone.Ghost]: { bg: UI.locked, edge: UI.locked, ink: 'transparent' },
  [TileTone.Answer]: { bg: UI.goodSoft, edge: COLORS.jade, ink: COLORS.jadeEdge },
};

/** Tile is one word tile; a ghost tile keeps its slot in the bank after it has been placed. */
function Tile(props: { word: WordId; onPress: () => void; disabled: boolean; tone?: TileTone }) {
  const w = getWord(props.word);
  const tone = props.tone ?? TileTone.Normal;
  const colors = TILE_COLORS[tone];
  const pinyin = useReading().pinyin !== PinyinMode.Off;
  return (
    <Press3D
      label={`${w.pinyin}\n${w.hanzi}`}
      disabled={props.disabled || tone === TileTone.Ghost}
      onPress={props.onPress}
      bg={colors.bg}
      edge={colors.edge}
      radius={14}
    >
      <View style={styles.tile}>
        {pinyin && <Text style={[styles.tilePinyin, tone !== TileTone.Normal && { color: colors.ink }]}>{w.pinyin}</Text>}
        <Text style={[styles.tileText, { color: colors.ink }]}>{w.hanzi}</Text>
      </View>
    </Press3D>
  );
}

const styles = StyleSheet.create({
  speaker: { flexDirection: 'row', alignItems: 'flex-end', gap: 4, marginBottom: 16 },
  prompt: { fontSize: 19, fontWeight: '700' },
  testPrompt: { marginBottom: 16 },
  answerArea: { minHeight: 140, marginBottom: 24 },
  answerShort: { minHeight: 64, marginBottom: 10 },
  rule: { position: 'absolute', left: 0, right: 0, top: 0, height: 2, backgroundColor: UI.line },
  answerLine: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 8, rowGap: 6, paddingTop: 2 },
  bank: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  dragging: { zIndex: 10, opacity: 0.85 },
  tile: { paddingHorizontal: 12, paddingVertical: 4, alignItems: 'center' },
  tilePinyin: { fontSize: 12, color: UI.muted, fontWeight: '700' },
  tileText: { fontSize: 24, fontFamily: FONT.hanzi, fontWeight: '600' },
});
