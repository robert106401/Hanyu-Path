import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { LinearTransition, ZoomIn } from 'react-native-reanimated';
import { Avatar } from '../components/characters';
import { ExerciseLayout, useCompact } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { Button, Press3D, SpeechBubble, Title } from '../components/ui';
import { isWordToken, shuffled } from '../content/sentence';
import { Character, type Locale, type Sentence } from '../content/types';
import { getWord, type WordId } from '../content/words';
import { t } from '../i18n';
import { COLORS, FONT } from '../theme';

type Props = {
  sentence: Sentence;
  distractors: readonly WordId[];
  locale: Locale;
  graded: boolean;
  onGraded: (correct: boolean) => void;
};

/**
 * BuildExercise asks the learner to translate a sentence by tapping word
 * tiles in order. Once graded, the answer line turns green; after a wrong
 * answer it shows the correct word order in place of the learner's attempt,
 * since this exercise has no option to highlight.
 */
export function BuildExercise(props: Props) {
  const target = props.sentence.tokens.filter(isWordToken);
  const [bank] = useState(() => shuffled([...target, ...props.distractors]).map((word, key) => ({ key, word })));
  const [placed, setPlaced] = useState<readonly number[]>([]);
  const [correct, setCorrect] = useState(true);

  const toggle = (key: number) => setPlaced((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]));

  const check = () => {
    const right = placed.map((k) => bank[k].word).join('|') === target.join('|');
    setCorrect(right);
    props.onGraded(right);
  };

  return (
    <ExerciseLayout
      footer={!props.graded && <Button label={t(props.locale, 'check')} disabled={placed.length === 0} onPress={check} />}
    >
      <Title>{t(props.locale, 'build')}</Title>
      <View style={styles.speaker}>
        <Avatar who={Character.Rina} size={useCompact() ? 72 : 92} />
        <SpeechBubble>
          <Text style={styles.prompt}>{props.sentence.gloss[props.locale]}</Text>
        </SpeechBubble>
      </View>
      <View style={styles.answerArea}>
        <View style={[styles.rule, { top: 66 }]} />
        <View style={[styles.rule, { top: 134 }]} />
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
              <Animated.View key={k} entering={ZoomIn.duration(160)} layout={LinearTransition.duration(160)}>
                <Tile
                  word={bank[k].word}
                  onPress={() => toggle(k)}
                  disabled={props.graded}
                  tone={props.graded ? TileTone.Answer : TileTone.Normal}
                />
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

/** TileTone is how a tile is coloured: normal, a ghost slot left in the bank, or part of the correct answer. */
const TileTone = { Normal: 'normal', Ghost: 'ghost', Answer: 'answer' } as const;
type TileTone = (typeof TileTone)[keyof typeof TileTone];

const TILE_COLORS: Record<TileTone, { bg: string; edge: string; ink: string }> = {
  [TileTone.Normal]: { bg: COLORS.card, edge: COLORS.line, ink: COLORS.ink },
  [TileTone.Ghost]: { bg: COLORS.locked, edge: COLORS.locked, ink: 'transparent' },
  [TileTone.Answer]: { bg: COLORS.jadeSoft, edge: COLORS.jade, ink: COLORS.jadeEdge },
};

/** Tile is one word tile; a ghost tile keeps its slot in the bank after it has been placed. */
function Tile(props: { word: WordId; onPress: () => void; disabled: boolean; tone?: TileTone }) {
  const w = getWord(props.word);
  const tone = props.tone ?? TileTone.Normal;
  const colors = TILE_COLORS[tone];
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
        <Text style={[styles.tilePinyin, tone !== TileTone.Normal && { color: colors.ink }]}>{w.pinyin}</Text>
        <Text style={[styles.tileText, { color: colors.ink }]}>{w.hanzi}</Text>
      </View>
    </Press3D>
  );
}

const styles = StyleSheet.create({
  speaker: { flexDirection: 'row', alignItems: 'flex-end', gap: 4, marginBottom: 16 },
  prompt: { fontSize: 19, fontWeight: '700' },
  answerArea: { minHeight: 140, marginBottom: 24 },
  rule: { position: 'absolute', left: 0, right: 0, top: 0, height: 2, backgroundColor: COLORS.line },
  answerLine: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 8, rowGap: 6, paddingTop: 2 },
  bank: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  tile: { paddingHorizontal: 12, paddingVertical: 4, alignItems: 'center' },
  tilePinyin: { fontSize: 12, color: COLORS.muted, fontWeight: '700' },
  tileText: { fontSize: 24, fontFamily: FONT.hanzi, fontWeight: '600' },
});
