import type { ReactNode } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { WordPicture } from '../components/pictures';
import { Text } from '../components/Text';
import { getWord, type WordId } from '../content/words';
import type { Locale } from '../content/types';
import { COLORS, FONT } from '../theme';
import { boardItem, glyphsOf, heardOf, isCorrect, LETTERS, partQuestions, turnsOf, type Question, type Response } from './paper';
import { et, PART_HINTS, PART_NUMERALS } from './strings';
import { PartKind, type Heard, type Line, type Part, type Piece } from './types';

/**
 * Mode says how a part is shown: answering it, listening to one question of
 * it while the recording plays, or reviewing it with marks and transcripts.
 */
export const PartMode = { Answer: 'answer', Playing: 'playing', Review: 'review' } as const;
export type PartMode = (typeof PartMode)[keyof typeof PartMode];

type PartProps = {
  part: Part;
  index: number;
  section: number;
  /** Number of the part's first question. */
  first: number;
  mode: PartMode;
  /**
   * The one question to show: while the recording plays, the one being read; while
   * answering, the current page (with the board's example before its first question).
   */
  focus?: Question;
  responses: Readonly<Record<number, Response>>;
  onAnswer: (no: number, response: Response) => void;
  locale: Locale;
};

/** RubyLine prints a line the way HSK 1–2 papers do: pinyin above every word, gaps as （ ）. */
export function RubyLine(props: { line: Line; size?: number; star?: boolean; inverse?: boolean }) {
  const size = props.size ?? 20;
  const ink = props.inverse ? { color: '#fff' } : null;
  return (
    <View style={styles.ruby}>
      {props.star && <Text style={[styles.star, { fontSize: size }]}>★</Text>}
      {glyphsOf(props.line).map((g, i) => (
        <View key={i} style={styles.rubyCell}>
          <Text style={[styles.rubyPinyin, ink]}>{g.kind === 'word' ? g.pinyin : g.kind === 'gap' ? (g.pinyin ?? ' ') : ' '}</Text>
          <Text style={[styles.rubyHanzi, { fontSize: size, lineHeight: size * 1.3 }, ink]}>
            {g.kind === 'word' ? g.hanzi : g.kind === 'punct' ? g.text : '（　　）'}
          </Text>
        </View>
      ))}
    </View>
  );
}

/**
 * PartView shows a part of a paper: its heading, any shared board and its questions. With a
 * focus it shows just that question, so a page fits one screen and the board stays beside it.
 */
export function PartView(props: PartProps) {
  const { part, mode, focus } = props;
  const questions = partQuestions(part, props.section, props.index, props.first);
  const focused = focus ? questions.find((q) => same(q, focus)) : undefined;
  const opensBoard = !!focused && focused.no > 0 && questions.find((q) => q.no > 0 && q.board === focused.board) === focused;
  const isExampleShown = (q: Question) => mode === PartMode.Answer && opensBoard && q.no === 0 && q.board === focused?.board;
  const shown = focused ? questions.filter((q) => q === focused || isExampleShown(q)) : questions;
  const last = props.first + questions.filter((q) => q.no > 0).length - 1;
  return (
    <View style={styles.part}>
      <View style={styles.partHead}>
        <Text style={styles.partTitle}>第{PART_NUMERALS[props.index]}部分</Text>
        <Text style={styles.partRange}>
          {props.first}–{last}
        </Text>
      </View>
      <Text style={styles.partHint}>{PART_HINTS[part.kind][props.locale]}</Text>
      {'boards' in part
        ? part.boards.map((_, b) => {
            const mine = shown.filter((q) => q.board === b);
            if (mine.length === 0) return null;
            return (
              <View key={b} style={styles.boardBlock}>
                <BoardOptions part={part} board={b} />
                {mine.map((q) => (
                  <QuestionRow key={`${q.board}-${q.item}`} q={q} {...props} />
                ))}
              </View>
            );
          })
        : shown.map((q) => <QuestionRow key={q.item} q={q} {...props} />)}
    </View>
  );
}

const same = (a: Question, b?: Question) => !!b && a.part === b.part && a.item === b.item && a.board === b.board && a.section === b.section;

/** BoardOptions prints a shared A–F board: pictures in a grid, or lettered lines. */
function BoardOptions(props: { part: Part; board: number }) {
  const { part } = props;
  if (!('boards' in part)) return null;
  const options = part.boards[props.board].options;
  if (part.kind === PartKind.ListenMatch || part.kind === PartKind.ReadMatchPicture)
    return (
      <View style={styles.pictureGrid}>
        {(options as readonly WordId[]).map((word, i) => (
          <View key={i} style={styles.pictureCell}>
            <Text style={styles.letter}>{LETTERS[i]}</Text>
            <WordPicture word={word} width={92} />
          </View>
        ))}
      </View>
    );
  if (part.kind === PartKind.Component)
    return (
      <View style={styles.wordBoard}>
        {(options as readonly string[]).map((piece, i) => (
          <View key={i} style={styles.wordChip}>
            <Text style={styles.letterSmall}>{LETTERS[i]}</Text>
            <Text style={styles.pieceText}>{piece}</Text>
          </View>
        ))}
      </View>
    );
  if (part.kind === PartKind.FillBlank)
    return (
      <View style={styles.wordBoard}>
        {(options as readonly WordId[]).map((word, i) => (
          <View key={i} style={styles.wordChip}>
            <Text style={styles.letterSmall}>{LETTERS[i]}</Text>
            <RubyLine line={word} size={18} />
          </View>
        ))}
      </View>
    );
  return (
    <View style={styles.lineBoard}>
      {(options as readonly Line[]).map((line, i) => (
        <View key={i} style={styles.lineOption}>
          <Text style={styles.letter}>{LETTERS[i]}</Text>
          <RubyLine line={line} size={18} />
        </View>
      ))}
    </View>
  );
}

/** QuestionRow shows one question (or the example) with the control that answers it. */
function QuestionRow(props: PartProps & { q: Question }) {
  const { q, part, mode } = props;
  const example = q.no === 0;
  const locked = example || mode === PartMode.Review;
  const response = example ? exampleResponse(q) : props.responses[q.no];
  const answer = (r: Response) => !locked && props.onAnswer(q.no, r);
  const mark = mode === PartMode.Review && !example ? (isCorrect(q.expected, response) ? 'good' : 'bad') : null;

  const head = (
    <View style={styles.qHead}>
      {example ? (
        <View style={styles.exampleChip}>
          <Text style={styles.exampleText}>例如 · {et(props.locale, 'example')}</Text>
        </View>
      ) : (
        <View style={styles.qBadge}>
          <Text style={styles.qNo}>{q.no}</Text>
        </View>
      )}
      {mark && <Text style={[styles.mark, { color: mark === 'good' ? COLORS.jade : COLORS.bad }]}>{mark === 'good' ? '✓' : '✗'}</Text>}
    </View>
  );

  return (
    <View style={[styles.question, example && styles.exampleBox, mark === 'bad' && styles.wrongBox]}>
      {head}
      <Prompt {...props} />
      <Answer part={part} q={q} response={response} onAnswer={answer} locked={locked} mode={mode} locale={props.locale} />
      {mark === 'bad' && <Key q={q} part={part} locale={props.locale} />}
    </View>
  );
}

/** exampleResponse fills the example with its answer, as the paper prints 正确答案. */
const exampleResponse = (q: Question): Response => (q.expected.kind === 'choice' ? q.expected.index : q.expected.text);

/** Prompt shows what a question gives: a sentence to read, or, for listening, a speaker icon (the transcript in review). */
function Prompt(props: PartProps & { q: Question }) {
  const { part, q, mode } = props;
  const heard = heardOf(part, q);
  if (heard) return mode === PartMode.Review || q.no === 0 ? <Transcript heard={heard} /> : <Listening playing={mode === PartMode.Playing} locale={props.locale} />;
  switch (part.kind) {
    case PartKind.ReadMatchPicture:
    case PartKind.ReadMatchReply:
    case PartKind.FillBlank:
      return <RubyLine line={boardItem(part.boards, q).prompt} />;
    case PartKind.ReadQuestion: {
      const it = q.item < 0 ? part.example : part.items[q.item];
      return (
        <View style={styles.readBlock}>
          <RubyLine line={it.prompt.text} />
          <RubyLine line={it.prompt.star} star />
        </View>
      );
    }
    case PartKind.Component:
      return <PieceView piece={boardItem(part.boards, q).prompt} />;
    case PartKind.WriteHanzi:
      return <RubyLine line={q.item < 0 ? part.example : part.items[q.item]} />;
    default:
      return null;
  }
}

/** Listening stands in for a prompt the learner only hears. */
function Listening(props: { playing: boolean; locale: Locale }) {
  return (
    <View style={styles.listening}>
      <Svg width={22} height={22} viewBox="0 0 24 24">
        <Path d="M3 9v6h4l5 4V5L7 9H3z" fill={props.playing ? COLORS.sky : COLORS.lockedEdge} />
        <Path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke={props.playing ? COLORS.sky : COLORS.lockedEdge} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      </Svg>
      {props.playing && <Text style={styles.listeningText}>{et(props.locale, 'nowPlaying')}</Text>}
    </View>
  );
}

/** Transcript prints a listening prompt as the paper's script does: 男：… 女：… 问：… */
function Transcript(props: { heard: Heard }) {
  return (
    <View style={styles.readBlock}>
      {turnsOf(props.heard.talk).map((t, i) => (
        <View key={i} style={styles.turn}>
          {t.marked && <Text style={styles.speaker}>{t.voice === 'man' ? '男：' : '女：'}</Text>}
          <RubyLine line={t.line} size={17} />
        </View>
      ))}
      {props.heard.question && (
        <View style={styles.turn}>
          <Text style={styles.speaker}>问：</Text>
          <RubyLine line={props.heard.question} size={17} />
        </View>
      )}
    </View>
  );
}

/** PieceView draws a word with one character missing a component, pinyin above, like 书写第一部分. */
function PieceView(props: { piece: Piece }) {
  const word = getWord(props.piece.word);
  return (
    <View style={styles.pieceRow}>
      {[...word.hanzi].map((char, i) => (
        <View key={i} style={styles.pieceCol}>
          <Text style={styles.rubyPinyin}>{props.piece.syllables[i] ?? ''}</Text>
          <View style={styles.tian}>
            {i === props.piece.char ? (
              <View style={[styles.split, props.piece.side === 'right' && { flexDirection: 'row-reverse' }]}>
                <Text style={styles.given}>{props.piece.given}</Text>
                <View style={styles.missing} />
              </View>
            ) : (
              <Text style={styles.tianChar}>{char}</Text>
            )}
          </View>
        </View>
      ))}
    </View>
  );
}

/** Answer is the control for one question: three options, A–F letters, or a box for a written character. */
function Answer(props: { part: Part; q: Question; response?: Response; onAnswer: (r: Response) => void; locked: boolean; mode: PartMode; locale: Locale }) {
  const { part, q } = props;
  if (part.kind === PartKind.WriteHanzi)
    return (
      <TextInput
        value={typeof props.response === 'string' ? props.response : ''}
        editable={!props.locked}
        onChangeText={(text) => props.onAnswer(text.trim().slice(0, 1))}
        placeholder={et(props.locale, 'typeHere')}
        placeholderTextColor={COLORS.muted}
        style={styles.input}
        maxLength={4}
        autoCorrect={false}
      />
    );
  if ('boards' in part) {
    const count = part.boards[q.board ?? 0].options.length;
    return (
      <View style={styles.letters}>
        {LETTERS.slice(0, count).map((letter, i) => (
          <Choice key={letter} on={props.response === i} locked={props.locked} onPress={() => props.onAnswer(i)} fill>
            <Text style={[styles.letterChoice, props.response === i && { color: '#fff' }]}>{letter}</Text>
          </Choice>
        ))}
      </View>
    );
  }
  if (part.kind === PartKind.ListenPicture) {
    const it = q.item < 0 ? part.example : part.items[q.item];
    return (
      <View style={styles.picks}>
        {it.options.map((word, i) => (
          <Choice key={i} on={props.response === i} locked={props.locked} onPress={() => props.onAnswer(i)} fill>
            <WordPicture word={word} width={88} />
            <Text style={[styles.letter, props.response === i && { color: '#fff' }]}>{LETTERS[i]}</Text>
          </Choice>
        ))}
      </View>
    );
  }
  const it = q.item < 0 ? part.example : part.items[q.item];
  return (
    <View style={styles.textPicks}>
      {(it.options as readonly Line[]).map((line, i) => (
        <Choice key={i} on={props.response === i} locked={props.locked} onPress={() => props.onAnswer(i)} wide>
          <View style={styles.textPick}>
            <Text style={[styles.letter, props.response === i && { color: '#fff' }]}>{LETTERS[i]}</Text>
            <RubyLine line={line} size={18} inverse={props.response === i} />
          </View>
        </Choice>
      ))}
    </View>
  );
}

/** Choice is one selectable answer; the picked one fills sky blue like the app's other exercises. */
function Choice(props: { on: boolean; locked: boolean; onPress: () => void; children: ReactNode; wide?: boolean; fill?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: props.on }}
      disabled={props.locked}
      onPress={props.onPress}
      style={[styles.choice, props.wide && styles.choiceWide, props.fill && styles.choiceFill, props.on && styles.choiceOn]}
    >
      {props.children}
    </Pressable>
  );
}

/** Key shows the right answer under a missed question in review. */
function Key(props: { q: Question; part: Part; locale: Locale }) {
  const { expected } = props.q;
  return (
    <Text style={styles.key}>
      {et(props.locale, 'answerKey')}: {expected.kind === 'choice' ? LETTERS[expected.index] : expected.text}
    </Text>
  );
}

const styles = StyleSheet.create({
  ruby: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', flexShrink: 1 },
  rubyCell: { alignItems: 'center', marginRight: 2 },
  rubyPinyin: { fontSize: 11, color: COLORS.muted, lineHeight: 14 },
  rubyHanzi: { fontFamily: FONT.hanzi, color: COLORS.ink },
  star: { color: COLORS.gold, marginRight: 4, alignSelf: 'flex-end', lineHeight: 26 },
  part: { gap: 14 },
  partHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  partTitle: { fontSize: 15, fontWeight: '900', fontFamily: FONT.hanzi, color: COLORS.ink },
  partRange: { fontSize: 12, fontWeight: '900', color: COLORS.muted, backgroundColor: COLORS.line, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2, overflow: 'hidden' },
  partHint: { fontSize: 14, color: COLORS.muted, marginTop: -10, lineHeight: 19 },
  boardBlock: { gap: 14 },
  pictureGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pictureCell: { width: '31.5%', flexGrow: 1, alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 2, borderColor: COLORS.line, paddingVertical: 4, gap: 2 },
  wordBoard: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  wordChip: { width: '31.5%', flexGrow: 1, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 6, backgroundColor: COLORS.card, borderRadius: 12, borderWidth: 2, borderColor: COLORS.line, paddingHorizontal: 8, paddingVertical: 8 },
  pieceText: { fontSize: 26, fontFamily: FONT.hanzi },
  lineBoard: { gap: 8, backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 2, borderColor: COLORS.line, padding: 12 },
  lineOption: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  letter: { fontWeight: '900', fontSize: 16, color: COLORS.ink },
  letterSmall: { fontWeight: '900', fontSize: 13, color: COLORS.muted, marginBottom: 4 },
  question: { gap: 12, backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 2, borderColor: COLORS.line, padding: 16 },
  exampleBox: { backgroundColor: COLORS.goldSoft, borderColor: COLORS.gold },
  wrongBox: { borderColor: COLORS.bad, backgroundColor: COLORS.badSoft },
  qHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qBadge: { minWidth: 30, height: 30, borderRadius: 15, backgroundColor: COLORS.ink, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  qNo: { fontWeight: '900', fontSize: 14, color: '#fff' },
  mark: { fontWeight: '900', fontSize: 18 },
  exampleChip: { backgroundColor: COLORS.gold, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2 },
  exampleText: { color: '#fff', fontWeight: '900', fontSize: 12 },
  readBlock: { gap: 6 },
  turn: { flexDirection: 'row', alignItems: 'flex-end', gap: 2 },
  speaker: { fontFamily: FONT.hanzi, fontSize: 16, color: COLORS.muted, lineHeight: 22 },
  listening: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  listeningText: { color: COLORS.sky, fontWeight: '800' },
  pieceRow: { flexDirection: 'row', gap: 4 },
  pieceCol: { alignItems: 'center' },
  tian: { width: 54, height: 54, borderWidth: 1.5, borderColor: COLORS.red, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  tianChar: { fontSize: 34, fontFamily: FONT.hanzi },
  split: { flexDirection: 'row', width: '100%', height: '100%', alignItems: 'center' },
  given: { flex: 1, textAlign: 'center', fontSize: 30, fontFamily: FONT.hanzi },
  missing: { flex: 1, height: '80%', marginRight: 3, borderWidth: 1.5, borderStyle: 'dashed', borderColor: COLORS.muted, borderRadius: 4 },
  letters: { flexDirection: 'row', gap: 6 },
  letterChoice: { fontWeight: '900', fontSize: 18, color: COLORS.ink },
  picks: { flexDirection: 'row', gap: 8 },
  textPicks: { gap: 8 },
  textPick: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  choice: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 2, borderColor: COLORS.lineEdge, backgroundColor: COLORS.paper },
  choiceWide: { paddingHorizontal: 8, paddingVertical: 6, alignItems: 'flex-start' },
  choiceFill: { flex: 1, paddingVertical: 6 },
  choiceOn: { backgroundColor: COLORS.sky, borderColor: COLORS.skyEdge },
  input: { borderWidth: 2, borderColor: COLORS.lineEdge, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8, fontSize: 24, fontFamily: FONT.hanzi, width: 160, backgroundColor: '#fff', color: COLORS.ink },
  key: { color: COLORS.jadeEdge, fontWeight: '900' },
});
