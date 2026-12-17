import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Path, Text as SvgText } from 'react-native-svg';
import { PinyinMode, useReading } from '../components/reading';
import { ExerciseLayout, useCompact } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { Button, HanziLine, Press3D, RubyLine, SceneHanzi, SentenceView, SpeakButton, useCardShape } from '../components/ui';
import type { WordId } from '../content/words';
import { sentencePinyin, sentenceText } from '../content/sentence';
import {
  MaterialKind,
  MaterialTag,
  OverhearSetting,
  type ChatLine,
  type ChatOption,
  type Character,
  type CultureCard,
  type Gloss,
  type GroupMessage,
  type Locale,
  type Material,
  type Sentence,
} from '../content/types';
import { COLORS, FONT, UI, RADIUS, SPACE } from '../theme';
import { BuildExercise } from './BuildExercise';
import { ChoiceExercise, ChoiceLayout } from './ChoiceExercise';

/** SCENE_COPY holds the instructions of the life and work lines' exercise types. */
const SCENE_COPY = {
  chat: { en: 'Pick your reply', id: 'Pilih balasanmu' },
  groupReply: { en: 'Reply in the work group', id: 'Balas di grup kerja' },
  replyHint: { en: 'Say', id: 'Katakan' },
  overhear: { en: 'Listen to the voice message', id: 'Dengarkan pesan suara' },
  announce: { en: 'Listen to the announcement', id: 'Dengarkan pengumuman' },
  broadcast: { en: 'Announcement', id: 'Pengumuman' },
  transcript: { en: 'What was said', id: 'Yang dikatakan' },
  culture: { en: 'Good to know', id: 'Perlu diketahui' },
  gotIt: { en: 'Got it', id: 'Mengerti' },
  check: { en: 'Check', id: 'Periksa' },
} satisfies Record<string, Gloss>;

/** SHORT_SCREEN is the window height below which a chat keeps only its latest earlier line. */
const SHORT_SCREEN = 740;

type Graded = { graded: boolean; onGraded: (correct: boolean) => void };

/**
 * ChatExercise is one turn of a role-play shown as a chat: earlier lines stay on screen,
 * the learner picks a reply, and a wrong pick shows how the other person reacts.
 */
export function ChatExercise(
  props: Graded & {
    locale: Locale;
    speaker: Character;
    history: readonly ChatLine[];
    prompt: Sentence;
    options: readonly ChatOption[];
    answer: number;
  },
) {
  const [reaction, setReaction] = useState<Sentence | null>(null);
  const { pinyin } = useReading();
  // Reply cards carry pinyin where the level shows it; the translation waits until the answer is graded.
  const pinyinOf = (s: Sentence) => (pinyin === PinyinMode.Always ? sentencePinyin(s) : undefined);
  const keyOf = (o: ChatOption) => sentenceText(o.reply);
  // On short phones only the latest earlier line stays, so all the replies and Check fit one screen.
  const kept = useWindowDimensions().height < SHORT_SCREEN ? props.history.slice(-1) : props.history;
  const lines: ChatLine[] = [...kept, { mine: false, sentence: props.prompt }];
  return (
    <ChoiceExercise
      title={SCENE_COPY.chat[props.locale]}
      checkLabel={SCENE_COPY.check[props.locale]}
      graded={props.graded}
      onGraded={props.onGraded}
      onChecked={(key) => setReaction(props.options.find((o) => keyOf(o) === key)?.reaction ?? null)}
      prompt={
        <View style={styles.chat}>
          {lines.map((line, i) => (
            <ChatBubble key={i} line={line} speaker={props.speaker} faded={i < lines.length - 1} />
          ))}
          {props.graded && reaction && <ChatBubble line={{ mine: false, sentence: reaction }} speaker={props.speaker} puzzled />}
        </View>
      }
      layout={ChoiceLayout.List}
      choices={props.options.map((o) => ({ key: keyOf(o), main: keyOf(o), sub: pinyinOf(o.reply), sentence: o.reply, meaning: o.reply.gloss[props.locale] }))}
      answerKey={keyOf(props.options[props.answer])}
    />
  );
}

/** ChatBubble is one chat line: the other person's on the left, the learner's on the right, as in a messaging app. */
function ChatBubble(props: { line: ChatLine; speaker: Character; faded?: boolean; puzzled?: boolean }) {
  const text = sentenceText(props.line.sentence);
  if (props.line.mine)
    return (
      <View style={[styles.mineRow, props.faded && styles.faded]}>
        <View style={[styles.bubble, styles.mine]}>
          <Text style={styles.chatHanzi}>
            <SceneHanzi sentence={props.line.sentence} />
          </Text>
        </View>
      </View>
    );
  return (
    <View style={[styles.theirsRow, props.faded && styles.faded]}>
      <View style={[styles.bubble, styles.theirs, props.puzzled && styles.puzzled]}>
        {!props.faded && <SpeakButton text={text} size={34} />}
        <View style={styles.flexShrink}>
          {props.faded ? (
            <Text style={styles.chatHanzi}>{text}</Text>
          ) : (
            <HanziLine hanzi={text} pinyin={sentencePinyin(props.line.sentence)} size={19} sentence={props.line.sentence} />
          )}
        </View>
      </View>
    </View>
  );
}

/** Skin is how one kind of material is drawn: its frame, title, idle rows and where a row's side text sits. */
type Skin = {
  copy: Gloss;
  frame: object;
  title: object;
  idle: { bg: string; edge: string };
  /** dark marks skins with light text on a dark ground. */
  dark: boolean;
  /** badge draws the side text as a badge (floors, line numbers); otherwise it is a price at the end. */
  badge: boolean;
  /** infoAtEnd moves a badge that adds information (a time, a count) to the row's end; row numbers stay in front. */
  infoAtEnd: boolean;
};

/**
 * isRowNumber tells a side that numbers the row (1, 3.2, 2F, B) from one that adds information to it
 * (15:00, 2000+, 305): numbers lead the row like a list, information sits at its end, right-aligned.
 */
const isRowNumber = (side: string) => /^([A-Z]|[A-Z]?\d{1,2}(\.\d{1,2})?[A-Z]?)$/.test(side);

/** SKINS gives every material kind its own look, so a menu, a station sign, a notice and a phone screen read as different things. */
const SKINS: Record<MaterialKind, Skin> = {
  [MaterialKind.Menu]: {
    copy: { en: 'Find it on the menu', id: 'Cari di menu' },
    frame: { backgroundColor: '#FBF4E4', borderWidth: 2, borderColor: '#E7DCC3' },
    title: { color: '#8A5A1F', letterSpacing: 6 },
    idle: { bg: '#FFFDF6', edge: '#E7DCC3' },
    dark: false,
    badge: false,
    infoAtEnd: false,
  },
  [MaterialKind.Directory]: {
    copy: { en: 'Find it on the sign', id: 'Cari di papan' },
    frame: { backgroundColor: '#243044', borderWidth: 2, borderColor: '#1A2333' },
    title: { color: '#fff', letterSpacing: 6 },
    idle: { bg: '#2F3A4E', edge: '#46536B' },
    dark: true,
    badge: true,
    infoAtEnd: false,
  },
  [MaterialKind.Notice]: {
    copy: { en: 'Find it on the notice', id: 'Cari di pemberitahuan' },
    frame: { backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: '#D9DEE7', borderTopWidth: 6, borderTopColor: '#2E6DB4' },
    title: { color: '#1F4F86', letterSpacing: 2, textAlign: 'left' },
    idle: { bg: '#F6F8FB', edge: '#E1E6EE' },
    dark: false,
    badge: true,
    infoAtEnd: true,
  },
  [MaterialKind.Screen]: {
    copy: { en: 'Find it on the screen', id: 'Cari di layar' },
    frame: { backgroundColor: '#EEF1F4', borderWidth: 6, borderColor: '#1E2430', borderRadius: 30, paddingTop: 18 },
    title: { color: '#1E2430', fontSize: 17, letterSpacing: 1 },
    idle: { bg: '#FFFFFF', edge: '#DCE1E8' },
    dark: false,
    badge: false,
    infoAtEnd: false,
  },
};

/** SpotExercise shows a drawn menu, sign, notice or phone screen and asks the learner to tap the line that answers the question. */
export function SpotExercise(props: Graded & { locale: Locale; material: Material; question: Sentence; answer: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  const skin = SKINS[props.material.kind];
  // Badges share the widest badge's width, so every row's words start at the same edge.
  const [badgeWidth, setBadgeWidth] = useState(0);
  const { pinyin } = useReading();
  // A side leads its row when it numbers the row; on skins with infoAtEnd, other sides go to the row's end.
  const leads = (side?: string): side is string => !!side && (!skin.infoAtEnd || isRowNumber(side));
  const badged = skin.badge && props.material.rows.some((r) => leads(r.side));
  const question = sentenceText(props.question);
  const toneOf = (i: number) => {
    if (props.graded && i === props.answer) return { bg: UI.goodSoft, edge: COLORS.jade };
    if (props.graded && i === picked) return { bg: UI.badSoft, edge: COLORS.bad };
    if (i === picked) return { bg: UI.skySoft, edge: COLORS.sky };
    return skin.idle;
  };
  return (
    <ExerciseLayout
      title={skin.copy[props.locale]}
      footer={
        <Button
          label={SCENE_COPY.check[props.locale]}
          disabled={picked === null || props.graded}
          onPress={() => props.onGraded(picked === props.answer)}
        />
      }
    >
      <View style={styles.question}>
        <SpeakButton text={question} size={40} />
        <View style={styles.flexShrink}>
          <HanziLine hanzi={question} pinyin={sentencePinyin(props.question)} size={21} sentence={props.question} />
        </View>
      </View>
      <View style={[styles.material, skin.frame]}>
        {props.material.kind === MaterialKind.Screen && <View style={styles.notch} />}
        <Text style={[styles.materialTitle, skin.title]}>{sentenceText(props.material.title)}</Text>
        <View style={styles.rows}>
          {props.material.rows.map((row, i) => {
            const tone = toneOf(i);
            const lit = props.graded ? i === props.answer || i === picked : i === picked;
            const light = skin.dark && !lit;
            return (
              <Press3D
                key={i}
                label={sentenceText(row.words)}
                disabled={props.graded}
                onPress={() => setPicked(i)}
                bg={tone.bg}
                edge={tone.edge}
              >
                <View style={styles.row}>
                  {badged && (
                    <View
                      style={[styles.floor, { minWidth: badgeWidth }, !leads(row.side) && styles.floorBlank]}
                      onLayout={(e) => {
                        const w = e.nativeEvent.layout.width;
                        setBadgeWidth((cur) => Math.max(cur, w));
                      }}
                    >
                      {leads(row.side) && <Text style={styles.floorText}>{row.side}</Text>}
                    </View>
                  )}
                  <View style={styles.flexGrow}>
                    {pinyin === PinyinMode.Tap ? (
                      <Text style={[styles.rowHanzi, light && styles.signHanzi]}>
                        <SceneHanzi sentence={row.words} />
                      </Text>
                    ) : (
                      <RubyLine
                        sentence={row.words}
                        size={20}
                        weight="800"
                        color={light ? '#fff' : undefined}
                        pinyinColor={light ? '#B9C3D6' : undefined}
                        inAnswer
                      />
                    )}
                  </View>
                  {row.tag && <Tag tag={row.tag} />}
                  {skin.infoAtEnd && row.side && !isRowNumber(row.side) && <SideBadge side={row.side} />}
                  {!skin.badge && row.side && <Text style={styles.price}>{row.side}</Text>}
                </View>
              </Press3D>
            );
          })}
        </View>
      </View>
    </ExerciseLayout>
  );
}

/** SideBadge draws a row's side text on a gold badge. */
function SideBadge(props: { side: string }) {
  return (
    <View style={styles.floor}>
      <Text style={styles.floorText}>{props.side}</Text>
    </View>
  );
}

/** Tag draws a menu badge: the green halal seal, or a small pig for dishes with pork. */
function Tag(props: { tag: MaterialTag }) {
  if (props.tag === MaterialTag.Pork)
    return (
      <Svg width={30} height={30} viewBox="0 0 30 30" accessibilityLabel="pork">
        <Circle cx={15} cy={15} r={13} fill="#F7B6C2" stroke={COLORS.ink} strokeWidth={1.5} />
        <Circle cx={11} cy={12} r={1.6} fill={COLORS.ink} />
        <Circle cx={19} cy={12} r={1.6} fill={COLORS.ink} />
        <Circle cx={15} cy={19} r={4.5} fill="#EE8FA2" stroke={COLORS.ink} strokeWidth={1.2} />
      </Svg>
    );
  return (
    <Svg width={34} height={34} viewBox="0 0 34 34" accessibilityLabel="halal">
      <Circle cx={17} cy={17} r={15} fill="#1E9E5A" />
      <Circle cx={17} cy={17} r={12} fill="none" stroke="#fff" strokeWidth={1.2} />
      <SvgText x={17} y={21} fontSize={10.5} fontWeight="900" fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi}>
        清真
      </SvgText>
    </Svg>
  );
}

/** VoiceMessage draws a chat voice note, left-aligned as in a messaging app: a play button and a waveform; its words appear once answered. */
export function VoiceMessage(props: { speaker: Character; audio: Sentence; locale: Locale; reveal: boolean }) {
  const compact = useCompact();
  const text = sentenceText(props.audio);
  const bars = [6, 14, 22, 12, 18, 26, 16, 10, 20, 24, 12, 8, 16, 22, 10, 6];
  return (
    <View style={styles.voice}>
      <View style={styles.theirsRow}>
        <View style={[styles.bubble, styles.theirs, styles.voiceBubble]}>
          <SpeakButton text={text} size={compact ? 46 : 52} />
          <View style={styles.wave}>
            {bars.map((h, i) => (
              <View key={i} style={[styles.bar, { height: h }]} />
            ))}
          </View>
          <SpeakButton text={text} size={36} slow />
        </View>
      </View>
      {props.reveal && (
        <View style={styles.transcript}>
          <Text style={styles.transcriptLabel}>{SCENE_COPY.transcript[props.locale]}</Text>
          <SentenceView sentence={props.audio} locale={props.locale} size={18} />
        </View>
      )}
    </View>
  );
}

/** Announcement draws a public-address panel, as on a metro platform; its words appear once answered. */
function Announcement(props: { audio: Sentence; locale: Locale; reveal: boolean }) {
  const text = sentenceText(props.audio);
  const bars = [8, 16, 24, 14, 20, 28, 18, 12, 22, 26, 14, 10, 18, 24, 12, 8];
  return (
    <View style={styles.voice}>
      <View style={styles.pa}>
        <View style={styles.paHead}>
          <Svg width={22} height={22} viewBox="0 0 22 22">
            <Path d="M3 8 h4 l6 -5 v16 l-6 -5 h-4 Z" fill="#fff" />
            <Path d="M16 7 q3 4 0 8" stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" />
          </Svg>
          <Text style={styles.paLabel}>{SCENE_COPY.broadcast[props.locale]}</Text>
        </View>
        <View style={styles.paBody}>
          <SpeakButton text={text} size={50} />
          <View style={styles.wave}>
            {bars.map((h, i) => (
              <View key={i} style={[styles.bar, styles.paBar, { height: h }]} />
            ))}
          </View>
          <SpeakButton text={text} size={36} slow />
        </View>
      </View>
      {props.reveal && (
        <View style={styles.transcript}>
          <Text style={styles.transcriptLabel}>{SCENE_COPY.transcript[props.locale]}</Text>
          <SentenceView sentence={props.audio} locale={props.locale} size={18} />
        </View>
      )}
    </View>
  );
}

/** OverhearExercise plays a voice message or announcement without its text and asks what it said, in the learner's language. */
export function OverhearExercise(
  props: Graded & {
    locale: Locale;
    setting: OverhearSetting;
    speaker: Character;
    audio: Sentence;
    question: Gloss;
    options: readonly Gloss[];
    answer: number;
  },
) {
  const announced = props.setting === OverhearSetting.Announcement;
  return (
    <ChoiceExercise
      title={SCENE_COPY[announced ? 'announce' : 'overhear'][props.locale]}
      checkLabel={SCENE_COPY.check[props.locale]}
      graded={props.graded}
      onGraded={props.onGraded}
      prompt={
        <View style={styles.overhear}>
          {announced ? (
            <Announcement audio={props.audio} locale={props.locale} reveal={props.graded} />
          ) : (
            <VoiceMessage speaker={props.speaker} audio={props.audio} locale={props.locale} reveal={props.graded} />
          )}
          <Text style={styles.ask}>{props.question[props.locale]}</Text>
        </View>
      }
      layout={ChoiceLayout.List}
      choices={props.options.map((o) => ({ key: o.en, main: o[props.locale] }))}
      answerKey={props.options[props.answer].en}
    />
  );
}

/** CultureNote is a short card on how things are done in China and in Chinese companies. */
export function CultureNote(props: { card: CultureCard; locale: Locale; onAdvance: () => void }) {
  const cardShape = useCardShape();
  return (
    <ExerciseLayout footer={<Button label={SCENE_COPY.gotIt[props.locale]} onPress={props.onAdvance} />}>
      <View style={[styles.culture, cardShape]}>
        <View style={styles.cultureHead}>
          <Text style={styles.cultureKicker}>{SCENE_COPY.culture[props.locale]}</Text>
          <Text style={styles.cultureTitle}>{props.card.title[props.locale]}</Text>
        </View>
        <View style={styles.cultureBody}>
          <Text style={styles.cultureText}>{props.card.body[props.locale]}</Text>
          {props.card.example && <SentenceView sentence={props.card.example} locale={props.locale} size={20} />}
        </View>
      </View>
    </ExerciseLayout>
  );
}

/** GROUP_NAMES are the name tags shown above messages in a work group chat (names the work line teaches). */
const GROUP_NAMES: Partial<Record<Character, string>> = { manager: '张经理', colleague: '小陈', client: '林总', recruiter: '周经理', engineer: '王工', teammate: '布迪', adi: '阿迪', foreman: '刘师傅', putu: '普图' };

/**
 * GroupReplyExercise shows the last messages of a work group chat and asks the learner to
 * build their reply from word tiles, as they would type it in the office's group.
 */
export function GroupReplyExercise(
  props: Graded & {
    locale: Locale;
    group: Sentence;
    messages: readonly GroupMessage[];
    reply: Sentence;
    distractors: readonly WordId[];
  },
) {
  return (
    <BuildExercise
      sentence={props.reply}
      distractors={props.distractors}
      locale={props.locale}
      graded={props.graded}
      onGraded={props.onGraded}
      title={SCENE_COPY.groupReply[props.locale]}
      prompt={<GroupThread group={props.group} messages={props.messages} hint={props.reply.gloss[props.locale]} locale={props.locale} />}
    />
  );
}

/** GroupThread draws a phone-style group chat: the group name, the latest messages and what the learner wants to say. */
function GroupThread(props: { group: Sentence; messages: readonly GroupMessage[]; hint: string; locale: Locale }) {
  // On short screens earlier messages shrink to one line so the word tiles stay above the Check button.
  const compact = useCompact();
  return (
    <View style={styles.group}>
      <View style={styles.groupHead}>
        <Text style={styles.groupName}>{sentenceText(props.group)}</Text>
      </View>
      <View style={styles.groupBody}>
        {props.messages.map((m, i) => {
          const text = sentenceText(m.sentence);
          const last = i === props.messages.length - 1;
          return (
            <View key={i} style={[styles.theirsRow, !last && styles.faded]}>
              <View style={styles.flexShrink}>
                {GROUP_NAMES[m.from] && <Text style={styles.groupSender}>{GROUP_NAMES[m.from]}</Text>}
                <View style={[styles.bubble, styles.theirs, compact && styles.groupBubbleCompact]}>
                  {last && <SpeakButton text={text} size={compact ? 26 : 30} />}
                  <View style={styles.flexShrink}>
                    {last ? (
                      <HanziLine hanzi={text} pinyin={sentencePinyin(m.sentence)} size={compact ? 16 : 17} sentence={m.sentence} />
                    ) : (
                      <Text style={styles.chatHanzi} numberOfLines={compact ? 1 : undefined}>
                        {text}
                      </Text>
                    )}
                  </View>
                </View>
              </View>
            </View>
          );
        })}
      </View>
      <View style={[styles.groupHint, compact && styles.groupHintCompact]}>
        <Text style={styles.groupHintLabel}>{SCENE_COPY.replyHint[props.locale]}</Text>
        <Text style={[styles.groupHintText, compact && styles.groupHintTextCompact]}>{props.hint}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flexShrink: { flexShrink: 1 },
  flexGrow: { flex: 1 },
  chat: { gap: 10 },
  theirsRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, paddingRight: 28 },
  mineRow: { flexDirection: 'row', justifyContent: 'flex-end', paddingLeft: 56 },
  faded: { opacity: 0.55 },
  bubble: { borderRadius: RADIUS.xl, paddingVertical: 9, paddingHorizontal: 13, flexShrink: 1 },
  theirs: {
    backgroundColor: UI.surface,
    borderWidth: 1.5,
    borderColor: UI.line,
    borderBottomLeftRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  puzzled: { borderColor: COLORS.gold, backgroundColor: UI.goldSoft },
  mine: { backgroundColor: UI.skySoft, borderBottomRightRadius: 4 },
  chatHanzi: { fontFamily: FONT.hanzi, fontSize: 17, lineHeight: 24, fontWeight: '600' },
  question: { flexDirection: 'row', alignItems: 'center', gap: SPACE.md, marginBottom: 14 },
  material: { borderRadius: RADIUS.xl, padding: 14, gap: 10 },
  notch: { alignSelf: 'center', width: 64, height: 6, borderRadius: 3, backgroundColor: '#1E2430', marginTop: -8, marginBottom: SPACE.xxs },
  materialTitle: {
    fontFamily: FONT.hanzi,
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
  },
  rows: { gap: SPACE.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACE.md, paddingVertical: SPACE.sm, paddingHorizontal: SPACE.md },
  rowPinyin: { fontSize: 13, color: UI.muted, fontWeight: '700' },
  rowHanzi: { fontFamily: FONT.hanzi, fontSize: 20, lineHeight: 28, fontWeight: '800', color: UI.ink },
  signPinyin: { color: '#B9C3D6' },
  signHanzi: { color: '#fff' },
  price: { fontSize: 17, fontWeight: '900', color: UI.muted, minWidth: 44, textAlign: 'right' },
  floor: { backgroundColor: COLORS.gold, borderRadius: RADIUS.sm, paddingHorizontal: SPACE.sm, paddingVertical: SPACE.xs },
  floorBlank: { backgroundColor: 'transparent' },
  floorText: { fontSize: 15, fontWeight: '900', color: COLORS.ink },
  overhear: { gap: 14 },
  pa: { borderRadius: RADIUS.xl, backgroundColor: '#1F2A3C', overflow: 'hidden' },
  paHead: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm, paddingHorizontal: 14, paddingVertical: SPACE.sm, backgroundColor: '#2E6DB4' },
  paLabel: { color: '#fff', fontSize: 13, fontWeight: '900', letterSpacing: 0.6 },
  paBody: { flexDirection: 'row', alignItems: 'center', gap: SPACE.md, padding: 14 },
  paBar: { backgroundColor: '#8FC1F2' },
  voice: { gap: SPACE.md },
  voiceBubble: { paddingVertical: 10 },
  wave: { flexDirection: 'row', alignItems: 'center', gap: 3, flexShrink: 1 },
  bar: { width: 4, borderRadius: 2, backgroundColor: COLORS.sky },
  transcript: { backgroundColor: UI.surface, borderRadius: RADIUS.lg, borderWidth: 1.5, borderColor: UI.line, padding: SPACE.md, gap: 6 },
  transcriptLabel: { fontSize: 13, fontWeight: '900', color: UI.muted, textTransform: 'uppercase', letterSpacing: 0.6 },
  ask: { fontSize: 17, fontWeight: '800' },
  culture: { borderRadius: RADIUS.xxl, borderWidth: 2, borderColor: UI.line, backgroundColor: UI.surface, overflow: 'hidden' },
  cultureHead: { backgroundColor: '#B7791F', padding: 18, gap: SPACE.xs },
  cultureKicker: { color: '#FCEBC8', fontSize: 13, fontWeight: '900', letterSpacing: 1, textTransform: 'uppercase' },
  cultureTitle: { color: '#fff', fontSize: 22, lineHeight: 30, fontWeight: '900' },
  cultureBody: { padding: 18, gap: SPACE.lg },
  cultureText: { fontSize: 15, lineHeight: 24 },
  group: { borderRadius: RADIUS.xl, borderWidth: 1.5, borderColor: UI.line, backgroundColor: UI.surface, overflow: 'hidden', marginBottom: 10 },
  groupHead: { backgroundColor: '#3D5A99', paddingVertical: 7, paddingHorizontal: 14 },
  groupName: { color: '#fff', fontFamily: FONT.hanzi, fontSize: 15, fontWeight: '800' },
  groupBody: { padding: 10, gap: SPACE.sm },
  groupSender: { fontSize: 13, fontWeight: '800', color: UI.muted, marginLeft: SPACE.xs, marginBottom: SPACE.xxs, fontFamily: FONT.hanzi },
  groupHint: { flexDirection: 'row', alignItems: 'baseline', gap: SPACE.sm, borderTopWidth: 1.5, borderColor: UI.line, padding: 10 },
  groupHintLabel: { fontSize: 13, fontWeight: '900', color: UI.muted, textTransform: 'uppercase', letterSpacing: 0.6 },
  groupHintText: { fontSize: 15, fontWeight: '700', flexShrink: 1 },
  groupBubbleCompact: { paddingVertical: 5, paddingHorizontal: 10 },
  groupHintCompact: { paddingVertical: 6 },
  groupHintTextCompact: { fontSize: 14 },
});
