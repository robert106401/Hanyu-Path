import { useState } from 'react';
import { Linking, Modal, Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../../components/Text';
import { Button, ButtonTone } from '../../components/ui';
import type { Line } from '../../content/lines';
import type { Gloss, Locale } from '../../content/types';
import { UperLink, uperUrl } from '../../partners/uper';
import { UI } from '../../theme';

const COPY = {
  partner: { en: 'Official partner', id: 'Mitra resmi' },
  name: { en: 'UPER Education', id: 'UPER Education' },
  tagline: { en: 'The Premier Educational Bridge from Indonesia to China', id: 'The Premier Educational Bridge from Indonesia to China' },
  pitchStart: {
    en: "Planning to study in China? Mandarin Lines's official partner helps you choose a university, find scholarships, prepare for HSK and CSCA, and apply.",
    id: 'Berencana kuliah di Tiongkok? Mitra resmi Mandarin Lines membantu memilih universitas, mencari beasiswa, bersiap untuk HSK dan CSCA, serta mendaftar.',
  },
  pitchReady: {
    en: "You've practised the whole application in Chinese. Ready to do it for real? Mandarin Lines's official partner can guide you.",
    id: 'Kamu sudah berlatih seluruh proses pendaftaran dalam bahasa Mandarin. Siap melakukannya sungguhan? Mitra resmi Mandarin Lines siap membimbingmu.',
  },
  open: { en: 'Advice & live classes', id: 'Konsultasi & kelas live' },
  adviceTitle: { en: 'Study-in-China advice', id: 'Konsultasi kuliah di Tiongkok' },
  adviceBody: {
    en: 'Talk to an advisor about universities, scholarships, HSK, CSCA and your application.',
    id: 'Bicarakan universitas, beasiswa, HSK, CSCA, dan pendaftaranmu dengan konsultan.',
  },
  adviceCta: { en: 'Chat on WhatsApp', id: 'Chat lewat WhatsApp' },
  classesTitle: { en: 'Live online classes', id: 'Kelas online live' },
  classesBody: {
    en: 'HSK 1–4 classes on weekday evenings and weekends (WIB): standard groups, small groups or one-to-one, many taught by teachers from China.',
    id: 'Kelas HSK 1–4 pada malam hari kerja dan akhir pekan (WIB): kelompok standar, kelompok kecil, atau privat, banyak yang diajar guru dari Tiongkok.',
  },
  classesCta: { en: 'See classes and enrol', id: 'Lihat kelas dan daftar' },
  courseAdvice: { en: 'Not sure which class? Get course advice', id: 'Bingung pilih kelas? Minta saran' },
  leaving: {
    en: "These open UPER Education's website or WhatsApp. Classes, prices and seats are set by UPER.",
    id: 'Tautan ini membuka situs atau WhatsApp UPER Education. Kelas, harga, dan kursi ditentukan oleh UPER.',
  },
  close: { en: 'Close', id: 'Tutup' },
} as const satisfies Record<string, Gloss>;

const go = (link: UperLink, locale: Locale) => void Linking.openURL(uperUrl(link, locale));

/**
 * PartnerCard introduces UPER Education, Mandarin Lines's official partner, at the foot of the study
 * line's campus. Its pitch follows the learner: an invitation at first, a nudge to apply for real
 * once the application station is done. Tapping it opens a sheet with the two ways in, an advisor
 * on WhatsApp and UPER's live-class enrolment page; both leave the app.
 */
export function PartnerCard(props: { line: Line; completed: readonly string[]; locale: Locale }) {
  const { line, locale } = props;
  const [open, setOpen] = useState(false);
  const applied = line.sections[0].stops.every((st) => !st.unit || props.completed.includes(st.unit.id));
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${COPY.name[locale]} · ${COPY.open[locale]}`}
        onPress={() => setOpen(true)}
        style={({ pressed }) => [styles.card, { borderColor: line.color }, pressed && styles.pressed]}
      >
        <View style={styles.head}>
          <View style={[styles.badge, { backgroundColor: line.soft }]}>
            <Text style={[styles.badgeText, { color: line.edge }]}>{COPY.partner[locale]}</Text>
          </View>
          <Text style={styles.name}>{COPY.name[locale]}</Text>
        </View>
        <Text style={styles.pitch}>{(applied ? COPY.pitchReady : COPY.pitchStart)[locale]}</Text>
        <Text style={[styles.more, { color: line.edge }]}>{COPY.open[locale]} →</Text>
      </Pressable>
      <Modal transparent animationType="slide" visible={open} onRequestClose={() => setOpen(false)}>
        <View style={styles.overlay}>
          <Pressable accessibilityRole="button" accessibilityLabel={COPY.close[locale]} style={styles.dim} onPress={() => setOpen(false)} />
          <View style={styles.sheet}>
            <View style={styles.grab} />
            <View style={[styles.badge, { backgroundColor: line.soft }]}>
              <Text style={[styles.badgeText, { color: line.edge }]}>{COPY.partner[locale]}</Text>
            </View>
            <Text style={styles.title} accessibilityRole="header">
              {COPY.name[locale]}
            </Text>
            <Text style={styles.tagline}>{COPY.tagline[locale]}</Text>
            <Offer title={COPY.adviceTitle[locale]} body={COPY.adviceBody[locale]} cta={COPY.adviceCta[locale]} onPress={() => go(UperLink.Advisor, locale)} />
            <Offer
              title={COPY.classesTitle[locale]}
              body={COPY.classesBody[locale]}
              cta={COPY.classesCta[locale]}
              tone={ButtonTone.Quiet}
              onPress={() => go(UperLink.Classes, locale)}
            />
            <Pressable accessibilityRole="link" onPress={() => go(UperLink.CourseAdvice, locale)} style={styles.linkRow}>
              <Text style={[styles.link, { color: line.edge }]}>{COPY.courseAdvice[locale]} →</Text>
            </Pressable>
            <Text style={styles.note}>{COPY.leaving[locale]}</Text>
          </View>
        </View>
      </Modal>
    </>
  );
}

/** Offer is one way in on the partner sheet: what it is, and the button that opens it. */
function Offer(props: { title: string; body: string; cta: string; tone?: ButtonTone; onPress: () => void }) {
  return (
    <View style={styles.offer}>
      <Text style={styles.offerTitle}>{props.title}</Text>
      <Text style={styles.offerBody}>{props.body}</Text>
      <Button label={props.cta} tone={props.tone} onPress={props.onPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginTop: 18, borderRadius: 16, borderWidth: 1.5, backgroundColor: UI.surface, padding: 14, gap: 8 },
  pressed: { opacity: 0.85 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  badge: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  name: { fontSize: 16, fontWeight: '800', color: UI.ink },
  pitch: { fontSize: 14, lineHeight: 20, color: UI.muted },
  more: { fontSize: 14, fontWeight: '700' },
  overlay: { flex: 1, justifyContent: 'flex-end' },
  dim: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(34,33,42,0.42)' },
  sheet: {
    backgroundColor: UI.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
    gap: 8,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
  grab: { width: 40, height: 5, borderRadius: 3, backgroundColor: UI.lineEdge, alignSelf: 'center', marginBottom: 6 },
  title: { fontSize: 23, fontWeight: '800', color: UI.ink },
  tagline: { fontSize: 13, color: UI.muted, fontStyle: 'italic' },
  offer: { borderRadius: 14, borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface, padding: 14, gap: 8, marginTop: 4 },
  offerTitle: { fontSize: 16, fontWeight: '800', color: UI.ink },
  offerBody: { fontSize: 14, lineHeight: 20, color: UI.muted },
  linkRow: { paddingVertical: 6, alignSelf: 'center' },
  link: { fontSize: 14, fontWeight: '700' },
  note: { fontSize: 12, lineHeight: 17, color: UI.muted, textAlign: 'center' },
});
