import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../../components/Text';
import { Button, ButtonTone, Chip, ScreenHeader, useCardShape } from '../../components/ui';
import type { Gloss, Locale } from '../../content/types';
import { COLORS, UI, RADIUS, SPACE } from '../../theme';
import { Link } from './AuthPanel';
import { ALL, FEATURES, Feature, FEATURE_ORDER, PlanId, quotaText, type Allowance } from '../../membership/plans';
import { openOutbound, usageData } from '../../analytics/usageData';
import { EventName, Outbound } from '../../analytics/events';

/** MEMBERSHIP_COPY is the wording of the Me page's membership page and its row. */
const MEMBERSHIP_COPY = {
  title: { en: 'Membership', id: 'Keanggotaan' },
  rowDetail: { en: 'User Trial · all features unlocked', id: 'User Trial · semua fitur terbuka' },
  trial: { en: 'User Trial', id: 'User Trial' },
  head: { en: 'Every feature is unlocked during the User Trial', id: 'Semua fitur terbuka selama User Trial' },
  body: {
    en: 'We are recruiting founding testers. Until the trial ends there are no limits: everything in Free, Plus and Pro is open to everyone, at no cost.',
    id: 'Kami sedang merekrut penguji perdana. Sampai uji coba berakhir tidak ada batasan: semua isi paket Gratis, Plus, dan Pro terbuka untuk semua orang, tanpa biaya.',
  },
  feedback: {
    en: 'We welcome every idea and suggestion. A WhatsApp group for testers is coming soon.',
    id: 'Kami menantikan setiap ide dan saran. Grup WhatsApp untuk penguji segera hadir.',
  },
  feedbackGroup: { en: 'We welcome every idea and suggestion.', id: 'Kami menantikan setiap ide dan saran.' },
  joined: { en: 'You are a founding tester. Every feature is unlocked.', id: 'Kamu penguji perdana. Semua fitur sudah terbuka.' },
  join: { en: 'Sign in to join', id: 'Masuk untuk bergabung' },
  joinNote: {
    en: 'Signing in keeps your progress safe when paid plans begin.',
    id: 'Dengan masuk, kemajuanmu tetap aman saat paket berbayar dimulai.',
  },
  invite: { en: 'Invite friends to test', id: 'Ajak teman ikut uji coba' },
  group: { en: 'Join the WhatsApp tester group', id: 'Gabung grup WhatsApp penguji' },
  plansHead: { en: 'Plans after the trial', id: 'Paket setelah uji coba' },
  plansNote: {
    en: 'These plans and planned prices start when the trial ends. We will tell you before anything changes.',
    id: 'Paket dan harga rencana ini berlaku setelah uji coba berakhir. Kami akan memberi tahu sebelum ada perubahan.',
  },
  openNow: { en: 'Unlocked now', id: 'Terbuka sekarang' },
  soon: { en: 'Coming soon', id: 'Segera hadir' },
  pickHint: { en: 'Tap a plan to see its price', id: 'Ketuk paket untuk melihat harganya' },
} satisfies Record<string, Gloss>;

/** MEMBERSHIP_TITLE names the membership page, also used for its row on Me. */
export const MEMBERSHIP_TITLE = MEMBERSHIP_COPY.title;

/** MEMBERSHIP_ROW_DETAIL is the line under the membership row on Me. */
export const MEMBERSHIP_ROW_DETAIL = MEMBERSHIP_COPY.rowDetail;

/** Tone is a pair of themed colours: a fill and the ink drawn on it. */
type Tone = { fill: string; ink: string };

/**
 * Plan is one planned level: its name, planned price, whether it
 * is open during the User Trial, and its colours: the band at the head of its card, and the tone
 * its benefits keep wherever they appear (marks, chips, ticks).
 */
type Plan = { id: PlanId; name: Gloss; price: Gloss; open: boolean; band: Tone & { sub: string }; tone: Tone };

/**
 * PLANS are the three planned levels as Hui set them on 2026-12-16. The levels step up in weight
 * rather than hue, so they are not mistaken for the coloured learning lines: Free is neutral, Plus
 * takes the app's primary colour, Pro is solid ink. Pro is not open yet: its AI speaking is still
 * being built.
 */
const PLANS: readonly Plan[] = [
  {
    id: PlanId.Free,
    name: { en: 'Free', id: 'Gratis' },
    price: { en: 'Rp 0', id: 'Rp 0' },
    open: true,
    band: { fill: UI.line, ink: UI.ink, sub: UI.muted },
    tone: { fill: UI.line, ink: UI.ink },
  },
  {
    id: PlanId.Plus,
    name: { en: 'Plus', id: 'Plus' },
    price: { en: 'Rp 49.000 a month · Rp 399.000 a year', id: 'Rp 49.000 per bulan · Rp 399.000 per tahun' },
    open: true,
    band: { fill: UI.primarySoft, ink: UI.primaryInk, sub: UI.ink },
    // Solid primary keeps Plus's ticks readable in every theme (primaryEdge on primarySoft is too faint at night).
    tone: { fill: UI.primary, ink: UI.surface },
  },
  {
    id: PlanId.Pro,
    name: { en: 'Pro', id: 'Pro' },
    price: { en: 'Rp 129.000 a month', id: 'Rp 129.000 per bulan' },
    open: false,
    band: { fill: UI.ink, ink: UI.surface, sub: UI.surface },
    tone: { fill: UI.ink, ink: UI.surface },
  },
];

/**
 * Benefit is how the page shows one feature: a one-character mark and its description. How much of it each level has comes from the membership rules.
 */
type Benefit = { feature: Feature; mark: string; title: Gloss };

/** BENEFIT_WORDS gives each feature its mark and wording. */
const BENEFIT_WORDS: Readonly<Record<Feature, Omit<Benefit, 'feature'>>> = {
  [Feature.HskCourse]: { mark: '课', title: { en: 'The full HSK 1–6 course', id: 'Kursus HSK 1–6 lengkap' } },
  [Feature.DailyLife]: { mark: '生', title: { en: 'The Daily life line', id: 'Jalur Hidup sehari-hari' } },
  [Feature.WorkStudy]: { mark: '线', title: { en: 'The Work and Study lines', id: 'Jalur Kerja dan Kuliah' } },
  [Feature.MockExams]: {
    mark: '考',
    title: { en: 'Mock exams with a full report', id: 'Simulasi ujian dengan laporan lengkap' },
  },
  [Feature.Videos]: { mark: '视', title: { en: 'Videos', id: 'Video' } },
  [Feature.WeakDrills]: { mark: '练', title: { en: 'Weak-spot drills', id: 'Latihan titik lemah' } },
  [Feature.AiSpeaking]: {
    mark: '说',
    title: { en: 'AI speaking practice (coming soon)', id: 'Latihan bicara dengan AI (segera hadir)' },
  },
  [Feature.Pronunciation]: {
    mark: '音',
    title: { en: 'Detailed pronunciation scores', id: 'Skor pelafalan terperinci' },
  },
  [Feature.WeeklyReport]: { mark: '报', title: { en: 'Weekly study report', id: 'Laporan belajar mingguan' } },
};

/** BENEFITS are the features in the order the levels unlock them, so the stack and the table read the same way. */
const BENEFITS: readonly Benefit[] = FEATURE_ORDER.map((feature) => ({ feature, ...BENEFIT_WORDS[feature] }));

/** fromOf is the level that unlocks a benefit in full, whose colour it takes. */
const fromOf = (b: Benefit) => FEATURES[b.feature].from;

/** allowanceOf is how much of a benefit a level has. */
const allowanceOf = (b: Benefit, plan: PlanId): Allowance => FEATURES[b.feature].allowances[plan];

/**
 * TESTER_GROUP_URL is the WhatsApp group where founding testers give feedback. Hui is setting it
 * up; until the link is filled in, the join button stays hidden.
 */
const TESTER_GROUP_URL = '';

/**
 * MembershipPage is the Me page's membership topic. While the User Trial runs it recruits founding
 * testers: everything is open and free, a guest is asked to sign in so their progress is kept, and
 * the planned levels are shown with their planned prices so nobody is surprised later.
 */
export function MembershipPage(props: { locale: Locale; signedIn: boolean; onSignIn: () => void; onInvite: () => void }) {
  const { locale } = props;
  return (
    <>
      <ScreenHeader title={MEMBERSHIP_COPY.title[locale]} />
      <View style={[styles.trial, useCardShape()]}>
        <Chip label={MEMBERSHIP_COPY.trial[locale]} bg={UI.primary} ink={UI.surface} />
        <Text style={styles.head} accessibilityRole="header">
          {MEMBERSHIP_COPY.head[locale]}
        </Text>
        <Text style={styles.body}>{MEMBERSHIP_COPY.body[locale]}</Text>
        {props.signedIn ? (
          <View style={styles.joined}>
            <Tick color={UI.primaryEdge} />
            <Text style={styles.joinedText}>{MEMBERSHIP_COPY.joined[locale]}</Text>
          </View>
        ) : (
          <>
            <Button label={MEMBERSHIP_COPY.join[locale]} onPress={props.onSignIn} />
            <Text style={styles.note}>{MEMBERSHIP_COPY.joinNote[locale]}</Text>
          </>
        )}
        <Text style={styles.feedback}>{(TESTER_GROUP_URL === '' ? MEMBERSHIP_COPY.feedback : MEMBERSHIP_COPY.feedbackGroup)[locale]}</Text>
        {TESTER_GROUP_URL !== '' && (
          <Button label={MEMBERSHIP_COPY.group[locale]} tone={ButtonTone.Quiet} onPress={() => openOutbound(Outbound.TesterGroup, TESTER_GROUP_URL)} />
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
      <PlanTable locale={locale} />
    </>
  );
}

/** PlanBand is the coloured head of a plan: its name, planned price, and that it is open now. */
function PlanBand(props: { plan: Plan; locale: Locale }) {
  const { plan, locale } = props;
  return (
    <View style={[styles.band, { backgroundColor: plan.band.fill }]}>
      <View style={styles.bandText}>
        <Text style={[styles.planName, { color: plan.band.ink }]}>{plan.name[locale]}</Text>
        <Text style={[styles.price, { color: plan.band.sub }]}>{plan.price[locale]}</Text>
      </View>
      <Chip label={(plan.open ? MEMBERSHIP_COPY.openNow : MEMBERSHIP_COPY.soon)[locale]} bg={UI.surface} ink={UI.ink} />
    </View>
  );
}

/**
 * PlanTable draws the levels as one table, as phone paywalls usually do: a row per benefit and a
 * narrow column per level, ticks in the level's colour or how much of it the level has. Tapping a
 * column picks it: the column is tinted and its price shows in the band above.
 */
function PlanTable(props: { locale: Locale }) {
  const { locale } = props;
  const [picked, setPicked] = useState<PlanId>(PlanId.Plus);
  const plan = PLANS[picked];
  return (
    <View style={[styles.plan, useCardShape()]}>
      <PlanBand plan={plan} locale={locale} />
      <View style={styles.table}>
        <View style={styles.row}>
          <Text style={[styles.label, styles.rowTitle]}>{MEMBERSHIP_COPY.pickHint[locale]}</Text>
          {PLANS.map((p) => (
            <Pressable
              key={p.id}
              accessibilityRole="button"
              accessibilityState={{ selected: p.id === picked }}
              onPress={() => {
                usageData.track({ name: EventName.PlanPick, item: p.name.en });
                setPicked(p.id);
              }}
              style={[styles.cell, styles.headCell, p.id === picked && styles.pickedCell]}
            >
              <Text style={styles.colName}>{p.name[locale]}</Text>
            </Pressable>
          ))}
        </View>
        {BENEFITS.map((b, i) => (
          <View key={b.feature} style={[styles.row, i > 0 && styles.rowLine]}>
            <View style={[styles.rowTitle, styles.rowHead]}>
              <BenefitMark benefit={b} />
              <Text style={styles.rowText}>{b.title[locale]}</Text>
            </View>
            {PLANS.map((p) => (
              <View key={p.id} style={[styles.cell, p.id === picked && styles.pickedCell]}>
                <AmountCell amount={allowanceOf(b, p.id)} tone={p.tone} locale={locale} />
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

/** AmountCell is one cell of the plan table: a tick, how much, or a dash for none. */
function AmountCell(props: { amount: Allowance; tone: Tone; locale: Locale }) {
  if (props.amount === ALL) return <TickDot tone={props.tone} />;
  if (props.amount === null) return <Text style={styles.none}>–</Text>;
  return <Text style={styles.cellText}>{quotaText(props.amount, props.locale)}</Text>;
}

/** BenefitMark is a benefit's one-character mark, in the colour of the level that first unlocks it. */
function BenefitMark(props: { benefit: Benefit }) {
  const plan = PLANS[fromOf(props.benefit)];
  return (
    <View style={[styles.mark, { backgroundColor: plan.tone.fill }]}>
      <Text style={[styles.markText, { color: plan.tone.ink }]}>{props.benefit.mark}</Text>
    </View>
  );
}

/** TickDot marks a benefit a level includes: a tick on a dot in the level's tone. */
function TickDot(props: { tone: Tone }) {
  return (
    <View style={[styles.tickDot, { backgroundColor: props.tone.fill }]}>
      <Svg width={14} height={14} viewBox="0 0 24 24">
        <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={props.tone.ink} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

/** Tick marks something included, in the colour given. */
function Tick(props: { color: string }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24">
      <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={props.color} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  trial: {
    gap: 10,
    padding: SPACE.lg,
    borderRadius: RADIUS.xxl,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: UI.primaryLine,
    backgroundColor: UI.primarySoft,
    alignItems: 'stretch',
  },
  head: { fontSize: 20, lineHeight: 26, fontWeight: '800', color: UI.ink },
  body: { fontSize: 15, lineHeight: 22, color: UI.ink },
  joined: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm, padding: SPACE.md, borderRadius: RADIUS.md, backgroundColor: UI.surface },
  joinedText: { flex: 1, fontSize: 14, lineHeight: 20, fontWeight: '700', color: UI.ink },
  note: { fontSize: 13, lineHeight: 18, color: UI.muted },
  feedback: { fontSize: 14, lineHeight: 20, color: UI.ink },
  links: { alignItems: 'center', paddingTop: SPACE.xxs },
  plansHead: { gap: SPACE.xxs, paddingTop: 6, paddingHorizontal: SPACE.xs },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: UI.ink },
  plan: { borderRadius: RADIUS.xl, borderWidth: 2, backgroundColor: UI.surface, overflow: 'hidden' },
  band: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: SPACE.lg, paddingVertical: SPACE.md },
  bandText: { flex: 1, gap: SPACE.xxs },
  planName: { fontSize: 20, fontWeight: '800' },
  price: { fontSize: 13 },
  label: { fontSize: 13, fontWeight: '700', color: UI.muted },
  pickedCell: { backgroundColor: UI.skySoft },
  tickDot: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  mark: { width: 26, height: 26, borderRadius: RADIUS.sm, alignItems: 'center', justifyContent: 'center' },
  markText: { fontSize: 13, fontWeight: '700' },
  table: { paddingHorizontal: SPACE.md, paddingBottom: SPACE.sm },
  row: { flexDirection: 'row', alignItems: 'stretch' },
  rowLine: { borderTopWidth: 1, borderTopColor: UI.line },
  rowTitle: { flex: 1, paddingVertical: 10, paddingRight: 6, alignSelf: 'center' },
  rowHead: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm },
  rowText: { flex: 1, fontSize: 13, lineHeight: 18, color: UI.ink },
  cell: { width: 58, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, paddingVertical: SPACE.sm },
  headCell: { borderTopLeftRadius: 10, borderTopRightRadius: 10, marginTop: SPACE.sm },
  colName: { fontSize: 14, fontWeight: '800', color: UI.ink },
  cellText: { fontSize: 11, lineHeight: 14, textAlign: 'center', color: UI.ink },
  none: { fontSize: 15, color: UI.muted },
});
