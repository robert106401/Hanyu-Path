import { useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Easing, Animated as RNAnimated, PanResponder, StyleSheet, View, type LayoutRectangle } from 'react-native';
import Animated, { LinearTransition, ZoomIn } from 'react-native-reanimated';
import { Avatar } from '../components/characters';
import { ExerciseLayout, useCompact } from '../components/ExerciseLayout';
import { EASE_OUT, GLIDE_MS } from '../components/motion';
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
 * BuildExercise asks the learner to translate a sentence by putting word tiles in order. A tile
 * can be tapped or dragged: tapped, it glides between the bank and the answer line; dragged, it
 * follows the finger and settles into the slot nearest where it is let go. Once graded right, the
 * tiles close their gaps and join into one underlined line; after a wrong answer the line shows
 * the correct word order in place of the learner's attempt, since there is no option to highlight.
 */
export function BuildExercise(props: Props) {
  const target = props.sentence.tokens.filter(isWordToken);
  // The tiles must not already read the sentence left to right.
  const [bank] = useState(() =>
    shuffledAvoiding([...target, ...props.distractors], (o) => inOrder(o, target)).map((word, key) => ({ key, word })),
  );
  const [placed, setPlaced] = useState<readonly number[]>([]);
  const [correct, setCorrect] = useState(true);
  // lifted is the zone of the tile being dragged, raised above the other zone so it is never hidden.
  const [lifted, setLifted] = useState<Zone | null>(null);
  const joined = useRef(new RNAnimated.Value(0)).current;

  // Each tile keeps its own offset and opacity in each zone, and a handle to measure where it sits.
  const motions = useRef(new Map<string, TileMotion>());
  const motionOf = (zone: Zone, key: number) => {
    const id = `${zone}${key}`;
    const known = motions.current.get(id);
    if (known) return known;
    const made: TileMotion = { pan: new RNAnimated.ValueXY(), fade: new RNAnimated.Value(1), view: null };
    motions.current.set(id, made);
    return made;
  };
  // Where each placed tile sits in the answer line, for dropping and for closing the gaps.
  const spots = useRef(new Map<number, LayoutRectangle>());
  const line = useRef<ViewHandle>(null);
  const area = useRef<ViewHandle>(null);
  // A placed tile that has just been added waits, hidden, to glide in from this point once laid out.
  const arriving = useRef(new Map<number, Point>());
  // The browser still reports a tap when a drag ends; a tap this soon after a drag is ignored.
  const lastDrag = useRef(0);

  const centreOf = (zone: Zone, key: number, then: (c: Point) => void) =>
    motionOf(zone, key).view?.measureInWindow((x, y, w, h) => then({ x: x + w / 2, y: y + h / 2 }));

  const place = (key: number, from: Point, at = Infinity) => {
    motionOf(Zone.Line, key).fade.setValue(0);
    arriving.current.set(key, from);
    setPlaced((p) => [...p.slice(0, at), key, ...p.slice(at)]);
  };
  const unplace = (key: number, from: Point) =>
    centreOf(Zone.Bank, key, (home) => {
      motionOf(Zone.Bank, key).pan.setValue({ x: from.x - home.x, y: from.y - home.y });
      glideHome(motionOf(Zone.Bank, key).pan);
      setPlaced((p) => p.filter((k) => k !== key));
    });
  const landed = (key: number) => {
    const from = arriving.current.get(key);
    if (!from) return;
    arriving.current.delete(key);
    const m = motionOf(Zone.Line, key);
    centreOf(Zone.Line, key, (c) => {
      m.pan.setValue({ x: from.x - c.x, y: from.y - c.y });
      m.fade.setValue(1);
      glideHome(m.pan);
    });
  };

  const tapBank = (key: number) => {
    if (Date.now() - lastDrag.current < 350 || placed.includes(key)) return;
    centreOf(Zone.Bank, key, (c) => place(key, c));
  };
  const tapPlaced = (key: number) => {
    if (Date.now() - lastDrag.current < 350) return;
    centreOf(Zone.Line, key, (c) => unplace(key, c));
  };

  // A drop is read against the answer area as it stands when the drag starts.
  const zones = useRef<{ area: Rect; line: Point; start: Point } | null>(null);
  const grab = (zone: Zone, key: number) => {
    setLifted(zone);
    zones.current = null;
    area.current?.measureInWindow((ax, ay, aw, ah) =>
      line.current?.measureInWindow((lx, ly) =>
        centreOf(zone, key, (start) => {
          zones.current = { area: { x: ax, y: ay, w: aw, h: ah }, line: { x: lx, y: ly }, start };
        }),
      ),
    );
  };
  const release = (zone: Zone, key: number, dx: number, dy: number) => {
    lastDrag.current = Date.now();
    setLifted(null);
    const pan = motionOf(zone, key).pan;
    const z = zones.current;
    if (!z) return glideHome(pan);
    const drop = { x: z.start.x + dx, y: z.start.y + dy };
    const inArea = drop.y >= z.area.y - 12 && drop.y <= z.area.y + z.area.h + 12;
    const slotOf = (rest: readonly number[]) =>
      dropIndex(rest.map((k) => spots.current.get(k)), drop.x - z.line.x, drop.y - z.line.y);
    if (zone === Zone.Bank) {
      if (!inArea) return glideHome(pan);
      pan.setValue({ x: 0, y: 0 });
      place(key, drop, slotOf(placed));
      return;
    }
    if (!inArea) {
      pan.setValue({ x: 0, y: 0 });
      unplace(key, drop);
      return;
    }
    // The tile glides from where it was let go while its slot slides to the new place: both
    // finish together, so it lands in its new slot without a jump.
    glideHome(pan);
    setPlaced((p) => {
      const rest = p.filter((k) => k !== key);
      const at = slotOf(rest);
      return [...rest.slice(0, at), key, ...rest.slice(at)];
    });
  };

  const check = () => {
    const right = placed.map((k) => bank[k].word).join('|') === target.join('|');
    setCorrect(right);
    props.onGraded(right);
    if (right) RNAnimated.timing(joined, { toValue: 1, duration: 360, delay: 120, easing: EASE_OUT_RN, useNativeDriver: false }).start();
  };

  const won = props.graded && correct;
  const gaps = won ? rowGaps(placed.map((k) => spots.current.get(k))) : [];

  return (
    <ExerciseLayout
      title={props.title ?? t(props.locale, 'build')}
      footer={<Button label={t(props.locale, 'check')} disabled={placed.length === 0 || props.graded} onPress={check} />}
    >
      {props.prompt ?? <TranslatePrompt text={props.sentence.gloss[props.locale]} />}
      {/* With a custom prompt (a group chat) the answer is a short reply, so one ruled line is enough. */}
      <View
        ref={area}
        style={[styles.answerArea, props.prompt !== undefined && styles.answerShort, lifted === Zone.Bank && styles.under]}
      >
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
          <View ref={line} style={styles.answerLine}>
            {placed.map((k, i) => {
              const m = motionOf(Zone.Line, k);
              const shift = joined.interpolate({ inputRange: [0, 1], outputRange: [0, -(gaps[i] ?? 0)] });
              return (
                <Animated.View
                  key={k}
                  layout={LinearTransition.duration(GLIDE_MS).easing(EASE_OUT)}
                  onLayout={(e) => {
                    spots.current.set(k, e.nativeEvent.layout);
                    landed(k);
                  }}
                >
                  <RNAnimated.View style={{ opacity: m.fade, transform: [{ translateX: shift }] }}>
                    <Draggable
                      motion={m}
                      disabled={props.graded}
                      onGrab={() => grab(Zone.Line, k)}
                      onMove={() => (lastDrag.current = Date.now())}
                      onRelease={(dx, dy) => release(Zone.Line, k, dx, dy)}
                    >
                      {won ? (
                        <JoinedTile word={bank[k].word} joined={joined} />
                      ) : (
                        <Tile word={bank[k].word} onPress={() => tapPlaced(k)} disabled={props.graded} />
                      )}
                    </Draggable>
                  </RNAnimated.View>
                </Animated.View>
              );
            })}
          </View>
        )}
      </View>
      <View style={[styles.bank, lifted === Zone.Bank && styles.over]}>
        {bank.map(({ key, word }) => {
          const ghost = placed.includes(key);
          return (
            <View key={key}>
              {/* The ghost keeps the tile's slot; the live tile sits on it and is hidden while placed. */}
              {ghost && <Tile word={word} tone={TileTone.Ghost} onPress={() => undefined} disabled />}
              <View style={ghost && styles.away} pointerEvents={ghost ? 'none' : 'auto'}>
                <Draggable
                  motion={motionOf(Zone.Bank, key)}
                  disabled={props.graded || ghost}
                  onGrab={() => grab(Zone.Bank, key)}
                  onMove={() => (lastDrag.current = Date.now())}
                  onRelease={(dx, dy) => release(Zone.Bank, key, dx, dy)}
                >
                  <Tile word={word} onPress={() => tapBank(key)} disabled={props.graded} />
                </Draggable>
              </View>
            </View>
          );
        })}
      </View>
    </ExerciseLayout>
  );
}

type ViewHandle = ComponentRef<typeof View>;
type Point = { x: number; y: number };
type Rect = { x: number; y: number; w: number; h: number };

/** Zone says where a tile lives: in the bank of choices or in the answer line. */
const Zone = { Bank: 'b', Line: 'l' } as const;
type Zone = (typeof Zone)[keyof typeof Zone];

/** TileMotion is one tile's offset from its slot, its opacity while it waits to glide in, and its view. */
type TileMotion = { pan: RNAnimated.ValueXY; fade: RNAnimated.Value; view: ViewHandle | null };

const EASE_OUT_RN = Easing.out(Easing.cubic);

/** glideHome slides a tile from its current offset back to its slot, easing out with no overshoot. */
const glideHome = (pan: RNAnimated.ValueXY) =>
  RNAnimated.timing(pan, { toValue: { x: 0, y: 0 }, duration: GLIDE_MS, easing: EASE_OUT_RN, useNativeDriver: false }).start();

/** LINE_GAP is the space between tiles in the answer line; a right answer closes it. */
const LINE_GAP = 8;

/**
 * rowGaps says how far each tile slides left to close the gaps before it on its own row,
 * so a wrapped sentence joins up row by row.
 */
function rowGaps(rects: readonly (LayoutRectangle | undefined)[]): number[] {
  let rowY = -Infinity;
  let n = 0;
  return rects.map((r) => {
    if (!r) return 0;
    if (Math.abs(r.y - rowY) > 4) {
      rowY = r.y;
      n = 0;
      return 0;
    }
    n += 1;
    return n * LINE_GAP;
  });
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
 * Draggable lets a tile follow the finger; a plain tap still reaches the tile. Where the tile
 * goes when let go is the parent's call, through onRelease and the tile's own motion values.
 */
function Draggable(props: {
  children: ReactNode;
  motion: TileMotion;
  disabled: boolean;
  onGrab: () => void;
  onMove: () => void;
  onRelease: (dx: number, dy: number) => void;
}) {
  const latest = useRef(props);
  latest.current = props;
  const [dragging, setDragging] = useState(false);
  const responder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponderCapture: (_, g) => !latest.current.disabled && Math.hypot(g.dx, g.dy) > DRAG_SLOP,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => {
        latest.current.motion.pan.stopAnimation();
        setDragging(true);
        latest.current.onGrab();
      },
      onPanResponderMove: (_, g) => {
        latest.current.onMove();
        latest.current.motion.pan.setValue({ x: g.dx, y: g.dy });
      },
      onPanResponderRelease: (_, g) => {
        setDragging(false);
        latest.current.onRelease(g.dx, g.dy);
      },
      onPanResponderTerminate: () => {
        setDragging(false);
        glideHome(latest.current.motion.pan);
      },
    }),
  ).current;
  return (
    <RNAnimated.View
      ref={(v: ViewHandle | null) => {
        props.motion.view = v;
      }}
      {...responder.panHandlers}
      style={[{ transform: props.motion.pan.getTranslateTransform() }, dragging && styles.dragging]}
    >
      {props.children}
    </RNAnimated.View>
  );
}

/**
 * JoinedTile is a placed tile once the sentence is right: its card dissolves and an underline
 * fades in, so with the gaps closed the words read as one continuous, underlined line.
 */
function JoinedTile(props: { word: WordId; joined: RNAnimated.Value }) {
  const card = props.joined.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });
  return (
    <View>
      <RNAnimated.View style={[styles.joinCard, { opacity: card }]} />
      <RNAnimated.View style={[styles.joinRule, { opacity: props.joined }]} />
      <Tile word={props.word} onPress={() => undefined} disabled tone={TileTone.Joined} />
    </View>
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

/** TileTone is how a tile is coloured: normal, a ghost slot left in the bank, part of the correct answer, or joined into it. */
const TileTone = { Normal: 'normal', Ghost: 'ghost', Answer: 'answer', Joined: 'joined' } as const;
type TileTone = (typeof TileTone)[keyof typeof TileTone];

const TILE_COLORS: Record<TileTone, { bg: string; edge: string; ink: string }> = {
  [TileTone.Normal]: { bg: UI.surface, edge: UI.line, ink: UI.ink },
  [TileTone.Ghost]: { bg: UI.locked, edge: UI.locked, ink: 'transparent' },
  [TileTone.Answer]: { bg: UI.goodSoft, edge: COLORS.jade, ink: COLORS.jadeEdge },
  [TileTone.Joined]: { bg: 'transparent', edge: 'transparent', ink: COLORS.jadeEdge },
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
  answerArea: { minHeight: 140, marginBottom: 24, zIndex: 1 },
  answerShort: { minHeight: 64, marginBottom: 10 },
  rule: { position: 'absolute', left: 0, right: 0, top: 0, height: 2, backgroundColor: UI.line },
  answerLine: { flexDirection: 'row', flexWrap: 'wrap', columnGap: LINE_GAP, rowGap: 6, paddingTop: 2 },
  bank: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  // The answer area sits above the bank so tiles gliding up are never covered; a dragged bank tile lifts the bank instead.
  under: { zIndex: 0 },
  over: { zIndex: 2 },
  away: { position: 'absolute', top: 0, left: 0, opacity: 0 },
  dragging: { zIndex: 10, opacity: 0.92 },
  joinCard: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 14, borderWidth: 1.5, borderBottomWidth: 3, borderColor: COLORS.jade, backgroundColor: UI.goodSoft },
  joinRule: { position: 'absolute', left: 0, right: 0, bottom: -2, height: 2, backgroundColor: COLORS.jade },
  tile: { paddingHorizontal: 12, paddingVertical: 4, alignItems: 'center' },
  tilePinyin: { fontSize: 12, color: UI.muted, fontWeight: '700' },
  tileText: { fontSize: 24, fontFamily: FONT.hanzi, fontWeight: '600' },
});
