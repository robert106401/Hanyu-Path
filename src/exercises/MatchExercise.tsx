import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Keyframe } from 'react-native-reanimated';
import { speakChinese } from '../audio';
import { ExerciseLayout } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { Press3D } from '../components/ui';
import { rowsLineUp, shuffled, shuffledAvoiding } from '../content/sentence';
import type { Locale } from '../content/types';
import { getWord, type WordId } from '../content/words';
import { t } from '../i18n';
import { playSound, SoundEffect } from '../sfx';
import { COLORS, UI, FONT, SPACE } from '../theme';
import { EASE_OUT } from '../components/motion';

const Side = { Hanzi: 'hanzi', Meaning: 'meaning' } as const;
type Side = (typeof Side)[keyof typeof Side];

/**
 * MatchState tracks one half-made pair, finished pairs, and the last wrong pair to flash red;
 * misses counts wrong pairs, so each new one shakes afresh.
 */
type Cell = { side: Side; word: WordId };
type MatchState = {
  pending: Cell | null;
  matched: readonly WordId[];
  /** wrong holds the two cards of the last wrong pair, not every card of those words. */
  wrong: readonly Cell[];
  misses: number;
};

function pick(s: MatchState, side: Side, word: WordId): MatchState {
  if (!s.pending || s.pending.side === side) return { ...s, pending: { side, word }, wrong: [] };
  if (s.pending.word === word) return { ...s, pending: null, matched: [...s.matched, word], wrong: [] };
  return { ...s, pending: null, wrong: [s.pending, { side, word }], misses: s.misses + 1 };
}

/** NUDGE shakes both cards of a wrong pair twice, small, about a quarter second. */
const NUDGE = new Keyframe({
  0: { transform: [{ translateX: 0 }] },
  20: { transform: [{ translateX: -5 }] },
  40: { transform: [{ translateX: 5 }] },
  60: { transform: [{ translateX: -3 }] },
  80: { transform: [{ translateX: 3 }] },
  100: { transform: [{ translateX: 0 }] },
}).duration(260);

/** MATCHED_GLOW holds a found pair green for a beat, then lets it fade back to done; its style keeps it gone afterwards. */
const MATCHED_GLOW = new Keyframe({ 0: { opacity: 1 }, 45: { opacity: 1 }, 100: { opacity: 0, easing: EASE_OUT } }).duration(720);

const GOOD = { bg: UI.goodSoft, edge: COLORS.jade, ink: UI.goodInk };

function cellTone(done: boolean, active: boolean, wrong: boolean) {
  if (done) return { bg: UI.bg, edge: UI.line, ink: UI.locked };
  if (active) return { bg: UI.skySoft, edge: COLORS.sky, ink: COLORS.skyEdge };
  if (wrong) return { bg: UI.badSoft, edge: COLORS.bad, ink: UI.badInk };
  return { bg: UI.surface, edge: UI.line, ink: UI.ink };
}

type Props = {
  words: readonly WordId[];
  locale: Locale;
  onGraded: (correct: boolean) => void;
};

/**
 * MatchExercise pairs hanzi with meanings. Wrong pairs flash but cost no
 * heart, as a low-pressure review; it grades itself once every pair is found.
 */
export function MatchExercise(props: Props) {
  // No row may hold a word beside its own meaning, or the pairs would match themselves.
  const [columns] = useState(() => {
    const hanzi = shuffled(props.words);
    return { hanzi, meaning: shuffledAvoiding(props.words, (m) => rowsLineUp(hanzi, m)) };
  });
  const [state, setState] = useState<MatchState>({ pending: null, matched: [], wrong: [], misses: 0 });

  const onPick = (side: Side, word: WordId) => {
    if (side === Side.Hanzi) speakChinese(getWord(word).hanzi);
    const next = pick(state, side, word);
    setState(next);
    if (next.wrong.length > 0) playSound(SoundEffect.Wrong);
    if (next.matched.length === props.words.length) props.onGraded(true);
  };

  const cell = (side: Side, word: WordId) => {
    const done = state.matched.includes(word);
    const active = state.pending?.side === side && state.pending.word === word;
    const wrong = state.wrong.some((c) => c.side === side && c.word === word);
    const tone = cellTone(done, active, wrong);
    const w = getWord(word);
    const label = side === Side.Hanzi ? w.hanzi : w.gloss[props.locale];
    const face = (ink: string) => (
      <View style={styles.cell}>
        <Text style={[side === Side.Hanzi ? styles.hanzi : styles.meaning, { color: ink }]}>{label}</Text>
      </View>
    );
    // A wrong pair remounts under a new key, so each miss plays its nudge once.
    return (
      <Animated.View key={wrong ? `${side}-${word}-${state.misses}` : `${side}-${word}`} entering={wrong ? NUDGE : undefined}>
        <Press3D label={label} disabled={done} onPress={() => onPick(side, word)} bg={tone.bg} edge={tone.edge}>
          {face(tone.ink)}
        </Press3D>
        {done && (
          <Animated.View entering={MATCHED_GLOW} pointerEvents="none" style={[StyleSheet.absoluteFill, styles.gone]}>
            <Press3D label={label} disabled onPress={() => undefined} bg={GOOD.bg} edge={GOOD.edge}>
              {face(GOOD.ink)}
            </Press3D>
          </Animated.View>
        )}
      </Animated.View>
    );
  };

  return (
    <ExerciseLayout title={t(props.locale, 'match')}>
      <View style={styles.grid}>
        <View style={styles.col}>{columns.hanzi.map((w) => cell(Side.Hanzi, w))}</View>
        <View style={styles.col}>{columns.meaning.map((w) => cell(Side.Meaning, w))}</View>
      </View>
    </ExerciseLayout>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', gap: 14 },
  gone: { opacity: 0 },
  col: { flex: 1, gap: SPACE.md },
  cell: { minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: SPACE.sm },
  hanzi: { fontSize: 26, fontFamily: FONT.hanzi, fontWeight: '600' },
  meaning: { fontSize: 15, fontWeight: '700', textAlign: 'center' },
});
