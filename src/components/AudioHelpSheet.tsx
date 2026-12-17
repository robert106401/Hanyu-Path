import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOutUp, SlideInUp } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { speakChinese } from '../audio';
import { AudioHelp, dismissAudioHelp, hideVolumeHint, openAudioHelp, useAudioHelp, useVolumeHint } from '../audioHelp';
import type { Gloss, Locale } from '../content/types';
import { COLORS, UI, SPACE } from '../theme';
import { Text } from './Text';
import { Button, ButtonTone } from './ui';
import { EASE_OUT, SHEET_IN } from './motion';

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
  hintTitle: { en: 'Not hearing anything?', id: 'Tidak terdengar apa-apa?' },
  hintBody: {
    en: 'Turn the volume up and switch Silent mode off.',
    id: 'Besarkan volume dan matikan mode Senyap.',
  },
  hintMore: { en: 'Help', id: 'Bantuan' },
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
        <Animated.View entering={SHEET_IN} style={styles.sheet}>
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

/**
 * VolumeHint drops in from the top when the learner taps the same sound again and
 * again, the usual sign of a muted phone, and offers the full help sheet. It sits at
 * the top so it never covers the answer buttons, and hides by itself after a few seconds.
 */
export function VolumeHint(props: { locale: Locale }) {
  const visible = useVolumeHint();
  if (!visible) return null;
  const say = (key: keyof typeof STRINGS) => STRINGS[key][props.locale];
  const more = () => {
    hideVolumeHint();
    openAudioHelp();
  };

  return (
    <View pointerEvents="box-none" style={styles.hintSlot}>
      <Animated.View entering={SlideInUp.duration(200).easing(EASE_OUT)} exiting={FadeOutUp} style={styles.hint} accessibilityRole="alert">
        <Svg width={22} height={22} viewBox="0 0 24 24">
          <Path d="M3 9v6h4l5 4V5L7 9H3z" fill={UI.ink} />
          <Path d="M16 9l5 6M21 9l-5 6" stroke={UI.ink} strokeWidth={2.2} strokeLinecap="round" />
        </Svg>
        <Pressable style={styles.hintText} onPress={hideVolumeHint} accessibilityRole="button">
          <Text style={styles.hintTitle}>{say('hintTitle')}</Text>
          <Text style={styles.hintBody}>{say('hintBody')}</Text>
        </Pressable>
        <Pressable onPress={more} accessibilityRole="button" style={styles.hintMore}>
          <Text style={styles.hintMoreText}>{say('hintMore')}</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  hintSlot: { position: 'absolute', top: 0, left: 0, right: 0, alignItems: 'center', paddingTop: SPACE.md, paddingHorizontal: SPACE.md },
  hint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    width: '100%',
    maxWidth: 480,
    backgroundColor: UI.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: UI.line,
    paddingVertical: 10,
    paddingLeft: 14,
    paddingRight: SPACE.sm,
    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  hintText: { flex: 1 },
  hintTitle: { fontSize: 14, fontWeight: '800', color: UI.ink },
  hintBody: { fontSize: 13, lineHeight: 19, color: UI.muted },
  hintMore: { paddingHorizontal: SPACE.md, paddingVertical: SPACE.sm, borderRadius: 10, backgroundColor: UI.bg },
  hintMoreText: { fontSize: 14, fontWeight: '800', color: COLORS.sky },
  overlay: { flex: 1, justifyContent: 'flex-end' },
  dim: { flex: 1, backgroundColor: 'rgba(34,33,42,0.42)' },
  sheet: {
    backgroundColor: UI.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: SPACE.xl,
    paddingTop: 10,
    paddingBottom: 18,
    gap: 10,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
  },
  grab: { width: 40, height: 5, borderRadius: 3, backgroundColor: UI.lineEdge, alignSelf: 'center', marginBottom: SPACE.xxs },
  title: { fontSize: 17, fontWeight: '800', color: UI.ink },
  intro: { fontSize: 14, lineHeight: 20, color: UI.muted },
  step: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  badge: { width: 22, height: 22, borderRadius: 11, backgroundColor: UI.surface, borderWidth: 1, borderColor: UI.line, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  badgeText: { fontSize: 12, fontWeight: '800', color: UI.ink },
  stepText: { flex: 1, fontSize: 14, lineHeight: 21, color: UI.ink },
  actions: { gap: SPACE.sm, marginTop: SPACE.xs },
});
