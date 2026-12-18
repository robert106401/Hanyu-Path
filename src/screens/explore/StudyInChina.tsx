import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ActionCard, PRIMARY_TONE } from '../../components/ActionCard';
import { ChipRow } from '../../components/ChipRow';
import { NavButton, NavKind } from '../../components/NavButton';
import { Text } from '../../components/Text';
import { Button, Chip } from '../../components/ui';
import type { Gloss, Locale } from '../../content/types';
import { DeadlineKind, Degree, LibraryKind, libraryCount, type CheckResult, type Scholarship, type StudyLibrary } from '../../partners/studyAdvice';
import { uperWhatsApp } from '../../partners/uper';
import { SAMPLE_STUDY_LIBRARY } from '../../partners/studyAdviceSample';
import { useUperData } from '../../partners/uperFeed';
import { UI, RADIUS, SPACE } from '../../theme';
import type { LearnerFacts } from './ScholarshipCheck';
import { openOutbound } from '../../analytics/usageData';
import { Outbound } from '../../analytics/events';
import { Toggle } from '../../components/Toggle';

const COPY = {
  checkTag: { en: 'Free · 5 questions · instant report', id: 'Gratis · 5 pertanyaan · laporan langsung' },
  checkTitle: { en: 'Scholarship check', id: 'Cek beasiswa' },
  checkBody: {
    en: 'See right away what you still need: your Chinese level, the CSCA, and scholarships that may fit.',
    id: 'Langsung lihat apa yang masih kamu perlukan: level Mandarin, CSCA, dan beasiswa yang mungkin cocok.',
  },
  checkStart: { en: 'Start the check', id: 'Mulai cek' },
  checkAgainNote: { en: 'Your last check: {d}', id: 'Cek terakhirmu: {d}' },
  checkOpen: { en: 'See your report', id: 'Lihat laporanmu' },
  reportTag: { en: 'Official partner · UPER Education', id: 'Mitra resmi · UPER Education' },
  reportTitle: { en: 'Personal study-in-China report', id: 'Laporan pribadi kuliah di Tiongkok' },
  reportBody: {
    en: 'An advisor assesses three things: your Chinese, your major and career, and how ready you are for life in China.',
    id: 'Konsultan menilai tiga hal: Mandarin-mu, jurusan dan karier, serta kesiapanmu hidup di Tiongkok.',
  },
  reportCta: { en: 'How it works', id: 'Cara kerjanya' },
  libraryHead: { en: 'Find and compare', id: 'Cari dan bandingkan' },
  scholarships: { en: 'Scholarships', id: 'Beasiswa' },
  universities: { en: 'Universities & majors', id: 'Universitas & jurusan' },
  news: { en: 'Admission news', id: 'Kabar penerimaan' },
  scholarshipsDetail: { en: 'Who can apply, what is covered, deadlines', id: 'Siapa yang bisa daftar, cakupan, tenggat' },
  universitiesDetail: { en: 'Cities, majors, language of teaching', id: 'Kota, jurusan, bahasa pengantar' },
  newsDetail: { en: 'Policy and admission updates', id: 'Kabar kebijakan dan penerimaan' },
  listed: { en: '{n} listed', id: '{n} tercantum' },
  soon: { en: 'Coming soon', id: 'Segera hadir' },
  dataBy: {
    en: 'Data from UPER Education, updated {d}.',
    id: 'Data dari UPER Education, diperbarui {d}.',
  },
  dataSoon: {
    en: 'UPER Education is adding this data and keeps it up to date.',
    id: 'UPER Education sedang menambahkan data ini dan terus memperbaruinya.',
  },
  // Advice page
  adviceTitle: { en: 'Personal study-in-China report', id: 'Laporan pribadi kuliah di Tiongkok' },
  adviceLead: {
    en: 'UPER Education’s advisors prepare it for you. We connect you; UPER sets the price and delivers the report.',
    id: 'Konsultan UPER Education menyiapkannya untukmu. Kami menghubungkanmu; UPER menetapkan harga dan menyerahkan laporannya.',
  },
  threeHead: { en: 'Three assessments', id: 'Tiga penilaian' },
  language: { en: 'Chinese', id: 'Mandarin' },
  languageBody: {
    en: 'Ready from your progress: {level}{words}, plus your mock exam results.',
    id: 'Sudah ada dari kemajuanmu: {level}{words}, ditambah hasil simulasi ujianmu.',
  },
  languageNone: { en: 'Not started', id: 'Belum mulai' },
  fromApp: { en: 'From Mandarin Lines', id: 'Dari Mandarin Lines' },
  major: { en: 'Major and career', id: 'Jurusan dan karier' },
  majorBody: {
    en: 'A questionnaire and a talk with an advisor about what to study and where it can lead.',
    id: 'Kuesioner dan obrolan dengan konsultan tentang jurusan dan arah kariermu.',
  },
  life: { en: 'Life in China', id: 'Hidup di Tiongkok' },
  lifeBody: {
    en: 'How ready you are for studying, living and daily life in China.',
    id: 'Seberapa siap kamu untuk belajar, tinggal, dan menjalani keseharian di Tiongkok.',
  },
  byAdvisor: { en: 'With an advisor', id: 'Bersama konsultan' },
  howHead: { en: 'How it works', id: 'Cara kerjanya' },
  how1: { en: 'Message UPER on WhatsApp.', id: 'Kirim pesan ke UPER lewat WhatsApp.' },
  how2: { en: 'Fill in two short questionnaires and talk with an advisor.', id: 'Isi dua kuesioner singkat dan bicara dengan konsultan.' },
  how3: { en: 'Get your report and a plan for your applications.', id: 'Terima laporan dan rencana pendaftaranmu.' },
  share: { en: 'Send my learning summary to UPER', id: 'Kirim ringkasan belajarku ke UPER' },
  shareBody: {
    en: 'Adds your HSK level and words learned to the message, so the advisor can skip the language test.',
    id: 'Menambahkan level HSK dan jumlah kata ke pesan, jadi konsultan tak perlu tes bahasa lagi.',
  },
  book: { en: 'Book on WhatsApp', id: 'Pesan lewat WhatsApp' },
  priceNote: { en: 'UPER tells you the price and timing before you decide.', id: 'UPER memberi tahu harga dan waktunya sebelum kamu memutuskan.' },
  greeting: {
    en: "Hi UPER, I'm learning Chinese on Mandarin Lines and I'd like a personal study-in-China report.",
    id: 'Halo UPER, saya belajar Mandarin di Mandarin Lines dan ingin laporan pribadi kuliah di Tiongkok.',
  },
  summaryLine: { en: 'My Chinese: {level}{words}.', id: 'Mandarin saya: {level}{words}.' },
  words: { en: ', {n} words learned', id: ', {n} kata dipelajari' },
  // Library
  sample: { en: 'Sample', id: 'Contoh' },
  sampleNote: {
    en: 'Design preview with made-up entries. Real data comes from UPER Education.',
    id: 'Pratinjau desain dengan data contoh. Data asli dari UPER Education.',
  },
  emptyHead: { en: 'Coming soon', id: 'Segera hadir' },
  degree: { en: 'Degree', id: 'Jenjang' },
  all: { en: 'All', id: 'Semua' },
  bachelor: { en: "Bachelor's", id: 'S1' },
  master: { en: "Master's", id: 'S2' },
  doctorate: { en: 'PhD', id: 'S3' },
  languageYear: { en: 'Chinese year', id: 'Tahun bahasa' },
  hskMin: { en: 'HSK {n}+', id: 'HSK {n}+' },
  applyBy: { en: 'Apply by {d}', id: 'Daftar sebelum {d}' },
  rolling: { en: 'No fixed deadline', id: 'Tanpa tenggat tetap' },
  save: { en: 'Save', id: 'Simpan' },
  saved: { en: 'Saved', id: 'Tersimpan' },
  remind: { en: 'Remind me', id: 'Ingatkan aku' },
  reminding: { en: 'Reminder on', id: 'Pengingat aktif' },
  plus: { en: 'Plus', id: 'Plus' },
  details: { en: 'Details', id: 'Rincian' },
  source: { en: 'Official notice', id: 'Pengumuman resmi' },
  checked: { en: 'Checked {d}', id: 'Dicek {d}' },
} as const satisfies Record<string, Gloss>;

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ''));

const dayLabel = (iso: string, locale: Locale) =>
  new Date(iso.length === 10 ? `${iso}T00:00:00` : iso).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

/** STUDY_IN_CHINA is Explore's Study in China section label. */
export const STUDY_IN_CHINA: Gloss = { en: 'Study in China', id: 'Kuliah di Tiongkok' };

/**
 * useStudyLibrary gives the library to show: UPER's live data, or on the web with ?preview=study
 * the made-up sample set, so designs can be reviewed before UPER's data arrives.
 */
export function useStudyLibrary(): StudyLibrary {
  const { library } = useUperData();
  const search = (globalThis as { location?: { search?: string } }).location?.search ?? '';
  return search.includes('preview=study') ? SAMPLE_STUDY_LIBRARY : library;
}

/** StudyPage is the part of Study in China on screen: the hub, the personal report page, or one library shelf. */
export const StudyPage = { Hub: 'hub', Advice: 'advice' } as const;
export type StudyPage = (typeof StudyPage)[keyof typeof StudyPage] | LibraryKind;

const SHELF: Record<LibraryKind, { title: Gloss; detail: Gloss }> = {
  scholarships: { title: COPY.scholarships, detail: COPY.scholarshipsDetail },
  universities: { title: COPY.universities, detail: COPY.universitiesDetail },
  news: { title: COPY.news, detail: COPY.newsDetail },
};

const levelText = (facts: LearnerFacts, locale: Locale) =>
  facts.passedLevel > 0 ? `HSK ${facts.passedLevel}` : facts.words > 0 ? `HSK ${Math.max(facts.studyingLevel, 1)} (${locale === 'id' ? 'sedang belajar' : 'studying'})` : COPY.languageNone[locale];

/**
 * StudyHub is the first page of Explore's Study in China: the free scholarship check on top
 * (the way in for most learners), UPER's personal report below it, then the library shelves UPER
 * keeps up to date. One main action a card, so the page stays light.
 */
export function StudyHub(props: {
  locale: Locale;
  library: StudyLibrary;
  lastCheck: CheckResult | null;
  onCheck: () => void;
  onReport: () => void;
  onOpen: (page: StudyPage) => void;
}) {
  const { locale, library, lastCheck } = props;
  return (
    <View>
      <ActionCard
        tag={COPY.checkTag[locale]}
        title={COPY.checkTitle[locale]}
        body={COPY.checkBody[locale]}
        note={lastCheck ? fill(COPY.checkAgainNote[locale], { d: dayLabel(lastCheck.at, locale) }) : undefined}
        action={(lastCheck ? COPY.checkOpen : COPY.checkStart)[locale]}
        tone={PRIMARY_TONE}
        onPress={lastCheck ? props.onReport : props.onCheck}
      />
      <ActionCard
        tag={COPY.reportTag[locale]}
        title={COPY.reportTitle[locale]}
        body={COPY.reportBody[locale]}
        action={COPY.reportCta[locale]}
        tone={PRIMARY_TONE}
        onPress={() => props.onOpen(StudyPage.Advice)}
      />
      <Text style={styles.sectionHead}>{COPY.libraryHead[locale]}</Text>
      <View style={styles.rows}>
        {Object.values(LibraryKind).map((kind) => {
          const count = libraryCount(library, kind);
          return (
            <Pressable
              key={kind}
              accessibilityRole="button"
              onPress={() => props.onOpen(kind)}
              style={({ pressed }) => [styles.row, pressed && styles.pressed]}
            >
              <View style={styles.flex}>
                <Text style={styles.rowTitle}>{SHELF[kind].title[locale]}</Text>
                <Text style={styles.rowDetail}>{SHELF[kind].detail[locale]}</Text>
              </View>
              <Text style={styles.rowCount}>{count > 0 ? fill(COPY.listed[locale], { n: count }) : COPY.soon[locale]}</Text>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={styles.footer}>{library.updated ? fill(COPY.dataBy[locale], { d: dayLabel(library.updated, locale) }) : COPY.dataSoon[locale]}</Text>
    </View>
  );
}

/** SubPageTop is the back arrow and title at the top of a Study in China sub-page. */
function SubPageTop(props: { locale: Locale; title: string; onBack: () => void }) {
  return (
    <View style={styles.subTop}>
      <NavButton kind={NavKind.Back} locale={props.locale} onPress={props.onBack} />
      <Text style={styles.subTitle} accessibilityRole="header">
        {props.title}
      </Text>
    </View>
  );
}

/**
 * AdvicePage explains UPER's personal study-in-China report: the three assessments (the Chinese
 * one comes ready from the learner's progress), how it works, and a WhatsApp booking. The learner
 * chooses whether their learning summary goes into the message; it is off until they turn it on.
 */
export function AdvicePage(props: { locale: Locale; facts: LearnerFacts; onBack: () => void }) {
  const { locale, facts } = props;
  const [share, setShare] = useState(false);
  const level = levelText(facts, locale);
  const words = facts.words > 0 ? fill(COPY.words[locale], { n: facts.words }) : '';
  const message = share
    ? `${COPY.greeting[locale]} ${fill(COPY.summaryLine[locale], { level, words })}`
    : COPY.greeting[locale];
  const assessments = [
    { title: COPY.language, body: fill(COPY.languageBody[locale], { level, words }), tag: COPY.fromApp },
    { title: COPY.major, body: COPY.majorBody[locale], tag: COPY.byAdvisor },
    { title: COPY.life, body: COPY.lifeBody[locale], tag: COPY.byAdvisor },
  ];
  return (
    <View>
      <SubPageTop locale={locale} title={COPY.adviceTitle[locale]} onBack={props.onBack} />
      <Text style={styles.lead}>{COPY.adviceLead[locale]}</Text>
      <Text style={styles.sectionHead}>{COPY.threeHead[locale]}</Text>
      <View style={styles.rows}>
        {assessments.map((a, i) => (
          <View key={a.title.en} style={styles.assess}>
            <Text style={styles.num}>{i + 1}</Text>
            <View style={styles.flex}>
              <Text style={styles.tagLine}>{a.tag[locale]}</Text>
              <Text style={styles.rowTitle}>{a.title[locale]}</Text>
              <Text style={styles.rowDetail}>{a.body}</Text>
            </View>
          </View>
        ))}
      </View>
      <Text style={styles.sectionHead}>{COPY.howHead[locale]}</Text>
      {[COPY.how1, COPY.how2, COPY.how3].map((h, i) => (
        <Text key={h.en} style={styles.how}>
          {i + 1}. {h[locale]}
        </Text>
      ))}
      <View style={styles.shareRow}>
        <View style={styles.flex}>
          <Text style={styles.rowTitle}>{COPY.share[locale]}</Text>
          <Text style={styles.rowDetail}>{COPY.shareBody[locale]}</Text>
        </View>
        <Toggle value={share} onChange={setShare} label={COPY.share[locale]} />
      </View>
      <View style={styles.cta}>
        <Button label={COPY.book[locale]} onPress={() => openOutbound(Outbound.UperWhatsApp, uperWhatsApp(message))} />
      </View>
      <Text style={styles.footer}>{COPY.priceNote[locale]}</Text>
    </View>
  );
}

type DegreeFilter = Degree | 'all';
const DEGREE_LABEL: Record<Degree, Gloss> = {
  bachelor: COPY.bachelor,
  master: COPY.master,
  doctorate: COPY.doctorate,
  language: COPY.languageYear,
};

/**
 * LibraryPage is one shelf of the study library: scholarships (filtered by degree), universities
 * or admission news, as UPER supplies them. Reading is free; saving and deadline reminders are
 * Plus features (open to everyone during the User Trial). Until UPER's data arrives it says so.
 */
export function LibraryPage(props: { locale: Locale; kind: LibraryKind; library: StudyLibrary; onBack: () => void }) {
  const { locale, kind, library } = props;
  const [degree, setDegree] = useState<DegreeFilter>('all');
  const count = libraryCount(library, kind);
  return (
    <View>
      <SubPageTop locale={locale} title={SHELF[kind].title[locale]} onBack={props.onBack} />
      {library.sample && <Text style={styles.sampleNote}>{COPY.sampleNote[locale]}</Text>}
      {count === 0 && (
        <View style={styles.empty}>
          <Text style={styles.rowTitle}>{COPY.emptyHead[locale]}</Text>
          <Text style={styles.rowDetail}>{COPY.dataSoon[locale]}</Text>
        </View>
      )}
      {kind === LibraryKind.Scholarships && count > 0 && (
        <>
          <ChipRow
            label={COPY.degree[locale]}
            values={['all', ...Object.values(Degree)] as readonly DegreeFilter[]}
            selected={degree}
            name={(v) => (v === 'all' ? COPY.all : DEGREE_LABEL[v])[locale]}
            onSelect={setDegree}
          />
          {library.scholarships
            .filter((s) => degree === 'all' || s.degrees.includes(degree))
            .map((s) => (
              <ScholarshipCard key={s.id} item={s} locale={locale} sample={library.sample} />
            ))}
        </>
      )}
      {kind === LibraryKind.Universities &&
        library.universities.map((u) => (
          <View key={u.id} style={styles.card}>
            {library.sample && <Chip label={COPY.sample[locale]} bg={UI.line} ink={UI.muted} />}
            <Text style={styles.cardTitle}>
              {u.name[locale]} <Text style={styles.zh}>{u.zh}</Text>
            </Text>
            <Text style={styles.rowDetail}>
              {u.city[locale]} · {u.teaching[locale]}
              {u.minHsk ? ` · ${fill(COPY.hskMin[locale], { n: u.minHsk })}` : ''}
            </Text>
            <Text style={styles.cardBody}>{u.majors.map((m) => m[locale]).join(' · ')}</Text>
            <CardFoot locale={locale} url={u.url} label={COPY.details[locale]} checked={u.checked} />
          </View>
        ))}
      {kind === LibraryKind.News &&
        library.news.map((n) => (
          <View key={n.id} style={styles.card}>
            {library.sample && <Chip label={COPY.sample[locale]} bg={UI.line} ink={UI.muted} />}
            <Text style={styles.meta}>{dayLabel(n.date, locale)}</Text>
            <Text style={styles.cardTitle}>{n.title[locale]}</Text>
            <Text style={styles.cardBody}>{n.summary[locale]}</Text>
            <CardFoot locale={locale} url={n.source} label={COPY.source[locale]} />
          </View>
        ))}
    </View>
  );
}

/** ScholarshipCard shows one scholarship's facts, the Plus actions (save, remind), and the link to UPER's details. */
function ScholarshipCard(props: { item: Scholarship; locale: Locale; sample: boolean }) {
  const { item: s, locale } = props;
  const [marks, setMarks] = useState({ saved: false, remind: false });
  return (
    <View style={styles.card}>
      {props.sample && <Chip label={COPY.sample[locale]} bg={UI.line} ink={UI.muted} />}
      <View style={styles.titleRow}>
        <Text style={[styles.cardTitle, styles.flex]}>{s.name[locale]}</Text>
        {s.deadline.kind === DeadlineKind.Date && <Text style={styles.deadline}>{fill(COPY.applyBy[locale], { d: dayLabel(s.deadline.date, locale) })}</Text>}
        {s.deadline.kind === DeadlineKind.Rolling && <Text style={styles.deadline}>{COPY.rolling[locale]}</Text>}
      </View>
      <Text style={styles.rowDetail}>
        {s.sponsor[locale]} · {s.degrees.map((d) => DEGREE_LABEL[d][locale]).join(', ')}
        {s.minHsk ? ` · ${fill(COPY.hskMin[locale], { n: s.minHsk })}` : ''}
      </Text>
      <Text style={styles.cardBody}>{s.covers[locale]}</Text>
      <View style={styles.plusRow}>
        <PlusToggle
          label={(marks.saved ? COPY.saved : COPY.save)[locale]}
          on={marks.saved}
          locale={locale}
          onPress={() => setMarks({ ...marks, saved: !marks.saved })}
        />
        {s.deadline.kind === DeadlineKind.Date && (
          <PlusToggle
            label={(marks.remind ? COPY.reminding : COPY.remind)[locale]}
            on={marks.remind}
            locale={locale}
            onPress={() => setMarks({ ...marks, remind: !marks.remind })}
          />
        )}
      </View>
      <CardFoot locale={locale} url={s.url} label={COPY.details[locale]} checked={s.checked} />
    </View>
  );
}

/** PlusToggle is a small outlined action that belongs to Plus, marked with the plan's name. */
function PlusToggle(props: { label: string; on: boolean; locale: Locale; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: props.on }}
      onPress={props.onPress}
      style={({ pressed }) => [styles.plusToggle, props.on && styles.plusToggleOn, pressed && styles.pressed]}
    >
      <Text style={[styles.plusLabel, props.on && styles.plusLabelOn]}>{props.label}</Text>
      <Text style={styles.plusTag}>{COPY.plus[props.locale]}</Text>
    </Pressable>
  );
}

/** CardFoot is a library card's bottom line: when UPER last checked it, and the link out. */
function CardFoot(props: { locale: Locale; url: string; label: string; checked?: string }) {
  return (
    <View style={styles.foot}>
      <Text style={styles.meta}>{props.checked ? fill(COPY.checked[props.locale], { d: dayLabel(props.checked, props.locale) }) : ''}</Text>
      <Pressable accessibilityRole="link" onPress={() => openOutbound(Outbound.StudyLibrary, props.url)} hitSlop={8}>
        <Text style={styles.link}>{props.label} →</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  pressed: { opacity: 0.85 },
  sectionHead: { marginTop: SPACE.xxl, marginBottom: 6, fontSize: 13, fontWeight: '700', color: UI.muted, textTransform: 'uppercase', letterSpacing: 0.4 },
  rows: { borderRadius: RADIUS.lg, borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: SPACE.md, borderBottomWidth: 1, borderBottomColor: UI.line },
  rowTitle: { fontSize: 15, fontWeight: '700', color: UI.ink },
  rowDetail: { marginTop: SPACE.xxs, fontSize: 13, lineHeight: 18, color: UI.muted },
  rowCount: { fontSize: 13, color: UI.muted },
  chevron: { fontSize: 20, color: UI.muted },
  footer: { marginTop: 10, fontSize: 13, lineHeight: 17, color: UI.muted },
  subTop: { flexDirection: 'row', alignItems: 'center', gap: SPACE.xs, marginLeft: -10, marginBottom: 6 },
  subTitle: { flex: 1, fontSize: 22, fontWeight: '800', color: UI.ink },
  lead: { fontSize: 14, lineHeight: 20, color: UI.muted },
  assess: { flexDirection: 'row', gap: SPACE.md, padding: 14, borderBottomWidth: 1, borderBottomColor: UI.line },
  num: { width: 22, fontSize: 17, fontWeight: '800', color: UI.primaryInk },
  tagLine: { fontSize: 13, fontWeight: '700', color: UI.primaryInk },
  how: { fontSize: 14, lineHeight: 22, color: UI.ink },
  shareRow: { marginTop: 18, flexDirection: 'row', alignItems: 'center', gap: SPACE.md },
  cta: { marginTop: 18 },
  sampleNote: {
    marginBottom: SPACE.xs,
    fontSize: 13,
    lineHeight: 17,
    color: UI.muted,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: UI.lineEdge,
    padding: 10,
  },
  empty: { marginTop: SPACE.md, padding: SPACE.lg, borderRadius: RADIUS.lg, borderWidth: 1, borderStyle: 'dashed', borderColor: UI.lineEdge },
  card: { marginTop: SPACE.md, gap: SPACE.xs, padding: 14, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  cardTitle: { fontSize: 15, fontWeight: '800', color: UI.ink },
  zh: { fontSize: 15, fontWeight: '600', color: UI.muted },
  cardBody: { fontSize: 14, lineHeight: 20, color: UI.ink },
  deadline: { fontSize: 13, fontWeight: '700', color: UI.muted, textAlign: 'right' },
  meta: { fontSize: 13, color: UI.muted },
  plusRow: { flexDirection: 'row', gap: SPACE.sm, marginTop: 6 },
  plusToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: RADIUS.pill,
    borderWidth: 1.5,
    borderColor: UI.line,
    paddingHorizontal: SPACE.md,
    paddingVertical: 5,
  },
  plusToggleOn: { borderColor: UI.primary, backgroundColor: UI.primarySoft },
  plusLabel: { fontSize: 13, fontWeight: '700', color: UI.ink },
  plusLabelOn: { color: UI.primaryInk },
  plusTag: { fontSize: 11, fontWeight: '800', color: UI.primaryInk },
  foot: { marginTop: SPACE.sm, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  link: { fontSize: 14, fontWeight: '700', color: UI.primaryInk },
});
