import { StyleSheet, View } from 'react-native';
import type { Answer } from '../content/lookup';
import type { Locale } from '../content/types';
import { COLORS, FONT } from '../theme';
import { Text } from './Text';
import { SpeakButton } from './ui';

/**
 * AnswerCard shows a correct answer with pinyin, hanzi and its meaning. The
 * play button is optional: lists away from the question need it, while the
 * feedback sheet reads the answer aloud itself and the question keeps its own.
 */
export function AnswerCard(props: { answer: Answer; locale: Locale; tint?: string; compact?: boolean; audio?: boolean }) {
  const { answer } = props;
  return (
    <View style={[styles.card, { borderColor: props.tint ?? COLORS.line }]}>
      {(props.audio ?? true) && <SpeakButton text={answer.hanzi} size={props.compact ? 38 : 44} />}
      <View style={styles.text}>
        <Text style={styles.pinyin}>{answer.pinyin}</Text>
        <Text style={[styles.hanzi, props.compact && { fontSize: 20, lineHeight: 28 }]}>{answer.hanzi}</Text>
        <Text style={styles.meaning}>{answer.meaning[props.locale]}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.card,
    borderWidth: 2,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  text: { flexShrink: 1 },
  pinyin: { color: COLORS.muted, fontSize: 14, fontWeight: '700' },
  hanzi: { fontFamily: FONT.hanzi, fontSize: 24, lineHeight: 32, fontWeight: '700' },
  meaning: { fontSize: 15, fontWeight: '700', color: COLORS.muted },
});
