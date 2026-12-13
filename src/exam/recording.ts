import { readChinese, stopChinese } from '../audio';
import { heardOf, partQuestions, partSize, textOf, turnsOf, Voice, type Question } from './paper';
import type { ListeningPlan } from './spec';
import type { ExamPaper, Heard } from './types';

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
  pauseMs: number;
};

/** PITCH separates the two dialogue voices; there is one TTS voice, so pitch carries the difference. */
const PITCH: Record<Voice, number> = { man: 0.75, woman: 1.15 };

const NUMERALS = ['一', '二', '三', '四'] as const;
const LEVEL_NAMES = { 1: '一级', 2: '二级' } as const;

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
      pauseMs: 1000,
    },
  ];
  let first = 1;
  parts.forEach((part, p) => {
    const size = partSize(part);
    const qs = partQuestions(part, section, p, first);
    qs.forEach((q, i) => {
      const heard = heardOf(part, q);
      if (!heard) return;
      const intro = i === 0 ? [narrate(`第${NUMERALS[p]}部分，一共${size}个题，每题听两次。`), narrate('例如：')] : [];
      const start = q.no === first ? [narrate(`现在开始第${first}到${first + size - 1}题：`)] : [];
      const number = q.no > 0 ? [narrate(`${q.no}．`)] : [];
      cues.push({ focus: q, announce: [...intro, ...start, ...number], play: spokenOf(heard), pauseMs: q.no === 0 ? 2000 : plan.answerGapMs });
    });
    first += size;
  });
  cues.push({ focus: null, announce: [narrate('听力考试现在结束。')], play: [], pauseMs: 0 });
  return cues;
}

/**
 * Recording is a running playback. stop ends it; skip cuts the current cue short (its
 * remaining plays and answer gap), a practice convenience the real test does not offer.
 */
export type Recording = { stop: () => void; skip: () => void };

/**
 * playRecording runs the cues in order, calling onCue as each starts and
 * onEnd once the last one finishes. Stopping silences it at the next line.
 */
export function playRecording(cues: readonly Cue[], plan: ListeningPlan, onCue: (index: number) => void, onEnd: () => void): Recording {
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
      for (let n = 0; n < (cue.play.length > 0 ? plan.plays : 0) && live(index); n++) {
        if (n > 0) await wait(plan.repeatGapMs);
        await say(cue.play, index);
      }
      if (stopped) return;
      if (live(index)) await wait(cue.pauseMs);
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
