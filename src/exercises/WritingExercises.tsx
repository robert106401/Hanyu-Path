import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { ExerciseLayout } from '../components/ExerciseLayout';
import { PinyinMode, useReading } from '../components/reading';
import { Text } from '../components/Text';
import { Button, ButtonTone } from '../components/ui';
import { sentenceText } from '../content/sentence';
import type { Gloss, Locale, Sentence } from '../content/types';
import { getWord, type WordId } from '../content/words';
import { t } from '../i18n';
import { COLORS, FONT, UI, RADIUS, SPACE } from '../theme';

type Graded = { locale: Locale; graded: boolean; onGraded: (correct: boolean) => void };

/** hanziCount counts Chinese characters only, the way HSK writing tasks count length. */
export const hanziCount = (text: string): number => (text.match(/[㐀-鿿]/g) ?? []).length;

const fill = (s: string, values: Record<string, number>) =>
  Object.entries(values).reduce((out, [k, v]) => out.replace(`{${k}}`, String(v)), s);

/** CheckRow is one line of a self-check list: ticked automatically or by the learner. */
function CheckRow(props: { done: boolean; children: ReactNode; onPress?: () => void }) {
  return (
    <Pressable onPress={props.onPress} disabled={!props.onPress} style={styles.checkRow}>
      <View style={[styles.box, props.done && styles.boxDone]}>{props.done && <Text style={styles.tick}>✓</Text>}</View>
      <View style={styles.flexShrink}>{props.children}</View>
    </Pressable>
  );
}

/** Counter shows the character count against the goal as a bar. */
function Counter(props: { count: number; goal: number; locale: Locale }) {
  const reached = props.count >= props.goal;
  return (
    <View style={styles.counter}>
      <Text style={[styles.count, { color: reached ? UI.goodInk : COLORS.sky }]}>
        {fill(t(props.locale, 'charCount'), { n: props.count })}
      </Text>
      <View style={styles.track}>
        <View
          style={[
            styles.fillBar,
            { width: `${Math.min(100, (props.count / props.goal) * 100)}%`, backgroundColor: reached ? COLORS.jade : COLORS.sky },
          ]}
        />
      </View>
      <Text style={styles.goal}>{fill(t(props.locale, 'goal'), { n: props.goal })}</Text>
    </View>
  );
}

/** Model shows the model answer, one sentence per line. */
function Model(props: { sentences: readonly Sentence[]; locale: Locale }) {
  return (
    <View style={styles.model}>
      <Text style={styles.modelLabel}>{t(props.locale, 'modelAnswer')}</Text>
      <Text style={styles.modelText}>{props.sentences.map(sentenceText).join('')}</Text>
    </View>
  );
}

/**
 * Compose asks for one original sentence with a given word (HSK 3–4 writing
 * part 2). It checks what a machine can check for free: the word is used and
 * the sentence is long enough. The model sentence then appears in the answer
 * sheet for comparison.
 */
export function ComposeExercise(props: Graded & { word: WordId; model: Sentence; minChars: number }) {
  const { pinyin } = useReading();
  const [text, setText] = useState('');
  const w = getWord(props.word);
  const uses = text.includes(w.hanzi);
  const long = hanziCount(text) >= props.minChars;
  return (
    <ExerciseLayout
      title={t(props.locale, 'compose')}
      footer={<Button label={t(props.locale, 'check')} disabled={hanziCount(text) === 0 || props.graded} onPress={() => props.onGraded(uses && long)} />}
    >
      <View style={styles.stack}>
        <View style={styles.wordTag}>
          {(pinyin === PinyinMode.Always || pinyin === PinyinMode.NewOnly) && <Text style={styles.wordPinyin}>{w.pinyin}</Text>}
          <Text style={styles.word}>{w.hanzi}</Text>
          <Text style={styles.wordGloss}>{w.gloss[props.locale]}</Text>
        </View>
        <TextInput
          value={text}
          onChangeText={setText}
          editable={!props.graded}
          multiline
          placeholder={t(props.locale, 'typeHere')}
          placeholderTextColor={UI.muted}
          style={[styles.input, styles.inputShort]}
        />
        <View style={styles.checks}>
          <CheckRow done={uses}>
            <Text style={styles.checkText}>{`${t(props.locale, 'usesWord')} ${w.hanzi}`}</Text>
          </CheckRow>
          <CheckRow done={long}>
            <Text style={styles.checkText}>{fill(t(props.locale, 'longEnough'), { n: props.minChars })}</Text>
          </CheckRow>
        </View>
      </View>
    </ExerciseLayout>
  );
}

/**
 * Essay is the free-writing task of HSK 4–6 (80 to 300 characters). Grading
 * is free and offline: a character counter, the unit words to use, a
 * self-check list, and a model text after submitting. Writing never costs a
 * heart; AI marking can be added later as a paid feature.
 */
export function EssayExercise(
  props: Graded & {
    prompt: Gloss;
    minChars: number;
    targets: readonly WordId[];
    checklist: readonly Gloss[];
    model: readonly Sentence[];
  },
) {
  const [text, setText] = useState('');
  const [ticked, setTicked] = useState<readonly number[]>([]);
  const [showModel, setShowModel] = useState(false);
  const count = hanziCount(text);
  const toggle = (i: number) => setTicked(ticked.includes(i) ? ticked.filter((x) => x !== i) : [...ticked, i]);

  return (
    <ExerciseLayout
      title={t(props.locale, 'essay')}
      footer={
        <View style={styles.footerRow}>
          <View style={styles.flex}>
            <Button label={t(props.locale, 'seeModel')} tone={ButtonTone.Quiet} onPress={() => setShowModel(!showModel)} />
          </View>
          <View style={styles.flex}>
            <Button label={t(props.locale, 'submit')} disabled={count < props.minChars || props.graded} onPress={() => props.onGraded(true)} />
          </View>
        </View>
      }
    >
      <View style={styles.stack}>
        <Text style={styles.prompt}>{props.prompt[props.locale]}</Text>
        {showModel || props.graded ? (
          <Model sentences={props.model} locale={props.locale} />
        ) : (
          <TextInput
            value={text}
            onChangeText={setText}
            multiline
            placeholder={t(props.locale, 'typeHere')}
            placeholderTextColor={UI.muted}
            style={[styles.input, styles.inputLong]}
          />
        )}
        <Counter count={count} goal={props.minChars} locale={props.locale} />
        <View style={styles.checks}>
          <CheckRow done={props.targets.every((w) => text.includes(getWord(w).hanzi))}>
            <View style={styles.chips}>
              <Text style={styles.checkText}>{t(props.locale, 'useTheseWords')}</Text>
              {props.targets.map((w) => (
                <View key={w} style={[styles.chip, text.includes(getWord(w).hanzi) && styles.chipDone]}>
                  <Text style={[styles.chipText, text.includes(getWord(w).hanzi) && styles.chipTextDone]}>{getWord(w).hanzi}</Text>
                </View>
              ))}
            </View>
          </CheckRow>
          {props.checklist.map((c, i) => (
            <CheckRow key={i} done={ticked.includes(i)} onPress={() => toggle(i)}>
              <Text style={styles.checkText}>{c[props.locale]}</Text>
            </CheckRow>
          ))}
        </View>
      </View>
    </ExerciseLayout>
  );
}

const styles = StyleSheet.create({
  stack: { gap: SPACE.md },
  flex: { flex: 1 },
  flexShrink: { flexShrink: 1 },
  footerRow: { flexDirection: 'row', gap: 10 },
  wordTag: { alignItems: 'center', backgroundColor: UI.surface, borderRadius: RADIUS.xl, borderWidth: 2, borderColor: UI.line, padding: 14 },
  wordPinyin: { fontSize: 15, fontWeight: '800', color: UI.primaryInk },
  word: { fontFamily: FONT.hanzi, fontSize: 40, fontWeight: '700' },
  wordGloss: { fontSize: 15, fontWeight: '700', color: UI.muted },
  prompt: { fontSize: 15, lineHeight: 22, fontWeight: '700' },
  input: {
    backgroundColor: UI.surface,
    borderWidth: 2,
    borderColor: UI.line,
    borderBottomWidth: 4,
    borderRadius: RADIUS.xl,
    padding: 14,
    fontFamily: FONT.hanzi,
    fontSize: 15,
    lineHeight: 28,
    color: UI.ink,
    textAlignVertical: 'top',
  },
  inputShort: { minHeight: 96 },
  inputLong: { minHeight: 180 },
  counter: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  count: { fontSize: 13, fontWeight: '800' },
  track: { flex: 1, height: 10, borderRadius: 5, backgroundColor: UI.line, overflow: 'hidden' },
  fillBar: { height: '100%', borderRadius: RADIUS.xs },
  goal: { fontSize: 13, fontWeight: '800', color: UI.muted },
  checks: { gap: SPACE.xs },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: SPACE.xs },
  box: { width: 22, height: 22, borderRadius: RADIUS.sm, borderWidth: 2, borderColor: UI.stroke, alignItems: 'center', justifyContent: 'center' },
  boxDone: { backgroundColor: COLORS.jade, borderColor: COLORS.jade },
  tick: { color: '#fff', fontSize: 13, fontWeight: '900' },
  checkText: { fontSize: 14, fontWeight: '700', color: UI.ink },
  chips: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6 },
  chip: { backgroundColor: UI.plumSoft, borderRadius: RADIUS.sm, paddingHorizontal: SPACE.sm, paddingVertical: SPACE.xxs },
  chipDone: { backgroundColor: UI.goodSoft },
  chipText: { fontFamily: FONT.hanzi, fontSize: 14, color: COLORS.plum, fontWeight: '700' },
  chipTextDone: { color: UI.goodInk },
  model: { backgroundColor: UI.skySoft, borderRadius: RADIUS.xl, padding: 14, gap: 6 },
  modelLabel: { fontSize: 13, fontWeight: '900', color: COLORS.skyEdge, letterSpacing: 0.5 },
  modelText: { fontFamily: FONT.hanzi, fontSize: 15, lineHeight: 28 },
});
