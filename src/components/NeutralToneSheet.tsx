import { StyleSheet, View } from 'react-native';
import { ToneSource, type NeutralTone, type ToneEvidence } from '../content/neutralTone';
import type { Gloss, Locale } from '../content/types';
import { getWord } from '../content/words';
import { UI } from '../theme';
import { Sheet } from './Sheet';
import { Text } from './Text';
import { SpeakButton } from './ui';

const STRINGS = {
  title: { en: 'Neutral tone', id: 'Nada netral' },
  alone: { en: 'On its own · HSK syllabus', id: 'Dibaca sendiri · silabus HSK' },
  here: { en: 'In this sentence', id: 'Dalam kalimat ini' },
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

const styles = StyleSheet.create({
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
