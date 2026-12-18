import { ScrollView, StyleSheet, View } from 'react-native';
import { tabScrollRef } from '../components/tabScroll';
import { Text } from '../components/Text';
import type { Gloss, Locale } from '../content/types';
import { VideoShelf } from '../videos/VideoShelf';
import { SPACE } from '../palette';
import { UI } from '../theme';

const COPY = {
  subtitle: { en: 'Short dramas and explainers on what you learned.', id: 'Drama pendek dan penjelasan materi yang sudah dipelajari.' },
} as const satisfies Record<string, Gloss>;

/**
 * VideosScreen is the Review button's middle page: the drama episodes and explainers, kept with
 * word review and the mistake book because watching them is a way to go over what was learned.
 */
export function VideosScreen(props: { locale: Locale }) {
  return (
    <View style={styles.screen}>
      <ScrollView ref={tabScrollRef} contentContainerStyle={styles.body}>
        <Text style={styles.hint} numberOfLines={1}>{COPY.subtitle[props.locale]}</Text>
        <VideoShelf locale={props.locale} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  body: { padding: SPACE.lg, paddingTop: SPACE.md, paddingBottom: 40, gap: SPACE.md },
  hint: { fontSize: 14, lineHeight: 20, color: UI.muted },
});
