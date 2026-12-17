import { setAudioModeAsync } from 'expo-audio';
import * as Speech from 'expo-speech';
import { noteSpeakerTap } from './audioHelp';
import { beatSyllables, markAllStopped, markPlaying, markStopped, playbackKey, SYLLABLE_MS } from './playback';

// Read aloud even with the iPhone's silent switch on, as a language app's audio is the lesson itself.
void setAudioModeAsync({ playsInSilentMode: true }).catch(() => undefined);

/** Counts playbacks so a replaced one cannot clear the newer one's playing state. */
let playback = 0;

/**
 * speakChinese reads text aloud with the device's Mandarin voice; slow mode
 * helps beginners hear each tone. Recorded audio replaces TTS later.
 */
export function speakChinese(text: string, slow = false): void {
  Speech.stop();
  const key = playbackKey(text, slow);
  noteSpeakerTap(text);
  markPlaying(key);
  const id = ++playback;
  // A replaced playback reports onStopped late; only the latest may clear the button.
  const done = () => {
    if (id === playback) markStopped(key);
  };
  Speech.speak(text, {
    language: 'zh-CN',
    rate: slow ? 0.5 : 0.85,
    onStart: () => beatSyllables(key, text, slow ? SYLLABLE_MS.slow : SYLLABLE_MS.normal),
    onDone: done,
    onStopped: done,
    onError: done,
  });
}

/** Read is how one exam line is voiced: speaking rate and voice pitch (1 is normal). */
export type Read = { rate: number; pitch: number };

/** readChinese reads one line and resolves when it has been spoken, so a mock exam can time the recording. */
export function readChinese(text: string, read: Read): Promise<void> {
  Speech.stop();
  ++playback;
  markAllStopped();
  return new Promise((done) =>
    Speech.speak(text, { language: 'zh-CN', rate: read.rate, pitch: read.pitch, onDone: done, onStopped: done, onError: () => done() }),
  );
}

/** stopChinese silences whatever is being read. */
export function stopChinese(): void {
  ++playback;
  markAllStopped();
  Speech.stop();
}
