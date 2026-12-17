import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { readChinese, speakChinese, stopChinese, type Read } from '../audio';
import { isWordToken, sentenceText } from '../content/sentence';
import { Character, type Line, type Locale, type Passage, type Sentence } from '../content/types';
import { getWord, type WordId } from '../content/words';
import { t } from '../i18n';
import { COLORS, FONT, UI, RADIUS, SPACE } from '../theme';
import { Text } from './Text';
import { PinyinMode, useReading } from './readingMode';
import { SpeakButton } from './ui';

export { PinyinMode, pinyinModeFor, ReadingProvider, testReadingFor, useReading, type ReadingSettings } from './readingMode';

/** SPEAKER_NAME is how a dialogue labels each recurring character. */
export const SPEAKER_NAME: Record<Character, string> = {
  [Character.Rina]: '丽娜',
  [Character.Li]: '李明',
  [Character.Wang]: '王老师',
  [Character.Liu]: '刘老师',
  [Character.Manager]: '经理',
  [Character.Colleague]: '同事',
  [Character.Waiter]: '服务员',
  [Character.Staff]: '工作人员',
  [Character.Friend]: '朋友',
  [Character.Client]: '林总',
  [Character.Recruiter]: '周经理',
  [Character.Engineer]: '王工',
  [Character.Customer]: '顾客',
  [Character.Teammate]: '布迪',
  [Character.Ayu]: '阿玉',
  [Character.Advisor]: '周老师',
  [Character.Roommate]: '努尔兰',
  [Character.Professor]: '刘教授',
  [Character.Landlord]: '房东',
  [Character.Neighbour]: '邻居',
  [Character.Adi]: '阿迪',
  [Character.Foreman]: '刘师傅',
  [Character.Putu]: '普图',
  [Character.Tourist]: '游客',
};

/** SPEAKER_COLOR gives each character a steady colour in dialogues. */
export const SPEAKER_COLOR: Record<Character, string> = {
  [Character.Rina]: COLORS.red,
  [Character.Li]: COLORS.sky,
  [Character.Wang]: COLORS.plum,
  [Character.Liu]: '#3E6B8A',
  [Character.Manager]: '#3C4A6B',
  [Character.Colleague]: '#7A5AC8',
  [Character.Waiter]: '#D9822B',
  [Character.Staff]: '#2E7D8C',
  [Character.Friend]: '#C2577A',
  [Character.Client]: '#8C5A2B',
  [Character.Recruiter]: '#2E6E5E',
  [Character.Engineer]: '#4F6B2E',
  [Character.Customer]: '#B5523B',
  [Character.Teammate]: '#1F7A6B',
  [Character.Ayu]: '#B0517A',
  [Character.Advisor]: '#5B4B8A',
  [Character.Roommate]: '#2F7D5B',
  [Character.Professor]: '#6B4E2E',
  [Character.Landlord]: '#7A5C3E',
  [Character.Neighbour]: '#4A7FA0',
  [Character.Adi]: '#2D6A8F',
  [Character.Foreman]: '#6B5B2E',
  [Character.Putu]: '#A0522D',
  [Character.Tourist]: '#7A4E8C',
};

/** Voices tell speakers apart with pitch, since the browser offers one Mandarin voice at best. */
const VOICE: Record<Character | 'narrator', Read> = {
  [Character.Rina]: { rate: 0.9, pitch: 1.25 },
  [Character.Li]: { rate: 0.9, pitch: 0.8 },
  [Character.Wang]: { rate: 0.85, pitch: 1 },
  [Character.Liu]: { rate: 0.85, pitch: 0.9 },
  [Character.Manager]: { rate: 0.85, pitch: 0.9 },
  [Character.Colleague]: { rate: 0.9, pitch: 1.1 },
  [Character.Waiter]: { rate: 0.9, pitch: 1.05 },
  [Character.Staff]: { rate: 0.9, pitch: 0.95 },
  [Character.Friend]: { rate: 0.95, pitch: 1.15 },
  [Character.Client]: { rate: 0.85, pitch: 0.8 },
  [Character.Recruiter]: { rate: 0.9, pitch: 1.15 },
  [Character.Engineer]: { rate: 0.85, pitch: 0.85 },
  [Character.Customer]: { rate: 0.95, pitch: 1 },
  [Character.Teammate]: { rate: 0.9, pitch: 0.95 },
  [Character.Ayu]: { rate: 0.95, pitch: 1.2 },
  [Character.Advisor]: { rate: 0.85, pitch: 1.05 },
  [Character.Roommate]: { rate: 0.9, pitch: 0.85 },
  [Character.Professor]: { rate: 0.82, pitch: 0.8 },
  [Character.Landlord]: { rate: 0.85, pitch: 0.9 },
  [Character.Neighbour]: { rate: 0.9, pitch: 1.1 },
  [Character.Adi]: { rate: 0.9, pitch: 0.9 },
  [Character.Foreman]: { rate: 0.85, pitch: 0.75 },
  [Character.Putu]: { rate: 0.9, pitch: 1.2 },
  [Character.Tourist]: { rate: 0.95, pitch: 1.05 },
  narrator: { rate: 0.88, pitch: 1 },
};

let playback = 0;

/**
 * playPassage reads a passage line by line, each speaker in their own voice,
 * and reports the line being read. A new playback or stopPassage cancels it.
 */
export async function playPassage(
  passage: Passage,
  slow: boolean,
  onLine: (index: number | null) => void,
): Promise<void> {
  const id = ++playback;
  for (const [i, line] of passage.lines.entries()) {
    if (id !== playback) return;
    onLine(i);
    const voice = VOICE[line.speaker ?? 'narrator'];
    await readChinese(sentenceText(line.sentence), slow ? { ...voice, rate: voice.rate * 0.6 } : voice);
  }
  if (id === playback) onLine(null);
}

/** stopPassage silences any passage that is playing. */
export function stopPassage(): void {
  playback++;
  stopChinese();
}

/** SpeakerBadge is the initial of a speaker in their colour, lit while they talk. */
export function SpeakerBadge(props: { who: Character; size?: number; active?: boolean }) {
  const size = props.size ?? 34;
  return (
    <View
      style={[
        styles.badge,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: SPEAKER_COLOR[props.who] },
        props.active && styles.badgeActive,
      ]}
    >
      <Text style={[styles.badgeText, { fontSize: size * 0.46 }]}>{SPEAKER_NAME[props.who].slice(0, 1)}</Text>
    </View>
  );
}

/** WordCard is the bar that opens under a passage when a word is tapped: hanzi, pinyin, meaning and audio. */
function WordCard(props: { word: WordId; locale: Locale }) {
  const w = getWord(props.word);
  return (
    <View style={styles.wordCard}>
      <SpeakButton text={w.hanzi} size={36} />
      <Text style={styles.wordCardHanzi}>{w.hanzi}</Text>
      <View style={styles.flexShrink}>
        <Text style={styles.wordCardPinyin}>{w.pinyin}</Text>
        <Text style={styles.wordCardGloss}>{w.gloss[props.locale]}</Text>
      </View>
    </View>
  );
}

/**
 * TokenLine shows one sentence word by word. With pinyin on, each word sits
 * under its pinyin; with pinyin off, the line flows as plain text and any
 * word can be tapped. Words of the current level carry a dotted underline.
 */
function TokenLine(props: { sentence: Sentence; size: number; selected: WordId | null; onPick: (w: WordId) => void }) {
  const { level, pinyin } = useReading();
  const showPinyin = (id: WordId) =>
    pinyin === PinyinMode.Always || (pinyin === PinyinMode.NewOnly && getWord(id).level >= level);
  const anyPinyin = props.sentence.tokens.some((tok) => isWordToken(tok) && showPinyin(tok));
  const lineHeight = props.size * 1.75;

  if (!anyPinyin) {
    return (
      <Text style={[styles.flow, { fontSize: props.size, lineHeight }]}>
        {props.sentence.tokens.map((tok, i) =>
          isWordToken(tok) ? (
            <Text
              key={i}
              onPress={() => props.onPick(tok)}
              style={[
                getWord(tok).level >= level && level >= 3 && styles.newWord,
                props.selected === tok && styles.picked,
              ]}
            >
              {getWord(tok).hanzi}
            </Text>
          ) : (
            <Text key={i}>{tok}</Text>
          ),
        )}
      </Text>
    );
  }

  return (
    <View style={styles.ruby}>
      {props.sentence.tokens.map((tok, i) =>
        isWordToken(tok) ? (
          <Pressable key={i} onPress={() => props.onPick(tok)} style={styles.rubyCell}>
            <Text style={styles.rubyPinyin}>{showPinyin(tok) ? getWord(tok).pinyin : ' '}</Text>
            <Text style={[styles.rubyHanzi, { fontSize: props.size }, props.selected === tok && styles.picked]}>
              {getWord(tok).hanzi}
            </Text>
          </Pressable>
        ) : (
          <View key={i} style={styles.rubyCell}>
            <Text style={styles.rubyPinyin}> </Text>
            <Text style={[styles.rubyHanzi, { fontSize: props.size }]}>{tok}</Text>
          </View>
        ),
      )}
    </View>
  );
}

/**
 * PassageText is the article card used by reading, study and listening
 * transcripts. Long texts scroll inside the card so the question and the
 * button below always stay on screen.
 */
export function PassageText(props: {
  passage: Passage;
  locale: Locale;
  maxHeight?: number;
  translation?: boolean;
  activeLine?: number | null;
  size?: number;
}) {
  const [selected, setSelected] = useState<WordId | null>(null);
  const size = props.size ?? 18;
  // In a test reading is the skill checked, so words don't open a card with their meaning and sound.
  const tappable = !useReading().test;
  const pick = (w: WordId) => {
    if (!tappable) return;
    setSelected(w);
    speakChinese(getWord(w).hanzi);
  };
  const dialogue = props.passage.lines.some((l) => l.speaker);

  return (
    <View style={styles.article}>
      {props.passage.title && <Text style={styles.articleTitle}>{props.passage.title[props.locale]}</Text>}
      <ScrollView style={props.maxHeight ? { maxHeight: props.maxHeight } : undefined} nestedScrollEnabled>
        <View style={styles.lines}>
          {props.passage.lines.map((line: Line, i) => (
            <View
              key={i}
              style={[dialogue ? styles.dialogueLine : styles.proseLine, props.activeLine === i && styles.activeLine]}
            >
              {line.speaker && <SpeakerBadge who={line.speaker} size={28} />}
              <View style={styles.flexShrink}>
                <TokenLine sentence={line.sentence} size={size} selected={selected} onPick={pick} />
                {props.translation && <Text style={styles.translation}>{line.sentence.gloss[props.locale]}</Text>}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      {selected && <WordCard word={selected} locale={props.locale} />}
      {tappable && !selected && (props.maxHeight ?? Infinity) >= 160 && (
        <Text style={styles.hint}>{t(props.locale, 'tapAnyWord')}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flexShrink: { flexShrink: 1, flexGrow: 1 },
  badge: { alignItems: 'center', justifyContent: 'center' },
  badgeActive: { borderWidth: 3, borderColor: COLORS.gold },
  badgeText: { color: '#fff', fontFamily: FONT.hanzi, fontWeight: '800' },
  article: {
    backgroundColor: UI.surface,
    borderWidth: 2,
    borderColor: UI.line,
    borderBottomWidth: 4,
    borderRadius: RADIUS.xl,
    paddingHorizontal: SPACE.lg,
    paddingTop: 14,
    paddingBottom: 10,
    gap: SPACE.sm,
  },
  articleTitle: { fontSize: 13, fontWeight: '800', color: UI.muted, letterSpacing: 0.4 },
  lines: { gap: 10 },
  proseLine: { borderRadius: RADIUS.sm },
  dialogueLine: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, borderRadius: RADIUS.sm },
  activeLine: { backgroundColor: UI.skySoft },
  flow: { fontFamily: FONT.hanzi, color: UI.ink },
  newWord: { textDecorationLine: 'underline', textDecorationStyle: 'dotted', textDecorationColor: COLORS.plum },
  picked: { backgroundColor: UI.goldSoft, color: UI.ink },
  ruby: { flexDirection: 'row', flexWrap: 'wrap', rowGap: SPACE.xs },
  rubyCell: { alignItems: 'center', paddingHorizontal: 1 },
  rubyPinyin: { fontSize: 11, color: UI.muted, fontWeight: '700', minHeight: 14 },
  rubyHanzi: { fontFamily: FONT.hanzi, color: UI.ink, lineHeight: 28 },
  translation: { fontSize: 13, color: UI.muted, fontWeight: '600', marginTop: SPACE.xxs, lineHeight: 19 },
  hint: { fontSize: 13, color: UI.muted, fontWeight: '700', textAlign: 'center', paddingTop: SPACE.xxs },
  wordCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: UI.bg,
    borderRadius: RADIUS.md,
    padding: SPACE.sm,
  },
  wordCardHanzi: { fontFamily: FONT.hanzi, fontSize: 22, fontWeight: '700' },
  wordCardPinyin: { fontSize: 15, fontWeight: '800', color: UI.primaryInk },
  wordCardGloss: { fontSize: 13, fontWeight: '600', color: UI.muted },
});
