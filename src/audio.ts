import * as Speech from 'expo-speech';

/**
 * speakChinese reads text aloud with the device's Mandarin voice; slow mode
 * helps beginners hear each tone. Recorded audio replaces TTS later.
 */
export function speakChinese(text: string, slow = false): void {
  Speech.stop();
  Speech.speak(text, { language: 'zh-CN', rate: slow ? 0.5 : 0.85 });
}
