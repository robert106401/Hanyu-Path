import { useRef, useState, type ComponentRef } from 'react';
import { PanResponder, StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Svg, { Circle, G, Line, Path, Polyline } from 'react-native-svg';
import { useUiPalette } from '../appearance/store';
import { ExerciseLayout, useCompact } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { Press3D, SpeakButton } from '../components/ui';
import { STROKES } from '../content/strokes';
import type { Locale } from '../content/types';
import { getWord, type WordId } from '../content/words';
import { t, type StringKey } from '../i18n';
import { tracesWithFinger } from '../pointer';
import { playSound, SoundEffect } from '../sfx';
import { COLORS, UI, FONT } from '../theme';

type Point = readonly [number, number];

/** BOX is the coordinate size of the stroke data; Y_FLIP maps its y-up axis onto the screen's y-down axis. */
const BOX = 1024;
const Y_FLIP = 900;
/** MAX_DISTANCE is how far, in data units, a traced stroke may stray on average from the real one. */
const MAX_DISTANCE = 190;
/** MAX_MISSES is how many off strokes still count as a correct answer. */
const MAX_MISSES = 3;

const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** resample spreads n points evenly along a polyline so two strokes can be compared point by point. */
function resample(points: readonly Point[], n: number): Point[] {
  if (points.length < 2) return Array.from({ length: n }, () => points[0] ?? [0, 0]);
  const lengths = points.slice(1).map((p, i) => dist(points[i], p));
  const total = lengths.reduce((a, b) => a + b, 0) || 1;
  const out: Point[] = [];
  for (let k = 0; k < n; k++) {
    let target = (total * k) / (n - 1);
    let i = 0;
    while (i < lengths.length - 1 && target > lengths[i]) target -= lengths[i++];
    const f = lengths[i] === 0 ? 0 : Math.min(target / lengths[i], 1);
    const [a, b] = [points[i], points[i + 1]];
    out.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
  }
  return out;
}

/** StrokeMiss says why a trace was not accepted, so the learner knows what to fix. */
const StrokeMiss = { Reversed: 'reversed', Off: 'off', Short: 'short' } as const;
type StrokeMiss = (typeof StrokeMiss)[keyof typeof StrokeMiss];

const MISS_HINT = { reversed: 'strokeReversed', off: 'strokeOff', short: 'strokeShort' } as const satisfies Record<StrokeMiss, StringKey>;
/** MISS_SHOWN_MS is how long a rejected trace stays on the canvas in red. */
const MISS_SHOWN_MS = 700;

const pathLength = (points: readonly Point[]) => points.slice(1).reduce((sum, p, i) => sum + dist(points[i], p), 0);

/**
 * strokeMiss checks a trace against the stroke's centre line: it must run the
 * same way and stay close. It returns null for an accepted trace, otherwise why it missed.
 */
function strokeMiss(trace: readonly Point[], median: readonly Point[]): StrokeMiss | null {
  if (trace.length < 2) return StrokeMiss.Short;
  const a = resample(trace, 12);
  const b = resample(median, 12);
  const avg = a.reduce((sum, p, i) => sum + dist(p, b[i]), 0) / a.length;
  const sameWay = dist(a[0], b[0]) < dist(a[0], b[b.length - 1]) + 40;
  if (avg < MAX_DISTANCE && sameWay) return null;
  if (!sameWay) return StrokeMiss.Reversed;
  return pathLength(trace) < pathLength(median) * 0.5 ? StrokeMiss.Short : StrokeMiss.Off;
}

/**
 * WriteState is the tracing progress: strokes done, misses so far, the stroke shown by the demo,
 * and the last rejected trace with why it missed, shown in red until the next try.
 */
type WriteState = {
  done: number;
  misses: number;
  strokeMisses: number;
  demo: number | null;
  missed: { trace: readonly Point[]; why: StrokeMiss } | null;
};

type Props = { word: WordId; char: string; locale: Locale; onGraded: (correct: boolean) => void };

/**
 * WriteExercise teaches a character's stroke order: the learner can watch
 * the strokes animate, then traces each stroke in order over a guide. A
 * trace is checked against the stroke's centre line for shape and direction.
 */
export function WriteExercise(props: Props) {
  const data = STROKES[props.char];
  const w = getWord(props.word);
  const size = useCompact() ? 230 : 290;
  const [state, setState] = useState<WriteState>({ done: 0, misses: 0, strokeMisses: 0, demo: null, missed: null });
  const [trace, setTrace] = useState<readonly Point[]>([]);
  const canvas = useRef<ComponentRef<typeof View>>(null);
  const origin = useRef<Point>([0, 0]);
  const raw = useRef<Point[]>([]);
  const finished = state.done >= data.strokes.length;

  const toData = (p: Point): Point => [
    ((p[0] - origin.current[0]) / size) * BOX,
    Y_FLIP - ((p[1] - origin.current[1]) / size) * BOX,
  ];
  const pagePoint = (e: GestureResponderEvent): Point => [e.nativeEvent.pageX, e.nativeEvent.pageY];

  const onRelease = () => {
    const points = raw.current.map(toData);
    raw.current = [];
    setTrace([]);
    if (finished || points.length < 2) return;
    const why = strokeMiss(points, data.medians[state.done]);
    if (why) {
      setState((s) => ({ ...s, misses: s.misses + 1, strokeMisses: s.strokeMisses + 1, missed: { trace: points, why } }));
      setTimeout(() => setState((s) => (s.missed?.trace === points ? { ...s, missed: { ...s.missed, trace: [] } } : s)), MISS_SHOWN_MS);
      return;
    }
    const next = { ...state, done: state.done + 1, strokeMisses: 0, missed: null };
    setState(next);
    if (next.done < data.strokes.length) return;
    playSound(next.misses <= MAX_MISSES ? SoundEffect.Correct : SoundEffect.Wrong);
    props.onGraded(next.misses <= MAX_MISSES);
  };

  const handlers = useRef({ onRelease, toData });
  handlers.current = { onRelease, toData };

  const [responder] = useState(() =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onStartShouldSetPanResponderCapture: () => true,
      onMoveShouldSetPanResponderCapture: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => {
        raw.current = [pagePoint(e)];
        setState((s) => (s.missed?.trace.length ? { ...s, missed: { ...s.missed, trace: [] } } : s));
        canvas.current?.measureInWindow((x, y) => {
          origin.current = [x, y];
        });
      },
      onPanResponderMove: (e) => {
        raw.current.push(pagePoint(e));
        setTrace(raw.current.map((p) => handlers.current.toData(p)));
      },
      onPanResponderRelease: () => handlers.current.onRelease(),
    }),
  );

  const ui = useUiPalette();
  const playDemo = () => {
    data.strokes.forEach((_, i) => setTimeout(() => setState((s) => ({ ...s, demo: i })), i * 550));
    setTimeout(() => setState((s) => ({ ...s, demo: null })), data.strokes.length * 550 + 500);
  };

  const strokeFill = (i: number) => {
    if (state.demo !== null) return i <= state.demo ? COLORS.sky : ui.line;
    if (i < state.done) return ui.primary;
    if (i === state.done) return state.strokeMisses >= 2 ? '#9CCBF2' : '#E3EEF8';
    return ui.line;
  };
  const current = data.medians[state.done];
  const hintKey: StringKey = state.missed ? MISS_HINT[state.missed.why] : tracesWithFinger() ? 'traceHint' : 'traceHintMouse';

  return (
    <ExerciseLayout title={t(props.locale, 'write')} scrollEnabled={false}>
      <View style={styles.word}>
        <SpeakButton text={w.hanzi} size={40} />
        <View style={styles.wordText}>
          <Text style={styles.pinyin}>{w.pinyin}</Text>
          <View style={styles.wordLine}>
            <Text style={styles.hanzi}>
              {[...w.hanzi].map((c, i) => (
                <Text key={i} style={c === props.char ? styles.target : undefined}>
                  {c}
                </Text>
              ))}
            </Text>
            <Text style={styles.meaning}>{w.gloss[props.locale]}</Text>
          </View>
        </View>
      </View>

      <View style={styles.center}>
        <View
          ref={canvas}
          nativeID="hanzi-canvas"
          style={[styles.canvas, { width: size, height: size }]}
          {...responder.panHandlers}
        >
          <Svg width={size} height={size} viewBox={`0 0 ${BOX} ${BOX}`}>
            <Line x1={0} y1={0} x2={BOX} y2={BOX} stroke={COLORS.redSoft} strokeWidth={6} strokeDasharray="24 20" />
            <Line x1={BOX} y1={0} x2={0} y2={BOX} stroke={COLORS.redSoft} strokeWidth={6} strokeDasharray="24 20" />
            <Line x1={BOX / 2} y1={0} x2={BOX / 2} y2={BOX} stroke={COLORS.redSoft} strokeWidth={6} strokeDasharray="24 20" />
            <Line x1={0} y1={BOX / 2} x2={BOX} y2={BOX / 2} stroke={COLORS.redSoft} strokeWidth={6} strokeDasharray="24 20" />
            <G transform={`translate(0 ${Y_FLIP}) scale(1 -1)`}>
              {data.strokes.map((d, i) => (
                <Path key={i} d={d} fill={strokeFill(i)} />
              ))}
              {!finished && state.demo === null && current && (
                <Circle cx={current[0][0]} cy={current[0][1]} r={34} fill={COLORS.sky} opacity={0.85} />
              )}
              {state.missed && state.missed.trace.length > 1 && (
                <Polyline
                  points={state.missed.trace.map((p) => p.join(',')).join(' ')}
                  stroke={COLORS.red}
                  strokeWidth={46}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  opacity={0.6}
                />
              )}
              {trace.length > 1 && (
                <Polyline
                  points={trace.map((p) => p.join(',')).join(' ')}
                  stroke={COLORS.ink}
                  strokeWidth={46}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  opacity={0.75}
                />
              )}
            </G>
          </Svg>
        </View>
        <Text style={[styles.hint, state.missed && styles.missHint]}>
          {finished ? '' : `${t(props.locale, 'strokeOf')} ${state.done + 1} / ${data.strokes.length} · ${t(props.locale, hintKey)}`}
        </Text>
        <Press3D label={t(props.locale, 'watchStrokes')} onPress={playDemo} bg={UI.surface} edge={UI.line} radius={14}>
          <Text style={styles.demo}>{t(props.locale, 'watchStrokes')}</Text>
        </Press3D>
      </View>
    </ExerciseLayout>
  );
}

const styles = StyleSheet.create({
  word: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: 12,
    marginBottom: 16,
    paddingVertical: 8,
    paddingLeft: 10,
    paddingRight: 18,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  wordText: { flexShrink: 1 },
  wordLine: { flexDirection: 'row', alignItems: 'baseline', gap: 10 },
  pinyin: { fontSize: 13, fontWeight: '700', color: UI.muted },
  hanzi: { fontFamily: FONT.hanzi, fontSize: 26, lineHeight: 32, fontWeight: '700', color: UI.lockedEdge },
  target: { color: UI.primary },
  meaning: { fontSize: 15, fontWeight: '700', color: UI.muted, flexShrink: 1 },
  center: { alignItems: 'center', gap: 12 },
  canvas: { backgroundColor: UI.surface, borderRadius: 20, borderWidth: 3, borderColor: UI.primary, overflow: 'hidden' },
  hint: { fontSize: 14, fontWeight: '700', color: UI.muted, textAlign: 'center', minHeight: 20 },
  missHint: { color: COLORS.red },
  demo: { fontSize: 15, fontWeight: '900', color: COLORS.sky, paddingHorizontal: 18, paddingVertical: 10 },
});
