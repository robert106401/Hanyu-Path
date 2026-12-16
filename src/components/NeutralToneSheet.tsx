import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { ToneSource, type NeutralTone, type ToneEvidence } from '../content/neutralTone';
import type { Gloss, Locale } from '../content/types';
import { getWord } from '../content/words';
import { Intro, markIntroSeen } from '../state/introsSeen';
import { COLORS, UI } from '../theme';
import { Sheet } from './Sheet';
import { Text } from './Text';
import { SpeakButton } from './ui';

const STRINGS = {
  title: { en: 'Neutral tone', id: 'Nada netral' },
  alone: { en: 'On its own · HSK syllabus', id: 'Dibaca sendiri · silabus HSK' },
  here: { en: 'In this sentence', id: 'Dalam kalimat ini' },
  tipTitle: { en: 'Red dot = neutral tone', id: 'Titik merah = nada netral' },
  tipBody: {
    en: 'Here this syllable is read light, not as it is on its own. Tap the word to see why.',
    id: 'Di sini suku kata ini dibaca ringan, tidak seperti saat dibaca sendiri. Ketuk katanya untuk melihat alasannya.',
  },
  gotIt: { en: 'Got it', id: 'Mengerti' },
} as const satisfies Record<string, Gloss>;

/** sourceLine names the evidence in the learner's language, so the hint never reads as a guess. */
function sourceLine(e: ToneEvidence, locale: Locale): string {
  const en = locale === 'en';
  switch (e.kind) {
    case ToneSource.Syllabus:
      return en ? `Source: HSK syllabus (2025), level ${e.level} word list: ${e.entry}` : `Sumber: silabus HSK (2025), daftar kata level ${e.level}: ${e.entry}`;
    case ToneSource.PscList:
      return en
        ? `Source: Putonghua Proficiency Test outline (2021), neutral-tone word list: ${e.entry}`
        : `Sumber: pedoman Ujian Kemahiran Putonghua (2021), daftar kata nada netral: ${e.entry}`;
    case ToneSource.Xiandai7:
      return en
        ? `Source: Xiandai Hanyu Cidian, 7th ed., p. ${e.page}: ${e.entry}`
        : `Sumber: Xiandai Hanyu Cidian, edisi ke-7, hlm. ${e.page}: ${e.entry}`;
  }
}

/**
 * NeutralToneSheet explains a dot under a sentence's pinyin: the word as the syllabus lists it on
 * its own, set against how it reads in this run of words, with the source that documents it.
 */
export function NeutralToneSheet(props: { tone: NeutralTone; locale: Locale; onClose: () => void }) {
  const { tone, locale } = props;
  const word = getWord(tone.words[tone.light]);
  const run = tone.words.map(getWord);
  const runHanzi = run.map((w) => w.hanzi).join('');
  const runPinyin = run.map((w, i) => (i === tone.light ? tone.pinyin : w.pinyin)).join('');
  return (
    <Sheet locale={locale} onClose={props.onClose} title={`${word.hanzi} · ${STRINGS.title[locale]}`}>
      <View style={styles.row}>
        <View style={styles.text}>
          <Text style={styles.reading}>
            {word.pinyin} <Text style={styles.hanzi}>{word.hanzi}</Text>
          </Text>
          <Text style={styles.caption}>{STRINGS.alone[locale]}</Text>
        </View>
        <SpeakButton text={word.hanzi} size={40} />
      </View>
      <View style={[styles.row, styles.here]}>
        <View style={styles.text}>
          <Text style={styles.reading}>
            {runPinyin} <Text style={styles.hanzi}>{runHanzi}</Text>
          </Text>
          <Text style={styles.caption}>
            {STRINGS.here[locale]} · {tone.why[locale]}
          </Text>
        </View>
        <SpeakButton text={runHanzi} size={40} />
      </View>
      <Text style={styles.source}>{sourceLine(tone.evidence, locale)}</Text>
    </Sheet>
  );
}

/**
 * NeutralToneTip is the one-time callout under the first neutral-tone dot a learner meets: it says
 * what the red dot means and that tapping it explains why. It sits in the flow right under the line,
 * so it never covers answers, points up at the dot (arrowX is the dot's distance from the line's
 * left edge), and closes for good with Got it or a tap on the dot.
 */
export function NeutralToneTip(props: { locale: Locale; arrowX: number }) {
  const { locale } = props;
  return (
    <Animated.View entering={FadeIn.delay(300).duration(240)} style={styles.tip} accessibilityRole="alert">
      <View style={[styles.arrow, { left: Math.max(10, props.arrowX - 7) }]} />
      <View style={styles.tipTitleRow}>
        <View style={styles.tipDot} />
        <Text style={styles.tipTitle}>{STRINGS.tipTitle[locale]}</Text>
        <Pressable
          accessibilityRole="button"
          hitSlop={8}
          onPress={() => markIntroSeen(Intro.NeutralTone)}
          style={({ pressed }) => [styles.tipButton, pressed && styles.pressed]}
        >
          <Text style={styles.tipButtonText}>{STRINGS.gotIt[locale]}</Text>
        </Pressable>
      </View>
      <Text style={styles.tipBody}>{STRINGS.tipBody[locale]}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  tip: {
    marginTop: 12,
    alignSelf: 'stretch',
    minWidth: 230,
    gap: 6,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.red,
    backgroundColor: UI.surface,
  },
  arrow: {
    position: 'absolute',
    top: -7.5,
    width: 13,
    height: 13,
    backgroundColor: UI.surface,
    borderLeftWidth: 1.5,
    borderTopWidth: 1.5,
    borderColor: COLORS.red,
    transform: [{ rotate: '45deg' }],
  },
  tipTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  tipDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.red },
  tipTitle: { flex: 1, fontSize: 14.5, fontWeight: '800', color: UI.ink },
  tipBody: { fontSize: 13, lineHeight: 18, color: UI.muted },
  tipButton: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, backgroundColor: UI.bg },
  tipButtonText: { fontSize: 14, fontWeight: '800', color: UI.ink },
  pressed: { opacity: 0.7 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  here: { borderColor: UI.primaryLine },
  text: { flex: 1, gap: 2 },
  reading: { fontSize: 20, fontWeight: '700', color: UI.ink },
  hanzi: { fontSize: 20, fontWeight: '400', color: UI.ink },
  caption: { fontSize: 14, lineHeight: 20, color: UI.muted },
  source: { fontSize: 13, lineHeight: 19, color: UI.muted },
});
