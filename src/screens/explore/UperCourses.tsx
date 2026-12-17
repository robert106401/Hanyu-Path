import { Cover } from './Cover';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ChipRow } from '../../components/ChipRow';
import { Text } from '../../components/Text';
import type { Gloss, Locale } from '../../content/types';
import { UperLink, uperUrl } from '../../partners/uper';
import { ClassSize, upcomingClasses, uperClassUrl, type UperClass } from '../../partners/uperClasses';
import { useUperData } from '../../partners/uperFeed';
import { UI, RADIUS, SPACE } from '../../theme';
import { openOutbound } from '../../analytics/usageData';
import { Outbound } from '../../analytics/events';

const COPY = {
  partner: { en: 'Official partner', id: 'Mitra resmi' },
  intro: {
    en: 'Live online HSK 1–4 classes in WIB evenings and weekends. Tap a class to see it and enrol on UPER’s site.',
    id: 'Kelas HSK 1–4 online live pada malam hari dan akhir pekan (WIB). Ketuk kelas untuk melihat dan mendaftar di situs UPER.',
  },
  level: { en: 'Level', id: 'Level' },
  format: { en: 'Class type', id: 'Jenis kelas' },
  standardShort: { en: 'Standard (10–15)', id: 'Standar (10–15)' },
  smallShort: { en: 'Small group (4–6)', id: 'Kelompok kecil (4–6)' },
  none: {
    en: 'No upcoming classes match. Try another level or class type.',
    id: 'Tidak ada kelas yang cocok. Coba level atau jenis kelas lain.',
  },
  all: { en: 'All', id: 'Semua' },
  standard: { en: 'Class of 10–15', id: 'Kelas 10–15 orang' },
  small: { en: 'Small group of 4–6', id: 'Kelompok kecil 4–6 orang' },
  oneToOne: { en: 'One-to-one', id: 'Privat' },
  teacher: { en: 'Teacher from China', id: 'Guru dari Tiongkok' },
  starts: { en: 'Starts {d}', id: 'Mulai {d}' },
  flexible: {
    en: 'Schedule set with an advisor',
    id: 'Jadwal diatur bersama konsultan',
  },
  lessons: { en: '{n} lessons × 45 min', id: '{n} pertemuan × 45 menit' },
  perLesson: { en: '{p} per lesson', id: '{p} per pertemuan' },
  standardPrice: { en: 'Standard price {p}', id: 'Harga standar {p}' },
  save: { en: 'Save {p}', id: 'Hemat {p}' },
  view: { en: 'View class', id: 'Lihat kelas' },
  all_classes: {
    en: 'All classes on UPER’s site',
    id: 'Semua kelas di situs UPER',
  },
  advice: {
    en: 'Not sure which class? Get course advice',
    id: 'Bingung pilih kelas? Minta saran',
  },
  checked: {
    en: 'Classes and prices as listed by UPER on {d}. UPER’s page has the current details.',
    id: 'Kelas dan harga sesuai daftar UPER pada {d}. Halaman UPER memuat info terbaru.',
  },
} as const satisfies Record<string, Gloss>;

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ''));

const SIZE_LABEL: Record<ClassSize, Gloss> = {
  standard: COPY.standard,
  small: COPY.small,
  oneToOne: COPY.oneToOne,
};
const DAY: Record<Locale, readonly string[]> = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  id: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
};

/** ALL is the level filter value that keeps every class. */
const ALL = 'all';
type LevelFilter = UperClass['level'] | typeof ALL;
type SizeFilter = ClassSize | typeof ALL;
const SIZES: readonly SizeFilter[] = [ALL, ClassSize.Standard, ClassSize.Small, ClassSize.OneToOne];
const SIZE_SHORT: Record<ClassSize, Gloss> = {
  standard: COPY.standardShort,
  small: COPY.smallShort,
  oneToOne: COPY.oneToOne,
};

/** Filters is what the class list is narrowed to: an HSK level and a class type. */
type Filters = { level: LevelFilter; size: SizeFilter };

const dayLabel = (iso: string, locale: Locale) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const rupiah = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;
const today = () => new Date().toISOString().slice(0, 10);

/**
 * UperCourses is Explore's Courses section: UPER Education's live online HSK classes, one card a
 * class, filtered by level and class type. Each card opens that class's own enrolment page on UPER's site.
 */
export function UperCourses(props: { locale: Locale }) {
  const { locale } = props;
  const [filters, setFilters] = useState<Filters>({ level: ALL, size: ALL });
  const { classes, classesChecked } = useUperData();
  const upcoming = upcomingClasses(classes, today());
  const levels: readonly LevelFilter[] = [ALL, ...[...new Set(upcoming.map((c) => c.level))].sort((a, b) => a - b)];
  const shown = upcoming.filter(
    (c) => (filters.level === ALL || c.level === filters.level) && (filters.size === ALL || c.size === filters.size),
  );
  return (
    <View style={styles.wrap}>
      <View style={styles.providerRow}>
        <Text style={styles.provider}>UPER Education</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{COPY.partner[locale]}</Text>
        </View>
      </View>
      <Text style={styles.body}>{COPY.intro[locale]}</Text>
      <ChipRow
        label={COPY.level[locale]}
        values={levels}
        selected={filters.level}
        name={(v) => (v === ALL ? COPY.all[locale] : `HSK ${v}`)}
        onSelect={(level) => setFilters({ ...filters, level })}
      />
      <ChipRow
        label={COPY.format[locale]}
        values={SIZES}
        selected={filters.size}
        name={(v) => (v === ALL ? COPY.all : SIZE_SHORT[v])[locale]}
        onSelect={(size) => setFilters({ ...filters, size })}
      />
      {shown.map((c) => (
        <ClassCard key={c.path} item={c} locale={locale} />
      ))}
      {shown.length === 0 && <Text style={styles.none}>{COPY.none[locale]}</Text>}
      <Pressable accessibilityRole="link" onPress={() => openOutbound(Outbound.UperCourses, uperUrl(UperLink.Classes, locale))} style={styles.linkRow}>
        <Text style={styles.link}>{COPY.all_classes[locale]} →</Text>
      </Pressable>
      <Pressable
        accessibilityRole="link"
        onPress={() => openOutbound(Outbound.UperCourseAdvice, uperUrl(UperLink.CourseAdvice, locale))}
        style={styles.linkRow}
      >
        <Text style={styles.link}>{COPY.advice[locale]} →</Text>
      </Pressable>
      <Text style={styles.note}>
        {fill(COPY.checked[locale], {
          d: dayLabel(classesChecked, locale),
        })}
      </Text>
    </View>
  );
}

/** ClassCard is one class: level and size, when it runs, how long, the price, and a way to its page. */
function ClassCard(props: { item: UperClass; locale: Locale }) {
  const { item: c, locale } = props;
  const when = c.sessions?.map((s) => `${s.days.map((d) => DAY[locale][d]).join(', ')} ${s.time}`).join(' · ');
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={`HSK ${c.level} · ${SIZE_LABEL[c.size][locale]} · ${COPY.view[locale]}`}
      onPress={() => openOutbound(Outbound.UperClass, uperClassUrl(c, locale))}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.summary}>
        <View style={styles.details}>
          <View style={styles.cardTop}>
            <Text style={styles.level}>HSK {c.level}</Text>
            <Text style={styles.size}>{SIZE_LABEL[c.size][locale]}</Text>
          </View>
          {c.teacherFromChina && (
            <View style={styles.teacher}>
              <Text style={styles.teacherText}>{COPY.teacher[locale]}</Text>
            </View>
          )}
          <Text style={styles.when}>{c.starts ? fill(COPY.starts[locale], { d: dayLabel(c.starts, locale) }) : COPY.flexible[locale]}</Text>
          {when && <Text style={styles.meta}>{when} WIB</Text>}
          <Text style={styles.meta}>
            {fill(COPY.lessons[locale], { n: c.lessons })}
          </Text>
        </View>
        <Cover kind={c.size} />
      </View>
      <View style={styles.cardFoot}>
        <View>
          <Text style={styles.price}>{rupiah(c.price)}</Text>
          {c.standardPrice && c.standardPrice > c.price && (
            <View style={styles.saving}>
              <Text
                style={styles.standardPrice}
                accessibilityLabel={fill(COPY.standardPrice[locale], { p: rupiah(c.standardPrice) })}
              >
                {rupiah(c.standardPrice)}
              </Text>
              <Text style={styles.save}>{fill(COPY.save[locale], { p: rupiah(c.standardPrice - c.price) })}</Text>
            </View>
          )}
          <Text style={styles.meta}>{fill(COPY.perLesson[locale], { p: rupiah(Math.round(c.price / c.lessons)) })}</Text>
        </View>
        <Text style={styles.view}>{COPY.view[locale]} →</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.sm,
    flexWrap: 'wrap',
  },
  provider: { fontSize: 15, fontWeight: '800', color: UI.ink },
  badge: {
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACE.sm,
    paddingVertical: SPACE.xxs,
    backgroundColor: UI.primarySoft,
  },
  badgeText: { fontSize: 11, fontWeight: '700', color: UI.primaryInk },
  body: { fontSize: 14, lineHeight: 20, color: UI.muted },
  card: {
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  pressed: { opacity: 0.85 },
  summary: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingTop: SPACE.xs },
  details: { flex: 1 },
  cardTop: { flexDirection: 'row', alignItems: 'baseline', gap: SPACE.sm },
  level: { fontSize: 17, fontWeight: '800', color: UI.ink },
  size: { fontSize: 13, fontWeight: '700', color: UI.muted },
  // Teachers from China are what sets these classes apart (Hui 12-17), so it is a tag, not a line of small print.
  teacher: { alignSelf: 'flex-start', marginTop: 3, borderRadius: RADIUS.pill, borderWidth: 1, borderColor: UI.primary, paddingHorizontal: SPACE.sm, paddingVertical: 1, backgroundColor: UI.primarySoft },
  teacherText: { fontSize: 13, fontWeight: '800', color: UI.ink },
  when: { fontSize: 14, fontWeight: '700', color: UI.ink, marginTop: SPACE.xxs },
  meta: { fontSize: 13, color: UI.muted },
  cardFoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACE.xxs,
  },
  price: { fontSize: 15, fontWeight: '800', color: UI.ink },
  saving: { flexDirection: 'row', alignItems: 'baseline', gap: 6, flexWrap: 'wrap', marginTop: 1 },
  standardPrice: { fontSize: 13, color: UI.muted, textDecorationLine: 'line-through' },
  save: { fontSize: 13, fontWeight: '800', color: UI.goldInk },
  view: { fontSize: 14, fontWeight: '800', color: UI.primaryInk },
  linkRow: { paddingVertical: SPACE.xs },
  link: { fontSize: 14, fontWeight: '700', color: UI.primaryInk },
  none: {
    fontSize: 14,
    lineHeight: 20,
    color: UI.muted,
    textAlign: 'center',
    paddingVertical: SPACE.lg,
  },
  note: { fontSize: 13, lineHeight: 17, color: UI.muted },
});
