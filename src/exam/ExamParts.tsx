import type { ReactNode } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { popIn, turnIn } from '../components/motion';
import Svg, { Path } from 'react-native-svg';
import { WordPicture } from '../components/pictures';
import { PictureStyle } from '../appearance/pictureStyle';
import { Text } from '../components/Text';
import { getWord, type WordId } from '../content/words';
import type { Locale } from '../content/types';
import { COLORS, UI, FONT, RADIUS, SPACE } from '../theme';
import {
  boardItem,
  glyphsOf,
  hanziCount,
  heardOf,
  isCorrect,
  itemOf,
  LETTERS,
  partQuestions,
  turnsOf,
  type Expected,
  type Glyph,
  type Question,
  type Response,
} from './paper';
import { et, PART_HINTS, PART_NUMERALS } from './strings';
import { PartKind, type Ask, type ExamLevel, type Heard, type Line, type Part, type Piece } from './types';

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
   * answering, the current page. A part's example is a page of its own, never mixed with questions.
   */
  focus?: Question;
  responses: Readonly<Record<number, Response>>;
  onAnswer: (no: number, response: Response) => void;
  locale: Locale;
  /** Whether lines carry pinyin: HSK 1–2 papers print it over every word, HSK 3 and up only over a gap to write. */
  ruby: boolean;
  /** The paper's level, for wording that differs by level (an essay task is phrased one way in 四级, another in 五六级). */
  level: ExamLevel;
  /** In review, show only the questions the learner missed. */
  wrongOnly?: boolean;
  /**
   * The recording just moved on to a question with the same options as the last (a shared A–F
   * board), so the question slides in and its number pops: otherwise only the number would change.
   */
  turn?: boolean;
  /** Shown at the top right of the question card while the recording plays: which play is on, or the seconds left to answer. */
  corner?: ReactNode;
};

/** CLOSING marks punctuation that must not begin a printed line. */
const CLOSING = new Set(['，', '。', '？', '！', '：', '、', '；', '”', '》', '……']);

/** RubyLine prints a line word by word, with pinyin above each word when `ruby` is on. */
export function RubyLine(props: { line: Line; size?: number; star?: boolean; inverse?: boolean; ruby?: boolean }) {
  const size = props.size ?? 20;
  const ink = props.inverse ? { color: '#fff' } : null;
  const ruby = props.ruby ?? true;
  const glyphs = glyphsOf(props.line);
  const lifted = ruby || glyphs.some((g) => g.kind === 'gap' && g.pinyin);
  // Closing punctuation rides on the cell before it, so a line never starts with ， or 。
  const trails = (g: Glyph | undefined) => g?.kind === 'punct' && CLOSING.has(g.text);
  return (
    <View style={styles.ruby}>
      {props.star && <Text style={[styles.star, { fontSize: size }]}>★</Text>}
      {glyphs.map((g, i) => {
        if (g.kind === 'break') return <View key={i} style={styles.lineBreak} />;
        if (i > 0 && glyphs[i - 1].kind !== 'break' && trails(g)) return null;
        let tail = '';
        for (let j = i + 1; j < glyphs.length; j++) {
          const next = glyphs[j];
          if (next.kind !== 'punct' || !CLOSING.has(next.text)) break;
          tail += next.text;
        }
        return (
          <View key={i} style={styles.rubyCell}>
            {lifted && (
              <Text style={[styles.rubyPinyin, ink]}>
                {g.kind === 'word' && ruby ? g.pinyin : g.kind === 'gap' ? (g.pinyin ?? ' ') : ' '}
              </Text>
            )}
            <Text style={[styles.rubyHanzi, { fontSize: size, lineHeight: size * 1.3 }, ink]}>
              {g.kind === 'word' ? g.hanzi : g.kind === 'punct' ? g.text : '（　　）'}
              {tail}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

/**
 * ExamPicture shows a picture option the way the paper does, as a picture with no writing on it:
 * the painted illustration when the word has one, whatever set the learner picked for lessons, because
 * some drawings carry a sign or a blackboard with hanzi (车站, 老师) that would hand over a reading answer.
 * `npm run check:exams` holds the drawings that still stand in to the same rule.
 */
const ExamPicture = (props: { word: WordId; width: number }) => (
  <WordPicture word={props.word} width={props.width} style={PictureStyle.Illustrations} />
);

/**
 * PartView shows a part of a paper: its heading, any shared board and its questions. With a
 * focus it shows just that question, so a page fits one screen and the board stays beside it.
 */
export function PartView(props: PartProps) {
  const { part, mode, focus } = props;
  const questions = partQuestions(part, props.section, props.index, props.first);
  const focused = focus ? questions.find((q) => same(q, focus)) : undefined;
  // Review leaves the examples out: their answer is printed, so there is nothing to look back on.
  const isReviewed = (q: Question) => q.no > 0 && !(props.wrongOnly && isCorrect(q.expected, props.responses[q.no]));
  const shown = focused ? [focused] : mode === PartMode.Review ? questions.filter(isReviewed) : questions;
  if (shown.length === 0) return null;
  const last = props.first + questions.filter((q) => q.no > 0).length - 1;
  return (
    <View style={styles.part}>
      <View style={styles.partHead}>
        <Text style={styles.partTitle}>第{PART_NUMERALS[props.index]}部分</Text>
        <Text style={styles.partRange}>
          {last > props.first ? `${props.first}–${last}` : props.first}
        </Text>
      </View>
      <Text style={styles.partHint}>{PART_HINTS[part.kind][props.locale]}</Text>
      {'boards' in part
        ? part.boards.map((_, b) => {
            const mine = shown.filter((q) => q.board === b);
            if (mine.length === 0) return null;
            return (
              <View key={b} style={styles.boardBlock}>
                <BoardOptions part={part} board={b} ruby={props.ruby} />
                {mine.map((q) => (
                  <Animated.View key={`${q.board}-${q.item}`} entering={props.turn ? turnIn : undefined}>
                    <QuestionRow q={q} {...props} />
                  </Animated.View>
                ))}
              </View>
            );
          })
        : shown.map((q) => <QuestionRow key={`${q.item}-${q.sub ?? 0}`} q={q} {...props} />)}
    </View>
  );
}

const same = (a: Question, b?: Question) =>
  !!b && a.part === b.part && a.item === b.item && a.board === b.board && a.section === b.section;

/** BoardOptions prints a shared A–F board: pictures in a grid, or lettered lines. */
function BoardOptions(props: { part: Part; board: number; ruby: boolean }) {
  const { part } = props;
  if (!('boards' in part)) return null;
  const options = part.boards[props.board].options;
  if (part.kind === PartKind.ListenMatch || part.kind === PartKind.ReadMatchPicture)
    return (
      <View style={styles.pictureGrid}>
        {(options as readonly WordId[]).map((word, i) => (
          <View key={i} style={styles.pictureCell}>
            <Text style={styles.letter}>{LETTERS[i]}</Text>
            <ExamPicture word={word} width={92} />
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
            <RubyLine line={word} size={18} ruby={props.ruby} />
          </View>
        ))}
      </View>
    );
  return (
    <View style={styles.lineBoard}>
      {(options as readonly Line[]).map((line, i) => (
        <View key={i} style={styles.lineOption}>
          <Text style={styles.letter}>{LETTERS[i]}</Text>
          <RubyLine line={line} size={18} ruby={props.ruby} />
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
        <View style={styles.exampleHead}>
          <View style={styles.exampleChip}>
            <Text style={styles.exampleText}>例如 · {et(props.locale, 'example')}</Text>
          </View>
          <Text style={styles.exampleNote}>{et(props.locale, 'exampleNote')}</Text>
        </View>
      ) : (
        <Animated.View entering={props.turn ? popIn(120) : undefined} style={styles.qBadge}>
          <Text style={styles.qNo}>{q.no}</Text>
        </Animated.View>
      )}
      {mark && (
        <View style={[styles.markBadge, { backgroundColor: mark === 'good' ? COLORS.jade : COLORS.bad }]}>
          <Text style={styles.markText}>{mark === 'good' ? '✓' : '✗'}</Text>
        </View>
      )}
      {!example && props.corner && <View style={styles.qCorner}>{props.corner}</View>}
    </View>
  );

  return (
    <View style={[styles.question, example && styles.exampleBox, mark === 'good' && styles.rightBox, mark === 'bad' && styles.wrongBox]}>
      {head}
      <Prompt {...props} />
      <Answer
        part={part}
        q={q}
        response={response}
        onAnswer={answer}
        locked={locked}
        example={example}
        mode={mode}
        locale={props.locale}
        ruby={props.ruby}
      />
      {mode === PartMode.Review && !example && q.expected.kind !== 'choice' && (mark === 'bad' || q.expected.kind === 'sentence' || q.expected.kind === 'essay') && (
        <Key q={q} part={part} locale={props.locale} />
      )}
    </View>
  );
}

/** exampleResponse fills the example with its answer, as the paper prints 正确答案. */
const exampleResponse = (q: Question): Response => keyOf(q.expected);

/** keyOf is the answer a question expects: an option index, a character, or the reference sentence. */
const keyOf = (expected: Expected): Response =>
  expected.kind === 'choice' ? expected.index : expected.kind === 'text' ? expected.text : expected.reference;

/** askOf finds the passage question a question points at. */
function askOf(part: Part, q: Question): Ask | null {
  if (part.kind !== PartKind.ListenPassage && part.kind !== PartKind.ReadPassage) return null;
  return itemOf(part, q).asks[q.sub ?? 0] ?? null;
}

/** Prompt shows what a question gives: a sentence to read, or, for listening, a speaker icon (the transcript in review). */
function Prompt(props: PartProps & { q: Question }) {
  const { part, q, mode, ruby } = props;
  const heard = heardOf(part, q);
  const ask = askOf(part, q);
  const opensPassage = (q.sub ?? 0) === 0;
  // One question per page: a passage's later questions reprint it, so the text is always beside its question.
  const showsText = opensPassage || props.focus !== undefined;
  if (heard) {
    // The paper prints no script, not even for the 示例: the example is heard, and only its answer is marked.
    const reveal = mode === PartMode.Review;
    return (
      <View style={styles.readBlock}>
        {opensPassage &&
          (reveal ? (
            <Transcript heard={heard} ruby={ruby} />
          ) : (
            <Listening playing={mode === PartMode.Playing} locale={props.locale} />
          ))}
        {ask && reveal && <RubyLine line={ask.ask} ruby={ruby} size={17} />}
      </View>
    );
  }
  switch (part.kind) {
    case PartKind.ReadMatchPicture:
    case PartKind.ReadMatchReply:
    case PartKind.FillBlank:
      return <RubyLine line={boardItem(part.boards, q).prompt} ruby={ruby} />;
    case PartKind.ReadQuestion: {
      const it = itemOf(part, q);
      return (
        <View style={styles.readBlock}>
          <RubyLine line={it.prompt.text} ruby={ruby} />
          <RubyLine line={it.prompt.star} star ruby={ruby} />
        </View>
      );
    }
    case PartKind.ReadPassage:
      return (
        <View style={styles.readBlock}>
          {showsText && <RubyLine line={itemOf(part, q).body} ruby={ruby} />}
          {ask && <RubyLine line={ask.ask} star ruby={ruby} />}
        </View>
      );
    case PartKind.Component:
      return <PieceView piece={boardItem(part.boards, q).prompt} />;
    case PartKind.WriteHanzi:
      return <RubyLine line={itemOf(part, q)} ruby={ruby} />;
    case PartKind.WriteSentence: {
      const it = itemOf(part, q);
      return (
        <View style={styles.sentenceTask}>
          <ExamPicture word={it.picture} width={140} />
          <Text style={styles.givenWord}>{getWord(it.word).hanzi}</Text>
        </View>
      );
    }
    case PartKind.Cloze: {
      const text = part.items[q.item];
      if (!showsText) return null;
      return (
        <View style={styles.readBlock}>
          <ClozeBody body={text.body} first={q.no - (q.sub ?? 0)} current={props.focus ? q.no : undefined} />
          <View style={styles.lineBoard}>
            {text.options.map((line, i) => (
              <View key={i} style={styles.lineOption}>
                <Text style={styles.letter}>{LETTERS[i]}</Text>
                <RubyLine line={line} size={18} ruby={ruby} />
              </View>
            ))}
          </View>
        </View>
      );
    }
    case PartKind.ClozePick: {
      const text = part.items[q.item];
      if (!showsText) return null;
      return <ClozeBody body={text.body} first={q.no - (q.sub ?? 0)} current={props.focus ? q.no : undefined} />;
    }
    case PartKind.Order: {
      const story = part.items[q.item];
      const first = q.no - (q.sub ?? 0);
      if (!showsText) return null;
      return (
        <View style={styles.readBlock}>
          <View style={styles.orderStrip}>
            {story.order.map((_, i) => {
              const no = first + i;
              const picked = props.responses[no];
              return (
                <View key={no} style={[styles.orderSlot, props.focus && no === q.no && styles.orderSlotNow]}>
                  <Text style={styles.orderNo}>{no}</Text>
                  <Text style={styles.orderLetter}>{typeof picked === 'number' ? LETTERS[picked] : '＿'}</Text>
                </View>
              );
            })}
          </View>
          <View style={styles.lineBoard}>
            {story.paragraphs.map((line, i) => (
              <View key={i} style={[styles.lineOption, styles.paragraph]}>
                <Text style={styles.letter}>{LETTERS[i]}</Text>
                <View style={styles.flex}>
                  <RubyLine line={line} size={17} ruby={ruby} />
                </View>
              </View>
            ))}
          </View>
        </View>
      );
    }
    case PartKind.WriteEssay: {
      const essay = part.items[q.item];
      // 四级 prints 请写一篇不少于80字的短文，+ topic; 五六级 word the task themselves and state the length after it.
      return (
        <View style={styles.readBlock}>
          {essay.pictures && (
            <View style={styles.storyRow}>
              {essay.pictures.map((word, i) => (
                <View key={i} style={styles.storyCell}>
                  <Text style={styles.letterSmall}>{i + 1}</Text>
                  <ExamPicture word={word} width={72} />
                </View>
              ))}
            </View>
          )}
          {props.level <= 4 && <Text style={styles.essayAsk}>请写一篇不少于{essay.minChars}字的短文，</Text>}
          <RubyLine line={essay.topic} ruby={ruby} />
          {props.level > 4 && <Text style={styles.essayAsk}>（不少于{essay.minChars}字）</Text>}
        </View>
      );
    }
    default:
      return null;
  }
}

/**
 * ClozeBody prints a cloze passage with its gaps numbered by question, as the paper prints （58）;
 * the gap of the question on screen is highlighted, so a long text shows where to look.
 */
function ClozeBody(props: { body: Line; first: number; current?: number }) {
  let gap = props.first;
  return (
    <Text style={styles.clozeText}>
      {glyphsOf(props.body).map((g, i) => {
        if (g.kind === 'word') return g.hanzi;
        if (g.kind === 'punct') return g.text;
        if (g.kind === 'break') return '\n';
        const no = gap++;
        return (
          <Text key={i} style={no === props.current ? styles.gapNow : undefined}>
            （{no}）＿＿＿＿
          </Text>
        );
      })}
    </Text>
  );
}

/** Listening stands in for a prompt the learner only hears. */
function Listening(props: { playing: boolean; locale: Locale }) {
  return (
    <View style={styles.listening}>
      <Svg width={22} height={22} viewBox="0 0 24 24">
        <Path d="M3 9v6h4l5 4V5L7 9H3z" fill={props.playing ? COLORS.sky : COLORS.lockedEdge} />
        <Path
          d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"
          stroke={props.playing ? COLORS.sky : COLORS.lockedEdge}
          strokeWidth={2.2}
          fill="none"
          strokeLinecap="round"
        />
      </Svg>
      {props.playing && <Text style={styles.listeningText}>{et(props.locale, 'nowPlaying')}</Text>}
    </View>
  );
}

/** Transcript prints a listening prompt as the paper's script does: 男：… 女：… 问：… */
function Transcript(props: { heard: Heard; ruby: boolean }) {
  return (
    <View style={styles.readBlock}>
      {turnsOf(props.heard.talk).map((t, i) => (
        <View key={i} style={styles.turn}>
          {t.marked && <Text style={styles.speaker}>{t.voice === 'man' ? '男：' : '女：'}</Text>}
          <RubyLine line={t.line} size={17} ruby={props.ruby} />
        </View>
      ))}
      {props.heard.question && (
        <View style={styles.turn}>
          <Text style={styles.speaker}>问：</Text>
          <RubyLine line={props.heard.question} size={17} ruby={props.ruby} />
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
function Answer(props: {
  part: Part;
  q: Question;
  response?: Response;
  onAnswer: (r: Response) => void;
  locked: boolean;
  /** Whether this is the part's 例如, whose printed answer must not look like a pick. */
  example: boolean;
  mode: PartMode;
  locale: Locale;
  ruby: boolean;
}) {
  const { part, q } = props;
  const toneOf = (i: number): ChoiceTone => {
    const picked = props.response === i;
    if (props.example) return picked ? ChoiceTone.Printed : ChoiceTone.Idle;
    if (props.mode !== PartMode.Review || q.expected.kind !== 'choice') return picked ? ChoiceTone.Picked : ChoiceTone.Idle;
    if (i === q.expected.index) return ChoiceTone.Right;
    return picked ? ChoiceTone.Wrong : ChoiceTone.Dim;
  };
  if (part.kind === PartKind.WriteSentence)
    return (
      <TextInput
        value={typeof props.response === 'string' ? props.response : ''}
        editable={!props.locked}
        onChangeText={(text) => props.onAnswer(text)}
        placeholder={et(props.locale, 'writeSentence')}
        placeholderTextColor={UI.muted}
        style={[styles.input, styles.sentenceInput]}
        multiline
        maxLength={60}
        autoCorrect={false}
      />
    );
  if (part.kind === PartKind.WriteEssay) {
    const text = typeof props.response === 'string' ? props.response : '';
    const { minChars } = part.items[q.item];
    return (
      <View style={styles.readBlock}>
        <TextInput
          value={text}
          editable={!props.locked}
          onChangeText={(next) => props.onAnswer(next)}
          placeholder={et(props.locale, 'writeEssay')}
          placeholderTextColor={UI.muted}
          style={[styles.input, styles.essayInput]}
          multiline
          maxLength={minChars * 3}
          autoCorrect={false}
        />
        <Text style={[styles.counter, hanziCount(text) >= minChars && { color: UI.goodInk }]}>
          {hanziCount(text)} / {minChars} {et(props.locale, 'characters')}
        </Text>
        {props.mode === PartMode.Review && <Text style={styles.counter}>{et(props.locale, 'essayNote')}</Text>}
      </View>
    );
  }
  if (part.kind === PartKind.Cloze || part.kind === PartKind.Order) {
    const count = part.kind === PartKind.Cloze ? part.items[q.item].options.length : part.items[q.item].paragraphs.length;
    return (
      <View style={styles.letters}>
        {LETTERS.slice(0, count).map((letter, i) => (
          <Choice key={letter} tone={toneOf(i)} locked={props.locked} onPress={() => props.onAnswer(i)}>
            <Text style={[styles.letterChoice, isInverse(toneOf(i)) && { color: '#fff' }]}>{letter}</Text>
          </Choice>
        ))}
      </View>
    );
  }
  if (part.kind === PartKind.WriteHanzi)
    return (
      <TextInput
        value={typeof props.response === 'string' ? props.response : ''}
        editable={!props.locked}
        onChangeText={(text) => props.onAnswer(text.trim().slice(0, 1))}
        placeholder={et(props.locale, 'typeHere')}
        placeholderTextColor={UI.muted}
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
          <Choice key={letter} tone={toneOf(i)} locked={props.locked} onPress={() => props.onAnswer(i)} fill>
            <Text style={[styles.letterChoice, isInverse(toneOf(i)) && { color: '#fff' }]}>{letter}</Text>
          </Choice>
        ))}
      </View>
    );
  }
  if (part.kind === PartKind.ListenPicture) {
    const it = itemOf(part, q);
    return (
      <View style={styles.picks}>
        {it.options.map((word, i) => (
          <Choice key={i} tone={toneOf(i)} locked={props.locked} onPress={() => props.onAnswer(i)} fill>
            <ExamPicture word={word} width={88} />
            <Text style={[styles.letter, isInverse(toneOf(i)) && { color: '#fff' }]}>{LETTERS[i]}</Text>
          </Choice>
        ))}
      </View>
    );
  }
  const options: readonly Line[] = askOf(part, q)?.options ?? pickOptions(part, q);
  return (
    <View style={styles.textPicks}>
      {options.map((line, i) => (
        <Choice key={i} tone={toneOf(i)} locked={props.locked} onPress={() => props.onAnswer(i)} wide>
          <View style={styles.textPick}>
            <Text style={[styles.letter, isInverse(toneOf(i)) && { color: '#fff' }]}>{LETTERS[i]}</Text>
            <RubyLine line={line} size={18} inverse={isInverse(toneOf(i))} ruby={props.ruby} />
          </View>
        </Choice>
      ))}
    </View>
  );
}

/** pickOptions lists the written options of a three- or four-way question. */
function pickOptions(part: Part, q: Question): readonly Line[] {
  switch (part.kind) {
    case PartKind.ListenReply:
    case PartKind.ReadQuestion:
      return itemOf<{ options: readonly Line[] }>(part, q).options;
    case PartKind.ListenQuestion:
      return itemOf(part, q).options;
    case PartKind.ClozePick:
      return part.items[q.item].gaps[q.sub ?? 0]?.options ?? [];
    default:
      return [];
  }
}

/**
 * ChoiceTone is how an option is painted: picked while answering, or, in
 * review, the right answer in green, the learner's wrong pick in red and the
 * rest faded so the two stand out at a glance. Printed is the example's answer:
 * outlined and ticked, never filled, so it cannot be taken for the learner's pick.
 */
const ChoiceTone = { Idle: 'idle', Picked: 'picked', Printed: 'printed', Right: 'right', Wrong: 'wrong', Dim: 'dim' } as const;
type ChoiceTone = (typeof ChoiceTone)[keyof typeof ChoiceTone];

/** isInverse tells whether an option's text sits on a filled colour and must turn white. */
const isInverse = (tone: ChoiceTone) => tone === ChoiceTone.Picked || tone === ChoiceTone.Right || tone === ChoiceTone.Wrong;

const TONE_STYLE = {
  [ChoiceTone.Idle]: null,
  [ChoiceTone.Picked]: { backgroundColor: COLORS.sky, borderColor: COLORS.skyEdge },
  [ChoiceTone.Printed]: { borderColor: COLORS.jadeEdge, borderWidth: 3 },
  [ChoiceTone.Right]: { backgroundColor: COLORS.jade, borderColor: COLORS.jadeEdge, borderWidth: 3 },
  [ChoiceTone.Wrong]: { backgroundColor: COLORS.bad, borderColor: COLORS.badEdge, borderWidth: 3 },
  [ChoiceTone.Dim]: { opacity: 0.45 },
} as const;

/** Choice is one selectable answer; the picked one fills sky blue like the app's other exercises. */
function Choice(props: { tone: ChoiceTone; locked: boolean; onPress: () => void; children: ReactNode; wide?: boolean; fill?: boolean }) {
  const ticked = props.tone === ChoiceTone.Right || props.tone === ChoiceTone.Printed;
  const corner = ticked ? '✓' : props.tone === ChoiceTone.Wrong ? '✗' : null;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: props.tone !== ChoiceTone.Idle && props.tone !== ChoiceTone.Dim }}
      disabled={props.locked}
      onPress={props.onPress}
      style={[styles.choice, props.wide && styles.choiceWide, props.fill && styles.choiceFill, TONE_STYLE[props.tone]]}
    >
      {props.children}
      {corner && (
        <View style={[styles.corner, { borderColor: ticked ? COLORS.jadeEdge : COLORS.badEdge }]}>
          <Text style={[styles.cornerText, { color: ticked ? UI.goodInk : UI.badInk }]}>{corner}</Text>
        </View>
      )}
    </Pressable>
  );
}

/** Key shows the right answer under a missed question in review. */
function Key(props: { q: Question; part: Part; locale: Locale }) {
  const { expected } = props.q;
  return (
    <Text style={styles.key}>
      {et(props.locale, expected.kind === 'sentence' || expected.kind === 'essay' ? 'reference' : 'answerKey')}:{' '}
      {expected.kind === 'choice' ? LETTERS[expected.index] : String(keyOf(expected))}
    </Text>
  );
}

const styles = StyleSheet.create({
  ruby: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', flexShrink: 1 },
  rubyCell: { alignItems: 'center', marginRight: SPACE.xxs },
  lineBreak: { width: '100%', height: 4 },
  rubyPinyin: { fontSize: 11, color: UI.muted, lineHeight: 14 },
  rubyHanzi: { fontFamily: FONT.hanzi, color: UI.ink },
  star: { color: COLORS.gold, marginRight: SPACE.xs, alignSelf: 'flex-end', lineHeight: 26 },
  part: { gap: 14 },
  partHead: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm },
  partTitle: { fontSize: 15, fontWeight: '900', fontFamily: FONT.hanzi, color: UI.ink },
  partRange: { fontSize: 13, fontWeight: '900', color: UI.muted, backgroundColor: UI.line, borderRadius: RADIUS.sm, paddingHorizontal: SPACE.sm, paddingVertical: SPACE.xxs, overflow: 'hidden' },
  partHint: { fontSize: 14, color: UI.muted, marginTop: -10, lineHeight: 19 },
  boardBlock: { gap: 14 },
  pictureGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACE.sm },
  pictureCell: { width: '31.5%', flexGrow: 1, alignItems: 'center', backgroundColor: UI.surface, borderRadius: RADIUS.lg, borderWidth: 2, borderColor: UI.line, paddingVertical: SPACE.xs, gap: SPACE.xxs },
  wordBoard: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACE.sm },
  wordChip: { width: '31.5%', flexGrow: 1, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 6, backgroundColor: UI.surface, borderRadius: RADIUS.md, borderWidth: 2, borderColor: UI.line, paddingHorizontal: SPACE.sm, paddingVertical: SPACE.sm },
  pieceText: { fontSize: 26, fontFamily: FONT.hanzi },
  lineBoard: { gap: SPACE.sm, backgroundColor: UI.surface, borderRadius: RADIUS.lg, borderWidth: 2, borderColor: UI.line, padding: SPACE.md },
  lineOption: { flexDirection: 'row', alignItems: 'flex-end', gap: SPACE.sm },
  letter: { fontWeight: '900', fontSize: 15, color: UI.ink },
  letterSmall: { fontWeight: '900', fontSize: 13, color: UI.muted, marginBottom: SPACE.xs },
  question: { gap: SPACE.md, backgroundColor: UI.surface, borderRadius: RADIUS.xl, borderWidth: 2, borderColor: UI.line, padding: SPACE.lg },
  exampleBox: { backgroundColor: UI.goldSoft, borderColor: COLORS.gold },
  wrongBox: { borderColor: COLORS.bad, backgroundColor: UI.badSoft },
  qHead: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm },
  qCorner: { marginLeft: 'auto' },
  qBadge: { minWidth: 30, height: 30, borderRadius: 15, backgroundColor: UI.ink, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  qNo: { fontWeight: '900', fontSize: 14, color: '#fff' },
  rightBox: { borderColor: COLORS.jade },
  markBadge: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  markText: { color: '#fff', fontWeight: '900', fontSize: 17, lineHeight: 20 },
  corner: {
    position: 'absolute',
    top: -9,
    right: -9,
    width: 24,
    height: 24,
    borderRadius: RADIUS.md,
    borderWidth: 2,
    backgroundColor: UI.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cornerText: { fontWeight: '900', fontSize: 14, lineHeight: 16 },
  exampleHead: { flex: 1, gap: 6, alignItems: 'flex-start' },
  exampleChip: { backgroundColor: COLORS.gold, borderRadius: RADIUS.sm, paddingHorizontal: 10, paddingVertical: 3 },
  exampleText: { color: '#fff', fontWeight: '900', fontSize: 14 },
  exampleNote: { fontSize: 14, color: UI.muted, lineHeight: 19 },
  readBlock: { gap: 6 },
  turn: { flexDirection: 'row', alignItems: 'flex-end', gap: SPACE.xxs },
  speaker: { fontFamily: FONT.hanzi, fontSize: 15, color: UI.muted, lineHeight: 22 },
  listening: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  listeningText: { color: COLORS.sky, fontWeight: '800' },
  pieceRow: { flexDirection: 'row', gap: SPACE.xs },
  pieceCol: { alignItems: 'center' },
  tian: {
    width: 54,
    height: 54,
    borderWidth: 1.5,
    borderColor: UI.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: UI.surface,
  },
  tianChar: { fontSize: 34, fontFamily: FONT.hanzi },
  split: { flexDirection: 'row', width: '100%', height: '100%', alignItems: 'center' },
  given: { flex: 1, textAlign: 'center', fontSize: 30, fontFamily: FONT.hanzi },
  missing: { flex: 1, height: '80%', marginRight: 3, borderWidth: 1.5, borderStyle: 'dashed', borderColor: UI.muted, borderRadius: RADIUS.xs },
  letters: { flexDirection: 'row', gap: 6 },
  letterChoice: { fontWeight: '900', fontSize: 17, color: UI.ink },
  picks: { flexDirection: 'row', gap: SPACE.sm },
  textPicks: { gap: SPACE.sm },
  textPick: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  choice: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.md,
    borderWidth: 2,
    borderColor: UI.stroke,
    backgroundColor: UI.bg,
  },
  choiceWide: { paddingHorizontal: SPACE.sm, paddingVertical: 6, alignItems: 'flex-start' },
  choiceFill: { flex: 1, paddingVertical: 6 },
  input: {
    borderWidth: 2,
    borderColor: UI.stroke,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACE.md,
    paddingVertical: SPACE.sm,
    fontSize: 24,
    fontFamily: FONT.hanzi,
    width: 160,
    backgroundColor: UI.surface,
    color: UI.ink,
  },
  key: { color: UI.goodInk, fontWeight: '900' },
  sentenceTask: { flexDirection: 'row', alignItems: 'center', gap: SPACE.lg },
  givenWord: { fontSize: 26, fontFamily: FONT.hanzi, fontWeight: '900' },
  essayAsk: { fontSize: 17, fontFamily: FONT.hanzi, color: UI.ink },
  essayInput: { width: '100%', fontSize: 17, minHeight: 180, textAlignVertical: 'top' },
  counter: { fontSize: 13, color: UI.muted, fontWeight: '700' },
  clozeText: { fontSize: 17, lineHeight: 30, fontFamily: FONT.hanzi, color: UI.ink },
  gapNow: { color: COLORS.skyEdge, fontWeight: '800' },
  flex: { flex: 1 },
  paragraph: { alignItems: 'flex-start' },
  orderStrip: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'center' },
  orderSlot: { alignItems: 'center', minWidth: 48, paddingVertical: SPACE.xs, paddingHorizontal: SPACE.sm, borderRadius: RADIUS.md, borderWidth: 2, borderColor: UI.line, backgroundColor: UI.surface },
  orderSlotNow: { borderColor: COLORS.skyEdge },
  orderNo: { fontSize: 13, color: UI.muted, fontWeight: '700' },
  orderLetter: { fontSize: 17, fontWeight: '800', color: UI.ink },
  storyRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACE.sm, justifyContent: 'center' },
  storyCell: { alignItems: 'center', gap: SPACE.xxs, padding: SPACE.xs, borderRadius: RADIUS.md, borderWidth: 2, borderColor: UI.line, backgroundColor: UI.surface },
  sentenceInput: { width: '100%', fontSize: 20, minHeight: 56 },
});
