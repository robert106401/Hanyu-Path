import { StyleSheet, View } from 'react-native';
import { APP_VERSION, buildLine, shortDate } from '../appVersion';
import { Text } from '../components/Text';
import { ScreenHeader, useCardShape } from '../components/ui';
import type { Gloss, Locale } from '../content/types';
import { UI } from '../theme';
import { NoteKind, RELEASES, type ReleaseNote } from './notes';

/** RELEASE_COPY is the wording of the Software version page and its row on Me. */
export const RELEASE_COPY = {
  title: { en: 'Software version', id: 'Versi aplikasi' },
  rowDetail: { en: 'Version {v} · What’s new', id: 'Versi {v} · Yang baru' },
  history: { en: 'What’s new', id: 'Yang baru' },
  more: { en: 'Also in this version', id: 'Juga di versi ini' },
} satisfies Record<string, Gloss>;

/** KIND_LABEL names each kind of change on its label. */
const KIND_LABEL: Record<NoteKind, Gloss> = {
  [NoteKind.New]: { en: 'New', id: 'Baru' },
  [NoteKind.Content]: { en: 'More to learn', id: 'Materi baru' },
  [NoteKind.Smarter]: { en: 'Smarter', id: 'Lebih pintar' },
  [NoteKind.Improved]: { en: 'Better', id: 'Lebih baik' },
  [NoteKind.Fixed]: { en: 'Fixed', id: 'Diperbaiki' },
};

/** KIND_TINT is each kind's label colour, so the sort of change reads at a glance. */
const KIND_TINT: Record<NoteKind, string> = {
  [NoteKind.New]: UI.primarySoft,
  [NoteKind.Content]: UI.skySoft,
  [NoteKind.Smarter]: UI.plumSoft,
  [NoteKind.Improved]: UI.locked,
  [NoteKind.Fixed]: UI.badSoft,
};

/** KindLabel is the coloured label saying what sort of change a note is. */
function KindLabel(props: { kind: NoteKind; locale: Locale; onTint?: boolean }) {
  return (
    <View style={[styles.label, { backgroundColor: props.onTint ? UI.surface : KIND_TINT[props.kind] }]}>
      <Text style={styles.labelText}>{KIND_LABEL[props.kind][props.locale]}</Text>
    </View>
  );
}

/** NoteRow is one of a release's smaller changes: its label, then the change. */
function NoteRow(props: { note: ReleaseNote; locale: Locale }) {
  return (
    <View style={styles.note}>
      <View style={styles.labelColumn}>
        <KindLabel kind={props.note.kind} locale={props.locale} />
      </View>
      <Text style={styles.noteText}>{props.note.text[props.locale]}</Text>
    </View>
  );
}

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
          {r.highlights.map((h) => (
            <View key={h.text.en} style={[styles.highlight, { backgroundColor: KIND_TINT[h.kind] }]}>
              <KindLabel kind={h.kind} locale={locale} onTint />
              <Text style={styles.highlightTitle}>{h.text[locale]}</Text>
              <Text style={styles.why}>{h.why[locale]}</Text>
            </View>
          ))}
          {r.notes.length > 0 && <Text style={styles.more}>{RELEASE_COPY.more[locale]}</Text>}
          {r.notes.map((n) => (
            <NoteRow key={n.text.en} note={n} locale={locale} />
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
  release: { gap: 10 },
  divided: { borderTopWidth: 1, borderTopColor: UI.line, paddingTop: 16, marginTop: 4 },
  head: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  number: { fontSize: 17, fontWeight: '800', color: UI.ink },
  highlight: { borderRadius: 16, padding: 14, gap: 6, alignItems: 'flex-start' },
  highlightTitle: { fontSize: 16, fontWeight: '800', color: UI.ink },
  why: { fontSize: 14, lineHeight: 20, color: UI.ink },
  more: { fontSize: 13, fontWeight: '700', color: UI.muted, marginTop: 4 },
  label: { borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  labelText: { fontSize: 11.5, fontWeight: '800', color: UI.ink },
  note: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  labelColumn: { width: 104, alignItems: 'flex-start', paddingTop: 1 },
  noteText: { flex: 1, fontSize: 14, lineHeight: 20, color: UI.ink },
});
