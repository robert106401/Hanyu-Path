import { StyleSheet, View } from 'react-native';
import type { Gloss, Locale } from '../content/types';
import { Text } from './Text';
import { RADIUS } from '../theme';

/** SCENE_WORD_COPY names scene words the same way everywhere: lessons, the word list and results. */
export const SCENE_WORD_COPY = {
  tag: { en: 'Scene word · not HSK', id: 'Kata situasi · di luar HSK' },
  /** short fits the corner of a word card, where the full tag does not. */
  short: { en: 'Not HSK', id: 'Luar HSK' },
  explain: {
    en: 'Not in the HSK syllabus. Useful for this scene; not counted toward HSK.',
    id: 'Tidak ada di silabus HSK. Berguna untuk situasi ini; tidak dihitung ke HSK.',
  },
  legend: { en: 'Dotted words are scene words, not HSK.', id: 'Kata bergaris titik adalah kata situasi, di luar HSK.' },
} satisfies Record<string, Gloss>;

/**
 * SCENE_INK is the amber that marks scene words: the tag's colours and the dotted underline
 * under scene words inside sentences, so learners can always tell them from HSK words.
 */
export const SCENE_INK = { bg: '#FFF4DC', ink: '#8A5A00', edge: '#E9C46A', underline: '#C98A12' } as const;

/** SceneWordTag is the amber pill (smaller when compact, with an explaining line when explain) that marks a word as a scene word outside the HSK syllabus. */
export function SceneWordTag(props: { locale: Locale; explain?: boolean; compact?: boolean; large?: boolean }) {
  return (
    <View style={styles.wrap}>
      <View style={[styles.pill, props.compact && styles.pillCompact, props.large && styles.pillLarge]}>
        <Text style={[styles.label, props.compact && styles.labelCompact, props.large && styles.labelLarge]}>{SCENE_WORD_COPY.tag[props.locale]}</Text>
      </View>
      {props.explain && <Text style={styles.explain}>{SCENE_WORD_COPY.explain[props.locale]}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: 6 },
  pill: {
    backgroundColor: SCENE_INK.bg,
    borderColor: SCENE_INK.edge,
    borderWidth: 1.5,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  pillCompact: { paddingHorizontal: 7, paddingVertical: 1 },
  labelCompact: { fontSize: 11 },
  pillLarge: { paddingHorizontal: 14, paddingVertical: 5 },
  labelLarge: { fontSize: 14 },
  label: { color: SCENE_INK.ink, fontSize: 13, fontWeight: '900', letterSpacing: 0.3 },
  explain: { color: SCENE_INK.ink, fontSize: 13, lineHeight: 18, textAlign: 'center', maxWidth: 300 },
});
