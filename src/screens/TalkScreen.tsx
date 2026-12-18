import { useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { tabScrollRef } from '../components/tabScroll';
import { Text } from '../components/Text';
import { Button, ButtonTone, ScreenHeader } from '../components/ui';
import { AboutButton } from '../components/AboutButton';
import { ActionRow } from '../components/ActionCard';
import { MenuGroup, MenuRow } from '../components/MenuList';
import { PageTop } from '../components/PageTop';
import { SegmentedTabs } from '../components/SegmentedTabs';
import { Tag, TagTone } from '../components/Tag';
import { LineId, lineOf } from '../content/lines';
import type { Gloss, Locale } from '../content/types';
import { localDay } from '../state/progress';
import { useSpokenLog, type SpokenLog } from '../state/spokenLog';
import {
  byScene,
  byUnit,
  groupRound,
  pickToday,
  saidToday,
  spokenLines,
  SpokenStatus,
  statusOf,
  type SpokenGroup,
  type SpokenLine,
} from '../talk/sentences';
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
  todayTitle: { en: 'Today’s 5 sentences', id: '5 kalimat hari ini' },
  today: { en: 'From lessons you have done. Weak ones first.', id: 'Dari pelajaran yang sudah kamu selesaikan. Yang masih lemah dulu.' },
  start: { en: 'Start · 2 min', id: 'Mulai · 2 menit' },
  doneToday: { en: '✓ Done for today', id: '✓ Selesai untuk hari ini' },
  again: { en: 'Practise again', id: 'Latihan lagi' },
  all: { en: 'All sentences', id: 'Semua kalimat' },
  emptyTitle: { en: 'Speak what you have learned', id: 'Ucapkan yang sudah kamu pelajari' },
  empty: {
    en: 'Finish a lesson and its read-aloud sentences come here, five a day, weak ones first.',
    id: 'Selesaikan satu pelajaran dan kalimat baca nyaringnya muncul di sini, lima sehari, yang masih lemah dulu.',
  },
  practise: { en: 'Go to my lesson', id: 'Ke pelajaranku' },
  aiTitle: { en: 'AI conversations are on the way', id: 'Percakapan AI segera hadir' },
  ai: {
    en: 'Read aloud with every tone marked, role-play a scene, or just chat. Here is what is coming.',
    id: 'Baca nyaring dengan setiap nada ditandai, bermain peran, atau ngobrol bebas. Ini yang akan hadir.',
  },
  allNote: {
    en: 'Every read-aloud sentence from your lessons. Tap a row to say them all.',
    id: 'Semua kalimat baca nyaring dari pelajaranmu. Ketuk satu baris untuk mengucapkan semuanya.',
  },
  byUnit: { en: 'By unit', id: 'Per unit' },
  byScene: { en: 'By scene', id: 'Per situasi' },
  notify: { en: 'Tell me when it opens', id: 'Kabari saya saat dibuka' },
  notified: { en: '✓ We will tell you when Talk opens.', id: '✓ Kami akan mengabarimu saat Bicara dibuka.' },
  notifiedGuest: {
    en: '✓ Saved. Sign in from your profile so we can reach you when Talk opens.',
    id: '✓ Tersimpan. Masuk lewat profilmu agar kami bisa mengabarimu saat Bicara dibuka.',
  },
  checks: { en: 'Checks', id: 'Dicek' },
  good: { en: 'Said well', id: 'Sudah baik' },
  tryAgain: { en: 'Try again', id: 'Coba lagi' },
  fresh: { en: 'New', id: 'Baru' },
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

/** Grouping is how the All sentences page lists sentences: by the unit they come from, or by life scene. */
const Grouping = { Unit: 'unit', Scene: 'scene' } as const;
type Grouping = (typeof Grouping)[keyof typeof Grouping];

/** TalkPage is the page Talk shows: its front page, or All sentences grouped one way. */
type TalkPage = { kind: 'front' } | { kind: 'all'; by: Grouping };

/**
 * TalkScreen is the bottom-bar tab for speaking. Before AI conversations open it already has
 * something to say each day: five read-aloud sentences from finished lessons, weakest first,
 * and an All sentences page to say a whole unit or scene. Below that, the AI modes that are
 * coming show what each will check (Hui 12-18, round 5 K1–K3).
 */
export function TalkScreen(props: {
  locale: Locale;
  /** completed lists the finished lessons, in the order they were finished; their sentences are what Talk practises. */
  completed: readonly string[];
  /** waiting is set once the learner asked to be told when Talk opens. */
  waiting: boolean;
  signedIn: boolean;
  onNotify: () => void;
  /** onPractise takes a learner with no finished lesson yet to their path. */
  onPractise: () => void;
  /** onSpeak starts a read-aloud round with these sentences. */
  onSpeak: (lines: readonly SpokenLine[]) => void;
}) {
  const { locale } = props;
  const [page, setPage] = useState<TalkPage>({ kind: 'front' });
  const log = useSpokenLog();
  const lines = spokenLines(props.completed);
  if (page.kind === 'all') {
    return (
      <AllSentences
        locale={locale}
        lines={lines}
        log={log}
        by={page.by}
        onGroup={(by) => setPage({ kind: 'all', by })}
        onBack={() => setPage({ kind: 'front' })}
        onSpeak={(group) => props.onSpeak(groupRound(group, log))}
      />
    );
  }
  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={TALK_LABEL[locale]}
        subtitle={COPY.short[locale]}
        about={<AboutButton locale={locale} title={TALK_LABEL[locale]} text={COPY.subtitle[locale]} />}
      />
      <ScrollView ref={tabScrollRef} contentContainerStyle={styles.body}>
        {lines.length ? (
          <TodayCard locale={locale} lines={lines} log={log} onSpeak={props.onSpeak} onAll={() => setPage({ kind: 'all', by: Grouping.Unit })} />
        ) : (
          <View style={[styles.card, styles.nowCard]}>
            <Text style={styles.title}>{COPY.emptyTitle[locale]}</Text>
            <Text style={styles.text}>{COPY.empty[locale]}</Text>
            <ActionRow label={COPY.practise[locale]} onPress={props.onPractise} />
          </View>
        )}
        <View style={styles.card}>
          <Text style={styles.title}>{COPY.aiTitle[locale]}</Text>
          <Text style={styles.text}>{COPY.ai[locale]}</Text>
          {props.waiting ? (
            <Text style={styles.notified}>{(props.signedIn ? COPY.notified : COPY.notifiedGuest)[locale]}</Text>
          ) : (
            <Button label={COPY.notify[locale]} tone={ButtonTone.Quiet} onPress={props.onNotify} />
          )}
        </View>
        {MODES.map((mode) => (
          <View key={mode.key} style={styles.card} accessibilityLabel={`${mode.title[locale]} · ${COPY.soon[locale]}`}>
            <View style={styles.head}>
              <Text style={styles.title}>{mode.title[locale]}</Text>
              <Tag label={COPY.soon[locale]} tone={TagTone.Neutral} />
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

/** COUNT_LINE is a group row's detail: how many sentences it has and how many were said well. */
const COUNT_LINE: Record<Locale, (all: number, good: number) => string> = {
  en: (all, good) => `${all} sentences · ${good} said well`,
  id: (all, good) => `${all} kalimat · ${good} sudah baik`,
};

const STATUS_LABEL: Record<SpokenStatus, Gloss> = { good: COPY.good, again: COPY.tryAgain, new: COPY.fresh };
const STATUS_INK: Record<SpokenStatus, string> = { good: UI.goodInk, again: UI.badInk, new: UI.muted };

/**
 * TodayCard heads Talk with the day's five sentences and how each was last said. Once all five
 * were said today it says so, and still lets the learner go again.
 */
function TodayCard(props: {
  locale: Locale;
  lines: readonly SpokenLine[];
  log: SpokenLog;
  onSpeak: (lines: readonly SpokenLine[]) => void;
  onAll: () => void;
}) {
  const { locale, log } = props;
  const today = localDay(new Date());
  const picks = pickToday(props.lines, log, today);
  const done = picks.every((l) => saidToday(l, log, today));
  return (
    <View style={[styles.card, styles.nowCard]}>
      <Text style={styles.title}>{COPY.todayTitle[locale]}</Text>
      <Text style={styles.text}>{COPY.today[locale]}</Text>
      <View style={styles.list}>
        {picks.map((l, i) => {
          const status = statusOf(l, log);
          return (
            <View key={l.key} style={[styles.sentence, i > 0 && styles.divided]}>
              <Text style={styles.sentenceZh} numberOfLines={1}>
                {l.text}
              </Text>
              <Text style={[styles.status, { color: STATUS_INK[status] }]}>{STATUS_LABEL[status][locale]}</Text>
            </View>
          );
        })}
      </View>
      {done && <Text style={styles.notified}>{COPY.doneToday[locale]}</Text>}
      <Button
        label={(done ? COPY.again : COPY.start)[locale]}
        tone={done ? ButtonTone.Quiet : ButtonTone.Primary}
        onPress={() => props.onSpeak(picks)}
      />
      <ActionRow label={COPY.all[locale]} onPress={props.onAll} />
    </View>
  );
}

/** AllSentences lists every learned read-aloud sentence by unit or by scene; a row starts a round of that group. */
function AllSentences(props: {
  locale: Locale;
  lines: readonly SpokenLine[];
  log: SpokenLog;
  by: Grouping;
  onGroup: (by: Grouping) => void;
  onBack: () => void;
  onSpeak: (group: SpokenGroup) => void;
}) {
  const { locale, log } = props;
  const detail = (group: SpokenGroup) => {
    const good = group.lines.filter((l) => statusOf(l, log) === SpokenStatus.Good).length;
    return COUNT_LINE[locale](group.lines.length, good);
  };
  const shelves =
    props.by === Grouping.Unit
      ? shelvesByUnit(props.lines, locale)
      : [{ id: 'scenes', heading: '', rows: byScene(props.lines).map((g) => ({ group: g, title: g.topic.name[locale] })) }];
  return (
    <View style={styles.screen}>
      <PageTop locale={locale} title={COPY.all[locale]} onBack={props.onBack} />
      <ScrollView ref={tabScrollRef} contentContainerStyle={styles.body}>
        <Text style={styles.text}>{COPY.allNote[locale]}</Text>
        <SegmentedTabs
          segments={[
            { id: Grouping.Unit, name: COPY.byUnit[locale] },
            { id: Grouping.Scene, name: COPY.byScene[locale] },
          ]}
          selected={props.by}
          onSelect={props.onGroup}
        />
        {shelves.map((shelf) => (
          <View key={shelf.id} style={styles.shelf}>
            {shelf.heading !== '' && <Text style={styles.shelfHead}>{shelf.heading}</Text>}
            <MenuGroup>
              {shelf.rows.map((row, i) => (
                <MenuRow key={row.group.id} first={i === 0} title={row.title} detail={detail(row.group)} onPress={() => props.onSpeak(row.group)} />
              ))}
            </MenuGroup>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

/** Shelf is one heading of the All sentences page (an HSK level or a branch line) and its rows. */
type Shelf = { id: string; heading: string; rows: readonly { group: SpokenGroup; title: string }[] };

/** shelvesByUnit puts each unit's sentences under its HSK level, or under its branch line's name. */
function shelvesByUnit(lines: readonly SpokenLine[], locale: Locale): readonly Shelf[] {
  const shelves = new Map<string, Shelf>();
  for (const g of byUnit(lines)) {
    const id = g.line === LineId.Hsk ? `hsk${g.unit.level}` : g.line;
    const heading = g.line === LineId.Hsk ? `HSK ${g.unit.level}` : lineOf(g.line).name[locale];
    const shelf = shelves.get(id) ?? { id, heading, rows: [] };
    shelves.set(id, { ...shelf, rows: [...shelf.rows, { group: g, title: g.unit.title[locale] }] });
  }
  return [...shelves.values()];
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
  nowCard: { borderColor: UI.primaryLine },
  list: { borderRadius: RADIUS.md, backgroundColor: UI.bg, paddingHorizontal: SPACE.md },
  sentence: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm, paddingVertical: 10 },
  divided: { borderTopWidth: 1, borderTopColor: UI.line },
  status: { fontSize: 13, fontWeight: '700' },
  shelf: { gap: SPACE.sm },
  shelfHead: { fontSize: 13, fontWeight: '700', color: UI.muted },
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
  sentenceZh: { flex: 1, fontSize: 17, color: UI.ink },
  pinyin: { fontSize: 13, color: UI.muted },
  recast: { color: UI.primaryInk, fontWeight: '700' },
  ask: { fontSize: 14, color: UI.ink },
});
