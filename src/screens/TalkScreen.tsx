import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../components/Text';
import { Button, ButtonTone, ScreenHeader } from '../components/ui';
import { AboutButton } from '../components/AboutButton';
import type { Gloss, Locale } from '../content/types';
import { COLORS, UI, RADIUS, SPACE } from '../theme';

/** TALK_LABEL names the bottom-bar tab for spoken practice with the AI. */
export const TALK_LABEL: Record<Locale, string> = { en: 'Talk', id: 'Bicara' };

const COPY = {
  short: { en: 'Speak out loud; the AI talks back.', id: 'Bicara dengan suara; AI menjawabmu.' },
  subtitle: {
    en: 'Speak Chinese out loud. The AI listens, checks every tone and talks back at your level.',
    id: 'Bicara bahasa Mandarin dengan suara. AI mendengarkan, mengecek setiap nada, dan menjawab sesuai levelmu.',
  },
  soon: { en: 'Coming soon', id: 'Segera hadir' },
  nowTitle: { en: 'Speak today, in your lessons', id: 'Latihan bicara sekarang, di pelajaranmu' },
  now: {
    en: 'Every unit already has read-aloud questions: say the sentence and your microphone checks it. AI conversations below are on the way.',
    id: 'Setiap unit sudah punya soal membaca nyaring: ucapkan kalimatnya dan mikrofon akan mengeceknya. Percakapan AI di bawah segera hadir.',
  },
  practise: { en: 'Go to my lesson', id: 'Ke pelajaranku' },
  notify: { en: 'Tell me when it opens', id: 'Kabari saya saat dibuka' },
  notified: { en: '✓ We will tell you when Talk opens.', id: '✓ Kami akan mengabarimu saat Bicara dibuka.' },
  notifiedGuest: {
    en: '✓ Saved. Sign in from your profile so we can reach you when Talk opens.',
    id: '✓ Tersimpan. Masuk lewat profilmu agar kami bisa mengabarimu saat Bicara dibuka.',
  },
  checks: { en: 'Checks', id: 'Dicek' },
  helpTitle: { en: 'Stuck? Just ask', id: 'Bingung? Tanya saja' },
  help: {
    en: 'Mid-conversation, ask “how do I say…” in English or Bahasa Indonesia. You learn the phrase, repeat it, use it, and it joins your review.',
    id: 'Di tengah percakapan, tanya “bagaimana bilang…” dalam bahasa Indonesia atau Inggris. Kamu belajar frasanya, mengulanginya, memakainya, lalu frasa itu masuk ke ulasanmu.',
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

/** TalkModeKey names the three ways to practise speaking. */
const TalkModeKey = { Read: 'read', Scene: 'scene', Free: 'free' } as const;
type TalkModeKey = (typeof TalkModeKey)[keyof typeof TalkModeKey];

/** TalkMode is one way to practise speaking; examples show what a learner will meet there. */
type TalkMode = { key: TalkModeKey; title: Gloss; body: Gloss; examples: Gloss; checks: readonly Check[] };

const MODES: readonly TalkMode[] = [
  {
    key: TalkModeKey.Read,
    title: { en: 'Read aloud', id: 'Baca nyaring' },
    body: {
      en: 'Read a lesson text or a short news story. Every character is marked: right, wrong tone or wrong sound.',
      id: 'Baca teks pelajaran atau berita pendek. Setiap karakter ditandai: benar, nadanya salah, atau bunyinya salah.',
    },
    examples: { en: 'Lesson texts · Slow news by level', id: 'Teks pelajaran · Berita pelan per level' },
    checks: [Check.Sounds, Check.Tones, Check.Fluency],
  },
  {
    key: TalkModeKey.Scene,
    title: { en: 'Role-play a scene', id: 'Bermain peran' },
    body: {
      en: 'Talk your way through a real task with a shop assistant, an interviewer or a dorm manager, using only words you have learned.',
      id: 'Selesaikan tugas nyata lewat percakapan dengan penjaga toko, pewawancara, atau pengelola asrama, hanya dengan kata yang sudah kamu pelajari.',
    },
    examples: { en: 'Pharmacy · Job interview · Dorm repair', id: 'Apotek · Wawancara kerja · Perbaikan asrama' },
    checks: [Check.Sounds, Check.Tones, Check.Grammar, Check.Reply],
  },
  {
    key: TalkModeKey.Free,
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
export function TalkScreen(props: {
  locale: Locale;
  /** waiting is set once the learner asked to be told when Talk opens. */
  waiting: boolean;
  signedIn: boolean;
  onNotify: () => void;
  /** onPractise takes the learner to their path, where lessons already have read-aloud questions. */
  onPractise: () => void;
}) {
  const { locale } = props;
  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={TALK_LABEL[locale]}
        subtitle={COPY.short[locale]}
        about={<AboutButton locale={locale} title={TALK_LABEL[locale]} text={COPY.subtitle[locale]} />}
      />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={[styles.card, styles.nowCard]}>
          <Text style={styles.title}>{COPY.nowTitle[locale]}</Text>
          <Text style={styles.text}>{COPY.now[locale]}</Text>
          <View style={styles.actions}>
            <Button label={COPY.practise[locale]} onPress={props.onPractise} />
            {props.waiting ? (
              <Text style={styles.notified}>{(props.signedIn ? COPY.notified : COPY.notifiedGuest)[locale]}</Text>
            ) : (
              <Button label={COPY.notify[locale]} tone={ButtonTone.Quiet} onPress={props.onNotify} />
            )}
          </View>
        </View>
        {MODES.map((mode) => (
          <View key={mode.key} style={styles.card} accessibilityLabel={`${mode.title[locale]} · ${COPY.soon[locale]}`}>
            <View style={styles.head}>
              <Text style={styles.title}>{mode.title[locale]}</Text>
              <View style={styles.soon}>
                <Text style={styles.soonText}>{COPY.soon[locale]}</Text>
              </View>
            </View>
            <Text style={styles.text}>{mode.body[locale]}</Text>
            <ModePreview mode={mode.key} locale={locale} />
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
        <View style={styles.card}>
          <Text style={styles.title}>{COPY.helpTitle[locale]}</Text>
          <Text style={styles.text}>{COPY.help[locale]}</Text>
          <HelpPreview locale={locale} />
        </View>
      </ScrollView>
    </View>
  );
}

/** Mark is how a character was read aloud: right, wrong tone, or wrong sound. */
const Mark = { Right: 'right', Tone: 'tone', Sound: 'sound' } as const;
type Mark = (typeof Mark)[keyof typeof Mark];

const MARK_INK: Record<Mark, string> = { right: COLORS.jadeEdge, tone: COLORS.plumEdge, sound: COLORS.badEdge };
const MARK_BG: Record<Mark, string | undefined> = { right: undefined, tone: UI.plumSoft, sound: UI.badSoft };

/** READ_SAMPLE is the example sentence on the Read aloud card, one mark per character. */
const READ_SAMPLE: readonly (readonly [string, Mark])[] = [
  ['我', Mark.Right],
  ['想', Mark.Right],
  ['买', Mark.Tone],
  ['一', Mark.Right],
  ['点', Mark.Right],
  ['感', Mark.Right],
  ['冒', Mark.Sound],
  ['药', Mark.Right],
];

const PREVIEW = {
  right: { en: 'Right', id: 'Benar' },
  tone: { en: 'Tone', id: 'Nada' },
  sound: { en: 'Sound', id: 'Bunyi' },
  readNote: { en: '买 mǎi: you said 2nd tone, it is 3rd', id: '买 mǎi: kamu pakai nada 2, seharusnya nada 3' },
  task: { en: 'Task: buy cold medicine', id: 'Tugas: beli obat flu' },
  pharmacist: { en: 'Pharmacist', id: 'Apoteker' },
  you: { en: 'You', id: 'Kamu' },
  sceneNote: { en: 'Answers the question ✓ · 1 tone to fix', id: 'Menjawab pertanyaan ✓ · 1 nada perlu diperbaiki' },
  freeNote: {
    en: 'No interruption: the AI just says it back the right way.',
    id: 'Tanpa disela: AI cukup mengulangnya dengan benar.',
  },
  ask: { en: '“How do I say ‘I’m late’?”', id: '“Bagaimana bilang ‘saya terlambat’?”' },
  repeat: { en: 'Repeat it · 88 · then use it in the scene', id: 'Ulangi · 88 · lalu pakai di percakapan' },
} as const satisfies Record<string, Gloss>;

/** Speaker is who says a line in a preview conversation. */
const Speaker = { Other: 'other', Learner: 'learner' } as const;
type Speaker = (typeof Speaker)[keyof typeof Speaker];

/** Bubble is one line of a preview conversation; the learner's lines sit on the right. */
function Bubble(props: { speaker: Speaker; who?: string; children: ReactNode }) {
  const mine = props.speaker === Speaker.Learner;
  return (
    <View style={[styles.bubbleRow, mine && styles.bubbleRowMine]}>
      {props.who && <Text style={styles.who}>{props.who}</Text>}
      <View style={[styles.bubble, mine && styles.bubbleMine]}>{props.children}</View>
    </View>
  );
}

/** ModePreview shows, in miniature, what a mode looks like in use, so its value reads at a glance. */
function ModePreview(props: { mode: TalkModeKey; locale: Locale }) {
  const { locale } = props;
  switch (props.mode) {
    case TalkModeKey.Read:
      return (
        <View style={styles.preview}>
          <View style={styles.chars}>
            {READ_SAMPLE.map(([char, mark], i) => (
              <View key={i} style={[styles.charBox, { backgroundColor: MARK_BG[mark] }]}>
                <Text style={[styles.char, { color: MARK_INK[mark] }]}>{char}</Text>
              </View>
            ))}
          </View>
          <View style={styles.legend}>
            {Object.values(Mark).map((mark) => (
              <View key={mark} style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: MARK_INK[mark] }]} />
                <Text style={styles.note}>{PREVIEW[mark][locale]}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.noteInk}>{PREVIEW.readNote[locale]}</Text>
        </View>
      );
    case TalkModeKey.Scene:
      return (
        <View style={styles.preview}>
          <Text style={styles.noteInk}>{PREVIEW.task[locale]}</Text>
          <Bubble speaker={Speaker.Other} who={PREVIEW.pharmacist[locale]}>
            <Text style={styles.zh}>你哪里不舒服？</Text>
          </Bubble>
          <Bubble speaker={Speaker.Learner} who={PREVIEW.you[locale]}>
            <Text style={styles.zh}>
              我<Text style={{ color: COLORS.plumEdge }}>头</Text>疼，有一点发烧。
            </Text>
          </Bubble>
          <Text style={[styles.note, styles.right]}>{PREVIEW.sceneNote[locale]}</Text>
        </View>
      );
    case TalkModeKey.Free:
      return (
        <View style={styles.preview}>
          <Bubble speaker={Speaker.Learner}>
            <Text style={styles.zh}>我昨天去超市，买很多水果。</Text>
          </Bubble>
          <Bubble speaker={Speaker.Other}>
            <Text style={styles.zh}>
              哦，你昨天去超市<Text style={styles.recast}>买了很多</Text>水果啊！
            </Text>
          </Bubble>
          <Text style={styles.note}>{PREVIEW.freeNote[locale]}</Text>
        </View>
      );
  }
}

/** HelpPreview shows the help channel: a question in the learner's language, then the phrase to repeat. */
function HelpPreview(props: { locale: Locale }) {
  const { locale } = props;
  return (
    <View style={styles.preview}>
      <Bubble speaker={Speaker.Learner}>
        <Text style={styles.ask}>{PREVIEW.ask[locale]}</Text>
      </Bubble>
      <Bubble speaker={Speaker.Other}>
        <Text style={styles.pinyin}>wǒ chídào le</Text>
        <Text style={styles.zh}>我迟到了。</Text>
      </Bubble>
      <Text style={[styles.note, styles.right]}>{PREVIEW.repeat[locale]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  body: { padding: SPACE.lg, paddingTop: SPACE.xs, paddingBottom: 40, gap: SPACE.md },
  card: {
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    padding: 14,
    gap: SPACE.sm,
  },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: SPACE.sm },
  title: { fontSize: 17, fontWeight: '800', color: UI.ink, flexShrink: 1 },
  soon: { borderRadius: RADIUS.pill, borderWidth: 1, borderColor: UI.line, paddingHorizontal: 10, paddingVertical: 3 },
  soonText: { fontSize: 13, fontWeight: '700', color: UI.muted },
  nowCard: { borderColor: UI.primaryLine },
  actions: { gap: 10, marginTop: SPACE.xs },
  notified: { fontSize: 14, fontWeight: '700', color: UI.goodInk, textAlign: 'center', paddingVertical: 6 },
  text: { fontSize: 14, lineHeight: 20, color: UI.muted },
  examples: { fontSize: 13, fontWeight: '700', color: UI.ink },
  checks: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginTop: SPACE.xxs },
  checksLabel: { fontSize: 13, color: UI.muted, marginRight: SPACE.xxs },
  check: { borderRadius: RADIUS.pill, backgroundColor: UI.primarySoft, paddingHorizontal: SPACE.sm, paddingVertical: SPACE.xxs },
  checkText: { fontSize: 13, fontWeight: '700', color: UI.primaryInk },
  preview: { borderRadius: RADIUS.md, backgroundColor: UI.bg, borderWidth: 1, borderColor: UI.line, padding: SPACE.md, gap: SPACE.sm },
  chars: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACE.xxs },
  charBox: { borderRadius: RADIUS.sm, paddingHorizontal: 3, paddingVertical: 1 },
  char: { fontSize: 24, fontWeight: '600' },
  legend: { flexDirection: 'row', gap: SPACE.md },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: SPACE.xs },
  dot: { width: 8, height: 8, borderRadius: 4 },
  note: { fontSize: 13, color: UI.muted },
  noteInk: { fontSize: 13, fontWeight: '700', color: UI.ink },
  right: { textAlign: 'right' },
  bubbleRow: { alignItems: 'flex-start', gap: SPACE.xxs },
  bubbleRowMine: { alignItems: 'flex-end' },
  who: { fontSize: 11, color: UI.muted },
  bubble: {
    maxWidth: '88%',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  bubbleMine: { backgroundColor: UI.primarySoft, borderColor: UI.primaryLine },
  zh: { fontSize: 15, color: UI.ink },
  pinyin: { fontSize: 13, color: UI.muted },
  recast: { color: UI.primaryInk, fontWeight: '700' },
  ask: { fontSize: 14, color: UI.ink },
});
