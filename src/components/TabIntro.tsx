import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import type { Gloss, Locale } from '../content/types';
import { UI, RADIUS, SPACE } from '../theme';
import { Text } from './Text';
import { isReviewTab, Tab } from './TabBar';
import { Intro, markIntroSeen, useIntroSeen } from '../state/introsSeen';

type IntroPage = typeof Intro.Learn | typeof Intro.Review | typeof Intro.Exams | typeof Intro.Explore;

const INTROS: Record<IntroPage, { title: Gloss; body: Gloss }> = {
  learn: {
    title: { en: 'Your path', id: 'Jalurmu' },
    body: {
      en: 'Short lessons in order, with a review at the end of every unit. Already know some Chinese? Tap a locked level to take a jump test and skip ahead.',
      id: 'Pelajaran singkat berurutan, dengan ulasan di akhir setiap unit. Sudah bisa sedikit Mandarin? Ketuk level yang terkunci untuk ikut tes lompat level.',
    },
  },
  review: {
    title: { en: 'Everything you learn comes back here', id: 'Semua yang kamu pelajari kembali di sini' },
    body: {
      en: 'Words: a short daily review, timed so you do not forget. Grammar: every syllabus point. Mistakes: every question you miss is saved here on its own, ready to practise.',
      id: 'Kosakata: ulasan harian singkat, diatur agar kamu tidak lupa. Tata bahasa: semua poin silabus. Kesalahan: setiap soal yang salah otomatis tersimpan di sini untuk dilatih.',
    },
  },
  exams: {
    title: { en: 'Practise the real exams', id: 'Latihan ujian yang sebenarnya' },
    body: {
      en: 'Timed mock papers for the new HSK and the CSCA. Take one when you finish a level: your score, history and weak spots stay on each paper.',
      id: 'Simulasi berwaktu untuk HSK baru dan CSCA. Kerjakan setelah menyelesaikan satu level: nilai, riwayat, dan titik lemah tersimpan di setiap paket.',
    },
  },
  explore: {
    title: { en: 'Where your Chinese can take you', id: 'Ke mana Mandarin-mu bisa membawamu' },
    body: {
      en: 'Check your chances of a scholarship, plan your studies in China, and join live classes with our official partner.',
      id: 'Cek peluang beasiswamu, rencanakan kuliah di Tiongkok, dan ikut kelas live bersama mitra resmi kami.',
    },
  },
};

const GOT_IT: Gloss = { en: 'Got it', id: 'Mengerti' };

const pageOf = (tab: Tab): IntroPage | null => {
  if (isReviewTab(tab)) return Intro.Review;
  if (tab === Tab.Learn) return Intro.Learn;
  if (tab === Tab.Exams) return Intro.Exams;
  if (tab === Tab.Explore) return Intro.Explore;
  return null;
};

/**
 * TabIntro is a short explanation of a main tab, shown as a banner at the top of the page the first
 * time the learner opens it (Hui 12-18, T2: it sits in the page and covers nothing), so features
 * such as the mistake book or mock-paper history are found without a long tutorial up front.
 * Closing it hides it for good. It decides on its own whether to show.
 */
export function TabIntro(props: { tab: Tab; locale: Locale; /** flush drops the side margin, for a page that already pads its header. */ flush?: boolean }) {
  const page = pageOf(props.tab);
  const done = useIntroSeen(page ?? Intro.Learn);
  if (!page || done) return null;
  const intro = INTROS[page];
  return (
    <Animated.View key={page} entering={FadeIn} style={[styles.banner, props.flush && styles.flush]} accessibilityRole="summary">
      <View style={styles.text}>
        <Text style={styles.title}>{intro.title[props.locale]}</Text>
        <Text style={styles.body}>{intro.body[props.locale]}</Text>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel={GOT_IT[props.locale]} onPress={() => markIntroSeen(page)} hitSlop={10} style={({ pressed }) => [styles.close, pressed && styles.pressed]}>
        <Text style={styles.closeText}>✕</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACE.sm,
    marginHorizontal: SPACE.xl,
    marginVertical: SPACE.sm,
    padding: SPACE.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: UI.primaryLine,
    backgroundColor: UI.primarySoft,
  },
  flush: { marginHorizontal: 0 },
  text: { flex: 1, gap: SPACE.xxs },
  title: { fontSize: 14, fontWeight: '700', color: UI.ink },
  body: { fontSize: 13, lineHeight: 18, color: UI.ink },
  close: { width: 28, height: 28, borderRadius: RADIUS.pill, alignItems: 'center', justifyContent: 'center', marginTop: -4, marginRight: -4 },
  pressed: { opacity: 0.6 },
  closeText: { fontSize: 15, fontWeight: '700', color: UI.primaryInk },
});
