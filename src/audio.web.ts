/** Speaking rates; slow is far below normal because some voices compress the range. */
const RATE = { normal: 0.9, slow: 0.4 } as const;

/** Silence between words in slow mode, which slows a sentence down even on voices that ignore the rate. */
const SLOW_GAP_MS = 350;

/** Counts playbacks so a new one silences the pending words of the last. */
let playback = 0;

// Browsers fill the voice list asynchronously; asking early means it is ready by the first tap.
window.speechSynthesis?.getVoices();

/**
 * mandarinVoice picks the voice to read with. Voices that run on the device
 * are preferred because several network voices ignore the speaking rate.
 */
function mandarinVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.replace('_', '-').startsWith('zh'));
  const mainland = voices.filter((v) => /zh-(CN|Hans)/i.test(v.lang.replace('_', '-')));
  const pool = mainland.length > 0 ? mainland : voices;
  return pool.find((v) => v.localService) ?? pool[0] ?? null;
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
  const synth = window.speechSynthesis;
  if (!synth) return;
  synth.cancel();
  const id = ++playback;
  const voice = mandarinVoice();
  const queue = slow ? wordsOf(text) : [text];

  const speakFrom = (index: number) => {
    if (id !== playback || index >= queue.length) return;
    const utterance = new SpeechSynthesisUtterance(queue[index]);
    utterance.lang = voice?.lang ?? 'zh-CN';
    utterance.voice = voice;
    utterance.rate = slow ? RATE.slow : RATE.normal;
    utterance.onend = () => setTimeout(() => speakFrom(index + 1), SLOW_GAP_MS);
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
  const synth = window.speechSynthesis;
  const fallbackMs = Math.max(1200, text.length * 320);
  if (!synth) return new Promise((done) => setTimeout(done, fallbackMs));
  synth.cancel();
  ++playback;
  return new Promise((done) => {
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = mandarinVoice();
    utterance.lang = voice?.lang ?? 'zh-CN';
    utterance.voice = voice;
    utterance.rate = read.rate;
    utterance.pitch = read.pitch;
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
  window.speechSynthesis?.cancel();
}
