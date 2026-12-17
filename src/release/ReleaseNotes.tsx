import { StyleSheet, View } from 'react-native';
import { APP_VERSION, buildLine, shortDate } from '../appVersion';
import { Text } from '../components/Text';
import { ScreenHeader, useCardShape } from '../components/ui';
import type { Gloss, Locale } from '../content/types';
import { UI, RADIUS, SPACE } from '../theme';
import { NoteKind, RELEASES, type ReleaseNote } from './notes';

/** RELEASE_COPY is the wording of the Software version page and its row on Me. */
export const RELEASE_COPY = {
  title: { en: 'Software version', id: 'Versi aplikasi' },
  rowDetail: { en: 'Version {v} · What’s new', id: 'Versi {v} · Yang baru' },
  history: { en: 'What’s new', id: 'Yang baru' },
  major: { en: 'Major update', id: 'Pembaruan besar' },
} satisfies Record<string, Gloss>;

/** KIND_LABEL names each kind of change on its label. */
const KIND_LABEL: Record<NoteKind, Gloss> = {
  [NoteKind.New]: { en: 'New', id: 'Baru' },
  [NoteKind.Content]: { en: 'More to learn', id: 'Materi baru' },
  [NoteKind.Smarter]: { en: 'Smarter', id: 'Lebih pintar' },
  [NoteKind.Improved]: { en: 'Better', id: 'Lebih baik' },
  [NoteKind.Fixed]: { en: 'Fixed', id: 'Diperbaiki' },
};

/** KIND_TINT is each kind's pale label colour, so the sort of change reads at a glance; only the label is tinted, never the card. */
const KIND_TINT: Record<NoteKind, string> = {
  [NoteKind.New]: UI.primarySoft,
  [NoteKind.Content]: UI.skySoft,
  [NoteKind.Smarter]: UI.plumSoft,
  [NoteKind.Improved]: UI.locked,
  [NoteKind.Fixed]: UI.badSoft,
};

/** KindLabel is the coloured label saying what sort of change a note is. */
function KindLabel(props: { kind: NoteKind; locale: Locale }) {
  return (
    <View style={[styles.label, { backgroundColor: KIND_TINT[props.kind] }]}>
      <Text style={styles.labelText}>{KIND_LABEL[props.kind][props.locale]}</Text>
    </View>
  );
}

/** NoteRow is one of a release's smaller changes, below its highlights and without a card: its label, then the change under it. */
function NoteRow(props: { note: ReleaseNote; locale: Locale }) {
  return (
    <View style={styles.note}>
      <KindLabel kind={props.note.kind} locale={props.locale} />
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
          {r.major && (
            <View style={styles.major}>
              <View style={[styles.label, styles.majorLabel]}>
                <Text style={[styles.labelText, styles.majorLabelText]}>{RELEASE_COPY.major[locale]}</Text>
              </View>
              <Text style={styles.majorText}>{r.major[locale]}</Text>
            </View>
          )}
          {r.highlights.map((h) => (
            <View key={h.text.en} style={[styles.highlight, cardShape]}>
              <KindLabel kind={h.kind} locale={locale} />
              <Text style={styles.highlightTitle}>{h.text[locale]}</Text>
              <Text style={styles.why}>{h.why[locale]}</Text>
            </View>
          ))}
          {r.notes.map((n) => (
            <NoteRow key={n.text.en} note={n} locale={locale} />
          ))}
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1.5, borderColor: UI.line, borderRadius: RADIUS.lg, backgroundColor: UI.surface, padding: SPACE.lg, gap: SPACE.xxs, alignItems: 'center' },
  brand: { fontSize: 13, fontWeight: '700', color: UI.muted },
  version: { fontSize: 32, fontWeight: '800', color: UI.ink },
  build: { fontSize: 13, color: UI.muted },
  muted: { fontSize: 13, color: UI.muted },
  section: { fontSize: 17, fontWeight: '800', color: UI.ink, marginTop: 6 },
  release: { gap: 10 },
  divided: { borderTopWidth: 1, borderTopColor: UI.line, paddingTop: SPACE.lg, marginTop: SPACE.xs },
  head: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  number: { fontSize: 17, fontWeight: '800', color: UI.ink },
  highlight: { borderWidth: 1, borderColor: UI.line, borderRadius: RADIUS.lg, backgroundColor: UI.surface, padding: 14, gap: 6, alignItems: 'flex-start' },
  highlightTitle: { fontSize: 15, fontWeight: '700', color: UI.ink },
  why: { fontSize: 14, lineHeight: 20, color: UI.muted },
  major: { gap: 6, alignItems: 'flex-start' },
  majorLabel: { backgroundColor: UI.ink },
  majorLabelText: { color: UI.surface },
  majorText: { fontSize: 17, lineHeight: 25, fontWeight: '800', color: UI.ink },
  label: { borderRadius: RADIUS.pill, paddingHorizontal: SPACE.sm, paddingVertical: SPACE.xxs },
  labelText: { fontSize: 11, fontWeight: '600', color: UI.ink },
  note: { gap: SPACE.xs, alignItems: 'flex-start', paddingHorizontal: SPACE.xs, marginTop: SPACE.xs },
  noteText: { fontSize: 14, lineHeight: 20, color: UI.ink },
});
