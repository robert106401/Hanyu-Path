import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { speakChinese } from '../audio';
import { AudioHelp, dismissAudioHelp, useAudioHelp } from '../audioHelp';
import type { Gloss, Locale } from '../content/types';
import { UI } from '../theme';
import { Text } from './Text';
import { Button, ButtonTone } from './ui';

const STRINGS = {
  title: { en: "Can't hear the Chinese audio?", id: 'Suara Mandarin tidak terdengar?' },
  intro: {
    en: 'The app reads Chinese with your phone’s built-in voice. Check these on your phone:',
    id: 'Aplikasi membacakan Mandarin dengan suara bawaan ponselmu. Coba cek ini:',
  },
  volume: {
    en: 'Turn the volume up and switch Silent mode off.',
    id: 'Besarkan volume dan matikan mode Senyap.',
  },
  voice: {
    en: 'Add a Chinese voice. iPhone: Settings › Accessibility › Spoken Content › Voices › Chinese. Android: Settings › Text-to-speech.',
    id: 'Tambahkan suara Mandarin. iPhone: Pengaturan › Aksesibilitas › Konten Lisan › Suara › Mandarin. Android: Setelan › Text-to-speech.',
  },
  browser: {
    en: 'Opened the link inside WhatsApp or Instagram? Open mandarinlines.com in Safari or Chrome instead.',
    id: 'Membuka link dari WhatsApp atau Instagram? Buka mandarinlines.com di Safari atau Chrome.',
  },
  restart: {
    en: 'Still silent? Close the browser fully and open it again.',
    id: 'Masih tidak bersuara? Tutup browser sepenuhnya lalu buka lagi.',
  },
  test: { en: 'Play a test sound', id: 'Putar suara tes' },
  done: { en: 'Got it', id: 'Mengerti' },
} as const satisfies Record<string, Gloss>;

/** STEPS are the checks in the order most likely to bring the sound back. */
const STEPS = ['volume', 'voice', 'browser', 'restart'] as const;

/**
 * AudioHelpSheet slides up the first time a tap on a speaker produces no
 * Mandarin speech, and lists what the learner can fix on their own phone.
 * It decides for itself when to show, so screens only need to mount it once.
 */
export function AudioHelpSheet(props: { locale: Locale }) {
  const help = useAudioHelp();
  if (help !== AudioHelp.Open) return null;
  const say = (key: keyof typeof STRINGS) => STRINGS[key][props.locale];

  return (
    <Modal transparent visible animationType="none" onRequestClose={dismissAudioHelp}>
      <View style={styles.overlay}>
        <Animated.View entering={FadeIn} style={StyleSheet.absoluteFill}>
          <Pressable accessibilityRole="button" accessibilityLabel={say('done')} style={styles.dim} onPress={dismissAudioHelp} />
        </Animated.View>
        <Animated.View entering={SlideInDown.springify().damping(20)} style={styles.sheet}>
          <View style={styles.grab} />
          <Text style={styles.title} accessibilityRole="header">
            {say('title')}
          </Text>
          <Text style={styles.intro}>{say('intro')}</Text>
          {STEPS.map((step, i) => (
            <View key={step} style={styles.step}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{i + 1}</Text>
              </View>
              <Text style={styles.stepText}>{say(step)}</Text>
            </View>
          ))}
          <View style={styles.actions}>
            <Button label={say('test')} tone={ButtonTone.Quiet} onPress={() => speakChinese('你好')} />
            <Button label={say('done')} onPress={dismissAudioHelp} />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },
  dim: { flex: 1, backgroundColor: 'rgba(34,33,42,0.42)' },
  sheet: {
    backgroundColor: UI.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 18,
    gap: 10,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
  },
  grab: { width: 40, height: 5, borderRadius: 3, backgroundColor: UI.lineEdge, alignSelf: 'center', marginBottom: 2 },
  title: { fontSize: 18, fontWeight: '800', color: UI.ink },
  intro: { fontSize: 14, lineHeight: 20, color: UI.muted },
  step: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  badge: { width: 22, height: 22, borderRadius: 11, backgroundColor: UI.surface, borderWidth: 1, borderColor: UI.line, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  badgeText: { fontSize: 12, fontWeight: '800', color: UI.ink },
  stepText: { flex: 1, fontSize: 14.5, lineHeight: 21, color: UI.ink },
  actions: { gap: 8, marginTop: 4 },
});
