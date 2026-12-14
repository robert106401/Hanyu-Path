import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Avatar, Panda } from '../components/characters';
import { WordPicture } from '../components/pictures';
import { ExerciseLayout, useCompact } from '../components/ExerciseLayout';
import { Text } from '../components/Text';
import { Button, Chip, HanziLine, SentenceView, SpeakButton, SpeechBubble, useCardShape } from '../components/ui';
import { sentencePinyin, sentenceText } from '../content/sentence';
import { Character, ExerciseKind as K, type Exercise, type Locale, type Sentence } from '../content/types';
import { getWord, type WordId } from '../content/words';
import { t } from '../i18n';
import { COLORS, UI, FONT } from '../theme';
import { BuildExercise } from './BuildExercise';
import { ChoiceExercise, ChoiceLayout } from './ChoiceExercise';
import { MatchExercise } from './MatchExercise';
import { ChatExercise, CultureNote, OverhearExercise, SpotExercise } from './SceneExercises';
import { SpeakExercise } from './SpeakExercise';
import { WriteExercise } from './WriteExercise';

type Props = {
  exercise: Exercise;
  locale: Locale;
  graded: boolean;
  onGraded: (correct: boolean) => void;
  onAdvance: () => void;
};

/** ExerciseView renders whichever exercise type comes next in the lesson. */
export function ExerciseView(props: Props) {
  const { exercise: ex, locale } = props;
  const compact = useCompact();
  const face = compact ? 72 : 96;
  const shared = { checkLabel: t(locale, 'check'), graded: props.graded, onGraded: props.onGraded };

  switch (ex.kind) {
    case K.NewWord:
      return <NewWordCard word={ex.word} example={ex.example} locale={locale} onAdvance={props.onAdvance} />;

    case K.Grammar: {
      // Titles start with the syllabus reference, e.g. "〔一级 26、47〕 Is it…?"; show it as a quiet tag.
      const [, ref, heading] = /^(?:〔([^〕]+)〕)?\s*(.*)$/s.exec(ex.card.title[locale]) ?? [];
      return (
        <ExerciseLayout footer={<Button label={t(locale, 'gotIt')} onPress={props.onAdvance} />}>
          <View style={styles.grammar}>
            <View style={styles.grammarHead}>
              <View style={styles.grammarKickerRow}>
                <Text style={styles.grammarKicker}>{t(locale, 'grammar')}</Text>
                {ref && (
                  <View style={styles.grammarRef}>
                    <Text style={styles.grammarRefText}>{ref}</Text>
                  </View>
                )}
              </View>
              <Text style={styles.grammarTitle}>{heading}</Text>
            </View>
            <View style={styles.grammarBody}>
              <View style={styles.pattern}>
                <Text style={styles.patternText}>{ex.card.pattern}</Text>
              </View>
              <Text style={styles.rule}>{ex.card.rule[locale]}</Text>
              <View style={styles.examples}>
                {ex.card.examples.map((s) => (
                  <SentenceView key={sentenceText(s)} sentence={s} locale={locale} size={20} />
                ))}
              </View>
            </View>
          </View>
        </ExerciseLayout>
      );
    }

    case K.ChooseMeaning: {
      const w = getWord(ex.word);
      return (
        <ChoiceExercise
          {...shared}
          title={t(locale, 'chooseMeaning')}
          prompt={
            <Speaker who={<Panda size={face} />}>
              <View style={styles.bubbleWord}>
                <SpeakButton text={w.hanzi} size={38} />
                <HanziLine hanzi={w.hanzi} pinyin={w.pinyin} size={30} />
              </View>
            </Speaker>
          }
          layout={ChoiceLayout.List}
          choices={ex.options.map((id) => ({ key: id, main: getWord(id).gloss[locale] }))}
          answerKey={ex.word}
        />
      );
    }

    case K.ChooseHanzi:
      return (
        <ChoiceExercise
          {...shared}
          title={`${t(locale, 'chooseHanzi')} “${getWord(ex.word).gloss[locale]}”`}
          prompt={null}
          layout={ChoiceLayout.Hanzi}
          choices={ex.options.map((id) => ({
            key: id,
            main: getWord(id).hanzi,
            sub: getWord(id).pinyin,
            picture: <WordPicture word={id} width={compact ? 76 : 104} />,
          }))}
          answerKey={ex.word}
        />
      );

    case K.Listen:
      return (
        <ChoiceExercise
          {...shared}
          title={t(locale, 'listen')}
          prompt={
            <View style={styles.listen}>
              <SpeakButton text={getWord(ex.word).hanzi} size={compact ? 84 : 104} />
              <SpeakButton text={getWord(ex.word).hanzi} size={compact ? 52 : 60} slow />
            </View>
          }
          layout={ChoiceLayout.Hanzi}
          choices={ex.options.map((id) => ({ key: id, main: getWord(id).hanzi }))}
          answerKey={ex.word}
        />
      );

    case K.Tone: {
      const w = getWord(ex.word);
      return (
        <ChoiceExercise
          {...shared}
          title={t(locale, 'tone')}
          prompt={
            <Speaker who={<Avatar who={Character.Wang} size={face} />}>
              <View style={styles.bubbleWord}>
                <SpeakButton text={w.hanzi} size={38} />
                <View>
                  <Text style={styles.bubbleHanzi}>{w.hanzi}</Text>
                  <Text style={styles.muted}>{w.gloss[locale]}</Text>
                </View>
              </View>
            </Speaker>
          }
          layout={ChoiceLayout.List}
          choices={ex.options.map((p) => ({ key: p, main: p }))}
          answerKey={w.pinyin}
        />
      );
    }

    case K.Respond:
      return (
        <ChoiceExercise
          {...shared}
          title={t(locale, 'respond')}
          prompt={
            <Speaker who={<Avatar who={ex.speaker} size={face} />}>
              <View style={styles.bubbleWord}>
                <SpeakButton text={sentenceText(ex.prompt)} size={38} />
                <HanziLine hanzi={sentenceText(ex.prompt)} pinyin={sentencePinyin(ex.prompt)} size={22} />
              </View>
            </Speaker>
          }
          layout={ChoiceLayout.List}
          choices={ex.options.map((s) => ({ key: sentenceText(s), main: sentenceText(s), sub: s.gloss[locale] }))}
          answerKey={sentenceText(ex.options[ex.answer])}
        />
      );

    case K.Build:
      return (
        <BuildExercise
          sentence={ex.sentence}
          distractors={ex.distractors}
          locale={locale}
          graded={props.graded}
          onGraded={props.onGraded}
        />
      );

    case K.Speak:
      return (
        <SpeakExercise
          sentence={ex.sentence}
          locale={locale}
          graded={props.graded}
          onGraded={props.onGraded}
          onAdvance={props.onAdvance}
        />
      );

    case K.Write:
      return <WriteExercise word={ex.word} char={ex.char} locale={locale} onGraded={props.onGraded} />;

    case K.Match:
      return <MatchExercise words={ex.words} locale={locale} onGraded={props.onGraded} />;

    case K.Chat:
      return (
        <ChatExercise
          locale={locale}
          graded={props.graded}
          onGraded={props.onGraded}
          speaker={ex.speaker}
          history={ex.history}
          prompt={ex.prompt}
          options={ex.options}
          answer={ex.answer}
        />
      );

    case K.Spot:
      return (
        <SpotExercise
          locale={locale}
          graded={props.graded}
          onGraded={props.onGraded}
          material={ex.material}
          question={ex.question}
          answer={ex.answer}
        />
      );

    case K.Overhear:
      return (
        <OverhearExercise
          locale={locale}
          setting={ex.setting}
          graded={props.graded}
          onGraded={props.onGraded}
          speaker={ex.speaker}
          audio={ex.audio}
          question={ex.question}
          options={ex.options}
          answer={ex.answer}
        />
      );

    case K.Culture:
      return <CultureNote card={ex.card} locale={locale} onAdvance={props.onAdvance} />;
  }
}

/** Speaker puts a character beside a speech bubble, Duolingo-style. */
export function Speaker(props: { who: ReactNode; children: ReactNode }) {
  return (
    <View style={styles.speaker}>
      {props.who}
      <SpeechBubble>{props.children}</SpeechBubble>
    </View>
  );
}

/** NewWordCard introduces a word with audio, pinyin, meaning and an optional example. */
function NewWordCard(props: { word: WordId; example?: Sentence; locale: Locale; onAdvance: () => void }) {
  const w = getWord(props.word);
  const compact = useCompact();
  const cardShape = useCardShape();
  return (
    <ExerciseLayout footer={<Button label={t(props.locale, 'continue')} onPress={props.onAdvance} />}>
      <View>
        <View style={styles.chips}>
          <Chip label={t(props.locale, 'newWord')} bg={UI.primarySoft} ink={UI.primaryEdge} />
          <Chip label={`HSK ${w.level}`} />
        </View>
        <View style={[styles.wordCard, cardShape]}>
          <View style={styles.picture}>
            <WordPicture word={props.word} width={compact ? 150 : 220} />
          </View>
          <Text style={styles.cardPinyin}>{w.pinyin}</Text>
          <Text style={[styles.cardHanzi, compact && styles.cardHanziCompact]}>{w.hanzi}</Text>
          <Text style={styles.cardMeaning}>{w.gloss[props.locale]}</Text>
          <View style={styles.cardButtons}>
            <SpeakButton text={w.hanzi} size={compact ? 46 : 56} />
            <SpeakButton text={w.hanzi} size={compact ? 46 : 56} slow />
          </View>
        </View>
        {props.example && (
          <Speaker who={<Panda size={compact ? 64 : 84} />}>
            <SentenceView sentence={props.example} locale={props.locale} size={20} />
          </Speaker>
        )}
      </View>
    </ExerciseLayout>
  );
}

const styles = StyleSheet.create({
  speaker: { flexDirection: 'row', alignItems: 'flex-end', gap: 4 },
  bubbleWord: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  bubbleHanzi: { fontFamily: FONT.hanzi, fontSize: 30, fontWeight: '700' },
  muted: { color: UI.muted, fontSize: 15, fontWeight: '600' },
  listen: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 16, paddingVertical: 8 },
  chips: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  wordCard: {
    backgroundColor: UI.surface,
    borderRadius: 28,
    borderWidth: 2,
    borderBottomWidth: 6,
    borderColor: UI.line,
    paddingBottom: 16,
    alignItems: 'center',
    marginBottom: 16,
    overflow: 'hidden',
  },
  picture: { alignSelf: 'stretch', alignItems: 'center', backgroundColor: UI.bg, paddingVertical: 10, marginBottom: 8 },
  cardPinyin: { fontSize: 24, color: UI.primary, fontWeight: '800' },
  cardHanzi: { fontSize: 72, lineHeight: 94, fontFamily: FONT.hanzi, fontWeight: '700' },
  cardHanziCompact: { fontSize: 54, lineHeight: 70 },
  cardMeaning: { fontSize: 20, fontWeight: '700', marginBottom: 16 },
  cardButtons: { flexDirection: 'row', gap: 14, alignItems: 'flex-end' },
  grammar: { borderRadius: 24, borderWidth: 2, borderColor: UI.line, backgroundColor: UI.surface, overflow: 'hidden' },
  grammarHead: { backgroundColor: COLORS.sky, padding: 18, gap: 4 },
  grammarKickerRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  grammarKicker: { color: '#DDF0FF', fontSize: 13, fontWeight: '900', letterSpacing: 1, textTransform: 'uppercase' },
  grammarRef: { backgroundColor: '#ffffff2e', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  grammarRefText: { color: '#fff', fontFamily: FONT.hanzi, fontSize: 12, fontWeight: '700' },
  grammarTitle: { color: '#fff', fontSize: 23, lineHeight: 30, fontWeight: '900' },
  grammarBody: { padding: 18, gap: 16 },
  pattern: { backgroundColor: UI.skySoft, borderRadius: 14, paddingVertical: 12, alignItems: 'center' },
  patternText: { fontFamily: FONT.hanzi, fontSize: 24, fontWeight: '800', color: COLORS.skyEdge },
  rule: { fontSize: 16, lineHeight: 24 },
  examples: { gap: 14 },
});
