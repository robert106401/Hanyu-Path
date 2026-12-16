import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../../components/Text';
import { Button, ButtonTone, Chip, ScreenHeader, useCardShape } from '../../components/ui';
import type { Gloss, Locale } from '../../content/types';
import { COLORS, UI } from '../../theme';
import { Link } from './AuthPanel';

/** MEMBERSHIP_COPY is the wording of the Me page's membership page and its row. */
const MEMBERSHIP_COPY = {
  title: { en: 'Membership', id: 'Keanggotaan' },
  rowDetail: { en: 'User Trial · everything is free', id: 'User Trial · semuanya gratis' },
  trial: { en: 'User Trial', id: 'User Trial' },
  head: { en: 'We are looking for founding testers', id: 'Kami mencari penguji perdana' },
  body: {
    en: 'During the User Trial, all of Mandarin Lines is open and free: every course, every line, mock exams and videos. Learn what you like and tell us what to improve.',
    id: 'Selama User Trial, semua isi Mandarin Lines terbuka dan gratis: semua kursus, semua jalur, simulasi ujian, dan video. Belajarlah sesukamu dan beri tahu kami apa yang perlu diperbaiki.',
  },
  joined: { en: 'You are a founding tester. Everything is unlocked.', id: 'Kamu penguji perdana. Semuanya sudah terbuka.' },
  join: { en: 'Sign in to join', id: 'Masuk untuk bergabung' },
  joinNote: {
    en: 'Signing in keeps your progress safe when paid plans begin.',
    id: 'Dengan masuk, kemajuanmu tetap aman saat paket berbayar dimulai.',
  },
  invite: { en: 'Invite friends to test', id: 'Ajak teman ikut uji coba' },
  plansHead: { en: 'Plans after the trial', id: 'Paket setelah uji coba' },
  plansNote: {
    en: 'Planned prices. We will tell you before anything changes.',
    id: 'Harga rencana. Kami akan memberi tahu sebelum ada perubahan.',
  },
  openNow: { en: 'Open now', id: 'Terbuka sekarang' },
} satisfies Record<string, Gloss>;

/** MEMBERSHIP_TITLE names the membership page, also used for its row on Me. */
export const MEMBERSHIP_TITLE = MEMBERSHIP_COPY.title;

/** MEMBERSHIP_ROW_DETAIL is the line under the membership row on Me. */
export const MEMBERSHIP_ROW_DETAIL = MEMBERSHIP_COPY.rowDetail;

/** Plan is one planned membership level: its name, planned price and what it adds. */
type Plan = { name: Gloss; price: Gloss; points: readonly Gloss[] };

/**
 * PLANS are the three planned levels, as Hui set them on 2026-12-16: the HSK course and the daily
 * life line stay free, the work and study lines (after their first station), every mock exam and
 * every video come with Plus, and AI speaking practice comes with Pro.
 */
const PLANS: readonly Plan[] = [
  {
    name: { en: 'Free', id: 'Gratis' },
    price: { en: 'Rp 0', id: 'Rp 0' },
    points: [
      { en: 'The full HSK 1–6 course', id: 'Kursus HSK 1–6 lengkap' },
      { en: 'The Daily life line', id: 'Jalur Hidup sehari-hari' },
      { en: 'First station of the Work and Study lines', id: 'Stasiun pertama jalur Kerja dan Kuliah' },
    ],
  },
  {
    name: { en: 'Plus', id: 'Plus' },
    price: { en: 'Rp 49.000 a month · Rp 399.000 a year', id: 'Rp 49.000 per bulan · Rp 399.000 per tahun' },
    points: [
      { en: 'All of the Work and Study lines', id: 'Seluruh jalur Kerja dan Kuliah' },
      { en: 'Every mock exam, with a full report', id: 'Semua simulasi ujian, dengan laporan lengkap' },
      { en: 'All videos and unlimited weak-spot drills', id: 'Semua video dan latihan titik lemah tanpa batas' },
    ],
  },
  {
    name: { en: 'Pro', id: 'Pro' },
    price: { en: 'Rp 129.000 a month', id: 'Rp 129.000 per bulan' },
    points: [
      { en: 'Everything in Plus', id: 'Semua isi Plus' },
      { en: 'AI speaking practice, 15 minutes a day (coming soon)', id: 'Latihan bicara dengan AI, 15 menit sehari (segera hadir)' },
      { en: 'Detailed pronunciation scores', id: 'Skor pelafalan yang terperinci' },
    ],
  },
];

/**
 * MembershipPage is the Me page's membership topic. While the User Trial runs it recruits founding
 * testers: everything is open and free, a guest is asked to sign in so their progress is kept, and
 * the planned levels are shown with their planned prices so nobody is surprised later.
 */
export function MembershipPage(props: { locale: Locale; signedIn: boolean; onSignIn: () => void; onInvite: () => void }) {
  const { locale } = props;
  const cardShape = useCardShape();
  return (
    <>
      <ScreenHeader title={MEMBERSHIP_COPY.title[locale]} />
      <View style={[styles.trial, cardShape]}>
        <Chip label={MEMBERSHIP_COPY.trial[locale]} bg={UI.primary} ink={UI.surface} />
        <Text style={styles.head} accessibilityRole="header">
          {MEMBERSHIP_COPY.head[locale]}
        </Text>
        <Text style={styles.body}>{MEMBERSHIP_COPY.body[locale]}</Text>
        {props.signedIn ? (
          <View style={styles.joined}>
            <Tick />
            <Text style={styles.joinedText}>{MEMBERSHIP_COPY.joined[locale]}</Text>
          </View>
        ) : (
          <>
            <Button label={MEMBERSHIP_COPY.join[locale]} onPress={props.onSignIn} />
            <Text style={styles.note}>{MEMBERSHIP_COPY.joinNote[locale]}</Text>
          </>
        )}
        <View style={styles.links}>
          <Link label={MEMBERSHIP_COPY.invite[locale]} onPress={props.onInvite} />
        </View>
      </View>
      <View style={styles.plansHead}>
        <Text style={styles.sectionTitle} accessibilityRole="header">
          {MEMBERSHIP_COPY.plansHead[locale]}
        </Text>
        <Text style={styles.note}>{MEMBERSHIP_COPY.plansNote[locale]}</Text>
      </View>
      {PLANS.map((plan) => (
        <View key={plan.name.en} style={[styles.plan, cardShape]}>
          <View style={styles.planHead}>
            <Text style={styles.planName}>{plan.name[locale]}</Text>
            <Chip label={MEMBERSHIP_COPY.openNow[locale]} bg={UI.goodSoft} ink={COLORS.jadeEdge} />
          </View>
          <Text style={styles.price}>{plan.price[locale]}</Text>
          {plan.points.map((point) => (
            <View key={point.en} style={styles.point}>
              <View style={styles.dot} />
              <Text style={styles.pointText}>{point[locale]}</Text>
            </View>
          ))}
        </View>
      ))}
    </>
  );
}

/** Tick marks the signed-in tester's status line. */
function Tick() {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24">
      <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={COLORS.jadeEdge} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  trial: {
    gap: 10,
    padding: 16,
    borderRadius: 22,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: UI.primaryLine,
    backgroundColor: UI.primarySoft,
    alignItems: 'stretch',
  },
  head: { fontSize: 20, lineHeight: 26, fontWeight: '800', color: UI.ink },
  body: { fontSize: 15, lineHeight: 22, color: UI.ink },
  joined: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderRadius: 12, backgroundColor: UI.surface },
  joinedText: { flex: 1, fontSize: 14.5, lineHeight: 20, fontWeight: '700', color: UI.ink },
  note: { fontSize: 13, lineHeight: 18, color: UI.muted },
  links: { alignItems: 'center', paddingTop: 2 },
  plansHead: { gap: 2, paddingTop: 6, paddingHorizontal: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: UI.ink },
  plan: { gap: 6, padding: 16, borderRadius: 18, borderWidth: 2, borderBottomWidth: 4, borderColor: UI.line, backgroundColor: UI.surface },
  planHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  planName: { fontSize: 18, fontWeight: '800', color: UI.ink },
  price: { fontSize: 14, color: UI.muted, marginBottom: 2 },
  point: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  dot: { width: 5, height: 5, borderRadius: 3, backgroundColor: UI.muted, marginTop: 8 },
  pointText: { flex: 1, fontSize: 14.5, lineHeight: 20, color: UI.ink },
});
