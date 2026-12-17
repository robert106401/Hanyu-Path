import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { ExerciseLayout } from '../components/ExerciseLayout';
import { PassageText, PinyinMode, playPassage, SpeakerBadge, stopPassage, useReading } from '../components/reading';
import { Text } from '../components/Text';
import { Button, ButtonTone, Press3D } from '../components/ui';
import { sentencePinyin, sentenceText } from '../content/sentence';
import type { Character, Locale, Part, Passage, Question } from '../content/types';
import { getWord, type WordId } from '../content/words';
import { t } from '../i18n';
import { inAppBrowserName } from '../inAppBrowser';
import { getRecognizer } from '../speech';
import { COLORS, FONT, UI, RADIUS, SPACE } from '../theme';
import { ChoiceExercise, ChoiceLayout } from './ChoiceExercise';

type Graded = { locale: Locale; graded: boolean; onGraded: (correct: boolean) => void };

const fill = (s: string, values: Record<string, number>) =>
  Object.entries(values).reduce((out, [k, v]) => out.replace(`{${k}}`, String(v)), s);

/** QuestionHead shows "Question 2 of 4" for questions that share a passage, then the question itself. */
function QuestionHead(props: { question: Question; part?: Part; locale: Locale }) {
  const { pinyin } = useReading();
  return (
    <View style={styles.questionHead}>
      {props.part && (
        <View style={styles.partRow}>
          <Text style={styles.partText}>
            {fill(t(props.locale, 'questionOf'), { n: props.part.index, of: props.part.of })}
          </Text>
          <View style={styles.dots}>
            {Array.from({ length: props.part.of }, (_, i) => (
              <View key={i} style={[styles.dot, i < props.part!.index && styles.dotOn]} />
            ))}
          </View>
        </View>
      )}
      {pinyin === PinyinMode.Always && (
        <Text style={styles.questionPinyin}>{sentencePinyin(props.question.prompt)}</Text>
      )}
      <Text style={styles.question}>{sentenceText(props.question.prompt)}</Text>
    </View>
  );
}

const choicesOf = (q: Question, pinyin: PinyinMode) =>
  q.options.map((o) => ({
    key: sentenceText(o),
    main: sentenceText(o),
    sub: pinyin === PinyinMode.Always ? sentencePinyin(o) : undefined,
  }));

/**
 * useArticleHeight gives a long text whatever the screen has left after the header, the question,
 * four compact answers and the button bar (about 640 px), so all of them stay on screen; the text
 * scrolls inside its card.
 */
const useArticleHeight = () => {
  const { height } = useWindowDimensions();
  return Math.min(height * 0.42, Math.max(64, height - 640));
};

/**
 * ReadPassage asks one question about a short text. Questions that share a
 * text are separate exercises (each graded and reviewed on its own), so the
 * text is shown again with the question number.
 */
export function ReadPassageExercise(props: Graded & { passage: Passage; question: Question; part?: Part }) {
  const { pinyin } = useReading();
  const height = useArticleHeight();
  return (
    <ChoiceExercise
      title={t(props.locale, 'readPassage')}
      checkLabel={t(props.locale, 'check')}
      graded={props.graded}
      onGraded={props.onGraded}
      prompt={
        <View style={styles.stack}>
          <PassageText passage={props.passage} locale={props.locale} maxHeight={height} translation={props.graded} />
          <QuestionHead question={props.question} part={props.part} locale={props.locale} />
        </View>
      }
      layout={ChoiceLayout.Compact}
      choices={choicesOf(props.question, pinyin)}
      answerKey={sentenceText(props.question.options[props.question.answer])}
    />
  );
}

/** Player plays a passage with play, slow and replay controls, lighting up whoever is speaking. */
function Player(props: {
  passage: Passage;
  locale: Locale;
  onLine: (i: number | null) => void;
  active: number | null;
}) {
  const speakers = [...new Set(props.passage.lines.flatMap((l) => (l.speaker ? [l.speaker] : [])))] as Character[];
  const activeSpeaker = props.active === null ? null : props.passage.lines[props.active]?.speaker;
  const playing = props.active !== null;
  const play = (slow: boolean) => void playPassage(props.passage, slow, props.onLine);

  // Stop reading when the learner moves on to the next exercise.
  useEffect(() => stopPassage, []);

  return (
    <View style={styles.player}>
      {speakers.length > 0 && (
        <View style={styles.speakers}>
          {speakers.map((s) => (
            <SpeakerBadge key={s} who={s} size={58} active={activeSpeaker === s} />
          ))}
        </View>
      )}
      <View style={styles.wave}>
        {WAVE.map((h, i) => (
          <View key={i} style={[styles.bar, { height: playing ? h : 6 }]} />
        ))}
      </View>
      <View style={styles.controls}>
        <Press3D
          label={t(props.locale, 'play')}
          onPress={() => (playing ? stopPassage() : play(false))}
          bg={COLORS.sky}
          edge={COLORS.skyEdge}
        >
          <View style={styles.playButton}>
            <Text style={styles.playIcon}>{playing ? '❚❚' : '▶'}</Text>
          </View>
        </Press3D>
        <Press3D label={t(props.locale, 'slower')} onPress={() => play(true)} bg={UI.surface} edge={UI.line}>
          <View style={styles.control}>
            <Text style={styles.controlText}>{t(props.locale, 'slower')}</Text>
          </View>
        </Press3D>
      </View>
    </View>
  );
}

const WAVE = [10, 22, 30, 16, 26, 34, 20, 12, 24, 30, 14, 20, 28, 12, 18, 8];

/**
 * ListenPassage plays a dialogue or short talk and asks about it. The text
 * stays hidden until the question is answered ("listen first, read later"),
 * then appears with a translation so the learner can check what they missed.
 */
export function ListenPassageExercise(props: Graded & { passage: Passage; question: Question; part?: Part }) {
  const { pinyin } = useReading();
  const [active, setActive] = useState<number | null>(null);
  const height = useArticleHeight();
  return (
    <ChoiceExercise
      title={t(props.locale, 'listenPassage')}
      checkLabel={t(props.locale, 'check')}
      graded={props.graded}
      onGraded={props.onGraded}
      prompt={
        <View style={styles.stack}>
          {props.graded ? (
            <PassageText
              passage={props.passage}
              locale={props.locale}
              maxHeight={height}
              translation
              activeLine={active}
            />
          ) : (
            <View style={styles.card}>
              <Player passage={props.passage} locale={props.locale} onLine={setActive} active={active} />
              <Text style={styles.hidden}>{t(props.locale, 'transcriptHidden')}</Text>
            </View>
          )}
          <QuestionHead question={props.question} part={props.part} locale={props.locale} />
        </View>
      }
      layout={ChoiceLayout.Compact}
      choices={choicesOf(props.question, pinyin)}
      answerKey={sentenceText(props.question.options[props.question.answer])}
    />
  );
}

/**
 * Study is the close-reading step of a text unit: the whole text with
 * line-by-line audio, tap-for-meaning words and a translation switch. It is
 * read, not graded.
 */
export function StudyExercise(props: { passage: Passage; locale: Locale; onAdvance: () => void }) {
  const [translation, setTranslation] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const window = useWindowDimensions().height;
  // Leave room for the header, the play/translation row and the footer, so the controls stay visible on small phones.
  const height = Math.min(window * 0.52, Math.max(220, window - 400));
  useEffect(() => stopPassage, []);
  return (
    <ExerciseLayout
      title={t(props.locale, 'study')}
      footer={<Button label={t(props.locale, 'continue')} onPress={props.onAdvance} />}
    >
      <View style={styles.stack}>
        <PassageText
          passage={props.passage}
          locale={props.locale}
          maxHeight={height}
          translation={translation}
          activeLine={active}
        />
        <View style={styles.controls}>
          <Press3D
            label={t(props.locale, 'play')}
            onPress={() => (active === null ? void playPassage(props.passage, false, setActive) : stopPassage())}
            bg={COLORS.sky}
            edge={COLORS.skyEdge}
          >
            <View style={styles.playButton}>
              <Text style={styles.playIcon}>{active === null ? '▶' : '❚❚'}</Text>
            </View>
          </Press3D>
          <Press3D
            label={t(props.locale, 'showTranslation')}
            onPress={() => setTranslation(!translation)}
            bg={translation ? UI.skySoft : UI.surface}
            edge={translation ? COLORS.sky : UI.line}
          >
            <View style={styles.control}>
              <Text style={styles.controlText}>{t(props.locale, 'showTranslation')}</Text>
            </View>
          </Press3D>
        </View>
      </View>
    </ExerciseLayout>
  );
}

const recognizer = getRecognizer();
const hostApp = inAppBrowserName();

/** RETELL_PASS is the share of key words a retelling must mention to pass. */
const RETELL_PASS = 0.6;

/** RetellState is the phase of one retelling attempt. */
type RetellState = { kind: 'idle'; heard: string | null } | { kind: 'listening'; partial: string } | { kind: 'failed' };

/**
 * Retell has the learner listen to a passage and retell it aloud, with the
 * key words as prompts. Speech recognition checks which key words were said;
 * like other speaking practice it costs no heart and can be skipped.
 */
export function RetellExercise(
  props: Graded & { passage: Passage; keywords: readonly WordId[]; onAdvance: () => void },
) {
  const [active, setActive] = useState<number | null>(null);
  const [state, setState] = useState<RetellState>({ kind: 'idle', heard: null });
  const heard = state.kind === 'idle' ? state.heard : state.kind === 'listening' ? state.partial : null;
  const covered = props.keywords.filter((w) => heard?.includes(getWord(w).hanzi));
  const unavailable = !recognizer || hostApp !== null || state.kind === 'failed';

  const listen = () => {
    if (!recognizer) return;
    stopPassage();
    setState({ kind: 'listening', partial: '' });
    recognizer.start({
      onPartial: (partial) => setState({ kind: 'listening', partial }),
      onError: () => setState({ kind: 'failed' }),
      onFinal: (text) => {
        setState({ kind: 'idle', heard: text });
        const hits = props.keywords.filter((w) => text.includes(getWord(w).hanzi)).length;
        if (hits / props.keywords.length >= RETELL_PASS) props.onGraded(true);
      },
    });
  };

  return (
    <ExerciseLayout
      title={t(props.locale, 'retell')}
      footer={
        props.graded ? undefined : (
          <Button label={t(props.locale, 'skipSpeaking')} tone={ButtonTone.Quiet} onPress={props.onAdvance} />
        )
      }
    >
      <View style={styles.stack}>
        <View style={styles.card}>
          <Player passage={props.passage} locale={props.locale} onLine={setActive} active={active} />
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>{t(props.locale, 'keywords')}</Text>
          <View style={styles.chips}>
            {props.keywords.map((w) => (
              <View key={w} style={[styles.chip, covered.includes(w) && styles.chipDone]}>
                <Text style={[styles.chipText, covered.includes(w) && styles.chipTextDone]}>{getWord(w).hanzi}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.covered}>
            {fill(t(props.locale, 'wordsCovered'), { n: covered.length, of: props.keywords.length })}
          </Text>
          {heard !== null && <Text style={styles.heard}>{heard || '…'}</Text>}
        </View>
        {!props.graded && !unavailable && (
          <Button
            label={t(props.locale, state.kind === 'listening' ? 'listening' : 'tapToSpeak')}
            tone={ButtonTone.Primary}
            onPress={state.kind === 'listening' ? () => recognizer!.stop() : listen}
          />
        )}
        {unavailable && <Text style={styles.hidden}>{t(props.locale, 'micUnavailable')}</Text>}
      </View>
    </ExerciseLayout>
  );
}

const styles = StyleSheet.create({
  stack: { gap: 14 },
  card: {
    backgroundColor: UI.surface,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: UI.line,
    borderRadius: RADIUS.xl,
    padding: 14,
    gap: 10,
  },
  questionHead: { gap: SPACE.xs },
  partRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  partText: { fontSize: 13, fontWeight: '800', color: COLORS.sky },
  dots: { flexDirection: 'row', gap: 5 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: UI.line },
  dotOn: { backgroundColor: COLORS.sky },
  questionPinyin: { fontSize: 13, color: UI.muted, fontWeight: '700' },
  question: { fontFamily: FONT.hanzi, fontSize: 17, fontWeight: '700', lineHeight: 26 },
  player: { alignItems: 'center', gap: 10 },
  speakers: { flexDirection: 'row', gap: 28, paddingTop: SPACE.xs },
  wave: { flexDirection: 'row', alignItems: 'center', gap: SPACE.xs, height: 36 },
  bar: { width: 5, borderRadius: 3, backgroundColor: COLORS.sky },
  controls: { flexDirection: 'row', justifyContent: 'center', gap: SPACE.md },
  playButton: { width: 64, height: 44, alignItems: 'center', justifyContent: 'center' },
  playIcon: { color: '#fff', fontSize: 17, fontWeight: '900' },
  control: { height: 44, paddingHorizontal: SPACE.lg, alignItems: 'center', justifyContent: 'center' },
  controlText: { fontSize: 15, fontWeight: '800', color: UI.ink },
  hidden: {
    fontSize: 13,
    fontWeight: '700',
    color: UI.muted,
    textAlign: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: UI.stroke,
    borderRadius: RADIUS.md,
    padding: 10,
  },
  label: { fontSize: 13, fontWeight: '900', color: UI.muted, letterSpacing: 0.5 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACE.sm },
  chip: { backgroundColor: UI.plumSoft, borderRadius: RADIUS.md, paddingHorizontal: 10, paddingVertical: SPACE.xs },
  chipDone: { backgroundColor: UI.goodSoft },
  chipText: { fontFamily: FONT.hanzi, fontSize: 15, fontWeight: '700', color: COLORS.plum },
  chipTextDone: { color: UI.goodInk },
  covered: { fontSize: 13, fontWeight: '800', color: UI.muted },
  heard: { fontFamily: FONT.hanzi, fontSize: 17, lineHeight: 26 },
});
