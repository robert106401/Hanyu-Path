import { Cover } from './Cover';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { ChipRow } from '../../components/ChipRow';
import { Tag, TagTone } from '../../components/Tag';
import { Text } from '../../components/Text';
import { Button, ButtonTone } from '../../components/ui';
import type { Gloss, Locale } from '../../content/types';
import { PREP_PROGRAMS, PrepFocus, PrepFormat, PrepKind, providerOf, type PrepProgram } from '../../partners/prep';
import { UI, RADIUS, SPACE } from '../../theme';
import { openOutbound } from '../../analytics/usageData';
import { Outbound } from '../../analytics/events';

const COPY = {
  short: { en: 'Full-time Chinese in China before your degree.', id: 'Belajar Mandarin penuh waktu di Tiongkok sebelum kuliah.' },
  soonTitle: { en: 'Programmes coming soon', id: 'Program segera hadir' },
  soonBody: {
    en: 'University foundation years and pathway programmes are joining soon.',
    id: 'Program persiapan universitas dan program jalur kuliah segera bergabung.',
  },
  intro: {
    en: 'Three to six months of full-time Chinese, usually in China, before your degree: foundation years run by universities and pathway programmes run by education companies. Details come from each provider; check their page for current dates and fees.',
    id: 'Tiga sampai enam bulan belajar Mandarin penuh waktu, biasanya di Tiongkok, sebelum kuliah: program persiapan dari universitas dan program jalur kuliah dari lembaga pendidikan. Rinciannya dari tiap lembaga; cek halaman mereka untuk jadwal dan biaya terbaru.',
  },
  type: { en: 'Type', id: 'Jenis' },
  university: {
    en: 'University foundation year',
    id: 'Program persiapan universitas',
  },
  pathway: { en: 'Pathway programme', id: 'Program jalur kuliah' },
  where: { en: 'Where', id: 'Tempat' },
  goal: { en: 'Degree', id: 'Jurusan' },
  all: { en: 'All', id: 'Semua' },
  inChina: { en: 'In China', id: 'Di Tiongkok' },
  inIndonesia: { en: 'In Indonesia', id: 'Di Indonesia' },
  humanities: { en: 'Arts & social sciences', id: 'Sosial & humaniora' },
  stem: { en: 'Science & engineering', id: 'Sains & teknik' },
  anyFocus: { en: 'Any degree', id: 'Semua jurusan' },
  weeks: { en: '{n} weeks', id: '{n} minggu' },
  starts: { en: 'Starts {d}', id: 'Mulai {d}' },
  partner: { en: 'Official partner', id: 'Mitra resmi' },
  enrol: { en: 'Enrol on their site', id: 'Daftar di situs mereka' },
  advisor: { en: 'Ask an advisor', id: 'Tanya konsultan' },
  none: {
    en: 'No programmes here yet. University foundation years and pathway programmes are joining soon.',
    id: 'Belum ada program di sini. Program persiapan universitas dan program jalur kuliah segera bergabung.',
  },
  footer: {
    en: 'We list programmes to help you compare. Enrolment, fees and visas are handled by each provider.',
    id: 'Kami menampilkan program agar mudah dibandingkan. Pendaftaran, biaya, dan visa diurus oleh tiap lembaga.',
  },
  checked: { en: 'Checked {d}', id: 'Dicek {d}' },
} as const satisfies Record<string, Gloss>;

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ''));

/** ALL is the filter value that keeps every programme. */
const ALL = 'all';
type FormatFilter = PrepFormat | typeof ALL;
type FocusFilter = Exclude<PrepFocus, typeof PrepFocus.Any> | typeof ALL;

/** Filters is what the list is narrowed to: who runs the programme, where, and which degree it suits. */
type KindFilter = PrepKind | typeof ALL;
type Filters = { kind: KindFilter; format: FormatFilter; focus: FocusFilter };

const FORMAT_LABEL: Record<PrepFormat, Gloss> = {
  inChina: COPY.inChina,
  inIndonesia: COPY.inIndonesia,
};
const KIND_LABEL: Record<PrepKind, Gloss> = {
  university: COPY.university,
  pathway: COPY.pathway,
};
const FOCUS_LABEL: Record<PrepFocus, Gloss> = {
  any: COPY.anyFocus,
  humanities: COPY.humanities,
  stem: COPY.stem,
};

const matches = (p: PrepProgram, f: Filters) =>
  (f.kind === ALL || p.kind === f.kind) &&
  (f.format === ALL || p.format === f.format) &&
  (f.focus === ALL || p.focus === f.focus || p.focus === PrepFocus.Any);

const dayLabel = (iso: string, locale: Locale) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/**
 * PathwayList is Explore's list of pathway programmes: universities' foundation years (预科班) and
 * education companies' study-in-China pathways (留学直通车), usually three to six months in China
 * before a degree. It gathers programmes from many providers, filtered by type, place and degree,
 * and each links to its provider's own page to enrol. The data lives in partners/prep.ts.
 */
export function PathwayList(props: { locale: Locale; /** advisor is the advisor card: first while there are no programmes, last once there are. */ advisor: ReactNode }) {
  const { locale } = props;
  const [filters, setFilters] = useState<Filters>({
    kind: ALL,
    format: ALL,
    focus: ALL,
  });
  const shown = PREP_PROGRAMS.filter((p) => matches(p, filters));
  const kinds: readonly KindFilter[] = [ALL, PrepKind.University, PrepKind.Pathway];
  const formats: readonly FormatFilter[] = [ALL, PrepFormat.InChina, PrepFormat.InIndonesia];
  const focuses: readonly FocusFilter[] = [ALL, PrepFocus.Humanities, PrepFocus.Stem];
  // With no programmes yet, the page leads with what works today, the advisor, then says programmes are coming (Hui 12-18, F2).
  if (PREP_PROGRAMS.length === 0) {
    return (
      <View style={styles.list}>
        <Text style={styles.body}>{COPY.short[locale]}</Text>
        {props.advisor}
        <View style={styles.soon}>
          <Text style={styles.soonTitle}>{COPY.soonTitle[locale]}</Text>
          <Text style={styles.body}>{COPY.soonBody[locale]}</Text>
        </View>
        <Text style={styles.footer}>{COPY.footer[locale]}</Text>
      </View>
    );
  }
  return (
    <View style={styles.list}>
      <View style={styles.summary}>
        <Cover kind="express" />
        <Text style={[styles.body, styles.intro]}>{COPY.intro[locale]}</Text>
      </View>
      <ChipRow
        label={COPY.type[locale]}
        values={kinds}
        selected={filters.kind}
        name={(v) => (v === ALL ? COPY.all : KIND_LABEL[v])[locale]}
        onSelect={(kind) => setFilters({ ...filters, kind })}
      />
      <ChipRow
        label={COPY.where[locale]}
        values={formats}
        selected={filters.format}
        name={(v) => (v === ALL ? COPY.all : FORMAT_LABEL[v])[locale]}
        onSelect={(format) => setFilters({ ...filters, format })}
      />
      <ChipRow
        label={COPY.goal[locale]}
        values={focuses}
        selected={filters.focus}
        name={(v) => (v === ALL ? COPY.all : FOCUS_LABEL[v])[locale]}
        onSelect={(focus) => setFilters({ ...filters, focus })}
      />
      {shown.map((p) => (
        <ProgramCard key={p.id} program={p} locale={locale} />
      ))}
      {shown.length === 0 && <Text style={styles.none}>{COPY.none[locale]}</Text>}
      {props.advisor}
      <Text style={styles.footer}>{COPY.footer[locale]}</Text>
    </View>
  );
}

/** ProgramCard shows one programme's facts and its two ways forward: enrol, or ask the provider's advisor. */
function ProgramCard(props: { program: PrepProgram; locale: Locale }) {
  const { program: p, locale } = props;
  const provider = providerOf(p);
  const facts = [
    KIND_LABEL[p.kind][locale],
    FORMAT_LABEL[p.format][locale],
    p.city?.[locale],
    fill(COPY.weeks[locale], { n: p.weeks.toLocaleString(locale) }),
    p.starts[0] && fill(COPY.starts[locale], { d: dayLabel(p.starts[0], locale) }),
    p.focus !== PrepFocus.Any && FOCUS_LABEL[p.focus][locale],
  ].filter((f): f is string => Boolean(f));
  return (
    <View style={styles.program}>
      <View style={styles.providerRow}>
        <Text style={styles.provider}>{provider.name}</Text>
        {provider.partner && (
          <Tag label={COPY.partner[locale]} tone={TagTone.Emphasis} />
        )}
      </View>
      <Text style={styles.programTitle}>{p.title[locale]}</Text>
      <Text style={styles.body}>{p.summary[locale]}</Text>
      <View style={styles.facts}>
        {facts.map((f) => (
          <View key={f} style={styles.fact}>
            <Text style={styles.factText}>{f}</Text>
          </View>
        ))}
      </View>
      {p.entry && <Text style={styles.meta}>{p.entry[locale]}</Text>}
      <Button label={COPY.enrol[locale]} onPress={() => openOutbound(Outbound.PathwayEnrol, p.enrolUrl(locale))} />
      {provider.advisorUrl && (
        <Button
          label={COPY.advisor[locale]}
          tone={ButtonTone.Quiet}
          onPress={() => openOutbound(Outbound.PathwayAdvisor, provider.advisorUrl?.(locale) ?? '')}
        />
      )}
      <Text style={styles.checked}>{fill(COPY.checked[locale], { d: dayLabel(p.checked, locale) })}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  soon: { borderRadius: RADIUS.lg, backgroundColor: UI.line, padding: 14, gap: SPACE.xs, marginTop: SPACE.md },
  soonTitle: { fontSize: 15, fontWeight: '700', color: UI.ink },
  body: { fontSize: 14, lineHeight: 20, color: UI.muted },
  meta: { fontSize: 13, color: UI.muted },
  summary: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  intro: { flex: 1 },
  list: { gap: 10 },
  program: {
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    padding: 14,
    gap: SPACE.sm,
    marginTop: 6,
  },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.sm,
    flexWrap: 'wrap',
  },
  provider: { fontSize: 13, fontWeight: '800', color: UI.ink },
  programTitle: { fontSize: 17, fontWeight: '800', color: UI.ink },
  facts: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  fact: {
    borderRadius: RADIUS.sm,
    backgroundColor: UI.bg,
    paddingHorizontal: SPACE.sm,
    paddingVertical: SPACE.xs,
  },
  factText: { fontSize: 13, fontWeight: '600', color: UI.ink },
  checked: { fontSize: 11, color: UI.muted, textAlign: 'right' },
  none: {
    fontSize: 14,
    lineHeight: 20,
    color: UI.muted,
    textAlign: 'center',
    paddingVertical: SPACE.xxl,
  },
  footer: {
    fontSize: 13,
    lineHeight: 17,
    color: UI.muted,
    textAlign: 'center',
    marginTop: SPACE.sm,
  },
});
