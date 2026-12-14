import { useState } from 'react';
import { Linking, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { ActionCard } from '../../components/ActionCard';
import { Text } from '../../components/Text';
import { Button, ButtonTone } from '../../components/ui';
import type { Line } from '../../content/lines';
import type { Gloss, Locale } from '../../content/types';
import { PREP_PROGRAMS, PrepFocus, PrepFormat, PrepKind, providerOf, type PrepProgram } from '../../partners/prep';
import { UI } from '../../theme';

const COPY = {
  tag: { en: 'Foundation & pathway · 预科 · 直通车', id: 'Persiapan & jalur · 预科 · 直通车' },
  title: { en: 'Intensive Chinese before you go', id: 'Mandarin intensif sebelum berangkat' },
  pitch: {
    en: 'Compare university foundation years and pathway programmes: a few focused months of Chinese before your degree.',
    id: 'Bandingkan program persiapan universitas dan program jalur kuliah: beberapa bulan fokus belajar Mandarin sebelum kuliah.',
  },
  count: { en: '{n} programmes · {p} providers', id: '{n} program · {p} lembaga' },
  countOne: { en: '{n} programmes · 1 provider', id: '{n} program · 1 lembaga' },
  soon: { en: 'Programmes joining soon', id: 'Program segera hadir' },
  browse: { en: 'Browse programmes', id: 'Lihat program' },
  heading: { en: 'Chinese foundation programmes', id: 'Program persiapan bahasa Mandarin' },
  intro: {
    en: "Foundation years run by Chinese universities, and pathway programmes run by education companies, that get your Chinese to degree level before you start. Details come from each provider; check their page for current dates and fees.",
    id: 'Program persiapan dari universitas di Tiongkok dan program jalur kuliah dari lembaga pendidikan, untuk menyiapkan bahasa Mandarinmu sebelum kuliah dimulai. Rinciannya dari tiap lembaga; cek halaman mereka untuk jadwal dan biaya terbaru.',
  },
  type: { en: 'Type', id: 'Jenis' },
  university: { en: 'University foundation year', id: 'Program persiapan universitas' },
  pathway: { en: 'Pathway programme', id: 'Program jalur kuliah' },
  where: { en: 'Where', id: 'Tempat' },
  goal: { en: 'Degree', id: 'Jurusan' },
  all: { en: 'All', id: 'Semua' },
  inChina: { en: 'In China', id: 'Di Tiongkok' },
  online: { en: 'Online', id: 'Online' },
  hybrid: { en: 'Online + China', id: 'Online + Tiongkok' },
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
    en: 'Hanyu Path lists programmes to help you compare. Enrolment, fees and visas are handled by each provider.',
    id: 'Hanyu Path menampilkan program agar mudah dibandingkan. Pendaftaran, biaya, dan visa diurus oleh tiap lembaga.',
  },
  checked: { en: 'Checked {d}', id: 'Dicek {d}' },
  close: { en: 'Close', id: 'Tutup' },
} as const satisfies Record<string, Gloss>;

const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ''));

/** ALL is the filter value that keeps every programme. */
const ALL = 'all';
type FormatFilter = PrepFormat | typeof ALL;
type FocusFilter = Exclude<PrepFocus, typeof PrepFocus.Any> | typeof ALL;

/** Filters is what the list is narrowed to: who runs the programme, where, and which degree it suits. */
type KindFilter = PrepKind | typeof ALL;
type Filters = { kind: KindFilter; format: FormatFilter; focus: FocusFilter };

const FORMAT_LABEL: Record<PrepFormat, Gloss> = { inChina: COPY.inChina, online: COPY.online, hybrid: COPY.hybrid };
const KIND_LABEL: Record<PrepKind, Gloss> = { university: COPY.university, pathway: COPY.pathway };
const FOCUS_LABEL: Record<PrepFocus, Gloss> = { any: COPY.anyFocus, humanities: COPY.humanities, stem: COPY.stem };

const matches = (p: PrepProgram, f: Filters) =>
  (f.kind === ALL || p.kind === f.kind) &&
  (f.format === ALL || p.format === f.format) && (f.focus === ALL || p.focus === f.focus || p.focus === PrepFocus.Any);

const dayLabel = (iso: string, locale: Locale) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/**
 * PrepCard is the entry to Chinese foundation programmes: universities' own foundation years
 * (预科班) and education companies' pathway programmes (留学直通车), taken in the months before a
 * degree in China. It opens a list that gathers programmes
 * from several providers, filtered by where they run and which degree they suit, and each links
 * to the provider's own page to enrol. Providers and programmes live in partners/prep.ts.
 */
export function PrepCard(props: { line: Line; locale: Locale }) {
  const { line, locale } = props;
  const [open, setOpen] = useState(false);
  const providers = new Set(PREP_PROGRAMS.map((p) => p.provider)).size;
  return (
    <>
      <ActionCard
        tag={COPY.tag[locale]}
        title={COPY.title[locale]}
        body={COPY.pitch[locale]}
        note={
          PREP_PROGRAMS.length === 0
            ? COPY.soon[locale]
            : fill((providers === 1 ? COPY.countOne : COPY.count)[locale], { n: PREP_PROGRAMS.length, p: providers })
        }
        action={COPY.browse[locale]}
        tone={{ ink: line.edge, soft: line.soft }}
        onPress={() => setOpen(true)}
      />
      <Modal animationType="slide" visible={open} onRequestClose={() => setOpen(false)}>
        <PrepList line={line} locale={locale} onClose={() => setOpen(false)} />
      </Modal>
    </>
  );
}

/** PrepList is the full-screen list of programmes with its two filter rows. */
function PrepList(props: { line: Line; locale: Locale; onClose: () => void }) {
  const { line, locale } = props;
  const [filters, setFilters] = useState<Filters>({ kind: ALL, format: ALL, focus: ALL });
  const shown = PREP_PROGRAMS.filter((p) => matches(p, filters));
  const kinds: readonly KindFilter[] = [ALL, PrepKind.University, PrepKind.Pathway];
  const formats: readonly FormatFilter[] = [ALL, PrepFormat.InChina, PrepFormat.Online];
  const focuses: readonly FocusFilter[] = [ALL, PrepFocus.Humanities, PrepFocus.Stem];
  return (
    <View style={styles.screen}>
      <View style={styles.top}>
        <Pressable accessibilityRole="button" accessibilityLabel={COPY.close[locale]} onPress={props.onClose} style={styles.close}>
          <Text style={styles.closeText}>✕</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.list}>
        <Text style={[styles.tag, { color: line.edge }]}>{COPY.tag[locale]}</Text>
        <Text style={styles.heading} accessibilityRole="header">
          {COPY.heading[locale]}
        </Text>
        <Text style={styles.body}>{COPY.intro[locale]}</Text>
        <ChipRow
          label={COPY.type[locale]}
          values={kinds}
          selected={filters.kind}
          name={(v) => (v === ALL ? COPY.all : KIND_LABEL[v])[locale]}
          line={line}
          onSelect={(kind) => setFilters({ ...filters, kind })}
        />
        <ChipRow
          label={COPY.where[locale]}
          values={formats}
          selected={filters.format}
          name={(v) => (v === ALL ? COPY.all : FORMAT_LABEL[v])[locale]}
          line={line}
          onSelect={(format) => setFilters({ ...filters, format })}
        />
        <ChipRow
          label={COPY.goal[locale]}
          values={focuses}
          selected={filters.focus}
          name={(v) => (v === ALL ? COPY.all : FOCUS_LABEL[v])[locale]}
          line={line}
          onSelect={(focus) => setFilters({ ...filters, focus })}
        />
        {shown.map((p) => (
          <ProgramCard key={p.id} program={p} line={line} locale={locale} />
        ))}
        {shown.length === 0 && <Text style={styles.none}>{COPY.none[locale]}</Text>}
        <Text style={styles.footer}>{COPY.footer[locale]}</Text>
      </ScrollView>
    </View>
  );
}

/** ChipRow is one filter: a label and a row of choices, one selected. */
function ChipRow<T extends string>(props: {
  label: string;
  values: readonly T[];
  selected: T;
  name: (v: T) => string;
  line: Line;
  onSelect: (v: T) => void;
}) {
  return (
    <View style={styles.filter}>
      <Text style={styles.filterLabel}>{props.label}</Text>
      <View style={styles.chips}>
        {props.values.map((v) => {
          const on = v === props.selected;
          return (
            <Pressable
              key={v}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              onPress={() => props.onSelect(v)}
              style={[styles.chip, on && { borderColor: props.line.color, backgroundColor: props.line.soft }]}
            >
              <Text style={[styles.chipText, on && { color: props.line.edge }]}>{props.name(v)}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

/** ProgramCard shows one programme's facts and its two ways forward: enrol, or ask the provider's advisor. */
function ProgramCard(props: { program: PrepProgram; line: Line; locale: Locale }) {
  const { program: p, line, locale } = props;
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
          <View style={[styles.badge, { backgroundColor: line.soft }]}>
            <Text style={[styles.badgeText, { color: line.edge }]}>{COPY.partner[locale]}</Text>
          </View>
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
      <Button label={COPY.enrol[locale]} onPress={() => void Linking.openURL(p.enrolUrl(locale))} />
      {provider.advisorUrl && (
        <Button label={COPY.advisor[locale]} tone={ButtonTone.Quiet} onPress={() => void Linking.openURL(provider.advisorUrl?.(locale) ?? '')} />
      )}
      <Text style={styles.checked}>{fill(COPY.checked[locale], { d: dayLabel(p.checked, locale) })}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: { fontSize: 12, fontWeight: '800', letterSpacing: 0.3 },
  body: { fontSize: 14, lineHeight: 20, color: UI.muted },
  meta: { fontSize: 12, color: UI.muted },
  screen: { flex: 1, backgroundColor: UI.bg },
  top: { flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 12, paddingTop: 10 },
  close: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: UI.surface },
  closeText: { fontSize: 18, color: UI.muted },
  list: { paddingHorizontal: 20, paddingBottom: 32, gap: 10, width: '100%', maxWidth: 640, alignSelf: 'center' },
  heading: { fontSize: 24, fontWeight: '800', color: UI.ink },
  filter: { gap: 6, marginTop: 4 },
  filterLabel: { fontSize: 12, fontWeight: '700', color: UI.muted },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderRadius: 999, borderWidth: 1.5, borderColor: UI.line, backgroundColor: UI.surface, paddingHorizontal: 12, paddingVertical: 6 },
  chipText: { fontSize: 13, fontWeight: '700', color: UI.muted },
  program: { borderRadius: 16, borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface, padding: 14, gap: 8, marginTop: 6 },
  providerRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  provider: { fontSize: 13, fontWeight: '800', color: UI.ink },
  badge: { borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  programTitle: { fontSize: 17, fontWeight: '800', color: UI.ink },
  facts: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  fact: { borderRadius: 8, backgroundColor: UI.bg, paddingHorizontal: 8, paddingVertical: 4 },
  factText: { fontSize: 12, fontWeight: '600', color: UI.ink },
  checked: { fontSize: 11, color: UI.muted, textAlign: 'right' },
  none: { fontSize: 14, lineHeight: 20, color: UI.muted, textAlign: 'center', paddingVertical: 24 },
  footer: { fontSize: 12, lineHeight: 17, color: UI.muted, textAlign: 'center', marginTop: 8 },
});
