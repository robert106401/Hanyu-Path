import { readChinese, stopChinese } from '../audio';
import { heardOf, itemOf, partQuestions, partSize, textOf, turnsOf, Voice, type Question } from './paper';
import type { ListeningPlan } from './spec';
import { LEVEL_NAMES } from './strings';
import { PartKind, type ExamPaper, type Heard } from './types';

/** Spoken is one line of the recording in one voice. */
type Spoken = { text: string; voice: Voice };

/**
 * Cue is one step of the listening recording: what is announced once, what is
 * played `plays` times, which question is on screen meanwhile, and the
 * silence left after it.
 */
export type Cue = {
  focus: Question | null;
  announce: readonly Spoken[];
  play: readonly Spoken[];
  /** Read once after the plays: a passage question. */
  after: readonly Spoken[];
  pauseMs: number;
};

/** PITCH separates the two dialogue voices; there is one TTS voice, so pitch carries the difference. */
const PITCH: Record<Voice, number> = { man: 0.75, woman: 1.15 };

const NUMERALS = ['一', '二', '三', '四'] as const;

const narrate = (text: string): Spoken => ({ text, voice: Voice.Woman });

/** spokenOf voices a prompt: each dialogue turn in its speaker's voice, then 问：… */
function spokenOf(heard: Heard): Spoken[] {
  const turns = turnsOf(heard.talk).map((t) => ({ text: textOf(t.line), voice: t.voice }));
  return heard.question ? [...turns, narrate(`问：${textOf(heard.question)}`)] : turns;
}

/**
 * recordingOf scripts a listening section the way HSK recordings run: a
 * greeting, then for each part its instruction and example, then every
 * question announced by number and played `plan.plays` times, and a closing.
 */
export function recordingOf(paper: ExamPaper, section: number, plan: ListeningPlan): Cue[] {
  const parts = paper.sections[section].parts;
  const total = parts.reduce((n, p) => n + partSize(p), 0);
  const level = LEVEL_NAMES[paper.level];
  const cues: Cue[] = [
    {
      focus: null,
      announce: [narrate(`大家好！欢迎参加HSK（${level}）考试。HSK（${level}）听力考试分${NUMERALS[parts.length - 1]}部分，共${total}题。请大家注意，听力考试现在开始。`)],
      play: [],
      after: [],
      pauseMs: 1000,
    },
  ];
  const times = plan.plays === 1 ? '一次' : '两次';
  let first = 1;
  parts.forEach((part, p) => {
    const size = partSize(part);
    const last = first + size - 1;
    partQuestions(part, section, p, first).forEach((q, i) => {
      const heard = heardOf(part, q);
      if (!heard) return;
      const intro = i === 0 ? [narrate(`第${NUMERALS[p]}部分，一共${size}个题，每题听${times}。`)] : [];
      const example = q.no === 0 && (q.sub ?? 0) === 0 ? [narrate('例如：')] : [];
      const start = q.no === first ? [narrate(`现在开始第${first}到${last}题：`)] : [];
      const number = q.no > 0 ? `${q.no}．` : '';
      if (part.kind !== PartKind.ListenPassage) {
        const announce = [...intro, ...example, ...start, ...(number ? [narrate(number)] : [])];
        cues.push({ focus: q, announce, play: spokenOf(heard), after: [], pauseMs: q.no === 0 ? 2000 : plan.answerGapMs });
        return;
      }
      const passage = itemOf(part, q);
      const ask = narrate(`${number}${textOf(passage.asks[q.sub ?? 0].ask)}`);
      const pauseMs = q.no === 0 ? 2000 : plan.answerGapMs;
      if ((q.sub ?? 0) > 0) {
        cues.push({ focus: q, announce: [ask], play: [], after: [], pauseMs });
        return;
      }
      const span = passage.asks.length > 1 && q.no > 0 ? [narrate(`第${q.no}到${q.no + passage.asks.length - 1}题是根据下面一段话：`)] : [];
      cues.push({ focus: q, announce: [...intro, ...example, ...start, ...span], play: spokenOf(heard), after: [ask], pauseMs });
    });
    first += size;
  });
  cues.push({ focus: null, announce: [narrate('听力考试现在结束。')], play: [], after: [], pauseMs: 0 });
  return cues;
}

/**
 * Recording is a running playback. stop ends it; skip cuts the current cue short (its
 * remaining plays and answer gap), a practice convenience the real test does not offer.
 */
export type Recording = { stop: () => void; skip: () => void };

/**
 * CuePhase is what a cue is doing once its announcement is read: a play of the item
 * (1 of 2, 2 of 2), or the silence left to answer, so the screen can tell the learner
 * how long they have before the recording moves on.
 */
export type CuePhase = { kind: 'play'; n: number; of: number } | { kind: 'gap'; ms: number };

/**
 * playRecording runs the cues in order, calling onCue as each starts and
 * onEnd once the last one finishes. Stopping silences it at the next line.
 */
export function playRecording(
  cues: readonly Cue[],
  plan: ListeningPlan,
  onCue: (index: number) => void,
  onEnd: () => void,
  onPhase: (phase: CuePhase) => void = () => undefined,
): Recording {
  let stopped = false;
  let current = -1;
  let skipped = -1;
  let wake: (() => void) | null = null;
  const live = (index: number) => !stopped && skipped !== index;
  const wait = (ms: number) =>
    new Promise<void>((done) => {
      const timer = setTimeout(() => {
        wake = null;
        done();
      }, ms);
      wake = () => {
        clearTimeout(timer);
        wake = null;
        done();
      };
    });
  const say = async (lines: readonly Spoken[], index: number) => {
    for (const line of lines) {
      if (!live(index)) return;
      await readChinese(line.text, { rate: plan.rate, pitch: PITCH[line.voice] });
    }
  };
  const run = async () => {
    for (const [index, cue] of cues.entries()) {
      if (stopped) return;
      current = index;
      onCue(index);
      await say(cue.announce, index);
      const plays = cue.play.length > 0 ? plan.plays : 0;
      for (let n = 0; n < plays && live(index); n++) {
        if (n > 0) await wait(plan.repeatGapMs);
        onPhase({ kind: 'play', n: n + 1, of: plays });
        await say(cue.play, index);
      }
      await say(cue.after, index);
      if (stopped) return;
      if (!live(index)) continue;
      onPhase({ kind: 'gap', ms: cue.pauseMs });
      await wait(cue.pauseMs);
    }
    if (!stopped) onEnd();
  };
  void run();
  return {
    stop: () => (stopped = true),
    skip: () => {
      skipped = current;
      stopChinese();
      wake?.();
    },
  };
}
