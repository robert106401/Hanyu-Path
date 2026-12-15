import { noteSpeakerTap, reportSilentSpeech } from './audioHelp';
import { beatSyllables, markAllStopped, markPlaying, markStopped, playbackKey, SYLLABLE_MS } from './playback';

/** Speaking rates; slow is far below normal because some voices compress the range. */
const RATE = { normal: 0.9, slow: 0.4 } as const;

/** Silence between words in slow mode, which slows a sentence down even on voices that ignore the rate. */
const SLOW_GAP_MS = 350;

/** Counts playbacks so a new one silences the pending words of the last. */
let playback = 0;

/**
 * AudioSession is Safari's audio session API (Safari 16.4+), missing from the
 * DOM typings. "playback" makes the page's sound behave like a media player.
 */
type AudioSession = { type: 'auto' | 'playback' | 'transient' | 'transient-solo' | 'ambient' | 'play-and-record' };

// iOS mutes speech and Web Audio while the ring/silent switch is on, but plays
// media through it. A learner tapping a speaker button wants to hear it, so the
// page asks for the media session, as recorded-audio sites like dictionaries get.
const session = (navigator as Navigator & { audioSession?: AudioSession }).audioSession;
if (session) session.type = 'playback';

/**
 * live holds the utterances being spoken. Safari and Chrome can garbage-collect
 * an utterance nobody references, and its end event never fires, which stalls
 * slow playback and exam recordings.
 */
const live = new Set<SpeechSynthesisUtterance>();

/** voices caches the voice list; Safari fills it late and only says so through voiceschanged. */
let voices: SpeechSynthesisVoice[] = window.speechSynthesis?.getVoices() ?? [];
window.speechSynthesis?.addEventListener?.('voiceschanged', () => {
  voices = window.speechSynthesis.getVoices();
});

/**
 * mandarinVoice picks the voice to read with. Voices that run on the device
 * are preferred because several network voices ignore the speaking rate.
 */
function mandarinVoice(): SpeechSynthesisVoice | null {
  if (voices.length === 0) voices = window.speechSynthesis.getVoices();
  const zh = voices.filter((v) => v.lang.replace('_', '-').startsWith('zh'));
  const mainland = zh.filter((v) => /zh-(CN|Hans)/i.test(v.lang.replace('_', '-')));
  const pool = mainland.length > 0 ? mainland : zh;
  return pool.find((v) => v.localService) ?? pool[0] ?? null;
}

/**
 * readySynth returns the synthesizer cleared for a new playback. It cancels
 * only when something is queued, because Safari can silently drop an utterance
 * spoken right after cancel(), and resumes a synthesizer iOS left paused after
 * the page was in the background, which otherwise stays mute until reload.
 */
function readySynth(): SpeechSynthesis | null {
  const synth = window.speechSynthesis;
  if (!synth) return null;
  if (synth.speaking || synth.pending) synth.cancel();
  if (synth.paused) synth.resume();
  return synth;
}

/**
 * utteranceFor builds an utterance in Mandarin. The voice is set only when one
 * was found, so Safari falls back to its own zh-CN voice instead of a null one,
 * and the utterance stays referenced until it ends.
 */
function utteranceFor(text: string, rate: number, pitch = 1): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = mandarinVoice();
  utterance.lang = voice?.lang ?? 'zh-CN';
  if (voice) utterance.voice = voice;
  utterance.rate = rate;
  utterance.pitch = pitch;
  live.add(utterance);
  const release = () => live.delete(utterance);
  utterance.addEventListener('end', release);
  utterance.addEventListener('error', release);
  return utterance;
}

/** START_TIMEOUT_MS is how long a voice may take to start before the tap counts as silent. */
const START_TIMEOUT_MS = 2500;

/**
 * watchStart reports a silent tap when the device has voices but none for
 * Mandarin, or when the utterance never starts while it is still the current
 * playback. iOS still "starts" speech that the silent switch mutes, so this
 * catches a missing or broken voice, not the switch.
 */
function watchStart(utterance: SpeechSynthesisUtterance, id: number): void {
  if (voices.length > 0 && !voices.some((v) => v.lang.replace('_', '-').startsWith('zh'))) {
    reportSilentSpeech();
    return;
  }
  let started = false;
  utterance.addEventListener('start', () => (started = true));
  setTimeout(() => {
    if (!started && id === playback) reportSilentSpeech();
  }, START_TIMEOUT_MS);
}

/** wordsOf splits a sentence into words so slow playback can pause between them. */
function wordsOf(text: string): string[] {
  if (!('Segmenter' in Intl)) return [text];
  const segments = Array.from(new Intl.Segmenter('zh', { granularity: 'word' }).segment(text));
  const words = segments.filter((s) => s.isWordLike).map((s) => s.segment);
  return words.length > 0 ? words : [text];
}

/**
 * speakChinese reads text aloud with the browser's Mandarin voice. Slow mode
 * lowers the rate and reads word by word with pauses, so beginners can hear
 * each tone. Recorded audio replaces TTS later.
 */
export function speakChinese(text: string, slow = false): void {
  const synth = readySynth();
  if (!synth) return;
  const id = ++playback;
  const queue = slow ? wordsOf(text) : [text];
  const key = playbackKey(text, slow);
  noteSpeakerTap(text);
  markPlaying(key);
  // Some voices never send end, so the button stops showing "playing" after a generous guess.
  const guard = setTimeout(() => finish(), Math.max(3000, text.length * (slow ? 1200 : 450) + 2000));
  const finish = () => {
    clearTimeout(guard);
    if (id === playback) markStopped(key);
  };

  const speakFrom = (index: number) => {
    if (id !== playback) return;
    if (index >= queue.length) return finish();
    const utterance = utteranceFor(queue[index], slow ? RATE.slow : RATE.normal);
    if (index === 0) watchStart(utterance, id);
    utterance.addEventListener('start', () => beatSyllables(key, queue[index], slow ? SYLLABLE_MS.slow : SYLLABLE_MS.normal));
    utterance.onend = () => setTimeout(() => speakFrom(index + 1), slow ? SLOW_GAP_MS : 0);
    utterance.onerror = finish;
    synth.speak(utterance);
  };
  speakFrom(0);
}

/** Read is how one exam line is voiced: speaking rate and voice pitch (1 is normal). */
export type Read = { rate: number; pitch: number };

/**
 * readChinese reads one line and resolves when it has been spoken, so a mock
 * exam can time the recording line by line. Without a voice it waits roughly
 * as long as the line would take, so the exam still runs on schedule.
 */
export function readChinese(text: string, read: Read): Promise<void> {
  const fallbackMs = Math.max(1200, text.length * 320);
  const synth = readySynth();
  if (!synth) return new Promise((done) => setTimeout(done, fallbackMs));
  ++playback;
  markAllStopped();
  return new Promise((done) => {
    const utterance = utteranceFor(text, read.rate, read.pitch);
    // Some browsers drop the end event; the guard makes sure the recording never stalls.
    const guard = setTimeout(done, fallbackMs * 3);
    const finish = () => {
      clearTimeout(guard);
      done();
    };
    utterance.onend = finish;
    utterance.onerror = finish;
    synth.speak(utterance);
  });
}

/** stopChinese silences whatever is being read. */
export function stopChinese(): void {
  ++playback;
  markAllStopped();
  window.speechSynthesis?.cancel();
}
