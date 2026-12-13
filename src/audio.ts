import * as Speech from 'expo-speech';

/**
 * speakChinese reads text aloud with the device's Mandarin voice; slow mode
 * helps beginners hear each tone. Recorded audio replaces TTS later.
 */
export function speakChinese(text: string, slow = false): void {
  Speech.stop();
  Speech.speak(text, { language: 'zh-CN', rate: slow ? 0.5 : 0.85 });
}

/** Read is how one exam line is voiced: speaking rate and voice pitch (1 is normal). */
export type Read = { rate: number; pitch: number };

/** readChinese reads one line and resolves when it has been spoken, so a mock exam can time the recording. */
export function readChinese(text: string, read: Read): Promise<void> {
  Speech.stop();
  return new Promise((done) =>
    Speech.speak(text, { language: 'zh-CN', rate: read.rate, pitch: read.pitch, onDone: done, onStopped: done, onError: () => done() }),
  );
}

/** stopChinese silences whatever is being read. */
export function stopChinese(): void {
  Speech.stop();
}
