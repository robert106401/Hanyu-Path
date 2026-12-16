import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../../components/Text';
import { Button, Chip, ScreenHeader, useCardShape } from '../../components/ui';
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
  soon: { en: 'Coming soon', id: 'Segera hadir' },
  everything: { en: 'Everything in {plan}', id: 'Semua isi {plan}' },
  taste: { en: 'And a taste of', id: 'Dan bisa mencoba' },
  pickHint: { en: 'Tap a plan to see its price', id: 'Ketuk paket untuk melihat harganya' },
} satisfies Record<string, Gloss>;

/** MEMBERSHIP_TITLE names the membership page, also used for its row on Me. */
export const MEMBERSHIP_TITLE = MEMBERSHIP_COPY.title;

/** MEMBERSHIP_ROW_DETAIL is the line under the membership row on Me. */
export const MEMBERSHIP_ROW_DETAIL = MEMBERSHIP_COPY.rowDetail;

/** PlanId names the three planned membership levels, lowest first. */
const PlanId = { Free: 0, Plus: 1, Pro: 2 } as const;
type PlanId = (typeof PlanId)[keyof typeof PlanId];

/** Tone is a pair of themed colours: a fill and the ink drawn on it. */
type Tone = { fill: string; ink: string };

/**
 * Plan is one planned level: its name, planned price, what it adds to the level below, whether it
 * is open during the User Trial, and its colours: the band at the head of its card, and the tone
 * its benefits keep wherever they appear (marks, chips, ticks).
 */
type Plan = { id: PlanId; name: Gloss; price: Gloss; adds: Gloss; open: boolean; band: Tone & { sub: string }; tone: Tone };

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
    adds: { en: 'Free includes', id: 'Gratis mencakup' },
    open: true,
    band: { fill: UI.line, ink: UI.ink, sub: UI.muted },
    tone: { fill: UI.line, ink: UI.ink },
  },
  {
    id: PlanId.Plus,
    name: { en: 'Plus', id: 'Plus' },
    price: { en: 'Rp 49.000 a month · Rp 399.000 a year', id: 'Rp 49.000 per bulan · Rp 399.000 per tahun' },
    adds: { en: 'Plus adds', id: 'Plus menambahkan' },
    open: true,
    band: { fill: UI.primarySoft, ink: UI.primaryEdge, sub: UI.ink },
    tone: { fill: UI.primarySoft, ink: UI.primaryEdge },
  },
  {
    id: PlanId.Pro,
    name: { en: 'Pro', id: 'Pro' },
    price: { en: 'Rp 129.000 a month', id: 'Rp 129.000 per bulan' },
    adds: { en: 'Pro adds', id: 'Pro menambahkan' },
    open: false,
    band: { fill: UI.ink, ink: UI.surface, sub: UI.surface },
    tone: { fill: UI.ink, ink: UI.surface },
  },
];

/** INCLUDED marks a benefit a level has in full; a Gloss says how much of it the level has; null means none. */
const INCLUDED = true;
type Amount = typeof INCLUDED | Gloss | null;

/**
 * Benefit is one thing membership gives: a one-character mark, its description, a short name for
 * the chips of higher levels, the level that first unlocks it (which gives its colour), and how
 * much of it each level has, lowest level first.
 */
type Benefit = { mark: string; title: Gloss; short: Gloss; from: PlanId; amounts: readonly [Amount, Amount, Amount] };

/** BENEFITS are listed in the order the levels unlock them, so the stack and the table read the same way. */
const BENEFITS: readonly Benefit[] = [
  {
    mark: '课',
    title: { en: 'The full HSK 1–6 course', id: 'Kursus HSK 1–6 lengkap' },
    short: { en: 'HSK 1–6', id: 'HSK 1–6' },
    from: PlanId.Free,
    amounts: [INCLUDED, INCLUDED, INCLUDED],
  },
  {
    mark: '生',
    title: { en: 'The Daily life line', id: 'Jalur Hidup sehari-hari' },
    short: { en: 'Daily life', id: 'Hidup sehari-hari' },
    from: PlanId.Free,
    amounts: [INCLUDED, INCLUDED, INCLUDED],
  },
  {
    mark: '线',
    title: { en: 'The Work and Study lines', id: 'Jalur Kerja dan Kuliah' },
    short: { en: 'Work & Study', id: 'Kerja & Kuliah' },
    from: PlanId.Plus,
    amounts: [{ en: '1st stop', id: 'Stasiun 1' }, INCLUDED, INCLUDED],
  },
  {
    mark: '考',
    title: { en: 'Mock exams with a full report', id: 'Simulasi ujian dengan laporan lengkap' },
    short: { en: 'Mock exams', id: 'Simulasi ujian' },
    from: PlanId.Plus,
    amounts: [{ en: '1 a level', id: '1 per level' }, INCLUDED, INCLUDED],
  },
  {
    mark: '视',
    title: { en: 'Videos', id: 'Video' },
    short: { en: 'Videos', id: 'Video' },
    from: PlanId.Plus,
    amounts: [{ en: '3 a series', id: '3 per seri' }, INCLUDED, INCLUDED],
  },
  {
    mark: '练',
    title: { en: 'Weak-spot drills', id: 'Latihan titik lemah' },
    short: { en: 'Drills', id: 'Latihan' },
    from: PlanId.Plus,
    amounts: [{ en: '1 a day', id: '1 sehari' }, INCLUDED, INCLUDED],
  },
  {
    mark: '说',
    title: { en: 'AI speaking practice (coming soon)', id: 'Latihan bicara dengan AI (segera hadir)' },
    short: { en: 'AI speaking', id: 'Bicara dengan AI' },
    from: PlanId.Pro,
    amounts: [{ en: '1 try', id: '1 kali' }, { en: '60 min a month', id: '60 mnt sebulan' }, { en: '15 min a day', id: '15 mnt sehari' }],
  },
  {
    mark: '音',
    title: { en: 'Detailed pronunciation scores', id: 'Skor pelafalan terperinci' },
    short: { en: 'Pronunciation', id: 'Pelafalan' },
    from: PlanId.Pro,
    amounts: [{ en: '1 a day', id: '1 sehari' }, { en: '30 a day', id: '30 sehari' }, { en: '60 a day', id: '60 sehari' }],
  },
  {
    mark: '报',
    title: { en: 'Weekly study report', id: 'Laporan belajar mingguan' },
    short: { en: 'Weekly report', id: 'Laporan mingguan' },
    from: PlanId.Pro,
    amounts: [null, null, INCLUDED],
  },
];

/** PlansLayout is how the planned levels are drawn: cards that stack level on level, or one table with a column per level. */
const PlansLayout = { Stack: 'stack', Table: 'table' } as const;
type PlansLayout = (typeof PlansLayout)[keyof typeof PlansLayout];

/** PLANS_LAYOUT is the layout shown; both are kept until Hui picks one. */
const PLANS_LAYOUT: PlansLayout = PlansLayout.Stack;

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
      {PLANS_LAYOUT === PlansLayout.Stack ? <PlanStack locale={locale} /> : <PlanTable locale={locale} />}
    </>
  );
}

/**
 * PlanStack draws the levels as cards that build on each other: each card first shows, as chips in
 * their own colours, everything it carries over from the levels below, then what it adds in its colour.
 */
function PlanStack(props: { locale: Locale }) {
  const { locale } = props;
  const cardShape = useCardShape();
  return (
    <View>
      {PLANS.map((plan) => {
        const under = PLANS[plan.id - 1];
        return (
          <View key={plan.id}>
            {under && (
              <View style={styles.joint}>
                <Text style={styles.jointText}>+</Text>
              </View>
            )}
            <View style={[styles.plan, cardShape]}>
              <PlanBand plan={plan} locale={locale} />
              <View style={styles.planBody}>
                {under && (
                  <View style={styles.carried}>
                    <Text style={styles.label}>{MEMBERSHIP_COPY.everything[locale].replace('{plan}', under.name[locale])}</Text>
                    <View style={styles.pills}>
                      {BENEFITS.filter((b) => b.from < plan.id).map((b) => (
                        <View key={b.mark} style={[styles.pill, { backgroundColor: PLANS[b.from].tone.fill }]}>
                          <Text style={[styles.pillText, { color: PLANS[b.from].tone.ink }]}>{b.short[locale]}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
                <Text style={[styles.label, styles.labelStrong]}>{plan.adds[locale]}</Text>
                {BENEFITS.filter((b) => b.from === plan.id).map((b) => (
                  <View key={b.mark} style={styles.benefit}>
                    <BenefitMark benefit={b} />
                    <View style={styles.benefitText}>
                      <Text style={styles.benefitTitle}>{b.title[locale]}</Text>
                      <AmountLine amount={b.amounts[plan.id]} locale={locale} />
                    </View>
                  </View>
                ))}
                {plan.id === PlanId.Free && <Taste locale={locale} />}
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
}

/** Taste lists, under the free plan, how much of each paid benefit a free learner can still try. */
function Taste(props: { locale: Locale }) {
  const { locale } = props;
  const tries = BENEFITS.flatMap((b) => {
    const amount = b.amounts[PlanId.Free];
    if (b.from === PlanId.Free || amount === null || amount === INCLUDED) return [];
    return [`${b.short[locale]} · ${amount[locale]}`];
  });
  return (
    <View style={styles.taste}>
      <Text style={styles.label}>{MEMBERSHIP_COPY.taste[locale]}</Text>
      <View style={styles.pills}>
        {tries.map((t) => (
          <View key={t} style={[styles.pill, styles.pillQuiet]}>
            <Text style={[styles.pillText, styles.pillQuietText]}>{t}</Text>
          </View>
        ))}
      </View>
    </View>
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

/** AmountLine says how much of a benefit a plan has, when it is not simply all of it. */
function AmountLine(props: { amount: Amount; locale: Locale }) {
  if (props.amount === INCLUDED || props.amount === null) return null;
  return <Text style={styles.amount}>{props.amount[props.locale]}</Text>;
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
              onPress={() => setPicked(p.id)}
              style={[styles.cell, styles.headCell, p.id === picked && styles.pickedCell]}
            >
              <Text style={styles.colName}>{p.name[locale]}</Text>
            </Pressable>
          ))}
        </View>
        {BENEFITS.map((b, i) => (
          <View key={b.mark} style={[styles.row, i > 0 && styles.rowLine]}>
            <View style={[styles.rowTitle, styles.rowHead]}>
              <BenefitMark benefit={b} small />
              <Text style={styles.rowText}>{b.title[locale]}</Text>
            </View>
            {PLANS.map((p) => (
              <View key={p.id} style={[styles.cell, p.id === picked && styles.pickedCell]}>
                <AmountCell amount={b.amounts[p.id]} tone={p.tone} locale={locale} />
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

/** AmountCell is one cell of the plan table: a tick, how much, or a dash for none. */
function AmountCell(props: { amount: Amount; tone: Tone; locale: Locale }) {
  if (props.amount === INCLUDED) return <TickDot tone={props.tone} />;
  if (props.amount === null) return <Text style={styles.none}>–</Text>;
  return <Text style={styles.cellText}>{props.amount[props.locale]}</Text>;
}

/** BenefitMark is a benefit's one-character mark, in the colour of the level that first unlocks it. */
function BenefitMark(props: { benefit: Benefit; small?: boolean }) {
  const plan = PLANS[props.benefit.from];
  return (
    <View style={[styles.mark, props.small && styles.markSmall, { backgroundColor: plan.tone.fill }]}>
      <Text style={[styles.markText, props.small && styles.markTextSmall, { color: plan.tone.ink }]}>{props.benefit.mark}</Text>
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
  joint: {
    alignSelf: 'center',
    width: 28,
    height: 28,
    borderRadius: 14,
    marginVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: UI.surface,
    borderWidth: 1.5,
    borderColor: UI.line,
  },
  jointText: { fontSize: 17, lineHeight: 20, fontWeight: '700', color: UI.muted },
  plan: { borderRadius: 18, borderWidth: 2, backgroundColor: UI.surface, overflow: 'hidden' },
  band: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 12 },
  bandText: { flex: 1, gap: 2 },
  planName: { fontSize: 20, fontWeight: '800' },
  price: { fontSize: 13.5 },
  planBody: { gap: 10, padding: 16, paddingTop: 14 },
  carried: { gap: 8, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: UI.line },
  label: { fontSize: 13, fontWeight: '700', color: UI.muted },
  labelStrong: { color: UI.ink },
  pickedCell: { backgroundColor: UI.skySoft },
  tickDot: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  pill: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  pillText: { fontSize: 12.5, fontWeight: '600' },
  pillQuiet: { borderWidth: 1, borderColor: UI.line },
  pillQuietText: { color: UI.muted },
  taste: { gap: 8, paddingTop: 12, borderTopWidth: 1, borderTopColor: UI.line },
  benefit: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  benefitText: { flex: 1, gap: 1 },
  benefitTitle: { fontSize: 14.5, lineHeight: 20, color: UI.ink },
  amount: { fontSize: 12.5, color: UI.muted },
  mark: { width: 34, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  markSmall: { width: 26, height: 26, borderRadius: 7 },
  markText: { fontSize: 17, fontWeight: '700' },
  markTextSmall: { fontSize: 13.5 },
  table: { paddingHorizontal: 12, paddingBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'stretch' },
  rowLine: { borderTopWidth: 1, borderTopColor: UI.line },
  rowTitle: { flex: 1, paddingVertical: 10, paddingRight: 6, alignSelf: 'center' },
  rowHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rowText: { flex: 1, fontSize: 13.5, lineHeight: 18, color: UI.ink },
  cell: { width: 58, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, paddingVertical: 8 },
  headCell: { borderTopLeftRadius: 10, borderTopRightRadius: 10, marginTop: 8 },
  colName: { fontSize: 14, fontWeight: '800', color: UI.ink },
  cellText: { fontSize: 11.5, lineHeight: 14, textAlign: 'center', color: UI.ink },
  none: { fontSize: 15, color: UI.muted },
});
