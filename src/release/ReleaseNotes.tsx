import { StyleSheet, View } from 'react-native';
import { APP_VERSION, buildLine, shortDate } from '../appVersion';
import { Text } from '../components/Text';
import { ScreenHeader, useCardShape } from '../components/ui';
import type { Gloss, Locale } from '../content/types';
import { UI } from '../theme';
import { RELEASES } from './notes';

/** RELEASE_COPY is the wording of the Software version page and its row on Me. */
export const RELEASE_COPY = {
  title: { en: 'Software version', id: 'Versi aplikasi' },
  rowDetail: { en: 'Version {v} · What’s new', id: 'Versi {v} · Yang baru' },
  history: { en: 'What’s new', id: 'Yang baru' },
} satisfies Record<string, Gloss>;

/** releaseRowDetail is the Me row's second line, such as "Version 1.1.0 · What's new". */
export function releaseRowDetail(locale: Locale): string {
  return RELEASE_COPY.rowDetail[locale].replace('{v}', APP_VERSION);
}

/**
 * ReleaseNotes is the Software version page under Me: which version and build is running, then
 * every release, newest first, with what changed in it. Testers use it to check they have the
 * newest build, and learners see what is new since they last looked.
 */
export function ReleaseNotes(props: { locale: Locale }) {
  const { locale } = props;
  const cardShape = useCardShape();
  const build = buildLine(locale);
  return (
    <>
      <ScreenHeader title={RELEASE_COPY.title[locale]} />
      <View style={[styles.card, cardShape]}>
        <Text style={styles.brand}>Mandarin Lines</Text>
        <Text style={styles.version}>{APP_VERSION}</Text>
        {build !== '' && <Text style={styles.build}>{build}</Text>}
      </View>
      <Text style={styles.section} accessibilityRole="header">
        {RELEASE_COPY.history[locale]}
      </Text>
      {RELEASES.map((r, i) => (
        <View key={r.version} style={[styles.release, i > 0 && styles.divided]}>
          <View style={styles.head}>
            <Text style={styles.number}>{r.version}</Text>
            <Text style={styles.muted}>{shortDate(r.date, locale)}</Text>
          </View>
          {r.notes.map((n) => (
            <View key={n.en} style={styles.note}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.noteText}>{n[locale]}</Text>
            </View>
          ))}
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1.5, borderColor: UI.line, borderRadius: 16, backgroundColor: UI.surface, padding: 16, gap: 2, alignItems: 'center' },
  brand: { fontSize: 13, fontWeight: '700', color: UI.muted },
  version: { fontSize: 32, fontWeight: '800', color: UI.ink },
  build: { fontSize: 12, color: UI.muted },
  muted: { fontSize: 13, color: UI.muted },
  section: { fontSize: 17, fontWeight: '800', color: UI.ink, marginTop: 6 },
  release: { gap: 6 },
  divided: { borderTopWidth: 1, borderTopColor: UI.line, paddingTop: 12 },
  head: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  number: { fontSize: 15, fontWeight: '800', color: UI.ink },
  note: { flexDirection: 'row', gap: 8 },
  bullet: { fontSize: 14, lineHeight: 20, color: UI.muted },
  noteText: { flex: 1, fontSize: 14, lineHeight: 20, color: UI.ink },
});
