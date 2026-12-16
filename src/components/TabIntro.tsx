import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import type { Gloss, Locale } from '../content/types';
import { FROSTED, UI } from '../theme';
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
    title: { en: 'Practise the real HSK', id: 'Latihan HSK yang sebenarnya' },
    body: {
      en: 'Full mock papers in the new HSK format, timed like the real test. Take one when you finish a level: your score, history and weak spots stay on each paper.',
      id: 'Simulasi lengkap format HSK baru, dengan waktu seperti ujian asli. Kerjakan setelah menyelesaikan satu level: nilai, riwayat, dan titik lemah tersimpan di setiap paket.',
    },
  },
  explore: {
    title: { en: 'Learn with a real teacher', id: 'Belajar dengan guru sungguhan' },
    body: {
      en: 'Live online classes from our official partner, matched to your HSK level. The app stays free; join a class whenever you want a teacher.',
      id: 'Kelas online langsung dari mitra resmi kami, sesuai level HSK-mu. Aplikasinya tetap gratis; ikut kelas kapan pun kamu ingin belajar dengan guru.',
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
 * TabIntro floats a one-line explanation of a main tab above the bottom bar the first time the
 * learner opens it, so features such as the mistake book or mock-paper history are found
 * without a long tutorial up front. It decides on its own whether to show.
 */
export function TabIntro(props: { tab: Tab; locale: Locale }) {
  const page = pageOf(props.tab);
  const done = useIntroSeen(page ?? Intro.Learn);
  if (!page || done) return null;
  const intro = INTROS[page];
  return (
    <Animated.View key={page} entering={FadeInDown.delay(300)} style={[styles.card, FROSTED]} accessibilityRole="summary">
      <View style={styles.text}>
        <Text style={styles.title}>{intro.title[props.locale]}</Text>
        <Text style={styles.body}>{intro.body[props.locale]}</Text>
      </View>
      <Pressable accessibilityRole="button" onPress={() => markIntroSeen(page)} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>{GOT_IT[props.locale]}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 10,
    maxWidth: 560,
    alignSelf: 'center',
    marginHorizontal: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: UI.primaryLine,
    backgroundColor: UI.surface,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  text: { flex: 1, gap: 4 },
  title: { fontSize: 15, fontWeight: '900', color: UI.ink },
  body: { fontSize: 13, lineHeight: 18, fontWeight: '600', color: UI.muted },
  button: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, backgroundColor: UI.primary },
  pressed: { opacity: 0.7 },
  buttonText: { fontSize: 14, fontWeight: '900', color: '#fff' },
});
