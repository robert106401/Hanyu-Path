import { StyleSheet, View } from 'react-native';
import type { Gloss, Locale } from '../content/types';
import { Text } from './Text';

/** SCENE_WORD_COPY is how the app names a scene word and explains it, shared by lessons and the Words page. */
export const SCENE_WORD_COPY: { label: Gloss; short: Gloss; note: Gloss } = {
  label: { en: 'Scene word · not HSK', id: 'Kata situasi · di luar HSK' },
  short: { en: 'Not HSK', id: 'Luar HSK' },
  note: {
    en: 'Not in the HSK syllabus. Useful for this scene; not counted toward HSK.',
    id: 'Tidak ada di silabus HSK. Berguna untuk situasi ini; tidak dihitung ke HSK.',
  },
};

/** SceneWordTag is the amber pill that marks a word outside the HSK syllabus; compact fits a word card's corner. */
export function SceneWordTag(props: { locale: Locale; compact?: boolean }) {
  return (
    <View style={[styles.tag, props.compact && styles.compact]}>
      <Text style={[styles.text, props.compact && styles.compactText]}>
        {(props.compact ? SCENE_WORD_COPY.short : SCENE_WORD_COPY.label)[props.locale]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: { alignSelf: 'flex-start', backgroundColor: '#FFF4DC', borderColor: '#E9C46A', borderWidth: 1, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  compact: { paddingHorizontal: 5, paddingVertical: 0 },
  text: { fontSize: 11.5, fontWeight: '800', color: '#8A5A00' },
  compactText: { fontSize: 9.5 },
});
