import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../components/Text';
import { ScreenHeader } from '../components/ui';
import type { Gloss, Locale } from '../content/types';
import { UI } from '../theme';

/** TALK_LABEL names the bottom-bar tab for spoken practice with the AI. */
export const TALK_LABEL: Record<Locale, string> = { en: 'Talk', id: 'Bicara' };

const COPY = {
  subtitle: {
    en: 'Speak Chinese out loud. The AI listens, checks every tone and talks back at your level.',
    id: 'Bicara bahasa Mandarin dengan suara. AI mendengarkan, mengecek setiap nada, dan menjawab sesuai levelmu.',
  },
  soon: { en: 'Coming soon', id: 'Segera hadir' },
  checks: { en: 'Checks', id: 'Dicek' },
  help: {
    en: 'Stuck mid-conversation? Ask “how do I say…” in English or Bahasa Indonesia. You learn the phrase, repeat it, use it, and it joins your review.',
    id: 'Bingung di tengah percakapan? Tanya “bagaimana bilang…” dalam bahasa Indonesia atau Inggris. Kamu belajar frasanya, mengulanginya, memakainya, lalu frasa itu masuk ke ulasanmu.',
  },
} as const satisfies Record<string, Gloss>;

/** Check is one thing the AI scores in what the learner says. */
const Check = {
  Sounds: { en: 'Sounds', id: 'Bunyi' },
  Tones: { en: 'Tones', id: 'Nada' },
  Fluency: { en: 'Fluency', id: 'Kelancaran' },
  Grammar: { en: 'Grammar', id: 'Tata bahasa' },
  Reply: { en: 'Fits the question', id: 'Sesuai pertanyaan' },
} as const satisfies Record<string, Gloss>;
type Check = (typeof Check)[keyof typeof Check];

/** TalkMode is one way to practise speaking; examples show what a learner will meet there. */
type TalkMode = { key: string; title: Gloss; body: Gloss; examples: Gloss; checks: readonly Check[] };

const MODES: readonly TalkMode[] = [
  {
    key: 'read',
    title: { en: 'Read aloud', id: 'Baca nyaring' },
    body: {
      en: 'Read a lesson text or a short news story. Every character is marked: right, wrong tone or wrong sound.',
      id: 'Baca teks pelajaran atau berita pendek. Setiap karakter ditandai: benar, nadanya salah, atau bunyinya salah.',
    },
    examples: { en: 'Lesson texts · Slow news by level', id: 'Teks pelajaran · Berita pelan per level' },
    checks: [Check.Sounds, Check.Tones, Check.Fluency],
  },
  {
    key: 'scene',
    title: { en: 'Role-play a scene', id: 'Bermain peran' },
    body: {
      en: 'Talk your way through a real task with a shop assistant, an interviewer or a dorm manager, using only words you have learned.',
      id: 'Selesaikan tugas nyata lewat percakapan dengan penjaga toko, pewawancara, atau pengelola asrama, hanya dengan kata yang sudah kamu pelajari.',
    },
    examples: { en: 'Pharmacy · Job interview · Dorm repair', id: 'Apotek · Wawancara kerja · Perbaikan asrama' },
    checks: [Check.Sounds, Check.Tones, Check.Grammar, Check.Reply],
  },
  {
    key: 'free',
    title: { en: 'Free talk', id: 'Ngobrol bebas' },
    body: {
      en: 'Chat about anything. The AI keeps to your level, gently repeats what you meant to say, and sums up your mistakes at the end.',
      id: 'Ngobrol tentang apa saja. AI menyesuaikan levelmu, mengulang dengan benar apa yang ingin kamu katakan, dan merangkum kesalahanmu di akhir.',
    },
    examples: { en: 'Your day · Food · Work · Travel', id: 'Harimu · Makanan · Kerja · Jalan-jalan' },
    checks: [Check.Sounds, Check.Tones, Check.Grammar, Check.Reply],
  },
];

/**
 * TalkScreen is the bottom-bar tab for spoken practice with the AI: reading aloud, scene
 * role-play and free talk. It is a placeholder for now, so learners and testers can see where
 * speaking will live and what each mode will check, before any of it is switched on.
 */
export function TalkScreen(props: { locale: Locale }) {
  const { locale } = props;
  return (
    <View style={styles.screen}>
      <ScreenHeader title={TALK_LABEL[locale]} subtitle={COPY.subtitle[locale]} />
      <ScrollView contentContainerStyle={styles.body}>
        {MODES.map((mode) => (
          <View key={mode.key} style={styles.card} accessibilityLabel={`${mode.title[locale]} · ${COPY.soon[locale]}`}>
            <View style={styles.head}>
              <Text style={styles.title}>{mode.title[locale]}</Text>
              <View style={styles.soon}>
                <Text style={styles.soonText}>{COPY.soon[locale]}</Text>
              </View>
            </View>
            <Text style={styles.text}>{mode.body[locale]}</Text>
            <Text style={styles.examples}>{mode.examples[locale]}</Text>
            <View style={styles.checks}>
              <Text style={styles.checksLabel}>{COPY.checks[locale]}</Text>
              {mode.checks.map((check) => (
                <View key={check.en} style={styles.check}>
                  <Text style={styles.checkText}>{check[locale]}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
        <Text style={styles.help}>{COPY.help[locale]}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  body: { padding: 16, paddingTop: 4, paddingBottom: 40, gap: 12 },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    padding: 14,
    gap: 8,
  },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  title: { fontSize: 17, fontWeight: '800', color: UI.ink, flexShrink: 1 },
  soon: { borderRadius: 999, borderWidth: 1, borderColor: UI.line, paddingHorizontal: 10, paddingVertical: 3 },
  soonText: { fontSize: 12, fontWeight: '700', color: UI.muted },
  text: { fontSize: 14, lineHeight: 20, color: UI.muted },
  examples: { fontSize: 13, fontWeight: '700', color: UI.ink },
  checks: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginTop: 2 },
  checksLabel: { fontSize: 12, color: UI.muted, marginRight: 2 },
  check: { borderRadius: 999, backgroundColor: UI.primarySoft, paddingHorizontal: 8, paddingVertical: 2 },
  checkText: { fontSize: 12, fontWeight: '700', color: UI.primaryEdge },
  help: { fontSize: 13, lineHeight: 19, color: UI.muted, paddingHorizontal: 4 },
});
