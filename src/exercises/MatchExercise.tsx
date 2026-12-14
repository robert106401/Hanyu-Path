import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { speakChinese } from '../audio';
import { ExerciseLayout } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { Press3D } from '../components/ui';
import { rowsLineUp, shuffled, shuffledAvoiding } from '../content/sentence';
import type { Locale } from '../content/types';
import { getWord, type WordId } from '../content/words';
import { t } from '../i18n';
import { playSound, SoundEffect } from '../sfx';
import { COLORS, UI, FONT } from '../theme';

const Side = { Hanzi: 'hanzi', Meaning: 'meaning' } as const;
type Side = (typeof Side)[keyof typeof Side];

/** MatchState tracks one half-made pair, finished pairs, and the last wrong pair to flash red. */
type MatchState = {
  pending: { side: Side; word: WordId } | null;
  matched: readonly WordId[];
  wrong: readonly WordId[];
};

function pick(s: MatchState, side: Side, word: WordId): MatchState {
  if (!s.pending || s.pending.side === side) return { ...s, pending: { side, word }, wrong: [] };
  if (s.pending.word === word) return { pending: null, matched: [...s.matched, word], wrong: [] };
  return { ...s, pending: null, wrong: [s.pending.word, word] };
}

function cellTone(done: boolean, active: boolean, wrong: boolean) {
  if (done) return { bg: UI.bg, edge: UI.line, ink: UI.locked };
  if (active) return { bg: UI.skySoft, edge: COLORS.sky, ink: COLORS.skyEdge };
  if (wrong) return { bg: UI.badSoft, edge: COLORS.bad, ink: COLORS.badEdge };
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
  const [state, setState] = useState<MatchState>({ pending: null, matched: [], wrong: [] });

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
    const wrong = state.wrong.includes(word);
    const tone = cellTone(done, active, wrong);
    const w = getWord(word);
    const label = side === Side.Hanzi ? w.hanzi : w.gloss[props.locale];
    return (
      <Press3D
        key={`${side}-${word}`}
        label={label}
        disabled={done}
        onPress={() => onPick(side, word)}
        bg={tone.bg}
        edge={tone.edge}
      >
        <View style={styles.cell}>
          <Text style={[side === Side.Hanzi ? styles.hanzi : styles.meaning, { color: tone.ink }]}>{label}</Text>
        </View>
      </Press3D>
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
  col: { flex: 1, gap: 12 },
  cell: { minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  hanzi: { fontSize: 26, fontFamily: FONT.hanzi, fontWeight: '600' },
  meaning: { fontSize: 15, fontWeight: '700', textAlign: 'center' },
});
