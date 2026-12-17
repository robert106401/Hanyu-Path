import { useState } from 'react';
import { EventName } from '../analytics/events';
import { usageData } from '../analytics/usageData';
import { Image, Modal, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '../components/Text';
import type { Gloss, Locale } from '../content/types';
import { UI, RADIUS, SPACE } from '../theme';
import { runningTime, SERIES_NAME, VIDEOS, type VideoItem } from './catalog';
import { VideoPlayer } from './VideoPlayer';

const COPY = {
  close: { en: 'Close', id: 'Tutup' },
  more: { en: 'More episodes and short videos are on the way.', id: 'Episode dan video pendek lainnya segera hadir.' },
} as const satisfies Record<string, Gloss>;

/**
 * VideoShelf is the Review tab's Videos page: a card per video with its poster, series and length.
 * Tapping a card plays it full screen, in the learner's interface language where the video has
 * a version for it.
 */
export function VideoShelf(props: { locale: Locale }) {
  const { locale } = props;
  // The video playing and when it was opened.
  const [open, setOpen] = useState<{ video: VideoItem; since: number } | null>(null);
  const playing = open?.video ?? null;
  // Opening a video starts its clock; closing it counts how long it stayed open.
  const setPlaying = (video: VideoItem | null) => {
    if (open) usageData.track({ name: EventName.VideoPlay, item: open.video.id, value: Math.round((Date.now() - open.since) / 1000) });
    setOpen(video ? { video, since: Date.now() } : null);
  };
  return (
    <View style={styles.wrap}>
      {VIDEOS.map((v) => (
        <VideoCard key={v.id} video={v} locale={locale} onPlay={() => setPlaying(v)} />
      ))}
      <Text style={styles.more}>{COPY.more[locale]}</Text>
      <Modal animationType="fade" visible={playing !== null} onRequestClose={() => setPlaying(null)}>
        {playing && (
          <SafeAreaView style={styles.player}>
            <VideoPlayer source={playing.source[locale]} poster={playing.poster[locale]} label={playing.title[locale]} />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={COPY.close[locale]}
              onPress={() => setPlaying(null)}
              style={styles.close}
            >
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
          </SafeAreaView>
        )}
      </Modal>
    </View>
  );
}

/** VideoCard shows one video's poster with a play button, its series, title, summary and length. */
function VideoCard(props: { video: VideoItem; locale: Locale; onPlay: () => void }) {
  const { video: v, locale } = props;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${v.title[locale]} · ${runningTime(v.seconds[locale])}`}
      onPress={props.onPlay}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.posterBox, v.portrait && styles.posterPortrait]}>
        <Image source={{ uri: v.poster[locale] }} style={styles.poster} resizeMode="cover" />
        <View style={styles.playBadge}>
          <Text style={styles.playText}>▶</Text>
        </View>
        <View style={styles.time}>
          <Text style={styles.timeText}>{runningTime(v.seconds[locale])}</Text>
        </View>
      </View>
      <View style={styles.info}>
        <Text style={styles.series}>{SERIES_NAME[v.series][locale]}</Text>
        <Text style={styles.title}>{v.title[locale]}</Text>
        <Text style={styles.summary}>{v.summary[locale]}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: SPACE.md },
  card: { borderRadius: RADIUS.lg, borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface, overflow: 'hidden' },
  pressed: { opacity: 0.85 },
  posterBox: { width: '100%', aspectRatio: 16 / 9, backgroundColor: '#111' },
  posterPortrait: { aspectRatio: 4 / 3 },
  poster: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  playBadge: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 52,
    height: 52,
    marginTop: -26,
    marginLeft: -26,
    borderRadius: 26,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playText: { color: '#fff', fontSize: 20, marginLeft: 3 },
  time: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    borderRadius: 6,
    backgroundColor: 'rgba(0,0,0,0.65)',
    paddingHorizontal: 6,
    paddingVertical: SPACE.xxs,
  },
  timeText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  info: { padding: SPACE.md, gap: 3 },
  series: { fontSize: 12, fontWeight: '800', color: UI.primaryInk },
  title: { fontSize: 15, fontWeight: '800', color: UI.ink },
  summary: { fontSize: 13, lineHeight: 18, color: UI.muted },
  more: { fontSize: 12, color: UI.muted, textAlign: 'center' },
  player: { flex: 1, backgroundColor: '#000' },
  close: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: RADIUS.xl,
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: { fontSize: 17, color: '#111' },
});
