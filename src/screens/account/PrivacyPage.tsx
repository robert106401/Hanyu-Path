import { StyleSheet, View } from 'react-native';
import { usageData, useUsageDataEnabled } from '../../analytics/usageData';
import { Text } from '../../components/Text';
import { ScreenHeader, useCardShape } from '../../components/ui';
import type { Gloss, Locale } from '../../content/types';
import { UI, RADIUS, SPACE } from '../../theme';
import { Toggle } from '../../components/Toggle';

/** PRIVACY_COPY is the wording of the Privacy page and its row on Me. */
export const PRIVACY_COPY = {
  title: { en: 'Privacy', id: 'Privasi' },
  rowOn: { en: 'Helping improve Mandarin Lines', id: 'Ikut membantu Mandarin Lines' },
  rowOff: { en: 'Off', id: 'Nonaktif' },
  toggle: { en: 'Help us improve Mandarin Lines', id: 'Bantu kami menyempurnakan Mandarin Lines' },
  toggleBody: {
    en: 'Lets us see which lessons are too hard, where learners get stuck, and what to build next, so the app gets better for you. It’s anonymous; turn it off any time and what this device sent is deleted.',
    id: 'Kami jadi tahu pelajaran mana yang terlalu sulit, di mana pelajar kesulitan, dan apa yang perlu dibuat berikutnya, agar aplikasi makin bagus untukmu. Anonim; bisa dimatikan kapan saja dan data dari perangkat ini ikut dihapus.',
  },
  collectHead: { en: 'What we look at', id: 'Yang kami lihat' },
  collect: {
    en: 'What you do in the app, such as lessons started and finished, questions missed, screens opened and mock exam scores; your interface language, country and device type; a random code for this device.',
    id: 'Apa yang kamu lakukan di aplikasi, seperti pelajaran yang dimulai dan selesai, soal yang salah, layar yang dibuka, dan skor ujian latihan; bahasa antarmuka, negara, dan jenis perangkat; kode acak untuk perangkat ini.',
  },
  neverHead: { en: 'What we never collect', id: 'Yang tidak pernah kami kumpulkan' },
  never: {
    en: 'Your name, email, account, exact location or IP address. We do not sell it or use it for ads.',
    id: 'Nama, email, akun, lokasi persis, atau alamat IP-mu. Kami tidak menjualnya atau memakainya untuk iklan.',
  },
  accountHead: { en: 'Your account', id: 'Akunmu' },
  account: {
    en: 'If you sign in, your progress is saved to your account so it follows you to other devices. You can delete the account and its progress in account settings.',
    id: 'Jika kamu masuk, kemajuanmu disimpan di akunmu agar ikut ke perangkat lain. Kamu bisa menghapus akun beserta kemajuannya di pengaturan akun.',
  },
} satisfies Record<string, Gloss>;

/** privacyRowDetail is the Me row's second line: whether the learner is helping improve the app with anonymous usage data. */
export const privacyRowDetail = (on: boolean, locale: Locale): string => (on ? PRIVACY_COPY.rowOn : PRIVACY_COPY.rowOff)[locale];

/**
 * PrivacyPage is Me › Privacy: the switch for anonymous usage data, then in plain words what it
 * holds and what it never holds, as Indonesia's PDP law and similar laws elsewhere ask apps to say.
 */
export function PrivacyPage(props: { locale: Locale }) {
  const { locale } = props;
  const on = useUsageDataEnabled();
  return (
    <>
      <ScreenHeader title={PRIVACY_COPY.title[locale]} />
      <View style={[styles.card, useCardShape()]}>
        <View style={styles.flex}>
          <Text style={styles.rowTitle}>{PRIVACY_COPY.toggle[locale]}</Text>
          <Text style={styles.body}>{PRIVACY_COPY.toggleBody[locale]}</Text>
        </View>
        <Toggle value={on} onChange={usageData.setEnabled} label={PRIVACY_COPY.toggle[locale]} />
      </View>
      {(['collect', 'never', 'account'] as const).map((part) => (
        <View key={part} style={styles.part}>
          <Text style={styles.head} accessibilityRole="header">
            {PRIVACY_COPY[`${part}Head`][locale]}
          </Text>
          <Text style={styles.body}>{PRIVACY_COPY[part][locale]}</Text>
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.md,
    borderWidth: 1.5,
    borderColor: UI.line,
    borderRadius: RADIUS.lg,
    backgroundColor: UI.surface,
    padding: SPACE.lg,
  },
  flex: { flex: 1, gap: SPACE.xs },
  rowTitle: { fontSize: 15, fontWeight: '700', color: UI.ink },
  part: { gap: SPACE.xs, paddingHorizontal: SPACE.xs },
  head: { fontSize: 15, fontWeight: '700', color: UI.ink },
  body: { fontSize: 14, lineHeight: 20, color: UI.muted },
});
