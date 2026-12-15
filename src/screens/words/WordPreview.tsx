import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { WordPicture } from '../../components/pictures';
import { SceneWordTag } from '../../components/SceneWordTag';
import { Text } from '../../components/Text';
import { Button, SentenceView, SpeakButton } from '../../components/ui';
import { unitNumber } from '../../content/course';
import type { Locale, Unit } from '../../content/types';
import { getWord, type WordId } from '../../content/words';
import { UI } from '../../theme';
import { pt } from '../placement/copy';
import { exampleOf, wordHome } from './wordShelves';
import { SHEET_IN } from '../../components/motion';

/** unitPlace names a unit for the preview: "HSK 3 · Unit 4" in the main course, the scene title on a line. */
function unitPlace(locale: Locale, unit: Unit): string {
  const n = unitNumber(unit);
  return n === undefined ? unit.title[locale] : `HSK ${unit.level} · ${pt(locale, 'unitN', { n })}`;
}

/**
 * WordPreview lets a learner look at a word they have not reached yet instead of finding it
 * greyed out and dead: its picture, sound, meaning and example, and the lesson that teaches it.
 */
export function WordPreview(props: { word: WordId; locale: Locale; onClose: () => void }) {
  const { locale } = props;
  const w = getWord(props.word);
  const home = wordHome(props.word);
  const example = exampleOf(props.word);
  return (
    <View style={styles.overlay}>
      <Animated.View entering={FadeIn} style={styles.fill}>
        <Pressable accessibilityRole="button" accessibilityLabel={pt(locale, 'close')} style={styles.dim} onPress={props.onClose} />
      </Animated.View>
      <Animated.View entering={SHEET_IN} style={styles.sheet}>
        <View style={styles.grab} />
        <View style={styles.tag}>
          <Text style={styles.tagText}>{pt(locale, 'notLearnedYet')}</Text>
        </View>
        <View style={styles.head}>
          <WordPicture word={props.word} width={88} />
          <View style={styles.words}>
            <Text style={styles.pinyin}>{w.pinyin}</Text>
            <Text style={styles.hanzi}>{w.hanzi}</Text>
            <Text style={styles.meaning}>{w.gloss[locale]}</Text>
            {w.scene ? <SceneWordTag locale={locale} /> : <Text style={styles.level}>HSK {w.level}</Text>}
          </View>
          <SpeakButton text={w.hanzi} size={44} />
        </View>
        {example && (
          <View style={styles.example}>
            <SentenceView sentence={example} locale={locale} size={20} />
          </View>
        )}
        {home && (
          <Text style={styles.where}>
            {pt(locale, 'learnIn', { where: unitPlace(locale, home.unit), n: home.number, title: home.lesson.title[locale] })}
          </Text>
        )}
        <Button label={pt(locale, 'close')} onPress={props.onClose} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'flex-end', zIndex: 20 },
  fill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  dim: { flex: 1, backgroundColor: 'rgba(34,33,42,0.42)' },
  sheet: {
    backgroundColor: UI.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 16,
    gap: 12,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
  grab: { width: 40, height: 5, borderRadius: 3, backgroundColor: UI.lineEdge, alignSelf: 'center' },
  tag: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3, backgroundColor: UI.surface, borderWidth: 1, borderColor: UI.line },
  tagText: { fontSize: 12, fontWeight: '700', color: UI.muted },
  head: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  words: { flex: 1, gap: 2, alignItems: 'flex-start' },
  pinyin: { fontSize: 15, color: UI.muted },
  hanzi: { fontSize: 34, fontWeight: '800', color: UI.ink },
  meaning: { fontSize: 15, color: UI.ink },
  level: { fontSize: 12, fontWeight: '700', color: UI.muted },
  example: { borderRadius: 14, borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface, padding: 12 },
  where: { fontSize: 14, lineHeight: 20, color: UI.muted },
});
