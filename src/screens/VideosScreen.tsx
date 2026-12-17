import { ScrollView, StyleSheet, View } from 'react-native';
import { ScreenHeader } from '../components/ui';
import type { Gloss, Locale } from '../content/types';
import { VideoShelf } from '../videos/VideoShelf';
import { SPACE } from '../palette';

const COPY = {
  title: { en: 'Videos', id: 'Video' },
  subtitle: { en: 'Short dramas and explainers to watch again what you learned.', id: 'Drama pendek dan video penjelasan untuk mengulang yang sudah dipelajari.' },
} as const satisfies Record<string, Gloss>;

/**
 * VideosScreen is the Review button's middle page: the drama episodes and explainers, kept with
 * word review and the mistake book because watching them is a way to go over what was learned.
 */
export function VideosScreen(props: { locale: Locale }) {
  return (
    <View style={styles.screen}>
      <ScreenHeader title={COPY.title[props.locale]} subtitle={COPY.subtitle[props.locale]} />
      <ScrollView contentContainerStyle={styles.body}>
        <VideoShelf locale={props.locale} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  body: { padding: SPACE.lg, paddingTop: SPACE.sm, paddingBottom: 40 },
});
