import { useRef, useState, type ComponentRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { speakChinese } from '../audio';
import { ExerciseLayout } from '../components/ExerciseLayout';
import { FLIGHT_STAGE, useFlight } from '../components/Flight';
import { Text } from '../components/Text';
import { Button, Press3D } from '../components/ui';
import { inOrder, isWordToken, rowsLineUp, sentenceText, shuffled, shuffledAvoiding } from '../content/sentence';
import type { Gap, Gloss, Locale, Sentence } from '../content/types';
import { getWord, type WordId } from '../content/words';
import { t } from '../i18n';
import { playSound, SoundEffect } from '../sfx';
import { COLORS, FONT, UI, RADIUS, SPACE } from '../theme';
import { ChoiceExercise, ChoiceLayout } from './ChoiceExercise';

type Graded = { locale: Locale; graded: boolean; onGraded: (correct: boolean) => void };

/** Handle is something that can be measured on screen: an option card, or a blank in the text. */
type Handle = Pick<ComponentRef<typeof View>, 'measureInWindow'>;

/** useHandles keeps one measurable handle per key, set from a ref callback. */
function useHandles() {
  const map = useRef(new Map<string, Handle | null>()).current;
  return { get: (key: string) => map.get(key) ?? null, bind: (key: string) => (h: Handle | null) => void map.set(key, h) };
}

/** Tone is how a slot or card is painted: idle, picked, right or wrong after checking. */
const toneOf = (state: 'idle' | 'active' | 'good' | 'bad') =>
  ({
    idle: { bg: UI.surface, edge: UI.line, ink: UI.ink },
    active: { bg: UI.skySoft, edge: COLORS.sky, ink: COLORS.skyEdge },
    good: { bg: UI.goodSoft, edge: COLORS.jade, ink: UI.goodInk },
    bad: { bg: UI.badSoft, edge: COLORS.bad, ink: UI.badInk },
  })[state];

const wordText = (s: Sentence, from: number, to: number) =>
  s.tokens
    .slice(from, to)
    .map((tok) => (isWordToken(tok) ? getWord(tok).hanzi : tok))
    .join('');

/**
 * Cloze blanks out 3–5 words of a paragraph. The learner fills one blank at a
 * time from four options; at HSK 5–6 the options are near-synonyms, so the
 * paragraph's meaning, not the word's meaning alone, decides the answer.
 */
export function ClozeExercise(props: Graded & { lines: readonly Sentence[]; gaps: readonly Gap[] }) {
  const [filled, setFilled] = useState<readonly (WordId | null)[]>(() => props.gaps.map(() => null));
  const [active, setActive] = useState(0);
  const [options] = useState(() => props.gaps.map((g) => shuffled(g.options)));
  const answerOf = (g: Gap) => props.lines[g.line].tokens[g.index] as WordId;
  const flight = useFlight(styles.optionText);
  const handles = useHandles();

  // The picked word flies from its card into the blank; the blank shows it once it lands.
  const pick = (w: WordId) =>
    flight.launch({
      key: `gap-${active}`,
      label: getWord(w).hanzi,
      from: handles.get(`option-${w}`),
      to: handles.get(`gap-${active}`),
      commit: () => {
        const next = filled.map((f, i) => (i === active ? w : f));
        setFilled(next);
        const open = next.findIndex((f) => f === null);
        if (open >= 0) setActive(open);
      },
    });
  const check = () => {
    const correct = props.gaps.every((g, i) => filled[i] === answerOf(g));
    if (!correct) playSound(SoundEffect.Wrong);
    props.onGraded(correct);
  };

  const slot = (i: number) => {
    const state = props.graded ? (filled[i] === answerOf(props.gaps[i]) ? 'good' : 'bad') : i === active ? 'active' : 'idle';
    const tone = toneOf(state);
    const value = filled[i];
    const word = value ? getWord(value).hanzi : '＿＿';
    return (
      <Text
        key={`gap-${i}`}
        ref={handles.bind(`gap-${i}`)}
        onPress={props.graded ? undefined : () => setActive(i)}
        style={[styles.slot, { backgroundColor: tone.bg, borderColor: tone.edge, color: tone.ink }]}
      >
        {` ${i + 1} `}
        <Text style={flight.landing(`gap-${i}`) && styles.waiting}>{word}</Text>
        {' '}
      </Text>
    );
  };

  return (
    <ExerciseLayout
      title={t(props.locale, 'cloze')}
      footer={<Button label={t(props.locale, 'check')} disabled={filled.includes(null) || props.graded} onPress={check} />}
    >
      <View ref={flight.stageRef} style={FLIGHT_STAGE}>
      <View style={styles.article}>
        {props.lines.map((line, li) => {
          const gapsHere = props.gaps.map((g, i) => ({ g, i })).filter(({ g }) => g.line === li);
          let from = 0;
          const parts = gapsHere.flatMap(({ g, i }) => {
            const before = wordText(line, from, g.index);
            from = g.index + 1;
            return [before, slot(i)];
          });
          return (
            <Text key={li} style={styles.para}>
              {parts}
              {wordText(line, from, line.tokens.length)}
            </Text>
          );
        })}
      </View>
      {props.graded && (
        <View style={styles.answers}>
          {props.gaps.map((g, i) => (
            <Text key={i} style={styles.answerLine}>{`${i + 1}. ${getWord(answerOf(g)).hanzi}  ${getWord(answerOf(g)).gloss[props.locale]}`}</Text>
          ))}
        </View>
      )}
      {!props.graded && (
        <View style={styles.optionGrid}>
          {options[active].map((w) => (
            <Press3D key={w} label={getWord(w).hanzi} onPress={() => pick(w)} bg={UI.surface} edge={UI.line} style={styles.optionCell}>
              <View ref={handles.bind(`option-${w}`)} style={styles.option}>
                <Text style={styles.optionText}>{getWord(w).hanzi}</Text>
              </View>
            </Press3D>
          ))}
        </View>
      )}
      {flight.ghost}
      </View>
    </ExerciseLayout>
  );
}

/**
 * Insert takes 2–4 sentences out of a paragraph and mixes them with one or
 * two that do not belong; the learner puts each back in its place, which
 * trains reading for the thread of a text (HSK 4 and HSK 6 reading).
 */
export function InsertExercise(props: Graded & { lines: readonly Sentence[]; removed: readonly number[]; extra: readonly Sentence[] }) {
  // The removed lines must not come back in their original order.
  const [pool] = useState(() => {
    const removed = props.removed.map((i) => props.lines[i]);
    return shuffledAvoiding([...removed, ...props.extra], (o) => inOrder(o, removed));
  });
  const [placed, setPlaced] = useState<Record<number, Sentence>>({});
  const [active, setActive] = useState(props.removed[0]);
  const used = new Set(Object.values(placed));
  const flight = useFlight(styles.poolText);
  const handles = useHandles();

  // The picked sentence flies from its card into the gap; the gap shows it once it lands.
  const place = (s: Sentence) =>
    flight.launch({
      key: `slot-${active}`,
      label: sentenceText(s),
      from: handles.get(`pool-${sentenceText(s)}`),
      to: handles.get(`slot-${active}`),
      commit: () => {
        const next = { ...placed, [active]: s };
        setPlaced(next);
        const open = props.removed.find((i) => !next[i]);
        if (open !== undefined) setActive(open);
      },
    });
  const check = () => {
    const correct = props.removed.every((i) => placed[i] === props.lines[i]);
    if (!correct) playSound(SoundEffect.Wrong);
    props.onGraded(correct);
  };
  const letter = (i: number) => String.fromCharCode(65 + props.removed.indexOf(i));

  return (
    <ExerciseLayout
      title={t(props.locale, 'insert')}
      footer={
        <Button
          label={t(props.locale, 'check')}
          disabled={props.removed.some((i) => !placed[i]) || props.graded}
          onPress={check}
        />
      }
    >
      <View ref={flight.stageRef} style={FLIGHT_STAGE}>
      <View style={styles.article}>
        <Text style={styles.para}>
          {props.lines.map((line, i) => {
            if (!props.removed.includes(i)) return <Text key={i}>{sentenceText(line)}</Text>;
            const state = props.graded ? (placed[i] === line ? 'good' : 'bad') : i === active ? 'active' : 'idle';
            const tone = toneOf(state);
            return (
              <Text
                key={i}
                ref={handles.bind(`slot-${i}`)}
                onPress={props.graded ? undefined : () => setActive(i)}
                style={[styles.slot, { backgroundColor: tone.bg, borderColor: tone.edge, color: tone.ink }]}
              >
                {` ${letter(i)} `}
                <Text style={flight.landing(`slot-${i}`) && styles.waiting}>{placed[i] ? sentenceText(placed[i]) : '＿＿＿＿'}</Text>
                {' '}
              </Text>
            );
          })}
        </Text>
      </View>
      {!props.graded && (
        <View style={styles.pool}>
          {pool.map((s) => (
            <Press3D
              key={sentenceText(s)}
              label={sentenceText(s)}
              disabled={used.has(s)}
              onPress={() => place(s)}
              bg={used.has(s) ? UI.bg : UI.surface}
              edge={UI.line}
            >
              <View ref={handles.bind(`pool-${sentenceText(s)}`)} style={styles.poolCard}>
                <Text style={[styles.poolText, used.has(s) && { color: UI.locked }]}>{sentenceText(s)}</Text>
              </View>
            </Press3D>
          ))}
        </View>
      )}
      {flight.ghost}
      </View>
    </ExerciseLayout>
  );
}

/**
 * Order asks for 3–6 sentences or paragraphs in the right order (HSK 5
 * reading part 2 joins five paragraphs into one story). Tap cards in order to
 * number them; tap a numbered card to take it back.
 */
export function OrderExercise(props: Graded & { items: readonly Sentence[]; hint?: Gloss }) {
  // Not one card may already sit in its right place.
  const [cards] = useState(() => shuffledAvoiding(props.items, (o) => rowsLineUp(o, props.items)));
  const [picked, setPicked] = useState<readonly Sentence[]>([]);

  const toggle = (s: Sentence) => setPicked(picked.includes(s) ? picked.filter((p) => p !== s) : [...picked, s]);
  const check = () => {
    const correct = picked.every((s, i) => s === props.items[i]);
    if (!correct) playSound(SoundEffect.Wrong);
    props.onGraded(correct);
  };

  const shown = props.graded ? props.items : cards;
  return (
    <ExerciseLayout
      title={t(props.locale, 'order')}
      footer={
        <Button label={t(props.locale, 'check')} disabled={picked.length < props.items.length || props.graded} onPress={check} />
      }
    >
      <View style={styles.pool}>
        {shown.map((s) => {
          const n = picked.indexOf(s);
          const state = props.graded ? (picked[props.items.indexOf(s)] === s ? 'good' : 'bad') : n >= 0 ? 'active' : 'idle';
          const tone = toneOf(state);
          return (
            <Press3D key={sentenceText(s)} label={sentenceText(s)} disabled={props.graded} onPress={() => toggle(s)} bg={tone.bg} edge={tone.edge}>
              <View style={styles.orderCard}>
                <View style={[styles.number, n >= 0 || props.graded ? { backgroundColor: tone.edge } : styles.numberEmpty]}>
                  <Text style={[styles.numberText, n < 0 && !props.graded && { color: UI.muted }]}>
                    {props.graded ? props.items.indexOf(s) + 1 : n >= 0 ? n + 1 : '?'}
                  </Text>
                </View>
                <Text style={styles.poolText}>{sentenceText(s)}</Text>
              </View>
            </Press3D>
          );
        })}
      </View>
      {props.hint && <Text style={styles.hint}>{props.hint[props.locale]}</Text>}
    </ExerciseLayout>
  );
}

/**
 * Contrast teaches a pair of near-synonyms: a note on how they differ, then a
 * sentence with one of them blanked out. The sentence decides which fits.
 */
export function ContrastExercise(props: Graded & { words: readonly [WordId, WordId]; note: Gloss; sentence: Sentence }) {
  const at = props.sentence.tokens.findIndex((tok) => tok === props.words[0] || tok === props.words[1]);
  const answer = props.sentence.tokens[at] as WordId;
  return (
    <ChoiceExercise
      title={t(props.locale, 'contrast')}
      checkLabel={t(props.locale, 'check')}
      graded={props.graded}
      onGraded={props.onGraded}
      prompt={
        <View style={styles.stack}>
          <View style={styles.noteCard}>
            <Text style={styles.notePair}>{props.words.map((w) => getWord(w).hanzi).join('  ·  ')}</Text>
            <Text style={styles.noteText}>{props.note[props.locale]}</Text>
          </View>
          <Text style={styles.contrastSentence}>
            {wordText(props.sentence, 0, at)}
            <Text style={styles.blank}>{props.graded ? getWord(answer).hanzi : '＿＿＿'}</Text>
            {wordText(props.sentence, at + 1, props.sentence.tokens.length)}
          </Text>
          {props.graded && <Text style={styles.hint}>{props.sentence.gloss[props.locale]}</Text>}
        </View>
      }
      layout={ChoiceLayout.Hanzi}
      choices={props.words.map((w) => ({ key: w, main: getWord(w).hanzi }))}
      answerKey={answer}
    />
  );
}

/** CollocState tracks one half-made pair, finished pairs and the last wrong pair to flash red. */
type CollocState = { pending: { side: 0 | 1; word: WordId } | null; matched: readonly WordId[]; wrong: readonly WordId[] };

/**
 * Collocate pairs words that go together (提高 — 水平). Like word matching it
 * is low pressure: wrong pairs flash but cost no heart.
 */
export function CollocateExercise(props: { pairs: readonly (readonly [WordId, WordId])[]; locale: Locale; onGraded: (correct: boolean) => void }) {
  // No row may hold a word beside its own partner.
  const [columns] = useState(() => {
    const left = shuffled(props.pairs.map((p) => p[0]));
    const partners = left.map((w) => props.pairs.find((p) => p[0] === w)![1]);
    return [left, shuffledAvoiding(props.pairs.map((p) => p[1]), (o) => rowsLineUp(partners, o))] as const;
  });
  const [state, setState] = useState<CollocState>({ pending: null, matched: [], wrong: [] });
  const partner = (w: WordId) => props.pairs.find((p) => p[0] === w || p[1] === w)!;

  const onPick = (side: 0 | 1, word: WordId) => {
    speakChinese(getWord(word).hanzi);
    if (!state.pending || state.pending.side === side) return setState({ ...state, pending: { side, word }, wrong: [] });
    const pair = partner(word);
    if (pair.includes(state.pending.word)) {
      const matched = [...state.matched, ...pair];
      setState({ pending: null, matched, wrong: [] });
      if (matched.length === props.pairs.length * 2) props.onGraded(true);
      return;
    }
    playSound(SoundEffect.Wrong);
    setState({ ...state, pending: null, wrong: [state.pending.word, word] });
  };

  const cell = (side: 0 | 1, word: WordId) => {
    const done = state.matched.includes(word);
    const tone = done
      ? { bg: UI.bg, edge: UI.line, ink: UI.locked }
      : state.pending?.word === word
        ? toneOf('active')
        : state.wrong.includes(word)
          ? toneOf('bad')
          : toneOf('idle');
    return (
      <Press3D key={word} label={getWord(word).hanzi} disabled={done} onPress={() => onPick(side, word)} bg={tone.bg} edge={tone.edge}>
        <View style={styles.colloc}>
          <Text style={[styles.collocText, { color: tone.ink }]}>{getWord(word).hanzi}</Text>
        </View>
      </Press3D>
    );
  };

  return (
    <ExerciseLayout title={t(props.locale, 'collocate')}>
      <View style={styles.columns}>
        {columns.map((col, side) => (
          <View key={side} style={styles.column}>
            {col.map((w) => cell(side as 0 | 1, w))}
          </View>
        ))}
      </View>
    </ExerciseLayout>
  );
}

const styles = StyleSheet.create({
  stack: { gap: 14 },
  article: {
    backgroundColor: UI.surface,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: UI.line,
    borderRadius: RADIUS.xl,
    padding: SPACE.lg,
    gap: SPACE.sm,
    marginBottom: 14,
  },
  para: { fontFamily: FONT.hanzi, fontSize: 17, lineHeight: 34, color: UI.ink },
  slot: { borderWidth: 2, borderRadius: RADIUS.sm, fontWeight: '700', overflow: 'hidden' },
  // A blank keeps its width but hides its word while the word is still flying in.
  waiting: { opacity: 0 },
  answers: { gap: SPACE.xs },
  answerLine: { fontFamily: FONT.hanzi, fontSize: 15, fontWeight: '600', color: UI.muted },
  optionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  optionCell: { flexBasis: '46%', flexGrow: 1 },
  option: { minHeight: 52, alignItems: 'center', justifyContent: 'center' },
  optionText: { fontFamily: FONT.hanzi, fontSize: 20, fontWeight: '700' },
  pool: { gap: 10 },
  poolCard: { paddingHorizontal: 14, paddingVertical: 11 },
  poolText: { fontFamily: FONT.hanzi, fontSize: 15, lineHeight: 24, flexShrink: 1, color: UI.ink },
  orderCard: { flexDirection: 'row', gap: 10, alignItems: 'flex-start', paddingHorizontal: SPACE.md, paddingVertical: 10 },
  number: { width: 28, height: 28, borderRadius: RADIUS.sm, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  numberEmpty: { borderWidth: 2, borderStyle: 'dashed', borderColor: UI.stroke },
  numberText: { color: '#fff', fontWeight: '900', fontSize: 14 },
  hint: { fontSize: 13, fontWeight: '700', color: UI.muted, textAlign: 'center', marginTop: SPACE.md },
  noteCard: { backgroundColor: UI.plumSoft, borderRadius: RADIUS.lg, padding: 14, gap: 6 },
  notePair: { fontFamily: FONT.hanzi, fontSize: 22, fontWeight: '800', color: COLORS.plum },
  noteText: { fontSize: 14, lineHeight: 21, fontWeight: '600', color: UI.ink },
  contrastSentence: { fontFamily: FONT.hanzi, fontSize: 20, lineHeight: 32, fontWeight: '600' },
  blank: { color: COLORS.sky, fontWeight: '800' },
  columns: { flexDirection: 'row', gap: 14 },
  column: { flex: 1, gap: SPACE.md },
  colloc: { minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: SPACE.sm },
  collocText: { fontFamily: FONT.hanzi, fontSize: 22, fontWeight: '700' },
});
