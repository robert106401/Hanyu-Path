import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';
import { Avatar } from '../components/characters';
import { ExerciseLayout, useCompact } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { Button, HanziLine, Press3D, SentenceView, SpeakButton, useCardShape } from '../components/ui';
import { sentencePinyin, sentenceText } from '../content/sentence';
import {
  MaterialKind,
  MaterialTag,
  type ChatLine,
  type ChatOption,
  type Character,
  type CultureCard,
  type Gloss,
  type Locale,
  type Material,
  type Sentence,
} from '../content/types';
import { COLORS, FONT, UI } from '../theme';
import { ChoiceExercise, ChoiceLayout } from './ChoiceExercise';

/** SCENE_COPY holds the instructions of the life and work lines' exercise types. */
const SCENE_COPY = {
  chat: { en: 'Pick your reply', id: 'Pilih balasanmu' },
  spotMenu: { en: 'Find it on the menu', id: 'Cari di menu' },
  spotSign: { en: 'Find it on the sign', id: 'Cari di papan' },
  overhear: { en: 'Listen to the voice message', id: 'Dengarkan pesan suara' },
  transcript: { en: 'What was said', id: 'Yang dikatakan' },
  culture: { en: 'Good to know', id: 'Perlu diketahui' },
  gotIt: { en: 'Got it', id: 'Mengerti' },
  check: { en: 'Check', id: 'Periksa' },
} satisfies Record<string, Gloss>;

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
  const keyOf = (o: ChatOption) => sentenceText(o.reply);
  const lines: ChatLine[] = [...props.history, { mine: false, sentence: props.prompt }];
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
      choices={props.options.map((o) => ({ key: keyOf(o), main: keyOf(o), sub: o.reply.gloss[props.locale] }))}
      answerKey={keyOf(props.options[props.answer])}
    />
  );
}

/** ChatBubble is one chat line: the other person's on the left with their avatar, the learner's on the right. */
function ChatBubble(props: { line: ChatLine; speaker: Character; faded?: boolean; puzzled?: boolean }) {
  const text = sentenceText(props.line.sentence);
  if (props.line.mine)
    return (
      <View style={[styles.mineRow, props.faded && styles.faded]}>
        <View style={[styles.bubble, styles.mine]}>
          <Text style={styles.chatHanzi}>{text}</Text>
        </View>
      </View>
    );
  return (
    <View style={[styles.theirsRow, props.faded && styles.faded]}>
      <Avatar who={props.speaker} size={40} />
      <View style={[styles.bubble, styles.theirs, props.puzzled && styles.puzzled]}>
        {!props.faded && <SpeakButton text={text} size={34} />}
        <View style={styles.flexShrink}>
          {props.faded ? (
            <Text style={styles.chatHanzi}>{text}</Text>
          ) : (
            <HanziLine hanzi={text} pinyin={sentencePinyin(props.line.sentence)} size={19} />
          )}
        </View>
      </View>
    </View>
  );
}

/** SpotExercise shows a drawn menu or sign and asks the learner to tap the line that answers the question. */
export function SpotExercise(props: Graded & { locale: Locale; material: Material; question: Sentence; answer: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  const menu = props.material.kind === MaterialKind.Menu;
  const question = sentenceText(props.question);
  const toneOf = (i: number) => {
    if (props.graded && i === props.answer) return { bg: UI.goodSoft, edge: COLORS.jade };
    if (props.graded && i === picked) return { bg: UI.badSoft, edge: COLORS.bad };
    if (i === picked) return { bg: UI.skySoft, edge: COLORS.sky };
    return { bg: menu ? '#FFFDF6' : '#2F3A4E', edge: menu ? '#E7DCC3' : '#46536B' };
  };
  return (
    <ExerciseLayout
      title={SCENE_COPY[menu ? 'spotMenu' : 'spotSign'][props.locale]}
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
          <HanziLine hanzi={question} pinyin={sentencePinyin(props.question)} size={21} />
        </View>
      </View>
      <View style={[styles.material, menu ? styles.menu : styles.sign]}>
        <Text style={[styles.materialTitle, !menu && styles.signTitle]}>{sentenceText(props.material.title)}</Text>
        <View style={styles.rows}>
          {props.material.rows.map((row, i) => {
            const tone = toneOf(i);
            const active = props.graded ? i === props.answer || i === picked : i === picked;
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
                  {!menu && row.side && (
                    <View style={styles.floor}>
                      <Text style={styles.floorText}>{row.side}</Text>
                    </View>
                  )}
                  <View style={styles.flexGrow}>
                    <Text style={[styles.rowPinyin, !menu && !active && styles.signPinyin]}>{sentencePinyin(row.words)}</Text>
                    <Text style={[styles.rowHanzi, !menu && !active && styles.signHanzi]}>{sentenceText(row.words)}</Text>
                  </View>
                  {row.tag && <Tag tag={row.tag} />}
                  {menu && row.side && <Text style={styles.price}>{row.side}</Text>}
                </View>
              </Press3D>
            );
          })}
        </View>
      </View>
    </ExerciseLayout>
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

/** VoiceMessage draws a chat voice note: the speaker, a play button and a waveform; its words appear once answered. */
export function VoiceMessage(props: { speaker: Character; audio: Sentence; locale: Locale; reveal: boolean }) {
  const compact = useCompact();
  const text = sentenceText(props.audio);
  const bars = [6, 14, 22, 12, 18, 26, 16, 10, 20, 24, 12, 8, 16, 22, 10, 6];
  return (
    <View style={styles.voice}>
      <View style={styles.theirsRow}>
        <Avatar who={props.speaker} size={compact ? 44 : 52} />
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

/** OverhearExercise plays a voice message without its text and asks what it said, in the learner's language. */
export function OverhearExercise(
  props: Graded & { locale: Locale; speaker: Character; audio: Sentence; question: Gloss; options: readonly Gloss[]; answer: number },
) {
  return (
    <ChoiceExercise
      title={SCENE_COPY.overhear[props.locale]}
      checkLabel={SCENE_COPY.check[props.locale]}
      graded={props.graded}
      onGraded={props.onGraded}
      prompt={
        <View style={styles.overhear}>
          <VoiceMessage speaker={props.speaker} audio={props.audio} locale={props.locale} reveal={props.graded} />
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

const styles = StyleSheet.create({
  flexShrink: { flexShrink: 1 },
  flexGrow: { flex: 1 },
  chat: { gap: 10 },
  theirsRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, paddingRight: 28 },
  mineRow: { flexDirection: 'row', justifyContent: 'flex-end', paddingLeft: 56 },
  faded: { opacity: 0.55 },
  bubble: { borderRadius: 18, paddingVertical: 9, paddingHorizontal: 13, flexShrink: 1 },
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
  question: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  material: { borderRadius: 18, padding: 14, gap: 10 },
  menu: { backgroundColor: '#FBF4E4', borderWidth: 2, borderColor: '#E7DCC3' },
  sign: { backgroundColor: '#243044', borderWidth: 2, borderColor: '#1A2333' },
  materialTitle: {
    fontFamily: FONT.hanzi,
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    color: '#8A5A1F',
    letterSpacing: 6,
  },
  signTitle: { color: '#fff' },
  rows: { gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, paddingHorizontal: 12 },
  rowPinyin: { fontSize: 12, color: UI.muted, fontWeight: '700' },
  rowHanzi: { fontFamily: FONT.hanzi, fontSize: 20, lineHeight: 28, fontWeight: '800', color: UI.ink },
  signPinyin: { color: '#B9C3D6' },
  signHanzi: { color: '#fff' },
  price: { fontSize: 17, fontWeight: '900', color: '#8A5A1F', minWidth: 44, textAlign: 'right' },
  floor: { backgroundColor: COLORS.gold, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  floorText: { fontSize: 15, fontWeight: '900', color: COLORS.ink },
  overhear: { gap: 14 },
  voice: { gap: 12 },
  voiceBubble: { paddingVertical: 10 },
  wave: { flexDirection: 'row', alignItems: 'center', gap: 3, flexShrink: 1 },
  bar: { width: 4, borderRadius: 2, backgroundColor: COLORS.sky },
  transcript: { backgroundColor: UI.surface, borderRadius: 14, borderWidth: 1.5, borderColor: UI.line, padding: 12, gap: 6 },
  transcriptLabel: { fontSize: 12, fontWeight: '900', color: UI.muted, textTransform: 'uppercase', letterSpacing: 0.6 },
  ask: { fontSize: 18, fontWeight: '800' },
  culture: { borderRadius: 24, borderWidth: 2, borderColor: UI.line, backgroundColor: UI.surface, overflow: 'hidden' },
  cultureHead: { backgroundColor: '#B7791F', padding: 18, gap: 4 },
  cultureKicker: { color: '#FCEBC8', fontSize: 13, fontWeight: '900', letterSpacing: 1, textTransform: 'uppercase' },
  cultureTitle: { color: '#fff', fontSize: 23, lineHeight: 30, fontWeight: '900' },
  cultureBody: { padding: 18, gap: 16 },
  cultureText: { fontSize: 16, lineHeight: 24 },
});
