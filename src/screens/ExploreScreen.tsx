import { Cover } from './explore/Cover';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { ActionCard, PRIMARY_TONE } from '../components/ActionCard';
import { Text } from '../components/Text';
import { EXPLORE_LABEL } from '../components/TabBar';
import { ScreenHeader } from '../components/ui';
import type { Gloss, Locale } from '../content/types';
import { UperLink, uperUrl } from '../partners/uper';
import { UI } from '../theme';
import { PathwayList } from './explore/PathwayList';
import { UperCourses } from './explore/UperCourses';
import type { CheckResult } from '../partners/studyAdvice';
import type { LearnerFacts } from './explore/ScholarshipCheck';
import { AdvicePage, LibraryPage, STUDY_IN_CHINA, StudyHub, StudyPage, useStudyLibrary } from './explore/StudyInChina';
import { openOutbound, usageData } from '../analytics/usageData';
import { EventName, Outbound } from '../analytics/events';

/**
 * ExploreSection names Explore's parts: Study in China (scholarship check, UPER's personal report,
 * the study library), online courses, Express Line programmes (university
 * foundation years and study-in-China pathways, usually 3–6 months in China).
 */
export const ExploreSection = {
  Courses: 'courses',
  Express: 'express',
  Study: 'study',
} as const;
export type ExploreSection = (typeof ExploreSection)[keyof typeof ExploreSection];

const COPY = {
  subtitle: {
    en: 'Online classes, study-in-China programmes and advice from our partners.',
    id: 'Kelas online, program dan konsultasi kuliah di Tiongkok dari mitra kami.',
  },
  courses: { en: 'Courses', id: 'Kursus' },
  express: { en: 'Express Line', id: 'Jalur Ekspres' },
  adviceTag: {
    en: 'Official partner · UPER Education',
    id: 'Mitra resmi · UPER Education',
  },
  adviceTitle: {
    en: 'Talk to a study-in-China advisor',
    id: 'Konsultasi kuliah di Tiongkok',
  },
  adviceBody: {
    en: 'Universities, scholarships, HSK and CSCA, and your application: get advice before you choose a programme.',
    id: 'Universitas, beasiswa, HSK dan CSCA, serta pendaftaranmu: konsultasikan sebelum memilih program.',
  },
  adviceCta: { en: 'Chat on WhatsApp', id: 'Chat lewat WhatsApp' },
} as const satisfies Record<string, Gloss>;

const SECTION_LABEL: Record<ExploreSection, Gloss> = {
  study: STUDY_IN_CHINA,
  courses: COPY.courses,
  express: COPY.express,
};

/**
 * ExploreScreen is the bottom-bar tab for what lies beyond the lessons. Courses lists UPER
 * Education's live online classes; Express Line gathers intensive programmes that take learners
 * to China. Videos live under Review, beside word review and the mistake book.
 */
export function ExploreScreen(props: {
  locale: Locale;
  section: ExploreSection;
  /** page opens a Study in China sub-page straight away, such as a library shelf from the check's report. */
  page?: StudyPage;
  facts: LearnerFacts;
  lastCheck: CheckResult | null;
  onCheck: () => void;
  onReport: () => void;
}) {
  const { locale } = props;
  const [section, setSection] = useState(props.section);
  const [page, setPage] = useState<StudyPage>(props.page ?? StudyPage.Hub);
  // Sections and Study pages are counted as views, like tabs (docs/analytics.md).
  const openSection = (next: ExploreSection) => {
    usageData.track({ name: EventName.View, item: `explore.${next}` });
    setSection(next);
  };
  const openPage = (next: StudyPage) => {
    usageData.track({ name: EventName.View, item: `explore.study.${next}` });
    setPage(next);
  };
  const library = useStudyLibrary();
  if (section === ExploreSection.Study && page !== StudyPage.Hub) {
    const back = () => {
      usageData.enterScreen(`explore.study.${StudyPage.Hub}`);
      setPage(StudyPage.Hub);
    };
    return (
      <View style={styles.screen}>
        <ScrollView contentContainerStyle={styles.body}>
          {page === StudyPage.Advice ? (
            <AdvicePage locale={locale} facts={props.facts} onBack={back} />
          ) : (
            <LibraryPage locale={locale} kind={page} library={library} onBack={back} />
          )}
        </ScrollView>
      </View>
    );
  }
  return (
    <View style={styles.screen}>
      <ScreenHeader title={EXPLORE_LABEL[locale]} subtitle={COPY.subtitle[locale]} />
      <View style={styles.sections}>
        {Object.values(ExploreSection).map((s) => {
          const on = s === section;
          return (
            <Pressable
              key={s}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              onPress={() => openSection(s)}
              style={[styles.section, on && styles.sectionOn]}
            >
              <Text style={[styles.sectionText, on && styles.sectionTextOn]}>{SECTION_LABEL[s][locale]}</Text>
            </Pressable>
          );
        })}
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        {section === ExploreSection.Study && (
          <StudyHub
            locale={locale}
            library={library}
            lastCheck={props.lastCheck}
            onCheck={props.onCheck}
            onReport={props.onReport}
            onOpen={openPage}
          />
        )}
        {section === ExploreSection.Courses && <UperCourses locale={locale} />}
        {section === ExploreSection.Express && (
          <>
            <PathwayList locale={locale} />
            <ActionCard
              artwork={<Cover kind="advisor" />}
              tag={COPY.adviceTag[locale]}
              title={COPY.adviceTitle[locale]}
              body={COPY.adviceBody[locale]}
              action={COPY.adviceCta[locale]}
              tone={PRIMARY_TONE}
              onPress={() => openOutbound(Outbound.UperAdvisor, uperUrl(UperLink.Advisor, locale))}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  sections: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 6,
  },
  section: {
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: UI.line,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  sectionOn: { borderColor: UI.primary, backgroundColor: UI.primarySoft },
  sectionText: { fontSize: 13, fontWeight: '700', color: UI.muted },
  sectionTextOn: { color: UI.primaryEdge },
  body: { padding: 16, paddingTop: 8, paddingBottom: 40 },
});
